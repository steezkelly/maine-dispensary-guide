#!/usr/bin/env python3
"""Compare saved render snapshots for one scoped MDG content release; no network."""
import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree as ET


def normalized(text):
    return " ".join(text.split())


class Page(HTMLParser):
    VOID = set("area base br col embed hr img input link meta param source track wbr".split())
    INVISIBLE = {"head", "script", "style", "template", "noscript"}

    def __init__(self, path):
        super().__init__()
        self.canonicals, self.ids, self.hrefs, self.parts = [], set(), [], []
        self.base = None
        self.stack = []
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        style = a.get("style") or ""
        hidden = (tag in self.INVISIBLE or "hidden" in a or
                  bool(re.search(r"(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*hidden)\b", style, re.I)))
        if tag == "link" and "canonical" in (a.get("rel") or "").lower().split():
            self.canonicals.append(a.get("href"))
        if tag == "base" and self.base is None:
            self.base = a.get("href")
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "a" and a.get("href") is not None:
            self.hrefs.append(a["href"])
        if tag not in self.VOID:
            self.stack.append((tag, hidden or bool(self.stack and self.stack[-1][1])))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if not self.stack or not self.stack[-1][1]:
            self.parts.append(data)

    @property
    def text(self):
        return normalized(" ".join(self.parts))

    def internal_links(self, url):
        base = urljoin(url, self.base) if self.base else url
        origin = urlsplit(url).netloc
        links = set()
        for href in self.hrefs:
            dest = urlsplit(urljoin(base, href.strip()))
            if dest.scheme in {"http", "https"} and dest.netloc == origin:
                links.add((unquote(dest.path or "/"), dest.query, unquote(dest.fragment)))
        return links


def resolve(root, route):
    """Accept Astro's directory or file HTML output and direct local assets."""
    rel = Path(route.lstrip("/"))
    path = root / rel
    candidates = [path, path / "index.html"]
    if rel.name:
        candidates.append(path.with_name(path.name + ".html"))
    root = root.resolve()
    for item in candidates:
        if item.resolve().is_relative_to(root) and item.is_file():
            return item
    return None


def require_page(root, route):
    path = resolve(root, route)
    if path is None or path.suffix.lower() not in {".html", ".htm"}:
        raise ValueError(f"{root}: missing HTML for {route}")
    return Page(path)


NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


def sitemap(file):
    root = ET.parse(file).getroot()
    if root.tag not in {NS + "urlset", "urlset"}:
        raise ValueError(f"{file}: need a child sitemap <urlset>, not a sitemap index")
    prefix = NS if root.tag.startswith(NS) else ""
    entries = {}

    def shape(el):
        return (el.tag, tuple(sorted(el.attrib.items())), (el.text or "").strip(),
                tuple(shape(child) for child in el))

    for row in root.findall(prefix + "url"):
        locations = row.findall(prefix + "loc")
        dates = row.findall(prefix + "lastmod")
        if len(locations) != 1 or not locations[0].text or len(dates) > 1:
            raise ValueError(f"{file}: invalid entry (expected one loc, at most one lastmod)")
        loc = locations[0].text.strip()
        url = urlsplit(loc)
        if url.scheme not in {"http", "https"} or not url.netloc or url.fragment:
            raise ValueError(f"{file}: invalid sitemap URL {loc!r}")
        if loc in entries:
            raise ValueError(f"{file}: duplicate URL {loc}")
        date = (dates[0].text or "").strip() if dates else None
        entries[loc] = (date, tuple(shape(el) for el in row if el.tag != prefix + "lastmod"))
    if not entries:
        raise ValueError(f"{file}: empty sitemap")
    return entries


def compare_sitemap(before, after, allowed, tools_origin=None):
    errors = []
    if tools_origin:
        planned = {tools_origin + path for path in (
            "/tools", "/tools/compare-towns", "/tools/purchase-limits",
            "/tools/visiting-patients", "/tools/worker-credentials")}
        if after.keys() - before.keys() != planned or before.keys() - after.keys() != {tools_origin + "/maine-cannabis-tools"}:
            errors.append("expected only five tool additions and the old directory removal")
    elif before.keys() != after.keys():
        errors += [f"sitemap removed {x}" for x in sorted(before.keys() - after.keys())]
        errors += [f"sitemap added {x}" for x in sorted(after.keys() - before.keys())]
    for loc in sorted(before.keys() & after.keys()):
        date, metadata = after[loc]
        old_date, old_metadata = before[loc]
        if metadata != old_metadata:
            errors.append(f"sitemap metadata other than lastmod changed: {loc}")
        if loc in allowed and date != allowed[loc]:
            errors.append(f"sitemap lastmod for {loc}: expected {allowed[loc]!r}, got {date!r}")
        if loc not in allowed and date != old_date:
            errors.append(f"unexpected sitemap lastmod for {loc}: {old_date!r} → {date!r}")
    for loc in sorted(allowed.keys() - after.keys()):
        errors.append(f"sitemap lastmod allowance has no URL: {loc}")
    return errors


def link_text(link):
    path, query, fragment = link
    return path + ("?" + query if query else "") + ("#" + fragment if fragment else "")


