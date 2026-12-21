# Chara AI Website — Deployment Checklist

## Build and publish

- Run `npm install`, then `npm run build`.
- Publish the **contents** of `dist/` to the root of a static HTTPS website. Keep file names and relative paths intact.
- Confirm these files are reachable from the published site root:
  - `index.html`, `about.html`, `privacy.html`, `terms.html`
  - `app-ads.txt`, `robots.txt`, `site.webmanifest`
  - `assets/` (including the screenshot WebP files `screen-beranda.webp`, `screen-obrolan.webp`, and `screen-reward.webp`, plus `logo-chara-ai.png`, `og-card.png`, and any referenced assets)
- Check the four pages and the files above over HTTPS. Confirm the browser console and network panel show no missing local assets.
- Confirm `robots.txt` allows crawling and does not block `/app-ads.txt`.

## After the app is published on Google Play

- Keep download destinations in `src/scripts/links.js`. The website reads `githubReleasesApkUrl` for official APK buttons and the desktop QR, `apkpureUrl` for APKPure, and `googlePlayUrl` for the Play Store status. Keep Google Play empty until its destination is confirmed; do not publish guessed URLs. Verify the QR points to the active GitHub Releases APK after changing its URL.
- Add the official support channel to `src/scripts/i18n.js` (`footer_support`, `legal_footer_support`, `privacy_s6_body`, and `terms_s6_body`) in both languages. Update the privacy and terms pages, then rebuild and republish. Do not use an address until it is confirmed as an official support channel.
- In Google Play Console, open the app’s **App content** declarations and enter the public HTTPS URL for `privacy.html` in the Privacy policy field. Review and submit the Data Safety declaration so it matches the released app and every SDK actually included. Google requires the listing disclosure to match the app’s real data handling. [Play Console policy guidance](https://support.google.com/googleplay/android-developer/answer/9859455)
- Add the real developer website to the Google Play store listing’s support/contact details. AdMob uses that listed website to locate the root-level `app-ads.txt` file. [AdMob `app-ads.txt` setup](https://support.google.com/admob/answer/9363762)
- After the website domain is set, verify the published file at `https://<domain>/app-ads.txt`. In AdMob, open **Apps → app-ads.txt**, check the URL and wait for the crawler to find and verify it. If the store domain, file, or publisher line changes, correct the source file, rebuild, republish, and request another verification check. [AdMob status and verification](https://support.google.com/admob/answer/9788846)
- When the real production domain is known, update the Open Graph and Twitter image values to the site’s absolute HTTPS image URL if required by the social platform being tested. The repository intentionally uses relative paths until then.

## Final release check

- Rebuild after any post-launch URL or contact edits.
- Recheck `privacy.html`, `terms.html`, `about.html`, language switching, mobile navigation, and the real Google Play, APKPure, and GitHub Releases URLs on desktop and mobile.
- Confirm `app-ads.txt` is served as plain text and matches the publisher snippet shown in the AdMob account.

## Website implementation history

- Refer to [PHASE 01-18 plan 1.md](<PHASE 01-18 plan 1.md>) for the consolidated website phase history, current mobile download behavior, and recorded validation.
