# Changelog

Versions follow `MAJOR.MINOR.PATCH`. The version is shown in `VERSION` and `public/config.js`, and appended to every asset URL to bust the tablet cache.

<!-- new entries below -->
- 2026-12-29: 0.79.9. Lights page, Holiday tab: the yearly calendar switch is removed, it no longer exists in Home Assistant.
- 2026-12-28: 0.79.8. Scenery: the house no longer flashes when the firs bend in the gusts
- 2026-12-27: 0.79.7. Media page: artwork is back. Over HTTPS the browser refuses the plain http images of Home Assistant, so the page asks its own server for them (/pochette).
- 2026-12-27: 0.79.6. Weather page: a tap on the radar opens it large again, over the whole page.
- 2026-12-27: 0.79.5. Weather page: the radar is back. Over HTTPS the browser refuses the plain http image of Home Assistant, so the page asks its own server for it (/radar).
- 2026-12-27: 0.79.4. Weather page: during an alert the hourly and seven day forecasts are no longer cut. The sentence runs up to the radar and the giant temperature is a little smaller while the banner is shown.
- 2026-12-27: 0.79.3. Weather page: the alert tile above the forecasts is removed, the banner at the top of the screen already shows it (a tap opens the full text). The hourly and seven day forecasts are no longer squashed during an alert.
- 2026-12-27: 0.79.2. Screensaver: during a weather alert the glucose row gives back the height of the banner, so the curve no longer covers the outdoor temperature and the edge of the roof.
- 2026-12-25: 0.79.1. Weather page: a tap on a day now reaches its tile, so its weather really plays in the sky (the tile let taps through in 0.79.0).
- 2026-12-25: 0.79.0. Fifteen more weather effects, all fed by Home Assistant: real rain and real light at home, puddles sized by the rain fallen, a cloud bank and a sentence for what is coming, the gap to the seasonal normal, light or heavy snow and showers, freezing rain glaze, dew, hoar frost and mist, a weather vane on the roof, firs bending in the gusts, shadows following the sun, thaw dripping from the roof, a heavy sky when the barometer falls, a tap on a day of the Weather page plays its weather in the sky, and snowbanks that rise during a storm.
- 2026-12-25: 0.78.0. Voice: a sound that freezes no longer holds the conversation, and the wake word sentence is set in local.js (chime without it). Media: + and - do nothing while the device does not give its volume. Long waits without a glucose reading are written in hours. Home page: darker halo behind the date and weather by day, darker card for an old glucose reading.
- 2026-12-19: 0.77.2. Voice: after the wake word sentence the tablet hears the sentence right away, as before 0.77.0, instead of waiting for a voice louder than the room, which often never came.
- 2026-12-13: 0.77.1. Voice: the wake word sentence plays at 60 % volume (voix.salut.volume), so the tablet speaker no longer crackles; the answers keep their volume.
- 2026-12-13: 0.77.0. Voice: at the wake word Lexie says a sentence (voix.salut, Home Assistant text to speech, kept in its cache) instead of the chime, then listens once it is over; the chime stays after answers and when she did not understand.
- 2026-12-12: 0.76.1. Voice: no more limit of 12 turns in a conversation; it only ends after 8 seconds of silence.
- 2026-12-12: 0.76.0. The driveway car detection is removed: one car is always drawn (home, screensaver, lights and heating plans).
- 2026-12-12: 0.75.1. Voice: the wake word waits until Home Assistant is fully started, so the tablet no longer holds its start-up for five minutes.
- 2026-12-11: 0.75.0. Heating page: the Palier de chauffe switch takes two taps (Activer ? or Désactiver ?, 5 seconds to confirm)
- 2026-12-10: 0.74.0. Voice: the page plan B is removed (Home Assistant now fails over by itself), and the answer is spoken sentence by sentence as it arrives
- 2026-12-10: 0.73.0. Clock turns exactly on the minute; dead CSS removed; palette colours through CSS variables; browser smoke test (headless Chromium, fake Home Assistant) in bin/test.sh; assistant name taken from local.js; changelog in English.
- 2026-12-08: 0.72.0. Voice plan B: when Google is slow or overloaded, the sentence goes once to a backup pipeline (voix.pipelineSecours in local.js).
- 2026-12-08: 0.71.2. Soft three-note chime when the assistant wakes up.
- 2026-12-07: 0.71.1. Recording mode: the end of the beep is no longer taken for a voice.
- 2026-12-07: 0.71.0. Hidden recording mode (long press on Parler) to collect real voices for a custom wake word.
- 2026-12-07: 0.70.16. Voice: local Speech-to-Phrase first, Google only when the sentence is not a known command.
- 2026-12-07: 0.70.15. Voice: give up after 20 s when the language model does not answer.
- 2026-12-07: 0.70.14. Voice: when Google is overloaded (error 503), retry the same sentence twice instead of showing the raw error.
- 2026-12-07: 0.70.13. Bigger assistant portrait, face and shoulders, 210 x 280.
- 2026-12-07: 0.70.12. Bigger assistant avatar (150 px), still and talking images share the same framing.
- 2026-12-07: 0.70.11. Voice: ask again when speech-to-text returns no text.
- 2026-12-07: 0.70.10. Voice: the beep is no longer taken for a voice.
- 2026-12-07: 0.70.9. Voice: the conversation goes on without the wake word; room for an assistant image.
- 2026-12-07: 0.70.8. Voice: end of sentence detected for a far voice too (lower thresholds), level log for diagnosis.
- 2026-12-07: 0.70.7. Voice: adjustable microphone gain with a soft limiter, sentence ends after 1.6 s of silence, times and degrees spoken naturally, screensaver held during a conversation.
- 2026-12-07: 0.70.6. Voice: the page decides when the sentence ends (1.3 s of silence); Home Assistant no longer cuts after the first word.
- 2026-12-07: 0.70.5. Voice: the spoken answer goes through the server's /tts relay (whole file, same origin) and the page plays it itself.
- 2026-12-07: 0.70.4. Voice: spoken answer from a plain audio file, better far voice pickup
- 2026-12-07: 0.70.3. Voice: the answer is spoken through Fully Kiosk
- 2026-12-07: 0.70.2. Voice: answer shown as it arrives, slow answer notice, louder microphone
- 2026-12-07: 0.70.1. Voice: wait for a voice before sending, wake word stays open
- 2026-12-07: 0.70.0. Voice assistant: microphone button, Hey Jarvis wake word, conversation window
- 2026-12-06: 0.69.1. Weather alert card keeps its level colour when the scenery darkens the glass cards (rain, cold, heat).
- 2026-12-07: 0.69.0. First public release: code comments, documentation and tooling in English; per-site settings (Home Assistant address, location, personal calendars and sensors) moved to `local.js` outside the repository; Content-Security-Policy moved to the web server; files renamed to English (`home.js`, `screensaver.js`, `common.js`, `scenery.js`, `plan-lights.js`, `plan-heating.js`, `bundle-*.js`, `fonts/`); MIT license, contributing guide, security policy and CI. No visible change on the tablet.

## Before the public release

Versions 0.1.0 to 0.68.5 (November 30 to December 6, 2026) were developed privately: the home screen and its living scenery, the screensaver, the category pages, the Lights and Heating floor plans, Environment Canada weather alerts and many performance passes for the tablet.
