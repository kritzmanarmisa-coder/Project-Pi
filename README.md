# PROJECT: Pi

A browser-based club treasury app for the Mathematics Department. It handles individual and group payments, cash-out vouchers and annual T-shirt orders. Amounts are in Philippine pesos. Financial Report is hidden until it is configured.

## Run locally

Open **index.html** in a browser or use **Start-Pi.bat** on Windows. Keep all files together. No build, package installation or server is required.

## Publish with GitHub Pages

1. Extract the ZIP and upload its contents to the top level of a GitHub repository. Keep index.html at the root alongside styles.css, equations.svg, interface.js, statement.js, batches.js, app.js, exports.js and templates.js.
2. Commit the files to main. Under Settings → Pages, choose Deploy from a branch, select main and /(root), then save.
3. Open the published Pages URL. The repository view shows this README.

## Data privacy

A public repository exposes the department and treasurer names in the source. Records stay in browser local storage. Never commit backups, receipts or spreadsheets. Use a dedicated, trusted origin for real records. Other sites on the same hostname can share browser storage, including other GitHub Pages projects under the same account. There is no login.

Before moving from a local file to Pages, export your data from the original app. Restore the JSON file in the new location only after checking for existing data. Restore replaces the whole database. Devices do not synchronize. Use the extracted local version for offline access.

## User guide



1. Extract the ZIP to a permanent folder. On Windows double-click Start-Pi.bat
   or open index.html in Edge or Chrome. Keep all extracted files together. No server, login, installation or internet is required.
2. On mobile, extract and open index.html with a browser that permits
   local JavaScript and persistent storage. File viewers and some mobile
   browsers (especially iOS previews) may block these features.
3. Test before live use. In ☰ > Settings > Backup & restore, export the empty database.
   Enroll two test members, reload to verify persistence, try both group
   receipt layouts, print a sample, download a PDF, then restore the empty backup
   BEFORE entering real records. Use a separate test profile to avoid reserving real reference numbers.
4. Keep the same browser profile and file path. Never use private mode.
   Data lives in browser local storage, not inside the HTML or ZIP.
   Back up after each session and before changing devices, clearing history
   or moving files. Storage is limited. The app warns if a write fails.
   Backups contain readable personal information. Store them privately.
   Use one device at a time. Transfer the latest JSON manually and restore
   before continuing elsewhere. Restore replaces everything, without merging.
5. Receive > Group Payment uses enrolled members. One amount and
   purpose apply to each selected teacher.
   One source and date apply per batch. Switch between consolidated and
   individual previews. Separate receipts download as pages of one PDF.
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
   Choose PT-210 in print preview, matching 57 mm roll form, margins none,
   headers/footers off and 100% scale. Use a long enough driver page length.
   The PT-210 preset uses 48 mm content. For another printer accepting
   67 mm paper, choose Paper size > 67 mm (62 mm content). Check preview.
   For short bond paper use Excel > Print on Letter (8.5 x 11 inches).

## Receipt update

- Back up before replacing files. Reuse the same browser, address and port to access existing records. If you move the app, restore the backup on the new, empty installation.
- New references follow PI-YYYY-00001, based on the selected date. General payments, cash-outs and follow-up payments share the annual sequence in this browser. Separate group copies share the batch reference and show a member number. Further shirt payments receive their own references. Existing references remain valid. Independent devices and older backups can reuse numbers.
- Use the menu to enroll members. For custom purposes choose Others. After confirming a transaction, select Print Receipt. Reopen a transaction from history to reprint.
- Use a 57 × 40 mm thermal roll with the PT-210. Set the driver to continuous receipt paper, 100% scale, no margins or headers. The 48 mm text area allows for the printer's printable width. Receipt length follows the content. For a dry run use Print Receipt and cancel the dialog.

## Version 3 · Thermal receipts and custom sizes

- Select the year under Manage T-shirts. On Request a Shirt select Batch 01–99. A new order uses PI-YYYY-BB-NNN. New batches start at 001 and end at 999. Existing four- and five-digit references remain unchanged and count toward the sequence. The batch only affects the order reference. Prices, expenses and summaries remain annual.
- Under Others click Add custom size once per additional size and enter its label and quantity. The summary groups these under Others and lists a breakdown. Earlier unlabeled Others entries stay in the total.
- Receipt previews and thermal prints use centered references, MM-DD-YYYY and 24-hour time. Shirt reprints reflect all payments recorded against the original order. The release date and recipient lines are for handwriting. Record release separately in the app.
- Use Transaction history to reprint existing receipts without recording a new payment.

## Version 3.4 · Transactions and exports

