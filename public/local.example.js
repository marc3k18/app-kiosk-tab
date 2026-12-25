// Per-site settings, kept OUT of the repository.
// Copy this file to the web server (for example /etc/kiosk/local.js) and serve it as /local.js with an Apache Alias
// (see deploy/apache-site.conf.example). It is loaded before config.js and overrides its placeholders.
// Everything that identifies a household goes here: server address, location, personal calendars, health sensors, people.
window.KIOSK_LOCAL = {
  // Home Assistant WebSocket address, as seen from the tablet. Also allow it in the Content-Security-Policy header.
  ha: 'ws://192.168.1.10:8123/api/websocket',
  // Town-level location (two decimals is enough), used for moonrise and moonset.
  lieu: { lat: 45.5, lon: -73.6 },
  // Entity ids that differ from the defaults in config.js.
  entites: {
    glycemie: 'sensor.cgm_glucose_value',
    glycemieTendance: 'sensor.cgm_glucose_trend',
    glycemieLecture: 'sensor.cgm_glucose_reading_time',
    avisDetail: 'sensor.my_town_alert_data',
    radar: 'camera.my_town_radar',
    pressionTendance: 'sensor.my_town_tendance',
    conge: 'input_boolean.day_off'
  },
  // Personal calendars, added after the shared ones of config.js.
  calendriers: ['calendar.personal', 'calendar.work'],
  // This calendar is hidden while entites.conge is on.
  calendrierTravail: 'calendar.work',
  // Icons for tile names that are people (see the ICONES list in page.js).
  iconesParNom: { 'Alex': 'personne', 'Sam': 'personne', 'Alex ZzZ': 'dodo' },
  // Voice assistant: id of the Assist pipeline (Settings, Voice assistants). Its wake word is set in Home Assistant.
  voix: { pipeline: '01abcdefghijklmnopqrstuvwx', nom: 'Lexie', mot: 'Hey Jarvis',
    // Optional: a sentence said at the wake word instead of the chime.
    salut: { tts: 'tts.piper', langue: 'fr-FR', voix: '', texte: 'Oui?', volume: 0.6 } }
};
