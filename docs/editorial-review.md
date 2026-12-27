# Updating a published guide

Read the current article and its earlier version before changing it. For each changed claim, check the controlling source and its effective date. Keep useful worked examples, reader questions, local context, citations, stable URLs and heading anchors. If an answer is outdated, correct it in place. A routine refresh is not permission to replace an article wholesale.

## Before merging

The pull request build compares rendered pages against a separate build of the base commit. Read the **Rendered editorial changes** job summary. A warning means an existing page lost at least 150 words and at least 30% of its previous main content. Missing routes count as zero. Warnings request review and do not block merging. A threshold is a prompt to look closer, never a target word count.

Review changed or missing headings and FAQ summaries even when net length grew. Check for renamed sections, content moved into a component, equivalent answers elsewhere and unintended omissions. In the PR record the URL, old and new counts, answers removed or moved, why, dated sources and canonical changes. Get a human review of any substantial cut. Restore useful material unless the reviewer agrees the reduction improves the page.

To reproduce locally, build both revisions in separate worktrees, then run `npm run check:editorial -- ../base/dist dist` from the proposed worktree. The check scans index.html files and counts main text including tables and expandable answers. It skips navigation, scripts and common related-content blocks. Shared text can move counts. It does not judge accuracy, hidden CSS or intent.

## Follow-up

Record the deployment date and check Search Console after 14 and 28 complete days. Compare equivalent weekdays and separate Web, device and AI results. Record recrawl dates, Google-selected canonical, clicks, impressions, CTR and position. Distinguish seasonality, ranking updates and changes that predate deployment. Keep private search data outside the public repository.
