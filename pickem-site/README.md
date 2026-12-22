# Pickem

A private college football pick'em site for friends. It runs on one free Cloudflare account: the website, the database, the photos and the sign-in are all in there.

## Changing the site later
Replace a file in this repository and Cloudflare puts the new version online by itself in about a minute. Your league data is not in here, so changing files never touches picks or scores.

## What it does by itself
- Checks ESPN every 30 seconds during games for scores and the clock.
- Mondays during the season, finds next week's 10 biggest games. If you don't choose by Tuesday at 6pm Central, they go up.
- Sets up Army-Navy and each playoff round: 12 teams for 2026, 24 teams from 2027.
- Sets up and scores each league's side games, if they're on.
- Keeps kickoff times, TV channels and spreads current until kickoff.

## Backups
**Commish**, then **Site**, then **Backup**. Keep the file private, because it has everyone's data. If you ever have to start over, that file works on the "Set up Pickem" screen.
