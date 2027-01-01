# PROJECT: Pi 5.1 · Mobile printing and downloads

## Update GitHub Pages

1. Keep the working GitHub repository and its existing Pages settings. This release contains your original public Supabase configuration. There is no database migration or OAuth change.
2. Extract the release. Find the directory in your repository containing the live index.html. If Pages uses /docs, copy the contents of the release's docs folder into the existing docs folder. If Pages uses the repository root, copy those contents directly to the root. Do not nest a second docs folder.
3. Commit and push the changed files together. They are index.html, app.js, interface.js, auth.js, styles.css and the new mobile.js. No backup, database credentials, Git history or SQL scripts need to be published. Leave any newer config.js on the live site in place.
4. Wait for the GitHub Pages deployment to finish. Close the old tab, reopen the same HTTPS address, and log in. Check ☰ → Settings → Printer for Mobile printing. If missing, refresh or try a new private tab. Do not erase data or restore backups to install this release.

## Test first without using real receipts

Power on the PT-210 and load the 57 × 40 mm roll. Select 57 mm in Settings. The PT-210 thermal output is 384 dots wide. Try **Test Print**. It does not save a transaction or use a reference number. The sample should show a title, numbers and two horizontal rules. Only share real records with an app your department trusts.

### iPhone / Safari

Safari cannot directly control a Bluetooth printer through Web Bluetooth. The system Print feature expects an AirPrint printer. Bluetooth pairing alone does not provide AirPrint.

1. Use an iPhone printing app that accepts PNG images and supports your specific Bluetooth printer. One option to evaluate for BLE versions is [Print Buy Set](https://apps.apple.com/ph/app/print-buy-set/id6827995632). It has in-app purchases. Compatibility with your particular unit is unverified. Check that the app detects the printer before buying anything.
2. Connect to the printer in that app, selecting 58 mm if the app lists standard printer widths. Keep PROJECT: Pi on 57 mm.
3. Tap **Test Print** in PROJECT: Pi. Choose the printer app in the iOS share sheet, then confirm in that app. If it is missing, check More, or use Save to Device and import the PNG from Files. The image can also be saved from the preview.
4. Once this works, use the existing **Print Receipt** button. Apple may require choosing the app for each print. Connect, status and disconnect are handled in the printing app. No Bluetooth status is inferred from phone pairing.

### Android / Chrome

1. Enable Bluetooth and allow nearby-device access when requested. Open the HTTPS site in Chrome. Use Automatic in Settings. Choose Connect Bluetooth and select only your own printer. Then try Test Print. In Automatic mode, Print Receipt can also prompt for a printer on first use.
2. A connected device is reused while this page stays open. Disconnect releases the browser connection. Reloading, logging out or closing the page requires reconnecting. Keep the page in front during transfer. A completed transfer confirms bytes sent, not paper output.
3. Direct printing requires a compatible BLE ESC/POS interface. The app tries known serial profiles including ISSC and 18F0/2AF1. Classic-only Bluetooth printers need a native printing app. If the device is missing, wake it, close other apps holding the connection and retry. If needed, choose Share to printer app and use a compatible image printer app instead.
4. After an interrupted transfer, check for a partial print and restart the printer before retrying. There is no automatic reprint.

### Laptop and file downloads

Automatic mode retains desktop system printing and downloads. Mobile print preferences are per browser. Paper size still follows the original synced setting. System print is available for a printer already recognized by the operating system.

- Select the original PDF, Excel or Export backup action. The centered dialog offers Save to Device, preview where available, sharing when the browser accepts the file, and Cancel.
- On iPhone try Share File → Save to Files. Pick a folder and tap Save. If Safari opens a preview instead, use its Share button. On Android check Files → Downloads. If file sharing is unavailable, save first and share from Files.
- PDF preview opens a new tab. Excel previews show up to 60 rows per sheet. Open the original XLSX in Excel for full charts, formulas and print layout. Backups are unencrypted JSON. Keep these private.
- If a tablet requests a desktop site and downloads start immediately, set File actions on this device to Always show dialog. Select Share to printer app if mobile printing is also misdetected.
- For very long grouped receipts use the consolidated version or the PDF if the thermal image exceeds the phone's limits.

## Verification

Mobile viewport tests in Chromium and WebKit used sample records, simulated native sharing and a simulated BLE printer. Tests covered five receipt flows, PNG handoff, PDF and Excel downloads, JSON backup, cancellation and unavailable sharing. Desktop regression tests used simulated sign-in and local PostgreSQL. No live financial records were changed. A physical printer test is still necessary.
