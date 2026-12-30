# Six tools release checklist

Use Node 24. The baseline for this change is 54b4fdbc6febdb3346ad540ade09aa03faebc39b. Save its build output in a separate directory. Run npm ci, npm run typecheck, npm run build and the tests in .github/workflows/ci.yml. Keep unrelated index churn out of the patch. The build regenerates both indexes.

```sh
node --test scripts/check/tools.test.mjs
npm run check:editorial -- ../tools-baseline dist
python scripts/check/verify-content-release.py --manifest scripts/check/six-tools-release.json --baseline ../tools-baseline --preview dist --dist dist
```

The release manifest expects five additions and one removal. The old directory has a permanent Vercel redirect. Its deletion warrants editorial review. The calculator keeps article sections and retires internal IDs from the old slider and result panel. No date changes are allowed in the manifest. Check every tool from both searches, the hub and direct entry. Revisit /find-a-dispensary#topsham and all three compact placements.

## Records and assumptions

- Rebuild with `python scripts/data/tool-towns.py PATH_TO_INPUTS` from the project root. Use the November 30, 2026 CSVs from [OCP adult use](https://www11.maine.gov/dafs/ocp/open-data/adult-use/licensee-search) and [OCP medical](https://www11.maine.gov/dafs/ocp/open-data/medical-use/registrant-search), plus [2025 Maine county subdivisions](https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_gaz_cousubs_23.txt) named tools-census.txt. Keep the raw files outside the repository. For new snapshots update the filename patterns, dates and expected counts after independent reconciliation. Stop on conflicting locations or names for one ID.
- The Maine outline uses the [Census 2024 state boundary file](https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_state_500k.zip), state FIPS 23, simplified at 0.009 degrees. Omit polygons under 0.0008 square degrees. Project longitude as (lon + 71.2) × 70 and latitude as (47.6 − lat) × 100. Use the same transform in the finder. Recheck the two precise pins and license IDs with [the operator](https://seaweedmaine.com/contact/) before each refresh.
- Review the five unresolved names in the generated JSON. Population comes from the retained ACS 2020–24 subset, with no fallback for missing towns. The July 9 adult-use authorization snapshot cannot establish municipal permission for another program. Check Warren separately. South Portland has conflicting fee references. Require current written evidence of fee type, effective date, due date and amount before adding a local preset. Blank costs stay unknown.
- The financial model starts before income tax. Its adjustable rates are monthly sensitivities and exclude loss carryforwards, interest deductions and sale taxation. Owner tax paid outside the business only affects investor proceeds. Confirm taxpayer, effective periods, timing and examples with a qualified reviewer before launch. Verify program-specific fee and worker rules with OCP, visitor recognition and purchase rules with the linked primary sources. Update the shared rules, affected articles and review dates together.
- Version 1 is a private financial file. Reject unsupported versions and invalid input. Spot-check an older fee snapshot, a separate refreshed copy and a blocked-storage download. Check that owner-specific output is opt-in. Local saves and files must survive any deployment rollback.

## Before publication

1. Assign editorial ownership of the municipal, worker, visitor and purchase sources and technical ownership of imports and regression checks. Resolve any change in controlling law with the relevant reviewer. Record acceptance of coverage gaps.
2. Match a hosted HTTPS preview to the reviewed Git commit. Verify the old URL goes directly to /tools, geolocation is self-only on the finder and disabled on simulator and embed, framing is same-origin for the embed, and the embed is excluded from indexing. Local Astro preview does not apply Vercel headers or redirects.
3. Check real device permissions, zoom, keyboard focus, screen reader announcements, storage and network traffic under both consent states. Verify anonymous events contain no private amounts, searches, credentials, coordinates, answers or filenames. Check the user-visible consent notice. Obtain release approval before publishing all six together.
4. Verify the production domain and commit, then repeat the redirect, directory, deep link, denial, calculation, save and export checks. Restore the last known-good deployment on a serious regression and confirm those routes again.
5. Compare the first 28 complete days after launch with the preceding 28 days in Search Console. Group each tool with its related guides. Treat December data as historical context. With consent, mdg_tool records start and complete once per page and download per action. Completion means a changed result or matching finder query. It cannot establish that the reader finished an application or qualified for a program.
