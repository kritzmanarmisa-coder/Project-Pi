# PROJECT: Pi 5.2

**Updating your live site?** Follow [UPDATE.md](UPDATE.md). Existing installations do not need the initial database setup again.
Treasury records for the Mathematics Department. Start with **[SETUP.md](SETUP.md)**. Export your current JSON backup before switching versions.

The site runs from `docs/` with no build step. It needs an internet connection, a dedicated Supabase project, Google OAuth and the supplied SQL schema. The site retains the public Supabase browser configuration from the supplied project. Keep this repository private.

## Daily use

- Choose **Log in** and select the approved Google account. Your login is restored on this browser for up to 24 hours after the last interaction, subject to valid Supabase credentials. Use **☰ → Logout** before leaving a device. This signs out of the app on this device. Google may still remember your account.
- **Receive** records individual and group payments. **Cash-out** records expenses. Open **View all** for history and portrait Excel statements. Set initial cash on hand in Settings.
- **☰ → Manage HA/DA** lists Hospital Aids, Death Aids and a separate Summary. See [UPDATE.md](UPDATE.md) for collection entry and exports.
- **Manage T-shirts** keeps separate annual orders, installment payments, releases and expenses. Download filtered Excel for batch worksheets or use Summary for charts and detailed records.
- Open a saved transaction for a PDF or thermal receipt. For the PT-210 use 57 × 40 mm, continuous roll, 100% scale, no margins or browser headers and footers.
- Google supplies the profile name, photo when available, and email. Edit position and department in Profile. Receipt signatories remain the same as in version 4.1.
- **Settings → Export backup** downloads a private JSON copy. Keep backups and reports out of GitHub. Restore replaces the cloud ledger, including members and settings.

## How saves work

One private PostgreSQL JSONB ledger holds the treasurer's records. Each save sends the entire ledger and its revision. This approach suits a small club. The server locks the row, rejects stale revisions, assigns receipt references and records each change in a separate activity table. Deleting a transaction does not reset the counter. Shirt order sequences run from 001 through 999 per year and batch. General references use five digits per year.

The app checks for changes every 15 seconds while visible and when you return to the tab. The dashboard refreshes automatically. On other pages, choose Refresh to discard unsaved entries and load changes. If a save cannot be confirmed, refresh and check history before retrying. No offline changes are queued. A browser reload discards any unsaved form.
