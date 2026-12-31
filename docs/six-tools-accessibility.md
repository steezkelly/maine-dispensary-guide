# Accessibility checks for the six tools

December 30–31, 2026 · Preview branch

## Local Chrome checks

- The tools index and six interactive tool areas passed axe checks for WCAG 2.0 A and AA and 2.1 AA at 390 and 1366 CSS pixels. The additional dark theme contrast scan reported no violations. Scope was the tool content, excluding shared navigation and footer.
- All six pages fit a 320 CSS pixel viewport without horizontal page scrolling with forced colors and reduced motion emulated. Check internal scrolling in expanded forecast tables separately.
- In the finder, activate Save with Enter. The same button should retain focus and change to Unsave. Remove the last saved place with Space. Focus should return to the saved places summary. Show a result on the map and clear the selection with Enter. Focus should return to search.
- In the calculator, copy a budget and check focus moves to the second town. Remove the copy and check focus returns to the copy button. Enter negative rent and verify the field exposes an invalid state and references the error text. Correct the value and verify both attributes clear.

## Keyboard and visual review

In Chrome on Windows, we used browser-driven keystrokes and inspected screenshots at narrow widths. At 640 × 450, 320 × 360 and 844 × 390 CSS pixels, Tab and Shift+Tab returned to a visible first control on all six tools. These sizes simulate reduced space and landscape orientation. Separate native zoom checks are recorded below.

- Fixed a clipped ledger. The global table style had hidden later columns. With the monthly section expanded, Tab now enters its scroll region, Right Arrow moves across it and Shift+Tab returns to the summary. Verified movement and the final column at all three sizes. The floating page shortcut hides during table focus.
- An overfunded loan now marks the loan input invalid and points to the borrowing error. Budget validation also associates sale timing, delayed opening, excessive contribution and growth errors with their inputs.
- The PDF has a title, language and tagged content. Download text report provides a sequential alternative, including labeled annual totals. Personal contributions and returns require explicit opt-in. Check the reading order in both formats with assistive technology.

## Zoom, touch and announcements

- Native Chrome zoom at 200% and 400% in clean headless profiles produced 631 and 315 CSS pixel viewports. All six pages fit without horizontal page scrolling. Walked the default tool panels in both directions with browser-driven Tab and Shift+Tab. The initial 400% run showed controls outside the viewport. Reduced the focus scroll margin for short windows, let the header scroll away and kept the month picker outlined as focus moves between its internal controls. The repeat run found no visibility misses across 392 focus stops per direction at each zoom level.
- Separately, all six tools fit at 640 CSS pixels with 200% root font size, 1.5 line spacing, 0.12em letter spacing, 0.16em word spacing and 2em paragraph spacing.
- At 844 × 390 in Chrome touch emulation, visible form controls and disclosure summaries in the initial tool panels measured at least 24 × 24 CSS pixels. Tested a simulated location denial followed by an address search and a business name search.
- The finder and calculator now skip unchanged status updates. A DOM observer recorded one comparison update and one updated budget summary when editing the first rent. The second budget summary stayed unchanged. This does not measure screen-reader speech.

## PDF export

