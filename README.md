# CIS Assurance web assessment

This browser-based assessment combines the original assessment responses and evidence with:

- `CIS_Controls_Version_8.1.2___March_2025.xlsx`
- `NCSC Cyber Assessment Framework v4.0_.xlsx`

## Open the application

Open `index.html` in a modern browser. No installation, build step, database, or internet connection is required for the assessment logic or PDF generation.

For a local web-server experience, run this command from this folder:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Included

- All 18 CIS Controls and 153 safeguards updated to CIS Controls v8.1.2 (March 2025)
- Safeguard- and control-level NCSC Cyber Assessment Framework v4.0 mappings
- Policy, implementation, automation, and reporting scoring
- Blank assessment responses, evidence, KPIs, and Service Product register for a clean self-assessment
- Guided Start page with organisation, assessment owner, reporting period, and start-date setup
- Start-page privacy guidance explaining local browser storage and Excel export/import continuity
- Plain-language CIS Controls context on the welcome page and explicit self-assessment wording throughout the report
- Modern dashboard charts for controls, implementation groups, maturity, and ATT&CK capability
- Live Service Product dashboard graphics for CIS and CAF distribution, maturity per control, and maturity by product
- Search, control, implementation-group, and priority filters
- Automatic local browser saving
- JSON data export
- Excel `.xlsx` export and validated round-trip import for assessment responses and Service Products
- Locally generated PDF assessment report with an optional detailed appendix
- Service Products register with automatic CIS and CAF mappings across 18 capability types
- Service Product contract end date, supplier, reseller, and internal-resource tracking
- Five-level Service Product maturity assessment from Initial through Optimising
- Status-aware maturity: implemented and onboarding products use their assessed level; roadmap products are fixed at Level 1
- Persistent light and dark appearance modes, available from the header and sidebar
- Optional locally stored organisation branding shown across every assessment section and in the on-screen/downloaded PDF report header
- Light, dark, desktop, tablet, and mobile layouts

Assessment data remains in the browser's local storage. Clearing browser site data removes saved changes and restores the workbook values on the next load.

## Excel round trip

Choose **Export Excel** to download a workbook containing `Assessment Responses` and `Service Products`. Edit the input columns using the supplied dropdowns—including Service Product status and maturity level—save the file as `.xlsx`, then choose **Import Excel**. Safeguard IDs, maturity descriptions, and mapped reference columns are treated as read-only values; invalid IDs or dropdown values are ignored during import.
