// Kiosk settings: Home Assistant address and the entities each part of the page reads.
// No secrets here. The access token lives in jeton.js (served by the web server, never in git) or in the browser.
// Values that identify a household (server address, location, personal calendars, health sensors, people) are NOT kept
// in this file: they come from local.js (window.KIOSK_LOCAL), which the web server serves from outside the repository.
// See public/local.example.js. Without local.js, the placeholders below are used.
(function () {
  'use strict';
  var L = window.KIOSK_LOCAL || {};
  // Copies the keys of b over a (shallow), for the per-site overrides.
  function over(a, b) { var k; for (k in b || {}) { if (Object.prototype.hasOwnProperty.call(b, k)) { a[k] = b[k]; } } return a; }

  window.TABLETTE = {
    version: '0.79.1',
    ha: L.ha || 'ws://homeassistant.local:8123/api/websocket',
    // Rough location (town level, not the street address), used to know whether the moon is up.
    lieu: L.lieu || { lat: 45.5, lon: -73.6 },
    entites: over({
      meteo: 'weather.maison',
      soleil: 'sun.sun',
      // Date and season of the scenery (scenery.js): taken from Home Assistant, not from the tablet clock.
      date: 'sensor.date', saison: 'sensor.season',
      luneHauteur: 'sensor.tp_decor_hauteur_lune', neigeSol: 'sensor.tp_decor_neige_au_sol',
      // 0.79.0 weather effects, all computed in Home Assistant (template sensors "TP - Décor - ..." and one automation, see deploy/home-assistant-weather-effects.md):
      // wet ground level, real rain at home, real darkness of the sky, gap to the seasonal normal, strength of rain or snow,
      // freezing rain glaze, dew or hoar frost or mist, snow of the current storm, and what is coming in the next hours.
      solMouille: 'sensor.tp_decor_sol_mouille', ilPleut: 'sensor.tp_decor_il_pleut', cielSombre: 'sensor.tp_decor_ciel_sombre',
      ecartNormale: 'sensor.tp_decor_ecart_a_la_normale', forcePrecip: 'sensor.tp_decor_force_des_precipitations', verglas: 'sensor.tp_decor_verglas',
      rosee: 'sensor.tp_decor_rosee_et_brume', tempete: 'sensor.tp_decor_neige_de_la_tempete', bientot: 'input_text.tp_decor_bientot',
      dehors: 'sensor.maison_temperature',
      ressenti: 'sensor.maison_apparent_temperature',
      mot: 'input_text.it_meteo_welcome_meteo',
      maison: 'sensor.aq_ts_aire_commune_temperature',
      humidite: 'sensor.aq_ts_aire_commune_humidity',
      puissance: 'sensor.meter00_power',
      cout: 'sensor.tp_energy_hydro_consommation_jour_argent',
      kwh: 'sensor.um_energy_hydro_consommation_jour_kwh',
      // Hints under the Power and Today squares, computed by Home Assistant: usual power at this hour and yesterday's cost
      // at the same hour. Until these sensors exist, the squares keep their previous second line.
      puissanceHabitude: 'sensor.tp_dash_puissance_habitude', coutHier: 'sensor.tp_dash_cout_hier_meme_heure',
      frigo: 'sensor.sb_ts_c_refrigerateur_temperature',
      congelateur1: 'sensor.sb_ts_c_congelateur_temperature',
      congelateur2: 'sensor.sb_ts_v_congelateur_temperature',
      // Continuous glucose monitor (CGM) sensors. The real entity ids are set in local.js.
      glycemie: 'sensor.cgm_glucose_value',
      glycemieTendance: 'sensor.cgm_glucose_trend',
      glycemieLecture: 'sensor.cgm_glucose_reading_time',
      // Glucose summary computed by Home Assistant: the Glucose page shows it as is.
      glycemieBilan: 'sensor.tp_dash_glycemie_bilan',
      // Difference with the previous reading, computed by Home Assistant.
      glycemieEcart: 'sensor.tp_glycemie_ecart',
      // Sentences and numbers prepared by Home Assistant: where glucose is heading in 30 minutes, how long it has been in range,
      // sensor wear time and the typical day.
      glycemiePrevision: 'sensor.tp_glycemie_prevision',
      glycemieDepuis: 'sensor.tp_glycemie_depuis',
      glycemieCapteur: 'sensor.tp_glycemie_capteur_bilan',
      glycemieJournee: 'sensor.tp_glycemie_journee_type',
      alarme: 'input_select.is_security_alarm_status',
      noel: 'input_boolean.ib_dash_christmas_theme',
      lune: 'sensor.moon_phase', aqhi: 'sensor.maison_aqhi_ca_aqi', pm25: 'sensor.maison_pm2_5', visibilite: 'sensor.maison_visibility',
      humidex: 'sensor.maison_heat_index_temperature', refroidissement: 'sensor.maison_wind_chill_temperature', rafales: 'sensor.maison_wind_gust_speed',
      humiditeDehors: 'sensor.maison_humidity', probaPluie: 'sensor.maison_precipitation_probability',
      avisMeteo: 'sensor.tp_meteo_alerte_avis', avisTemp: 'sensor.tp_meteo_alerte_temperature', avisVent: 'sensor.tp_meteo_alerte_vent',
      // Alert level (red, orange, yellow or none), computed in Home Assistant, and the full Environment Canada alerts for the popup.
      // The Environment Canada entities are named after the town: set the real ids in local.js.
      avisNiveau: 'sensor.tp_meteo_alerte_niveau', avisDetail: 'sensor.environment_canada_alert_data',
      // Weather page: Environment Canada radar and pressure trend (also named after the town, see local.js).
      radar: 'camera.environment_canada_radar', pressionTendance: 'sensor.environment_canada_tendance',
      directionVent: 'sensor.maison_wind_direction', intensitePluie: 'sensor.maison_precipitation_intensity', risqueOrage: 'sensor.maison_thunderstorm_probability', uv: 'sensor.maison_uv_index',
      canadiensActif: 'sensor.tp_dash_canadiens_montreal',
      canadiensTitre: 'sensor.tp_nhl_canadiens_titre',
      canadiensDetail: 'sensor.tp_nhl_canadiens_detail',
      // Day off switch: while it is on, the work calendar (calendrierTravail) is hidden everywhere.
      conge: 'input_boolean.ib_work_conge',
      seuilTresBas: 'input_number.tp_glycemie_seuil_tres_bas', seuilBas: 'input_number.tp_glycemie_seuil_bas',
      seuilHaut: 'input_number.tp_glycemie_seuil_haut', seuilTresHaut: 'input_number.tp_glycemie_seuil_tres_haut',
      // Wake word listening on/off (Assist voice assistant, voice.js): a switch in Home Assistant.
      ecouteEveil: 'input_boolean.tp_dash_ecoute_eveil'
    }, L.entites),
    // Voice assistant (voice.js): the Assist pipeline to use (its id, set in local.js), the name shown in the conversation,
    // and the text to speech engine, language and voice used to speak the answers.
    // Without a pipeline id, there is no microphone button.
    voix: over({ pipeline: '', nom: 'Assistant', mot: 'Hey Jarvis', tts: 'tts.google_ai_tts', langue: 'fr-FR', voix: '',
      // Said at the wake word instead of the chime (0.77.0): { tts, langue, voix, texte, volume }, set in local.js.
      // Without it: the chime.
      salut: null }, L.voix),
    // Glucose thresholds in mmol/L, read from Home Assistant helpers. Without an answer, no colour is guessed.
    seuils: {
      lu: function (id) { var v = window.HA ? HA.nombre(id) : null; return v === null ? NaN : v; },
      get tresBas() { return this.lu(window.TABLETTE.entites.seuilTresBas); },
      get bas() { return this.lu(window.TABLETTE.entites.seuilBas); },
      get haut() { return this.lu(window.TABLETTE.entites.seuilHaut); },
      get tresHaut() { return this.lu(window.TABLETTE.entites.seuilTresHaut); }
    },
    // Lights of the scenery, in the order scene.js expects: the 6 front windows in drawing order
    // (the door is between Corridor and Kitchen), the entrance lamp, the 2 driveway lamps, then the gable window.
    // The house is mirrored (0.61.0). Since 0.65.0, on screen from left to right: kids' room (gable, facing the driveway),
    // Living room, Kitchen, the door and entrance lamp, Corridor, Office, Bathroom, Bedroom.
    // Lawn sprinkler switches: when one of them is open, a sprinkler turns on the home screen lawn. Empty until the valves are back in spring.
    arrosage: [],
    lumieres: [
      { nom: 'Chambre', id: 'light.grp_plafonnier_chambre_principale_light' },
      { nom: 'Bain', id: 'light.aq_ls_salle_de_bain_switch1' },
      { nom: 'Bureau', id: 'light.grp_plafonnier_bureau_light' },
      { nom: 'Corridor', id: 'light.aq_ls_corridor' },
      { nom: 'Cuisine', id: 'light.grp_cuisine_light' },
      { nom: 'Salon', id: 'light.grp_plafonnier_salon_light' },
      { nom: 'Entrée', id: 'light.aq_l_entree' },
      // The two driveway lamps light up from their own light, but the single percentage and the control
      // (tap and finger slide) go through the driveway group.
      { nom: 'Stationnement', id: 'light.aq_l_stationnement_gauche', groupe: 'light.grp_stationnement_light' },
      { nom: 'Stationnement', id: 'light.aq_l_stationnement_droite', groupe: 'light.grp_stationnement_light' },
      // The gable window, the one facing the driveway.
      { nom: 'Garçons', id: 'light.aq_ls_chambre_garcons_switch1' }
    ],
    // Alert cards from the phone dashboard: "off" means nothing to report, otherwise one line per alert.
    alertes: [
      'sensor.tp_dash_carte_maison', 'sensor.tp_dash_carte_meteo', 'sensor.tp_dash_carte_infra',
      'sensor.tp_dash_carte_electros', 'sensor.tp_dash_carte_en_fonction', 'sensor.tp_dash_carte_collectes', 'sensor.tp_dash_carte_entretien'
    ],
    // Home screen cards, as on the phone dashboard: one per category, shown only when it has something.
    // "grave": something to fix (red). "entretien": maintenance, when you can (amber). "info": good to know (blue), not a problem.
    cartes: [
      { titre: 'Maison', sorte: 'grave', ids: ['sensor.tp_dash_carte_maison'] },
      // Weather: the colour follows the alert level (red, orange or yellow), and a tap opens the full alert.
      { titre: 'Météo', sorte: 'alerte-meteo', ids: ['sensor.tp_dash_carte_meteo'] },
      { titre: 'Infrastructure', sorte: 'grave', ids: ['sensor.tp_dash_carte_infra'] },
      { titre: 'Entretien', sorte: 'entretien', ids: ['sensor.tp_dash_carte_entretien'] },
      { titre: 'Électros', sorte: 'info', ids: ['sensor.tp_dash_carte_electros'] },
      { titre: 'En fonction', sorte: 'info', ids: ['sensor.tp_dash_carte_en_fonction'] },
      { titre: 'Collectes', sorte: 'info', ids: ['sensor.tp_dash_carte_collectes'] }
    ],
    // Waste collections have their own card: they are not repeated in "Upcoming".
    calendriersCollectes: ['calendar.recyclage', 'calendar.poubelle', 'calendar.matieres_organiques', 'calendar.encombrants', 'calendar.residus_verts', 'calendar.surplus_recyclage'],
    // Calendars shown in "Upcoming" and on the Calendar page: the collections, the shared ones, then the personal ones from local.js.
    calendriers: [
      'calendar.recyclage', 'calendar.poubelle', 'calendar.matieres_organiques', 'calendar.encombrants', 'calendar.residus_verts',
      'calendar.surplus_recyclage', 'calendar.family', 'calendar.birthdays'
    ].concat(L.calendriers || []),
    // Work calendar: hidden everywhere while the day off switch (entites.conge) is on. Set in local.js.
    calendrierTravail: L.calendrierTravail || '',
    // Extra icons for tile names that are people or household nicknames (page.js), set in local.js. Example: { 'Alex': 'personne' }.
    iconesParNom: L.iconesParNom || {},
    lecteurs: [
      { nom: 'Cuisine', id: 'media_player.cuisine' }, { nom: 'Salon', id: 'media_player.salon' },
      { nom: 'Salle de bain', id: 'media_player.salle_de_bain' }, { nom: 'Chambre', id: 'media_player.chambre_principale' },
      { nom: 'Garçons', id: 'media_player.chambre_garcons' }, { nom: 'Cabanon', id: 'media_player.cabanon' }
    ]
  };
}());
