# Contributing

Thanks for your interest. This is a personal project built around one house, so the main way to use it is to fork it and adapt it. Bug reports, ideas and small, focused pull requests are welcome.

## Before you open a pull request

1. Run the checks: `bash bin/test.sh` must end with `All tests passed.`
2. Edit the source files in `public/*.js`, never the bundles. Run `bash bin/bundle.sh` afterwards and commit the rebuilt bundles.
3. Keep the code dependency-free: plain ES5 JavaScript, no framework, no build step, no external requests from the page.
4. Keep all logic in Home Assistant: the page displays states and calls services, it does not compute or decide.
5. Keep every animation smooth on a modest tablet: animate `transform` and `opacity` only, and do not redraw the large SVG on every frame.
6. Touch targets stay at least 64 px and must not overlap (the unit tests check the home screen and the floor plan).
7. Never commit personal data or secrets: tokens, addresses, real names, calendars, health data. Per-site values go in `local.js` (see `public/local.example.js`).

## Style

- 2 spaces, single quotes, semicolons, `'use strict'` inside an IIFE per file.
- Comments in English. Interface text is French for now (see "Language" in the README).
- Do not use long or medium dashes in text; use colons, commas or periods.
- One version bump per visible change: `bin/version.sh X.Y.Z "what changes"`.

## Reporting a bug

Open an issue with the tablet model, the browser (Fully Kiosk version or Chrome version), what you expected and what happened. A screenshot helps, but check it does not show personal information first.
