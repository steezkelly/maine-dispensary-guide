# Six tools release checklist

Use Node 24. The baseline for this change is b73f2ee1ca6a49f3df3981efa94fd546f9f80616. Save its build output in a separate directory. Run npm ci, npm run typecheck, npm run build and the tests in .github/workflows/ci.yml. Keep unrelated index churn out of the patch. The build regenerates both indexes.

```sh
node --test scripts/check/tools.test.mjs
npm run check:editorial -- ../main-b73f2ee/dist dist
python scripts/check/verify-content-release.py --manifest scripts/check/six-tools-release.json --baseline ../main-b73f2ee/dist --preview dist --dist dist
```

The release manifest expects five additions and one removal. The old directory has a permanent Vercel redirect. Its deletion warrants editorial review. The calculator keeps article sections and retires internal IDs from the old slider and result panel. No date changes are allowed in the manifest. Check every tool from both searches, the hub and direct entry. Revisit /find-a-dispensary#topsham and all three compact placements.

## Records and assumptions

- Rebuild with `python scripts/data/tool-towns.py PATH_TO_INPUTS` from the project root. Use the November 30, 2026 CSVs from [OCP adult use](https://www11.maine.gov/dafs/ocp/open-data/adult-use/licensee-search) and [OCP medical](https://www11.maine.gov/dafs/ocp/open-data/medical-use/registrant-search), plus [2025 Maine county subdivisions](https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_gaz_cousubs_23.txt) named tools-census.txt. Keep the raw files outside the repository. For new snapshots update the filename patterns, dates and expected counts after independent reconciliation. Stop on conflicting locations or names for one ID.
- The Maine outline uses the [Census 2024 state boundary file](https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_state_500k.zip), state FIPS 23, simplified at 0.009 degrees. Omit polygons under 0.0008 square degrees. Project longitude as (lon + 71.2) × 70 and latitude as (47.6 − lat) × 100. Use the same transform in the finder. Reconcile the 137 street pins in `src/data/tool-storefronts.json` across 57 towns before each refresh. Check the active adult-use license ID, program, town and street address against the OCP file and the linked operator page, supplier directory or municipal filing naming the business and address. Two SeaWeed pins and Nova Farms in Greenville use operator coordinates. For the other 134, use [Maine E911 address points](https://www.arcgis.com/home/item.html?id=27e5daf37f1f4e5c8231d6e3989835c4) from the Maine Emergency Services Communication Bureau, municipalities and counties. Match town, number and street. Collapse identical coordinates and require a matching suite when points differ. Retain only the selected public commercial addresses in WGS84. The importer stops on moved or missing pinned licenses. Remove a pin if the store moves, loses its corroborating source or has multiple possible locations. Do not map caregiver homes.
- The OCP county fields identify Lincoln town in Penobscot County, GEOID 2301939475. Review the four unresolved names in the generated JSON. Population comes from the retained ACS 2020–24 subset, with no fallback for missing towns. The July 9 adult-use authorization snapshot cannot establish municipal permission for another program. Check Warren separately. See [municipal review](#municipal-review) for city rates. Blank costs stay unknown.
- The financial model starts before income tax. Its adjustable rates are monthly sensitivities and exclude loss carryforwards, interest deductions and sale taxation. Owner tax paid outside the business only affects investor proceeds. Confirm taxpayer, effective periods, timing and examples with a qualified reviewer before launch. Verify program-specific fee and worker rules with OCP, visitor recognition and purchase rules with the linked primary sources. Update the shared rules, affected articles and review dates together.
- Version 1 is a private financial file. Reject unsupported versions and invalid input. Spot-check an older fee snapshot, a separate refreshed copy and a blocked-storage download. Check that owner-specific output is opt-in. Local saves and files must survive any deployment rollback.

## Municipal review

On December 30, 2026, we checked the 21 towns with a historical amount against municipal sources. The [fee records](../src/data/tool-municipal.json) link to the underlying schedules, applications and codes. Their review date does not establish an effective date. Recheck dates, rate changes and additional charges with each clerk before relying on estimates. The historical opt-in tracker is unchanged.

- Fifteen towns have first-year and recurring adult-use estimates. They are Portland, South Portland, Augusta, Bangor, Brewer, Brunswick, Ellsworth, Gardiner, Kittery, Lewiston, Orono, Sanford, Waterville, Winslow and Wiscasset. Use only the explicit program matches. South Portland’s October schedule and applications agree on $1,400. Bangor indexes rates in July. Brunswick’s posted application is dated 2022.
- Auburn, Old Orchard Beach and Rockland have first-year estimates only. Verify repeated application charges separately from base license amounts. Ellsworth medical renewal timing also needs confirmation.
- Three towns still need retail schedules. Bath directs applicants to the clerk, Biddeford publishes a general administration fee and Presque Isle references a separate Schedule A. See the [source review](six-tools-source-review.md) for the remaining questions.
- Local costs are opt-in. Enter the full first-year charge, including any application amount, in month 1. Model renewals in month 13 and every 12 months after that. No proration or future indexing is assumed. Keep a copy before refreshing saved rates. Old v1 files apply the prior annual estimate to the first year too.

## Review record

[Financial and regulatory checks](six-tools-source-review.md) document the renewal correction, numerical checks, tax limitations and remaining municipal questions. Earlier v1 scenarios retain their old cash flows until the user makes an updated copy. Review application overrides before applying a state schedule.

## Before publication

1. Assign editorial ownership of the municipal, worker, visitor and purchase sources and technical ownership of imports and regression checks. Resolve any change in controlling law with the relevant reviewer. Record acceptance of coverage gaps.
2. Match a hosted HTTPS preview to the reviewed Git commit. Verify the old URL goes directly to /tools, geolocation is self-only on the finder and disabled on simulator and embed, framing is same-origin for the embed, and the embed is excluded from indexing. Local Astro preview does not apply Vercel headers or redirects.
3. Complete the [accessibility checks](six-tools-accessibility.md). Check real device permissions, zoom, keyboard focus, screen reader announcements, storage and network traffic under both consent states. Verify anonymous events contain no private amounts, searches, credentials, coordinates, answers or filenames. Check the user-visible consent notice. Obtain release approval before publishing all six together.
4. Verify the production domain and commit, then repeat the redirect, directory, deep link, denial, calculation, save and export checks. Restore the last known-good deployment on a serious regression and confirm those routes again.
5. Compare the first 28 complete days after launch with the preceding 28 days in Search Console. Group each tool with its related guides. Treat December data as historical context. With consent, mdg_tool records start and complete once per page and download per action. Completion means a changed result or matching finder query. It cannot establish that the reader finished an application or qualified for a program.
