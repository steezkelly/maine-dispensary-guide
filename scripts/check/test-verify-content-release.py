#!/usr/bin/env python3
"""Exercise the release verifier CLI using small saved snapshots."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


SCRIPT = Path(__file__).with_name("verify-content-release.py")
ORIGIN = "https://mainedispensaryguide.com"
CANONICAL = f'<link rel="canonical" href="{ORIGIN}/guide">'
OLD = "<article><h1>Guide</h1><h2 id='old-topic'>Topic</h2></article>"
NEW = ("<article><h1>Guide</h1><p>Updated <time datetime='2026-12-11'>Dec. 11, 2026</time></p>"
       "<h2 id='old-topic'>Topic</h2><a href='#new-topic'>Jump</a>"
       "<h2 id='new-topic'>More detail</h2><a href='/another#read-more'>Read more</a>"
       "<a href='https://example.gov/reference'>Official source</a></article>")


def xml(date, other="2026-12-05", extras="", image="/image.png"):
    return (
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
        'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'
        f'<url><loc>{ORIGIN}/guide</loc><lastmod>{date}</lastmod>'
        f'<image:image><image:loc>{ORIGIN}{image}</image:loc></image:image></url>'
        f'<url><loc>{ORIGIN}/another</loc><lastmod>{other}</lastmod></url>{extras}</urlset>'
    )


class Check(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.write("manifest.json", json.dumps({
            "origin": ORIGIN,
            "pages": {"/guide": {"visible_date": "Updated Dec. 11, 2026",
                                 "lastmod": "2026-12-11", "expect_text": ["More detail"]}},
        }))
        self.snapshot("old", OLD, xml("2026-10-01"))
        self.snapshot("preview", NEW, xml("2026-12-11"))
        self.snapshot("live", NEW, xml("2026-12-11"))
        self.write("dist/another/index.html", "<h1 id='read-more'>Read more</h1>")

    def write(self, rel, text):
        path = self.root / rel
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")

    def snapshot(self, label, html, sitemap, canonical=CANONICAL):
        self.write(f"{label}/guide/index.html",
                   f"<!doctype html><html><head>{canonical}</head><body>{html}</body></html>")
        self.write(f"{label}/sitemap-0.xml", sitemap)

    def cli(self, *extra):
        return subprocess.run([
            sys.executable, str(SCRIPT), "--manifest", str(self.root / "manifest.json"),
            "--baseline", str(self.root / "old"), "--preview", str(self.root / "preview"),
            "--dist", str(self.root / "dist"), *extra,
        ], capture_output=True, text=True, check=False)

    def test_passes_with_authorized_date_and_link_changes(self):
        result = self.cli("--live", str(self.root / "live"))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("PASS saved preview and live", result.stdout)

    def test_fails_on_wrong_live_release(self):
        html = ("<article><script>Updated Dec. 11, 2026</script>"
                "<p hidden>Updated Dec. 11, 2026</p><p>More detail</p>"
                "<a href='#missing'>A</a><a href='/another#absent'>B</a><a href='/absent'>C</a>"
                "</article>")
        self.snapshot("live", html, xml("2026-12-10", "2026-12-10",
                      f"<url><loc>{ORIGIN}/unexpected</loc></url>", "/wrong.png"),
                      '<link rel="canonical" href="/guide">')
        result = self.cli("--live", str(self.root / "live"))
        self.assertEqual(result.returncode, 1)
        for message in ("candidate canonical", "missing IDs: old-topic",
                        "missing visible text: 'Updated Dec. 11, 2026'",
                        "broken local anchor: /guide#missing",
                        "internal anchor not found in build: /another#absent",
                        "internal link not found in build: /absent",
                        "metadata other than lastmod changed",
                        "sitemap lastmod for", "unexpected sitemap lastmod",
                        "sitemap added"):
            self.assertIn(message, result.stderr)

    def test_fails_if_live_loses_only_new_preview_markup(self):
        live = NEW.replace("<a href='/another#read-more'>Read more</a>", "")
        live = live.replace("<a href='#new-topic'>Jump</a>", "").replace(" id='new-topic'", "")
        self.snapshot("live", live, xml("2026-12-11"))
        result = self.cli("--live", str(self.root / "live"))
        self.assertEqual(result.returncode, 1)
        self.assertIn("live vs preview /guide: missing IDs: new-topic", result.stderr)
        self.assertIn("live vs preview /guide: missing internal links:", result.stderr)

    def test_preserves_explicit_non_self_canonical(self):
        self.write("manifest.json", json.dumps({
            "origin": ORIGIN, "pages": {"/guide": {"canonical": ORIGIN + "/another"}},
        }))
        canonical = f'<link rel="canonical" href="{ORIGIN}/another">'
        self.snapshot("old", OLD, xml("2026-10-01"), canonical)
        self.snapshot("preview", OLD, xml("2026-10-01"), canonical)
        result = self.cli()
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_shared_copy_does_not_require_a_date(self):
        self.write("manifest.json", json.dumps({
            "origin": ORIGIN, "pages": {"/guide": {"allow_removed_ids": ["old-topic"]}},
        }))
        self.snapshot("preview", "<h1>Shared copy changed</h1>", xml("2026-10-01"))
        result = self.cli()
        self.assertEqual(result.returncode, 0, result.stderr)


if __name__ == "__main__":
    unittest.main()
