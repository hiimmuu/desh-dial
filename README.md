# Desh Dial

A map directory of public office contacts in Bangladesh. The site is plain HTML, CSS and JavaScript with no build step.

## Put it online
1. In `site/index.html`, change `og:image` to the full address, such as `https://your-domain/og.jpg`, so shared links show the picture.
2. In `site/content.js`, put your name in `SITE.owner`, Bangla then English. It appears in the footer after ©. `SITE.link` is an optional https address for it. Keep the map credits line: the boundary data licence (CC BY 4.0) asks for it.
3. Upload everything in `site/` to the root of any web host with HTTPS (Netlify, Cloudflare Pages, cPanel). HTTPS is needed for "Find my district" and offline use.

To try it locally, run `npm start`.

There is no report inbox to look after. "Number not working?" on a profile shows the visitor the next office, a hotline and the official page; nothing is sent.

## What is where
- `content.js`: hand-kept numbers, culture notes, sources, settings. `districts.js`, `upazilas.js`, `unions.js`: places and their numbers.
- `hospitals.js`: hospitals, relief officers and disaster control rooms.
- `style.css`: both looks. Day is `[data-mode=day]`, night is `[data-mode=night]`.
- `landmarks.js`, `icons.js`: drawings. `LM_OF` in `landmarks.js` says which district shows which landmark.
- `img/`: world map, raised Bangladesh, night relief and dust. `basemap.js`: outlines.
- `sw.js`: offline copy. Raise `V` when you change an image or font.

## Disaster mode
In `site/content.js`, set `ALERT` to `on:true`, write the Bangla and English title and note, and list the affected district ids. A red bar appears on every page, those districts glow on the map, and `#alert` lists their relief officer, DC, fire and hospital numbers. Set `on:false` when it is over. Open `#alert-demo` to see a labelled sample.

## Seasons and weather
The season comes from the Bangla calendar used in Bangladesh since 2019, so it works offline and never needs setting. Live weather from Open-Meteo then adds rain, fog or cloud for the open district, or Dhaka. If it can't be reached, the season alone is shown.

- Open-Meteo's free service is only for sites **without ads or subscriptions**. If you add either, set `weather:false` in `SITE` in `site/content.js`, or buy their plan. The seasons still work.
- Keep the Open-Meteo credit in the footer. Its licence (CC BY 4.0) asks for it.
- It sends the district's centre point, never the visitor's own location. Like any website, Open-Meteo sees the visitor's IP address.
- It is decoration, not a weather warning.

## Voice search and share cards
Voice uses the browser's own speech recognition (Chrome, Edge, Safari; not Firefox) and needs HTTPS and microphone permission. The browser may send the sound to its maker's servers to turn it into text. Share cards are drawn in the visitor's browser.

## Automatic updates
    npm test
    CONTACT_EMAIL=you@example.com npm run sync

The sync reads the district portals (DC number, name, batch, photo address), Police Headquarters (SP) and the division portals (UNO), then rewrites `site/live.js`. The page prefers those values over the built-in ones.

- A number that can't be read keeps its last known value.
- If over 30% of one list changes at once, that list is held and the run exits with code 2, so a broken page can't publish wrong numbers.
- 48 DC numbers come from the division lists read on 23 December 2026; 16 still come from the ministry list of 2021. If the first run is held, check the report, then run once with `FORCE=1`.
- The date shown beside a synced number is the day that number itself was last read, not the day the program last ran.
- On GitHub, a held list can be accepted after checking: Actions, Daily contact sync, Run workflow, tick the box.
- Every change is logged in `live.js` under `changes`.
- It uses no outside packages, reads only https pages on .gov.bd, and refuses a page that redirects anywhere else.
- It obeys robots.txt and waits 2 seconds between pages.

Run it daily with cron on your server:

    17 3 * * * cd /path/to/desh-dial && npm run sync

or use `.github/workflows/sync.yml`. Some .gov.bd sites may refuse foreign servers, so a server in Bangladesh is the safer choice.

**Before relying on it:** the parsers are tested on sample tables, not yet on the live portals. Run it once and read the printed report. Photos load from the government sites; check their reuse terms before launch.

Not covered by the sync: hospitals, relief officers, thana OCs, fire stations, civil surgeons, city corporations. Edit `site/content.js` and `site/districts.js` for those.

## Security
- `site/_headers` holds the security headers for Cloudflare Pages and Netlify. On another host, set the same headers there.
- If you edit the small inline script in `index.html`, the `sha256-` value in `_headers` must be updated or the browser will block it.
- Turn on two-step sign-in for GitHub and Cloudflare. Whoever gets into those accounts can change every number.
- The page has no accounts, cookies, tracking or server. The only outside service it calls by itself is Open-Meteo, for weather. Officials' photos load from government sites. Saved lists and notes stay in the visitor's browser, unencrypted, and can be deleted from the footer.

## Credits
Boundaries: geoBoundaries (CC BY 4.0), underlying BBS/OCHA. Rivers, roads and neighbouring land: Natural Earth (public domain). World imagery: NASA Blue Marble. The terrain texture is illustrative. Fonts: Anek Bangla and Noto Sans Bengali (SIL OFL). Place names: nuhil/bangladesh-geocode (MIT). Contact sources are listed in `site/content.js`.