def compare_page(url, old, new, rules, dist, cache, route_page):
    errors = []
    canonical = rules.get("canonical", url)
    for label, page in (("baseline", old), ("candidate", new)):
        if page.canonicals != [canonical]:
            errors.append(f"{label} canonical should be exactly {canonical!r}, got {page.canonicals!r}")
    removed = old.ids - new.ids
    if removed - set(rules.get("allow_removed_ids", [])):
        errors.append(f"missing IDs: {', '.join(sorted(removed - set(rules.get('allow_removed_ids', []))))}")
    for key in ("visible_date", "expect_text"):
        values = [rules[key]] if key == "visible_date" and key in rules else rules.get(key, [])
        for value in values:
            if normalized(value) not in new.text:
                errors.append(f"missing visible text: {value!r}")
    for value in rules.get("reject_text", []):
        if normalized(value) in new.text:
            errors.append(f"obsolete visible text still present: {value!r}")
    for target in sorted(new.internal_links(url) - old.internal_links(url)):
        path, _, fragment = target
        link = link_text(target)
        if path == route_page:
            if fragment and fragment not in new.ids:
                errors.append(f"broken local anchor: {link}")
            continue
        if path not in cache:
            dest = resolve(dist, path)
            cache[path] = (dest, Page(dest) if dest and dest.suffix.lower() in {".html", ".htm"} else None)
        dest, doc = cache[path]
        if dest is None:
            errors.append(f"internal link not found in build: {link}")
        elif fragment and doc is not None and fragment not in doc.ids:
            errors.append(f"internal anchor not found in build: {link}")
    return errors


def run(args):
    rules = json.loads(args.manifest.read_text(encoding="utf-8"))
    origin = rules["origin"].rstrip("/")
    site = urlsplit(origin)
    if site.scheme not in {"http", "https"} or not site.netloc or site.path or site.query or site.fragment:
        raise ValueError("manifest origin must be an HTTP(S) origin, without a path")
    routes = rules["pages"]
    if not routes:
        raise ValueError("manifest must specify at least one page")
    for path, checks in routes.items():
        url = urlsplit(path)
        if not path.startswith("/") or url.scheme or url.netloc or url.query or url.fragment:
            raise ValueError(f"invalid manifest route {path!r}")
        unknown = set(checks) - {"allow_removed_ids", "visible_date", "expect_text", "reject_text", "lastmod", "canonical"}
        if unknown:
            raise ValueError(f"unknown options for {path}: {', '.join(sorted(unknown))}")
    name = rules.get("sitemap", "sitemap-0.xml")
    before = sitemap(args.baseline / name)
    allowed = {origin + path: data["lastmod"] for path, data in routes.items() if "lastmod" in data}
    old = {path: require_page(args.baseline, path) for path in routes}
    cache, failures, preview_pages, preview_sitemap = {}, [], {}, None
    for label, folder in (("preview", args.preview), ("live", args.live)):
        if folder is None:
            continue
        current_sitemap = sitemap(folder / name)
        failures += [f"{label}: {msg}" for msg in compare_sitemap(before, current_sitemap, allowed, origin if rules.get("six_tools") is True else None)]
        if label == "preview":
            preview_sitemap = current_sitemap
        else:
            failures += [f"live vs preview: {msg}" for msg in compare_sitemap(preview_sitemap, current_sitemap, {})]
        for path, checks in routes.items():
            page = require_page(folder, path)
            failures += [f"{label} {path}: {msg}" for msg in compare_page(
                origin + path, old[path], page, checks, args.dist, cache, unquote(path))]
            if label == "preview":
                preview_pages[path] = page
                continue
            preview_page = preview_pages[path]
            expected_links = preview_page.internal_links(origin + path)
            actual_links = page.internal_links(origin + path)
            for name, expected, actual in (("IDs", preview_page.ids, page.ids),
                                            ("internal links", expected_links, actual_links)):
                render = str if name == "IDs" else link_text
                if expected - actual:
                    failures.append(f"live vs preview {path}: missing {name}: " +
                                    ", ".join(map(render, sorted(expected - actual))))
                if actual - expected:
                    failures.append(f"live vs preview {path}: unexpected {name}: " +
                                    ", ".join(map(render, sorted(actual - expected))))
    return failures


def main():
    parser = argparse.ArgumentParser(
        description=__doc__,
        epilog="Use a child sitemap and dist-shaped HTML folders. Compare the validated new build via "
               "--dist, not via HTTP. Check deployment identity and exact official URLs separately.")
    parser.add_argument("--manifest", type=Path, required=True, help="scoped JSON expectations")
    parser.add_argument("--baseline", type=Path, required=True, help="saved pre-change HTML/XML")
    parser.add_argument("--preview", type=Path, required=True, help="saved candidate HTML/XML")
    parser.add_argument("--live", type=Path, help="optional saved production HTML/XML after publication")
    parser.add_argument("--dist", type=Path, required=True, help="new build for internal link targets")
    try:
        args = parser.parse_args()
        failures = run(args)
    except (KeyError, ValueError, TypeError, OSError, ET.ParseError) as exc:
        print(f"FAIL {exc}", file=sys.stderr)
        return 1
    for failure in failures:
        print(f"FAIL {failure}", file=sys.stderr)
    if failures:
        return 1
    print("PASS saved preview" + (" and live" if args.live else "") + " release checks")
    return 0


if __name__ == "__main__":
    sys.exit(main())
