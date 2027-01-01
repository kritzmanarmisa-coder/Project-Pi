# Set up PROJECT: Pi

## 1. Protect the original records

Open the old app at its original address in the browser profile you used for records. Choose **☰ → Settings → Export backup**. Save the JSON somewhere private. Keep the original app and backup until you have verified the migration. This update does not read, upload or erase the old browser storage automatically.

Use a dedicated Supabase project and an approved school account. Confirm that your department permits cloud storage of these records before uploading real names or financial data.

## 2. Decide where to run the app

Start locally with **http://127.0.0.1:5500/**. Use that exact address throughout setup. You can use the cloud database from this local site without making your GitHub repository public.

For GitHub Pages, choose a private repository name, for example **project-pi**. The usual project URL is **https://USERNAME.github.io/project-pi/**. Replace USERNAME and project-pi throughout with the actual owner and repository, preserving capitalization and the trailing slash.

[GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) depends on your plan. Private repositories need Pro, Team or Enterprise. The published site can still be public. Anyone with the URL could see the sign-in page and browser code. The database checks access independently. Keep unrelated or untrusted sites off the same origin. Use an approved, dedicated HTTPS host for sensitive use. Read [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before deploying. This app records transactions and does not process payments or collect card details.

## 3. Create the database

1. Sign in at [Supabase](https://supabase.com/dashboard). Choose **New project**, select the organization and an appropriate region, generate a strong database password and store it privately.
2. Once the project is ready, open **SQL Editor → New query**. Paste the entire root file **schema.sql** and run it as the project administrator. Check for success. Do this in a new project, away from any existing app.
3. In **Authentication → URL Configuration**, set the Site URL to your local URL for now. Add the exact local and, if used, hosted addresses to Redirect URLs. Change the Site URL to the final HTTPS address when deployed. Avoid wildcards. If you use a URL ending in /index.html, add that exact URL too.
4. Under **Authentication → Sign In / Providers**, disable email/password, anonymous access and any other sign-in providers. Leave new user sign-ups enabled for the first Google sign-in.
5. In **Authentication → Hooks**, enable the **Before User Created** Postgres hook, selecting **public.pi_before_user_created**. This blocks unrelated accounts from registering. The SQL also checks the authenticated session and verified Google identity on every ledger request. The allowed address is **kritzman.armisa@deped.gov.ph**.
6. Find the Google provider in Supabase Authentication. Copy its callback URL for the next step.

## 4. Connect Google

1. Open [Google Cloud Console](https://console.cloud.google.com/). Create or select a project and open **Google Auth Platform**. Complete Branding with the app name, support address and developer contact.
2. Choose Internal only if the account belongs to the same eligible Workspace organization. Otherwise choose External and, when testing, add **kritzman.armisa@deped.gov.ph** as a test user. Use only basic openid, email and profile scopes. A school administrator may need to approve the app.
3. Under **Clients**, create an OAuth client of type **Web application**. Add JavaScript origins **http://127.0.0.1:5500** and, if deployed, **https://USERNAME.github.io**. Origins have no repository path.
4. For **Authorized redirect URIs**, paste the exact Supabase callback, typically **https://PROJECT_REF.supabase.co/auth/v1/callback**. This is where Google sends the result. Supabase then redirects to your site using the allowlist in step 3.
5. In Supabase, enable the Google provider and enter the Google client ID and client secret. Save. Leave nonce checks enabled. Keep the secret out of the repository and browser files.

See [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) and [redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls).

## 5. Configure and run locally

1. Find the project URL and **publishable** key in the Supabase project Connect dialog or Settings → API Keys. Use a key starting with **sb_publishable_**. Leave the Data API enabled for the public schema. Never expose pi_private.
2. In VS Code, edit **docs/config.js**. Replace the example URL with the project URL without a trailing slash and replace the key placeholder with the publishable key. Keep the quotes. Save. The root .env.example is a reference only. Never paste a secret key, service_role key, Google secret or database password here.
3. On Windows with Python 3 installed, run **Start-Pi.bat** and leave the window open. Alternatively open just the **docs** folder in VS Code and run Live Server on port 5500. Visit **http://127.0.0.1:5500/**. Opening the HTML file directly will not complete OAuth.
4. Look for only the title and Log in button. Sign in with the authorized Google account. Check your greeting and Profile. Log out through ☰, confirm, and sign in again. Reloading within 24 hours of activity should restore the session. Google decides whether to ask for a password.
5. After the first successful sign-in, disable new user sign-ups in Supabase and test signing in again with the existing account. Keep Google enabled. Do not delete that Auth user.

## 6. Bring your records over once

1. On the original device, sign in to the new app. Before adding transactions, open **☰ → Settings → Restore from backup** and select the trusted JSON exported from version 4.1.
2. Review the counts before confirming. Restore replaces the cloud records for every device. It does not merge them. The old uploaded profile photo and name are superseded by Google. Previous reference numbers are retained.
3. Verify members, totals, opening balance, shirt batches, unpaid orders, and one PDF. Sign in on a second device and verify the same records without importing again. Keep your old backup and export a fresh one. The downloads are unencrypted.
4. For practice with fictitious transactions, use a separate test project. Deleting a test receipt does not reclaim its number.

## 7. Optional GitHub Pages deployment

Extract the ZIP and commit its contents with **docs** directly under the repository root. Keep the repository private. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/docs**, then save. Enable HTTPS. Only the docs folder belongs in the published site. Keep SQL, setup files, backups and any credentials outside that folder. Check the actual published URL against the Supabase allowlist and Google origin. Open the site from a second device and sign in.

## Troubleshooting and audit

- **redirect_uri_mismatch** usually means Google needs the exact Supabase callback. Returning to the wrong site usually means the Supabase redirect allowlist needs the full app path.
- **Access denied** means you should check the account, Google provider, hook, schema and school sign-in policy. Keep the access checks enabled.
- **Refresh required** means the browser could not confirm a save or another device changed the records. Note any unsaved input, refresh and check history.
- For the last 100 successful changes, run this in the Supabase SQL Editor as administrator. Login activity is separate in Supabase Auth logs.

```sql
select created_at, revision, action, reference
from pi_private.activity
order by revision desc
limit 100;
```
