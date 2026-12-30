# Accessibility checks for the six tools

December 30, 2026 · Preview branch

## Local Chrome checks

- The tools index and six interactive tool areas passed axe checks for WCAG 2.0 A and AA and 2.1 AA at 390 and 1366 CSS pixels. The additional dark theme contrast scan reported no violations. Scope was the tool content, excluding shared navigation and footer.
- All six pages fit a 320 CSS pixel viewport without horizontal page scrolling with forced colors and reduced motion emulated. Check internal scrolling in expanded forecast tables separately.
- In the finder, activate Save with Enter. The same button should retain focus and change to Unsave. Remove the last saved place with Space. Focus should return to the saved places summary. Show a result on the map and clear the selection with Enter. Focus should return to search.
- In the calculator, copy a budget and check focus moves to the second town. Remove the copy and check focus returns to the copy button. Enter negative rent and verify the field exposes an invalid state and references the error text. Correct the value and verify both attributes clear.

## Keyboard and visual review

In Chrome on Windows, we used browser-driven keystrokes and inspected screenshots at narrow widths. At 640 × 450, 320 × 360 and 844 × 390 CSS pixels, Tab and Shift+Tab returned to a visible first control on all six tools. These sizes simulate reduced space and landscape orientation. Actual zoom, hardware keyboard and phone testing remain open.

- Fixed a clipped ledger. The global table style had hidden later columns. With the monthly section expanded, Tab now enters its scroll region, Right Arrow moves across it and Shift+Tab returns to the summary. Verified movement and the final column at all three sizes. The floating page shortcut hides during table focus.
- An overfunded loan now marks the loan input invalid and points to the borrowing error. Budget validation also associates sale timing, delayed opening, excessive contribution and growth errors with their inputs.
- The PDF has a title and language but remains untagged. Download text report provides a sequential alternative, including labeled annual totals. Personal contributions and returns require explicit opt-in. Check the reading order in both formats with assistive technology.

## Manual checks still open

- Use NVDA with Chrome and VoiceOver with Safari. Confirm that result counts, fee warnings, invalid inputs and updated guidance are announced once, and that the list provides the information available on the map.
- With a physical keyboard, check forward and reverse navigation, visible focus around sticky content, and access to all columns in long projections. Repeat at 200% and 400% zoom with enlarged text.
- On a phone, test touch targets, landscape orientation, the location permission prompt and the fallback after denial. Review the exported PDF with a screen reader.

Record device, browser, assistive technology and any failed steps before release. Automated checks alone cannot establish WCAG conformance.
