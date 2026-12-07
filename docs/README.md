# Maine Dispensary Guide documentation map

Start with the [project README](../README.md) and [agent guide](../AGENTS.md). The map points to original records. A document's location alone does not make it current.

## Current references

| Question | Start here |
| --- | --- |
| How do I build and run the site? | [Package scripts](../package.json) and [Astro configuration](../astro.config.mjs) on the current branch. |
| What is checked or deployed? | [GitHub CI](../.github/workflows/ci.yml) and [Vercel configuration](../vercel.json). Use the specific PR and its check results for the candidate, and the Vercel deployment and custom-domain assignment for production. |
| What governs public route ownership? | [Public information architecture decision](adr/2026-08-06-public-information-architecture.md). Use current source for what the homepage renders today. |
| What is the editorial standard? | The site's [editorial policy](https://mainedispensaryguide.com/about/editorial-policy) and [corrections](https://mainedispensaryguide.com/about/corrections). Verify factual claims against current primary sources. |

## Dated evidence and archive

- [Governance records](governance/), [audits](audits/), [analytics](analytics/), [research](research/) and [postmortems](postmortems/) describe decisions and findings at the time recorded. Check the dates, the source, and any successor before relying on them. The [July 2026 working orders](governance/AGENT_WORKING_ORDERS.md) are historical, not an active queue or release checklist.
- [Archive](archive/): [project state](archive/PROJECT_STATE.md), [collaboration log](archive/BOT_COLLABORATION_HUB.md), [agent handbook](archive/MDG_AGENT_HANDBOOK.md), and [task list](archive/project-todos.md). These are preserved records, not live project state. The checked-in [status snapshot](../public/status.json) is not a live health check.
- For a decision or incident, link to the original PR, decision record, or report rather than copying its entire log. Use a date and, where relevant, a commit link. Keep private notes, analytics exports, and credentials out of this public repository.
