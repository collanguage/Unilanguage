# Reader contributions

The contribution form sends submissions to Netlify Forms for private editorial review. It uses no accounts, attachments or public comments. The form does not cache drafts or queue submissions offline.

## Release verification

After release approval, enable form detection for the existing site and deploy the approved revision. Check that **Forms** lists `reader-contribution`. On that same deployment, send a synthetic submission with the private default and no contact address. Confirm the response and the actual record in **Forms → reader-contribution**. Repeat with scripts disabled to verify the native POST and confirmation page. Validate that the publication preference and the separate review consent are recorded. A local mock or the confirmation URL alone cannot establish production delivery.

## Editorial review

Authorized site administrators review verified submissions and the spam queue in Netlify. Keep private feedback and contact details out of public pages, issue trackers and repository history. For authorized public material, review the exact wording, sources and display credit first. Respect the selected publication preference. When the contributor has not supplied a usable display name, confirm attribution before publishing credited material. Use anonymous credit only when authorized. Record publication and research edits in the normal editorial workflow without copying private details.
