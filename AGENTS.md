# AGENTS.md: Maine Dispensary Guide

This is a single Astro 7 app at the repository root with static output. The production domain is [mainedispensaryguide.com](https://mainedispensaryguide.com/). Start with the [documentation map](docs/README.md) to distinguish current references from historical notes.

## Commands

Use Node.js 24, as in [GitHub CI](.github/workflows/ci.yml). Run from the repository root:

~~~sh
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
~~~

`npm run preview` serves the local build; it is not a Vercel preview. The build first regenerates the blog and related-content indexes, then writes static output to `dist/`. Inspect the Git diff afterward and leave unrelated generated changes out of the patch. [Package scripts](package.json), [Astro config](astro.config.mjs), and [Vercel config](vercel.json) are the implementation references.

## Working on the site

- For an update, preserve useful answers, examples, sources and section links. Correct what changed. Ask before replacing an article wholesale. See [editorial review](docs/editorial-review.md) for the rendered comparison in PR checks.

- Keep patches scoped. Preserve established URLs unless a route change is explicitly in scope. For public factual claims, link controlling rules or original data near the claim; label opinion.
- GitHub CI installs dependencies, typechecks, and builds. Verify Vercel separately: match the preview to the candidate commit, and after an approved merge match the production domain to the merged commit. Follow the maintainer's current release procedure; neither a green check nor an archived record is approval to merge.
- Historic monorepo commands, local pre-push gates, and agent dispatch instructions are not current setup requirements. Use dated records for provenance, not as instructions to start work or change live systems.
