# Changelog

Versions follow `MAJOR.MINOR.PATCH`. The version is shown in `VERSION` and `public/config.js`, and appended to every asset URL to bust the tablet cache.

<!-- new entries below -->
- 2026-12-08: 0.72.0. Voice plan B: when Google is slow or overloaded, the sentence goes once to a backup pipeline (voix.pipelineSecours in local.js).
- 2026-12-08: 0.71.2. soft three-note chime when the assistant wakes up (Marc's choice)
- 2026-12-07: 0.71.1. recording mode: the end of the bip is no longer taken for a voice
- 2026-12-07: 0.71.0. hidden recording mode (long press on Parler) to collect real voices for the Hey Lexie wake word
- 2026-12-07: 0.70.16. Lexie : Speech-to-Phrase local d'abord, Google si la phrase n'est pas une commande
- 2026-12-07: 0.70.15. Lexie abandonne après 20 s si Gemini ne répond pas
- 2026-12-07: 0.70.14. Lexie : quand Google est débordé (erreur 503), on réessaie la même phrase 2 fois au lieu d'afficher l'erreur en anglais
- 2026-12-07: 0.70.13. Lexie plus grande et dézoomée : face et épaules, portrait 210 x 280
- 2026-12-07: 0.70.12. Bigger Lexie avatar (150 px), still and talking images share the same framing.
- 2026-12-07: 0.70.11. Voix : nouvel essai quand Google ne rend pas de texte
- 2026-12-07: 0.70.10. Lexie : le bip n'est plus pris pour une voix
- 2026-12-07: 0.70.9. Lexie : la conversation continue sans Hey Jarvis, place pour son image
- 2026-12-07: 0.70.8. Voix: fin de phrase détectée même pour une voix lointaine (seuils plus bas), journal des niveaux pour le diagnostic
- 2026-12-07: 0.70.7. Voix: gain du micro réglable (7) avec limiteur doux, phrase finie après 1,6 s, heures et degrés dits comme du monde, écran de veille retenu pendant une conversation
- 2026-12-07: 0.70.6. Voix: la page décide de la fin de la phrase (1,3 s de silence), Home Assistant ne coupe plus après le premier mot
- 2026-12-07: 0.70.5. Voix: la réponse passe par le relais /tts du serveur (fichier entier, même origine) et la page la joue elle-même
- 2026-12-07: 0.70.4. Voice: spoken answer from a plain audio file, better far voice pickup
- 2026-12-07: 0.70.3. Voice: the answer is spoken through Fully Kiosk
- 2026-12-07: 0.70.2. Voice: answer shown as it arrives, slow answer notice, louder microphone
- 2026-12-07: 0.70.1. Voice: wait for a voice before sending, wake word stays open
- 2026-12-07: 0.70.0. Voice assistant: microphone button, Hey Jarvis wake word, conversation window
- 2026-12-06: 0.69.1. Weather alert card keeps its level colour when the scenery darkens the glass cards (rain, cold, heat).
- 2026-12-07: 0.69.0. First public release: code comments, documentation and tooling in English; per-site settings (Home Assistant address, location, personal calendars and sensors) moved to `local.js` outside the repository; Content-Security-Policy moved to the web server; files renamed to English (`home.js`, `screensaver.js`, `common.js`, `scenery.js`, `plan-lights.js`, `plan-heating.js`, `bundle-*.js`, `fonts/`); MIT license, contributing guide, security policy and CI. No visible change on the tablet.

## Before the public release

Versions 0.1.0 to 0.68.5 (November 30 to December 6, 2026) were developed privately: the home screen and its living scenery, the screensaver, the category pages, the Lights and Heating floor plans, Environment Canada weather alerts and many performance passes for the tablet.
