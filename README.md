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

## Maintainer references

- [Agent guide](AGENTS.md) and [documentation map](docs/README.md)
- [Package scripts](package.json) and [Astro configuration](astro.config.mjs)
- [GitHub CI](.github/workflows/ci.yml) checks pull requests targeting `main` and pushes to `main`.
- [Vercel configuration](vercel.json) defines a separate build. CI success does not prove that the production domain is serving the intended commit.
