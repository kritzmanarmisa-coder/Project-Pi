# PROJECT: Pi

A browser-based club treasury app for the Mathematics Department. It handles individual and group payments, cash-out vouchers and annual T-shirt orders. Amounts are in Philippine pesos. Financial Report is a placeholder.

## Run locally

Open **index.html** in a browser or use **Start-Pi.bat** on Windows. Keep all files together. No build, package installation or server is required.

## Publish with GitHub Pages

1. Extract the ZIP and upload its contents to the top level of a GitHub repository. Keep index.html at the root alongside styles.css, app.js and templates.js.
2. Commit the files to main. Under Settings → Pages, choose Deploy from a branch, select main and /(root), then save.
3. Open the published Pages URL. The repository view shows this README.

## Data privacy

A public repository exposes the department and treasurer names in the source. Records stay in browser local storage. Never commit backups, receipts or spreadsheets. Use a dedicated, trusted origin for real records. Other sites on the same hostname can share browser storage, including other GitHub Pages projects under the same account. There is no login.

Before moving from a local file to Pages, export your data from the original app. Restore the JSON file in the new location only after checking for existing data. Restore replaces the whole database. Devices do not synchronize. Use the extracted local version for offline access.

## User guide



1. Extract the ZIP to a permanent folder. On Windows double-click Start-Pi.bat
   or open index.html in Edge or Chrome. The HTML contains the entire app
   and source. No server, login, installation or internet is required.
2. On mobile, extract and open index.html with a browser that permits
   local JavaScript and persistent storage. File viewers and some mobile
   browsers (especially iOS previews) may block these features.
3. Test before live use. In Menu > Backup & restore, export the empty database.
   Enroll two test members, reload to verify persistence, try both group
   modes, print a sample, download Excel, then restore the empty backup
   BEFORE entering real records. Transactions are final once confirmed.
4. Keep the same browser profile and file path. Never use private mode.
   Data lives in browser local storage, not inside the HTML or ZIP.
   Back up after each session and before changing devices, clearing history
   or moving files. Storage is limited. The app warns if a write fails.
   Backups contain readable personal information. Store them privately.
   Use one device at a time. Transfer the latest JSON manually and restore
   before continuing elsewhere. Restore replaces everything, without merging.
5. Receive > Group Payment uses enrolled members. Shared means the same
   amount PER PERSON. Per member allows different amounts and purposes.
   One source and date apply per batch. Switch between consolidated and
   individual previews. Separate Excel receipts download together in a ZIP.
   History filters apply to transactions, including whole matching groups.
6. Manage T-shirts > select year. Prices, requests, expenses and summaries
   stay separate from general funds. Open an order for follow-up payments
   and release. Payment dates may extend into the next calendar year and
   stay credited to the order year. Reprints show current order status.
   Summary counts all requested shirts as sales. Expenses are treated as
   costs. In detailed exports, Sale and Collected are separate measures.
   The Financial Report menu entry is reserved for future requirements.
7. Windows USB printing uses the browser print dialog. Install the matching
   printer driver, connect USB and verify the Windows test page first.
   Choose PT-210 in print preview, matching 57/58 mm roll form, margins none,
   headers/footers off and 100% scale. Use a long enough driver page length.
   The PT-210 preset uses 48 mm content. For another printer accepting
   67 mm paper, choose Paper size > 67 mm (62 mm content). Check preview.
   For short bond paper use Excel > Print on Letter (8.5 x 11 inches).