- Back up first and update the complete folder, including exports.js, interface.js and equations.svg. Keep your original browser profile and address. Reload the page after upgrading.
- The home dashboard and Transaction history cover general transactions only. Green indicates a payment and peach indicates cash-out. Download PDF produces a US Letter receipt. The thermal Print Receipt action is unchanged.
- Manage T-shirts shows the five latest entries by save order for the selected year. Use View All Transactions or search to see older records. Filters and filtered Excel exports apply to the whole year. Mint rows are requests and peach rows are cash-outs. The badge shows the payment or release status.
- Use the red trash icon to remove a record. Review the reference carefully. Deleting a group removes every member in the transaction. Deleting a shirt order removes its payment history. There is no undo. The sequence stays reserved in this installation and its new backups.
- In Manage T-shirts → Summary, Detailed records downloads the five-sheet Letter workbook with six pie charts. Chart source figures appear to the right of the printable financial summary and on Size Distribution. Charts with no positive values have no slices. Sales and payment history represent different measures and should not be added together.


## Version 3.5

- Export a backup in your previous version before updating. Replace the full project folder contents, then reopen the same address in the same browser profile. Press Ctrl + F5 to reload cached files on Windows.
- Open ☰ at top left. Profile edits are local and do not change the dashboard greeting or receipts. Members manages teachers by full name and grade (7–12). Settings contains the theme, printer paper size and backup controls. Logout is disabled because this version has no login.
- Select View all on the homepage to access general transaction history. On deeper pages, Go Back to Home appears beside Back unless a home action already exists.
- In Group Payment, filtering keeps existing selections. Select all and Deselect all affect only visible teachers. Clear filters before deselecting everyone. Confirm the names and total before saving. Older group records retain their original individual amounts.
- Shirt requests keep their mint background. Look for a green Fully paid, yellow Partial payment or purple Released badge. Cash-outs stay peach.
- In-app prompts use centered dialogs. Printing and selecting files still use your device's own windows.

## Version 3.8 · Group payments

- Enter the payer's name manually. The payer counts toward the total only when also checked as a teacher.
- Teachers are grouped by grade and sorted alphabetically within it. Check a heading to select the whole grade, including teachers hidden by search. Uncheck to clear that grade alone. A dash means partial selection. Green indicates full selection. Select All and Deselect All apply to visible names. Edit grade assignments under Members.
- The PDF shows Year Level alongside each teacher, ordered from Grade 7 to Grade 12 and alphabetically by full name within each grade. Individual PDFs use the same ordering. The thermal roster stays names only. Reprints use the grade recorded at payment time.
- Check the selected count and total before saving. The consolidated receipt shows the payer, the per-teacher amount, a numbered list of names and the combined total. Individual copies retain the payer and list one teacher with that teacher’s amount. Both modes support thermal printing and Letter PDFs.
- Recent transactions display the payer and group size. Search by payer or teacher name. Older payments without a stored payer keep their original receipts.

## Version 3.9 · Financial statement

1. Back up your data. Update the full folder including statement.js, then open the same site in the same browser profile.
2. In ☰ → Settings → Financial statement, enter the cash held immediately before your earliest transaction and save. The default is zero. This amount is saved with your backup and does not count as a collection.
3. From the homepage, choose View all → Download Financial Statement · Excel. Clear all filters for the full balance. A search or filter starts at zero and calculates only the selected activity. Empty results have no statement.
4. The workbook lists each receipt once, oldest first, including a single row for each group collection. It excludes Manage T-shirts. A new year's starting balance links to the prior ending balance in the full history. After corrections or deletions, download a fresh workbook to reflect the change.
5. Print in portrait on Letter paper. The first three rows repeat on subsequent pages. Cash values, inflow totals and outflow totals recalculate from the amount columns in Excel.

## Version 4.0 · T-shirt records by batch

1. Back up the existing installation and replace all the files, including batches.js. Keep the same browser profile and address.
2. Open Manage T-shirts, select the year and choose Download filtered Excel. Clear search and filters for the complete year. The workbook includes all matching records, even when only five are visible.
3. Each matching batch has its own worksheet. Unassigned holds older requests with no recorded batch. Cash-out Records lists matching expenses separately. Summary → Detailed records remains the original chart workbook.
4. Named custom sizes have their own columns. Others holds legacy quantities with no recorded size label. Amount Paid includes all installments, and Payment Date (Initial) is the first positive payment. The Yes/No dropdown initially follows Remaining Balance. Choosing a value manually replaces the formula in that cell only.
5. Received By is blank for manual completion. Spreadsheet edits do not update app data. Worksheets use landscape Letter paper, one page wide, with repeated headings.

## Version 4.1 · T-shirt receipt PDFs

- After saving an order or T-shirt cash-out, select Download PDF. Reopen any saved record under its year to download another copy. Files use the receipt reference and portrait Letter paper.
- The receipt reflects current payments and release status. Green means ready to release, yellow means a balance remains, and purple means already released. The fund year follows the saved record.
- Print Receipt continues to use the thermal layout. Download filtered Excel and Summary still produce Excel workbooks.
