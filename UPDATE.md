# PROJECT: Pi 5.2 • Update an existing installation

1. In the working site use **Settings → Export backup**. Keep the JSON file private, outside GitHub.
2. Extract this release. Keep the existing repository, Pages settings, live URL, Google client and Supabase project. Do not run schema.sql again. The new fields use the existing ledger and are included in new backups.
3. In the GitHub folder containing the live index.html, replace **index.html, app.js, auth.js, interface.js, mobile.js, styles.css and supabase.js** with the copies from docs. Add **aids.js** in the same folder. Leave config.js in place. Commit and push all eight files together. For Pages configured to use /docs, open the existing docs folder first. Avoid nesting another docs folder.
4. Wait for deployment. Close older tabs on all devices and reopen your existing URL. Log in once. Confirm **Manage HA/DA** appears in the upper-left menu. No records need to be imported or restored.

## Printing and sign-in

- Keep the current third-party printer app. On iPhone, Print Receipt still sends a receipt image through Share. The website releases its dialog before switching apps. Return to the receipt and choose New Transaction. If the browser discards the page, reopening the same tab can retrieve the last saved receipt by reference. Unsaved form contents are not restored. Check history before re-entering a payment.
- You can test the switch with **Settings → Printer → Test Print** without creating a transaction.
- Each browser keeps its own Supabase session in local storage. Touch, clicks, keyboard input and wheel scrolling reset the 24-hour window. Background polling and token refresh do not. Logout clears the session in that browser, including other tabs on the same site. Browser storage restrictions, clearing site data or server-side revocation can require an earlier login. Internet is required to load records.
- The idle rule is enforced by the web app. Browser storage is shared by sites on the same origin, including projects under the same GitHub Pages hostname. Use trusted devices and trusted sites only on this origin. Log out before lending your device.

## Recording a collection

1. In **Receive**, use Individual Payment or Group Payment. Enter the actual payment, or the actual amount per selected teacher.
2. Select **Hospital Aid** or **Death Aid**. Choose New collection, enter its number, recipient and expected contribution per teacher. The description is generated automatically. For further payments select the existing collection. The same number and recipient in the same aid category identify one collection across dates. Use distinct identifiers when starting new collections.
3. Use enrolled teacher names. For group payments each selected teacher receives credit. The payer gets credit only if selected. Current teacher IDs follow later edits to a teacher's name or grade. Earlier records are matched by name and, if needed, grade. Avoid duplicate names in the same grade.
4. In **☰ → Manage HA/DA**, select Hospital Aids or Death Aids and a collection. Select all dates, a specific date or an inclusive range. Only payments in the chosen dates are added. **Save amount** stores the expected contribution for an older collection or updates a target. This does not change amounts received.
5. Download Excel for the complete enrolled roster. The aid column is the expected contribution. TOTAL is actual money received. The PAID? column uses formula-driven checkbox marks. If you adjust the target in E3 in Excel, the paid marks recalculate. Workbook edits do not change the database.
6. **Summary** shows both categories and the combined amount, including unmatched payments. Unmatched or ambiguous names are flagged on the list page and never credited to an arbitrary teacher. Earlier free-text descriptions appear as their own choices. Blank descriptions are grouped under No description. The app cannot infer missing recipients.
7. The lists and Summary read the existing receipts. No additional payment is recorded. Deleting a receipt removes its contribution. Cash-outs and shirt records are excluded.
