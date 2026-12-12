# Editing the testing guide notice

The short rules notice at the top of the testing guide comes from
[`src/data/editorial/testing-rule-notice.json`](../src/data/editorial/testing-rule-notice.json).
For a notice-only edit, start with that file, not the guide template or repository history.

1. Confirm the date, wording, and links against the official source.
2. Edit the notice. Use `YYYY-MM-DD` for the effective date and official Maine government HTTPS links.
   If a new rule requires revising the rest of the guide, review that separately; this file only owns the notice.
3. Run `node --test src/lib/__tests__/testing-rule-notice.test.mjs` and `npm run build`.
   Missing required fields or invalid dates or URLs stop the build and name the field.
4. Review the rendered notice on the existing testing-guide route before approving publication.
   Keep the independent review of the exact release candidate; the content file is not a publish button.

This pilot does not change the guide's article metadata, URL, layout, or release configuration.