- The document identifies English as its language. The reading order includes the report heading, each budget, annual totals, assumptions and tax information. Closing cash charts have year-by-year text alternatives. Table headers identify column and row scope. Repeated page furniture and decorative drawing are artifacts.
- Poppler reported tagged output. Inspected the rendered three-page, 15-year comparison including negative balances. Used pypdf to match page content IDs and parent entries in both the long sample and a browser download. The repository test also checks that table cells, headings, figures and mappings survive a save and reload.
- veraPDF 1.30.4 initially flagged missing embedded fonts and missing catalog metadata. Reports now include both Arimo faces, a Unicode mapping, XMP title and the PDF/UA-1 identifier. The [font license](../src/lib/tools/arimo/OFL.txt) accompanies the source files. Keep both complete fonts embedded. A subset passed the machine checks but lost visible letters in Poppler. Re-rendered and inspected the full-font output, including a comparison with negative cash flow.
- The [veraPDF](https://software.verapdf.org/) PDF/UA-1 profile passed 106 rules with zero failed checks on each sample below. The profile checks machine-testable requirements. Manual reading order, meaning and usability review remain necessary. Keep the plain text alternative.

| Sample | Checks passed |
| --- | ---: |
| Single store | 6,499 |
| Two stores over 15 years | 19,096 |
| Personal share and sale after one year | 5,720 |
| Five-year comparison downloaded in Chrome | 12,714 |

Run `node scripts/check/tools-pdf-ua.mjs` with veraPDF on PATH, or set `VERAPDF_JAR` to the CLI JAR and `JAVA` to the Java executable. Append a path to a downloaded PDF to include it. The script generates temporary samples and validates locally.

## Virtual screen reader

Guidepup Virtual Screen Reader 0.38.0 ran in local Chrome. It exposed the Turner address, license and map action, plus a singular result count. A separate DOM comparison found list text corresponding to all 259 initial map marker labels. The reader exposed the same-day purchase result, Ohio visiting-patient guidance, principal credential instructions and the rent difference. The calculator exposed invalid rent with the range error, incomplete municipal costs and the annual table caption and column headers. Virtual navigation does not test real speech timing or how a PDF viewer presents the document.

## Native Windows checks

Used a temporary portable copy of NVDA 2026.3.1 with Chrome on the Windows laptop. The silent synthesizer allowed checking speech requests without changing system volume. The observer counted only predefined phrases on the dedicated test pages. The first run exposed the following behavior.

| Tool | Observed speech requests |
| --- | --- |
| Finder | One record and one storefront after entering 2742 Auburn |
| Purchase limits | Same-store one-day result repeated three times |
| Visiting patients | Ohio absence result repeated twice |
| Worker credentials | Adult-use IIC instruction after choosing principal |
| Town comparison | Updated budget summary and rent difference |
| ROI | Rent error repeated twice. The local-fee action exposed the incomplete-cost warning. |

Guidance now inserts one complete answer into the live region and keeps reference links separate. A focused invalid budget field uses its associated description to convey its error. Guidepup exposed the revised results and invalid rent description. The first follow-up runs lost foreground detection. The following retest supersedes those runs.

### December 31 native retest

Windows UI Automation successfully focused a keyboard-focusable descendant in the dedicated Chrome window. Activating only the window by title had returned success even when the window remained in the background. Match the browser process ID to the Windows foreground process before and after each action. Discard the trial on a mismatch.

Portable NVDA 2026.3.1 ran with its silent synthesizer and the generated test data. We checked speech requests, not audio quality. The observer was limited to the isolated test browser and selected phrases.

- The Turner lookup announced a single matching record and storefront once. With Chrome location permission set to denied in that profile, manual search found AMS1246 at 35 Bridge St.
- Same-day purchase guidance, Ohio’s absence and the invalid rent error each generated one matching announcement. The comparison emitted one edited budget summary and one rent difference. The local fee action exposed the incomplete-cost warning.
- Selecting principal initially changed the checklist without updating the spoken answer. The revised answer announced the IIC route and checklist cue together once.
- Opened the downloaded comparison directly in Chrome’s PDF viewer. NVDA’s browse buffer contained the comparison, lease difference, annual totals, closing cash, assumptions and tax sources in that order. Native heading and table navigation produced speech requests for the town headings, annual totals and table. This check did not cover every cell or viewer.

### Physical device coverage

The Windows laptop had a keyboard, no touch digitizer and an iPhone available for Bluetooth media only. Browser-driven keyboard events and emulated touch are recorded separately from hardware input. No live location was requested from the test device.

## Manual checks still open

- Run VoiceOver with Safari. Confirm that result counts, fee warnings, invalid inputs and updated guidance are announced once, and that the list provides the information available on the map.
- With a physical keyboard, check forward and reverse navigation, visible focus around sticky content, and access to all columns in long projections. Check the entire tab sequence at high zoom.
- On the phone, open the protected preview in Safari. Rotate both ways and check the finder’s filter, map reset and saved controls. Deny the location prompt and search for 35 Bridge St. Expect a Gardiner storefront. If testing permission approval, check that sorting works without putting coordinates in the URL.
- With VoiceOver, change the purchase topic to earlier purchases, choose Ohio for visiting patients and switch duties to principal. Check that each revised result is heard once. Verify the principal checklist is reachable.
- Compare rents, correct negative rent and navigate the last monthly ledger column. In the downloaded PDF, check both row and column labels for a closing cash figure, compare with the text export and return to the calculator.

Record device, browser, assistive technology and any failed steps before release. Automated checks alone cannot establish WCAG conformance.
