# Pickem

A private college football pick'em site for friends. It runs on one free Cloudflare account: the website, the database, the photos and the sign-in are all in there.

## Changing the site later
Replace a file in this repository and Cloudflare puts the new version online by itself in about a minute. Your league data is not in here, so changing files never touches picks or scores.

## What it does by itself
- Checks ESPN every 30 seconds during games for scores and the clock.
- Mondays during the season, finds next week's 10 biggest games. If you don't choose by Tuesday at 6pm Central, they go up.
- Sets up Army-Navy and each playoff round.
- Keeps kickoff times, TV channels and spreads current until kickoff.

## Turning on the Google Sheet link (optional)
Pickem signs in to Google as its own "robot" account. It can only open sheets you share with it.

1. Go to console.cloud.google.com with your personal Gmail (school accounts often block this) and create a project called Pickem.
2. Search for "Google Sheets API" at the top and press **Enable**.
3. Search for "Service Accounts", press **Create service account**, name it pickem, and press **Done**. Skip the optional questions.
4. Click the new account, then **Keys**, **Add key**, **Create new key**, **JSON**. A file downloads. Treat it like a password: never post it, email it or upload it here.
5. In Cloudflare, open **pickem**, then **Settings**, then **Variables and Secrets**, then **Add**. Choose type **Secret**, name it `GOOGLE_KEY`, open the downloaded file in a text editor, and paste everything in it as the value. Save and deploy.
6. In Pickem, go to **Commish**, then **Site**, then **Google Sheet**. It shows an address to share your sheet with. Share the sheet with it as an Editor, paste the sheet's link, and press **Turn on**.

Only link a sheet laid out like CFB Pickem 2026. Pickem writes into it.

## Backups
**Commish**, then **Site**, then **Backup**. Keep the file private, because it has everyone's data. If you ever have to start over, that file works on the "Set up Pickem" screen.
