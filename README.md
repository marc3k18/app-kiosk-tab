# App Kiosk Tab

A hand-made, framework-free home screen for a wall-mounted kitchen tablet running [Home Assistant](https://www.home-assistant.io/) in [Fully Kiosk Browser](https://www.fully-kiosk.com/). It replaces a Lovelace dashboard with a single static web page: an illustrated house in a living landscape, with the time in large type, the numbers that matter, and one-tap controls.

The user interface is in **French** (it was built for a household in Québec). Code, comments and documentation are in English. See [Language](#language).

![Status: personal project](https://img.shields.io/badge/status-personal%20project-informational) ![No build step](https://img.shields.io/badge/build-none-success) ![License: MIT](https://img.shields.io/badge/license-MIT-blue)

## Goals

- Readable at a glance from 2 metres away, walking through the kitchen.
- Everyday actions in one tap: alarm mode, lights, music.
- Beautiful: a drawn scenery that follows the real weather, the sun, the moon and the seasons.
- Depend on nothing: no framework, no external library, no build step. HTML, CSS and plain JavaScript (ES5) served as static files.
- The page decides nothing. All logic stays in Home Assistant (template helpers, scripts, automations); the page only displays states and calls services.

## Features

| Area | What it shows |
|---|---|
| Home screen | Time, date, current weather and the next hours, five number squares (indoor temperature, power, today's cost, fridge, glucose), alert cards, upcoming events, alarm mode, media player |
| The house | Each window is a light: it glows when the room is lit, a tap toggles it, sliding the finger up or down dims it. Touch zones are at least 64 px and never overlap (checked by the unit tests) |
| Living scenery | Sky colour from the sun elevation, real moon phase and moonrise, clouds, rain, snow, sleet, fog, lightning, seasonal ground (snow, tulips, mowed lawn, leaves, pumpkins), Christmas lights |
| Category pages | Lights and Heating as an illustrated floor plan seen from above, Security, Media, Cleaning (robot vacuums), Weather (with Environment Canada alerts and radar), Calendar and to-do lists, Glucose |
| Screensaver | `veille.html`, shown by Fully Kiosk when idle: continuous glucose monitor (CGM) reading in very large type, its trend arrow and the last 12 hours, on the same scenery |

## How it works

```
Tablet (Fully Kiosk Browser)
   |  HTTP: loads the static page (index.html, veille.html)
   v
Web server (Apache): static files only, local network only

Tablet
   |  WebSocket: live states and service calls
   v
Home Assistant
```

- The tablet's browser talks to Home Assistant directly through the [WebSocket API](https://developers.home-assistant.io/docs/api/websocket). The web server has no access to Home Assistant.
- Authentication: either a long-lived token of a dedicated **non-admin** Home Assistant user, served as `jeton.js` from outside the repository, or the regular Home Assistant login flow (the refresh token is kept in the tablet's browser storage).
- The page is drawn for 1778 x 1000 and scaled to the screen (`zoom`), so it fits 1600 x 900 class tablets.
- JavaScript files are concatenated into one bundle per page (`bin/bundle.sh`) so the tablet makes a single request.

## Repository layout

| Path | Role |
|---|---|
| `public/index.html` | Home screen |
| `public/veille.html` | Screensaver page (the name is kept because Fully Kiosk points to it) |
| `public/config.js` | Home Assistant entities used by each part of the page. No secrets, no personal data |
| `public/local.example.js` | Template for `local.js`, the per-site settings kept outside the repository |
| `public/ha.js` | Home Assistant link: token, WebSocket, live states, service calls |
| `public/scene.js` | The house and landscape in SVG |
| `public/scenery.js` | Living scenery: sky, weather, seasons, Christmas lights |
| `public/common.js` | Helpers shared by the home screen and the screensaver |
| `public/home.js` | Home screen logic |
| `public/screensaver.js` | Screensaver logic |
| `public/pages.js` | Content of the category pages (tabs and tiles) |
| `public/page.js` | Rendering of the category pages |
| `public/plan-svg.js`, `public/plan-lights.js`, `public/plan-heating.js` | Floor plan drawing, Lights page and Heating page |
| `public/style.css` | All styles |
| `public/bundle-*.js` | Generated bundles. Do not edit, run `bin/bundle.sh` |
| `public/fonts/` | Fraunces and Outfit (SIL Open Font License, files from Fontsource 5.3.0) |
| `bin/test.sh` | Offline checks: syntax, unit tests, bundles up to date |
| `bin/verify.sh` | Checks of the live site after a deployment |
| `bin/version.sh` | Bumps the version everywhere and adds a changelog entry |
| `bin/bundle.sh` | Rebuilds the bundles |
| `tests/unit.js` | Unit tests of the pure functions, run with Node (no browser) |
| `deploy/apache-site.conf.example` | Example Apache virtual host |

`bin/essais.sh` and `bin/verifier.sh` are compatibility names for the author's deployment tool; they call `test.sh` and `verify.sh`.

## Setup

This is a personal project built around one house: the floor plan, the entity ids and the category pages match that house. It is published as a reference you can fork and adapt, not as a ready-made product.

1. **Home Assistant user.** Create a dedicated, non-administrator user for the tablet and a long-lived access token for it.
2. **Web server.** Serve `public/` as a static site on your local network only (see `deploy/apache-site.conf.example`). Do not expose it to the Internet.
3. **Per-site settings.** Copy `public/local.example.js` to the server outside the repository (for example `/etc/kiosk/local.js`), fill in your Home Assistant address, town-level location, calendars and personal entity ids, and serve it as `/local.js` with an `Alias`.
4. **Token (optional).** To skip the login screen, create `/etc/kiosk/jeton.js` containing `window.TABLETTE_JETON = 'your-long-lived-token';` and serve it as `/jeton.js`, readable by the tablet only. Never commit it.
5. **Content-Security-Policy.** Set the CSP header in the web server (not in the HTML, since it names your Home Assistant host). The example virtual host has one.
6. **Entities.** Adapt `public/config.js` and `public/pages.js` to your entity ids, then run `bash bin/bundle.sh`.
7. **Fully Kiosk.** Start URL: the site root. Screensaver URL: `/veille.html`.

## Development

Requirements: Node.js (any current LTS) for the checks. Nothing to install.

```sh
bash bin/test.sh              # syntax, unit tests, bundles up to date
bash bin/bundle.sh            # rebuild the bundles after editing public/*.js
bin/version.sh 0.69.0 "what changes"   # bump the version, add a changelog entry, rebuild
KIOSK_URL=http://192.168.1.20:8090 bash bin/verify.sh   # check the live site
```

Useful URL hashes for testing: `#page=Lumières:0` opens a page on a tab, `#essai=debranche` simulates a lost Home Assistant connection, `#decor=meteo:lightning-rainy,elev:-20,mois:7` forces the scenery.

## Design rules

- Few, large elements. State at the top, controls below.
- Touch targets of at least 64 px, spaced apart.
- On, off and unavailable differ by more than colour. An unavailable device is dashed, never shown as off.
- Dark theme first. Squares for numbers, no circular gauges.
- Colours: red for something to fix, amber for maintenance, blue for information.
- Never invent data: a gap in a curve stays a gap.

## Language

The interface text is French and is written directly in the code (`pages.js`, `config.js` and the rendering files). Identifiers and CSS class names are also French. Translating the interface would mean moving the strings to a small dictionary file; contributions are welcome (see [CONTRIBUTING.md](CONTRIBUTING.md)).

## Security and privacy

- No secrets in the repository. The token and the per-site settings are served from outside it, and `.gitignore` blocks `public/local.js` and `public/jeton.js`.
- The site is meant for the local network only, with a non-admin Home Assistant user.
- See [SECURITY.md](SECURITY.md) to report a problem.

## License

Code: [MIT](LICENSE). Fonts in `public/fonts/`: SIL Open Font License 1.1, see the license files next to them.
