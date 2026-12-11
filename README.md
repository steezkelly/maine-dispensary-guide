# Maine Dispensary Guide

[Maine Dispensary Guide](https://mainedispensaryguide.com/) is an independent directory and reference for patients, adult-use readers, and anyone with questions about cannabis in Maine. Start with the [medical patient guide](https://mainedispensaryguide.com/blog/maine-medical-marijuana-patient-guide), [Maine's official cannabis FAQ](https://www.maine.gov/dafs/ocp/resources/faq), or the [local guide finder](https://mainedispensaryguide.com/#municipality-explorer). Industry resources are available alongside consumer guidance.

We aim to explain the rules in plain language, link to primary sources, and separate reporting from opinion. See the [editorial policy](https://mainedispensaryguide.com/about/editorial-policy) and [corrections](https://mainedispensaryguide.com/about/corrections).

## Run locally

This is a single Astro 7 app at the repository root. Use Node.js 24, as in CI.

~~~sh
npm ci
npm run dev
~~~

Use `npm run typecheck` to check the source and `npm run build` to generate the static site in `dist/`. The build regenerates the blog and related-content indexes before running Astro. Use `npm run preview` after a build to review it locally.

## Optional content release check

The existing typecheck, build, and sitemap generator stay in place. For a scoped copy change, compare saved renders with one read-only check (Python 3.9+; no packages or CI changes). Use a separate scratch directory for each capture. Put each document at its built path, for example `baseline/about/index.html`, and put the child sitemap at `baseline/sitemap-0.xml`. Capture the exact candidate preview the same way; after deployment, add a live capture. Check HTTP status and deployment identity when taking each capture.

Example `check.json` (only list affected or control routes). Leave out dates for copy-only changes that should not bump them:

~~~json
{"origin":"https://mainedispensaryguide.com","pages":{"/about":{"expect_text":["About Maine Dispensary Guide"]}}}
~~~

~~~sh
python3 scripts/check/verify-content-release.py --manifest check.json --baseline baseline --preview preview --dist dist
python3 scripts/check/verify-content-release.py --manifest check.json --baseline baseline --preview preview --dist dist --live live
~~~

Use `visible_date` for an expected date label, `lastmod` for an intentional sitemap date change, and `allow_removed_ids` only for reviewed removals. The check compares canonicals, IDs, and sitemap entries; it checks added internal links against the built files and compares anchors and links between preview and live. It does not hit external sites or validate CSS visibility. Verify official URLs separately and keep independent review and desktop/mobile checks. Run the script’s fixture tests with `python3 scripts/check/test-verify-content-release.py`.

## Maintainer references

- [Agent guide](AGENTS.md) and [documentation map](docs/README.md)
- [Package scripts](package.json) and [Astro configuration](astro.config.mjs)
- [GitHub CI](.github/workflows/ci.yml) checks pull requests targeting `main` and pushes to `main`.
- [Vercel configuration](vercel.json) defines a separate build. CI success does not prove that the production domain is serving the intended commit.
