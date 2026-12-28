// Bundle built by bin/bundle.sh: do not edit here, edit the source files.

// ===== config.js =====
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
    version: '0.79.7',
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


// ===== pages.js =====
// Content of the category pages, taken from the phone dashboard: same devices, same short names.
// A tile: [kind, name, entity]. Kinds: i switch, s select list, c sensor,
// v lock, x text (4th slot: info, alerte or grave),
// b one-tap action: [b, name, 'domain.service:entity', data].
// "mise": the tab layout (style.css, .m-...); tiles [g, title, '', key] open a group.
// "compte": the sensor giving the number of lights on in the tab.
// A plan light with "simple" in the 5th slot: on and off only, without brightness or colour.
// "plan" (kind 'plan'): the house seen from above (plan-lights.js): the lights, or with "chauffage" the thermostats (plan-heating.js).
(function () {
  'use strict';
  function robot(id) {
    return [['b', 'Démarrer', 'vacuum.start:' + id], ['b', 'Pause', 'vacuum.pause:' + id], ['b', 'Retour à la base', 'vacuum.return_to_base:' + id]];
  }
  function ordre(nom, id, commande) { return ['b', nom, 'vacuum.send_command:' + id, { command: commande }]; }
  var B = 'vacuum.ir_vac_salon', V = 'vacuum.sl_vac_veranda', M = 'vacuum.momoppe';
  var ZB = 'select.ir_vac_salon_cloud_zone', ZM = 'select.momoppe_cloud_zone_8z0wqdoetpq8bl4ipql40a';
  var LB = 'input_text.it_menage_bobotte_pieces_choisies', LM = 'input_text.it_menage_momoppe_pieces_choisies';
  var APRES = 'input_boolean.ib_menage_momoppe_apres_bobotte', CHOISIR = 'input_boolean.ib_menage_momoppe_apres_choisir';
  function si(bloc, id) { bloc.si = id; return bloc; }

  // Popups of the Cleaning page: same lists and same scripts as the phone dashboard.
  window.TABLETTE.popups = {
    'pieces-bobotte': { titre: 'Bobotte : choisir les pièces', blocs: [
      ['choix', 'Pièces', ZB, LB, 'script.menage_bobotte_basculer_piece', 'room'],
      ['choix', 'Zones', ZB, LB, 'script.menage_bobotte_basculer_piece', 'zone'],
      ['i', 'Silencieux', 'input_boolean.ib_menage_bobotte_silencieux'],
      ['s', 'Passages', 'select.ir_vac_salon_cleaning_passes'],
      ['go', 'Partir le ménage', 'script.menage_bobotte_pieces_choisies', LB, "Bobotte fait les endroits dans l'ordre des chiffres."]
    ] },
    'momoppe-apres': { titre: 'Momoppe après Bobotte', blocs: [
      ['i', 'Momoppe part quand Bobotte a fini', APRES],
      si(['deux', 'Copier les pièces de Bobotte', 'Choisir les pièces', CHOISIR], APRES),
      si(['choix', 'Pièces', ZM, LM, 'script.menage_momoppe_basculer_piece', 'room'], [APRES, CHOISIR]),
      si(['choix', 'Zones', ZM, LM, 'script.menage_momoppe_basculer_piece', 'zone'], [APRES, CHOISIR]),
      si(['s', 'Passages', 'select.momoppe_cleaning_passes'], APRES),
      si(['s', 'Eau', 'select.momoppe_reusable_pad_wetness'], APRES)
    ] },
    'pieces-momoppe': { titre: 'Momoppe : choisir les pièces', blocs: [
      ['choix', 'Pièces', ZM, LM, 'script.menage_momoppe_basculer_piece', 'room'],
      ['choix', 'Zones', ZM, LM, 'script.menage_momoppe_basculer_piece', 'zone'],
      ['s', 'Passages', 'select.momoppe_cleaning_passes'],
      ['s', 'Eau', 'select.momoppe_reusable_pad_wetness'],
      ['go', 'Partir le lavage', 'script.menage_momoppe_pieces_choisies', LM, "Vérifie que le réservoir d'eau est plein et que la lingette est installée."]
    ] }
  };

  // Outdoors of the plan, the same for Lights and Heating: Christmas lights in the fir hedges (main entity only).
  var HAIES = ['light.gv_led_haie_01_2', 'light.gv_led_haie_02'];

  window.TABLETTE.pages = {
    'Lumières': { onglets: [
      // The house seen from above, at night (plan-lights.js): each bulb is drawn in place, a tap controls the group.
      // A tap turns on a light that is off and opens its settings at the bottom; one more tap turns it off.
      // [drawing key, room, name, entity, 'simple' for on and off only]. The count comes from Home Assistant.
      { nom: 'Maison', sorte: 'plan', compte: 'sensor.tp_dash_nb_lumieres_maison',
        // Ceiling fixture bulbs: display only (each dot takes the colour and brightness of its bulb).
        // One list per fixture, in drawing order: 01 on the left (horizontal rails) or at the top (vertical rails), round plate: 01 at the top then clockwise.
        // Christmas lights in the plan's fir hedges: display only, in Christmas mode. The main entity of each hedge, without the segments.
        haies: HAIES,
        // Pieces (0.68.0): a fixture drawn in several pieces, each takes the colour and brightness of its own light.
        // In drawing order: driveway (upper lantern = right, near the street and patio; lower = left), wall lamps (left, right on the plan),
        // counter (above the stove = left, below the stove = centre, sink corner = centre, between sink and fridge = right, cabinet between the windows).
        morceaux: {
          'stat': ['light.aq_l_stationnement_droite', 'light.aq_l_stationnement_gauche'],
          'sal-murales': ['light.aq_l_ambiance_salon_gauche_light', 'light.aq_l_ambiance_salon_droite_light'],
          'cui-comptoir': ['light.aq_led_comptoir_cuisine_gauche', 'light.aq_led_comptoir_cuisine_centre', 'light.aq_led_comptoir_cuisine_centre', 'light.aq_led_comptoir_cuisine_droite', 'light.aq_led_meuble_cuisine']
        },
        ampoules: {
          'sal-plafond': [['light.aq_l_salon_plafonnier_01', 'light.aq_l_salon_plafonnier_02', 'light.aq_l_salon_plafonnier_03', 'light.aq_l_salon_plafonnier_04']],
          'cui-plafond': [['light.aq_l_cuisine_table_plafonnier_01_2', 'light.aq_l_cuisine_table_plafonnier_02_2', 'light.aq_l_cuisine_table_plafonnier_03_2', 'light.aq_l_cuisine_table_plafonnier_04', 'light.aq_l_cuisine_table_plafonnier_05', 'light.aq_l_cuisine_table_plafonnier_06'],
            ['light.aq_l_cuisine_lavabo_plafonnier_01_2', 'light.aq_l_cuisine_lavabo_plafonnier_02_2', 'light.aq_l_cuisine_lavabo_plafonnier_03']],
          'bur-plafond': [['light.aq_l_plafonnier_bureau_01', 'light.aq_l_plafonnier_bureau_02', 'light.aq_l_plafonnier_bureau_03']],
          'ch-plafond': [['light.aq_l_plafonnier_chambre_principale_01', 'light.aq_l_plafonnier_chambre_principale_02', 'light.aq_l_plafonnier_chambre_principale_03', 'light.aq_l_plafonnier_chambre_principale_04']]
        },
        plan: [
          ['ch-plafond', 'Chambre', 'Plafonnier', 'light.grp_plafonnier_chambre_principale_light'], ['ch-bande', 'Chambre', 'Ambiance', 'light.z2m_led_chambre_principale'],
          ['ch-lampe-g', 'Chambre', 'Lampe gauche', 'light.gv_lamp_chp_gauch'], ['ch-lampe-d', 'Chambre', 'Lampe droite', 'light.gv_lamp_chp_droite'],
          ['sdb-plafond', 'Salle de bain', 'Plafonnier', 'light.aq_ls_salle_de_bain_switch1'], ['sdb-bande', 'Salle de bain', 'LED', 'light.aq_led_salle_de_bain'],
          ['sdb-vent', 'Salle de bain', 'Ventilateur', 'light.aq_ls_ventilateur_salle_de_bain'],
          ['bur-plafond', 'Bureau', 'Plafonnier', 'light.grp_plafonnier_bureau_light'], ['bur-bande', 'Bureau', 'Ambiance', 'light.z2m_led_bureau'], ['bur-lampe', 'Bureau', 'Lampe', 'light.gv_lamp_bureau'],
          ['cor-plafond', 'Corridor', 'Plafonnier', 'light.aq_ls_corridor'], ['cor-led', 'Corridor', 'LED', 'light.aq_led_corridor'],
          ['gr-entree', 'Garde-robe d\'entrée', 'Plafonnier', 'light.aq_l_garde_robe'],
          ['cui-plafond', 'Cuisine', 'Plafonnier', 'light.grp_cuisine_light'], ['cui-comptoir', 'Cuisine', 'Comptoir', 'light.grp_ambiance_cuisine_light'], ['cui-lampe', 'Cuisine', 'Lampe', 'light.gv_lamp_cuisine'],
          ['sal-plafond', 'Salon', 'Plafonnier', 'light.grp_plafonnier_salon_light'], ['sal-murales', 'Salon', 'Murales', 'light.grp_ambiance_salon_light'], ['sal-oiseau', 'Salon', 'Oiseau', 'light.aq_l_oiseau', 'simple'],
          ['sal-lampe', 'Salon', 'Lampe', 'light.aq_l_lampe_salon'], ['sal-tv', 'Salon', 'LED de la télé', 'light.aq_led_tv'], ['arbre', 'Salon', 'Arbre', 'light.aq_led_arbre', 'dim'],
          ['gar-plafond', 'Garçons', 'Plafonnier', 'light.aq_ls_chambre_garcons_switch1'], ['gar-bande', 'Garçons', 'Ambiance', 'light.z2m_led_chambre_garcons'],
          ['ver-plafond', 'Véranda', 'Plafonnier', 'light.aq_ls_veranda'], ['ver-led', 'Véranda', 'LED', 'light.aq_led_veranda'],
          ['cab-plafond', 'Cabanon', 'Néon double', 'light.aq_ls_cabanon'], ['cab-led', 'Cabanon', 'LED', 'light.aq_led_cabanon'], ['cab-ext', 'Cabanon', 'Extérieur', 'light.aq_l_cabanon_exterieur'],
          ['entree', 'Dehors', 'Entrée', 'light.aq_l_entree'], ['stat', 'Dehors', 'Stationnement', 'light.grp_stationnement_light'],
          ['ext-ambiance', 'Dehors', 'Ambiance extérieur', 'light.gv_led_ambiance_ex'], ['patio', 'Dehors', 'Patio', 'light.gv_led_patio']
        ]
      },
      { nom: 'Holiday', mise: 'fetes', tuiles: [
        ['g', 'Extérieur', '', 'a'],
        ['i', 'Extérieur : principal', 'input_boolean.ib_holiday_outdoor_master_switch'], ['i', 'Extérieur : auto', 'input_boolean.automatisation_holiday_light_outdoor'],
        ['s', 'Thème extérieur', 'input_select.is_holiday_theme_exterieur', 'bande'],
        ['g', 'Intérieur', '', 'b'],
        ['i', 'Intérieur : principal', 'input_boolean.ib_holiday_indoor_master_switch'], ['i', 'Intérieur : auto', 'input_boolean.automatisation_holiday_light_indoor'],
        ['s', 'Thème intérieur', 'input_select.is_holiday_theme_interieur', 'bande'],
        ['g', 'Calendrier', '', 'c'],
        ['i', 'Calendrier annuel', 'input_boolean.automatisation_holiday_annual_scheduled']
      ] }
    ] },

    // A single page: the floor plan of the Lights page, without the lights (plan-lights.js and plan-heating.js, 0.64.0).
    // Winter (Automatisation - Climate on): one card per thermostat in its room, the room coloured by whether it heats or not.
    // Summer (Automatisation - Climate off): only the heat pump, in the middle, with all its settings.
    // At the top, the numbers; at the bottom, the usual bar: mode (two taps), schedule and Hilo.
    'Chauffage': { onglets: [
      { nom: 'Thermostats', sorte: 'plan', haies: HAIES,
        chiffres: [['Chauffage', 'sensor.tp_energy_power_total_chauffage', 'chaud'], ['Hilo, total', 'sensor.meter00_power'], ['Maison', 'sensor.aq_ts_aire_commune_temperature'], ['Dehors', 'sensor.maison_temperature']],
        barre: [['mode', 'Mode', 'input_select.is_climate_mode'],
          ['g', 'Horaire'], ['i', 'Manuel', 'input_boolean.ib_climate_pause_horaire'], ['i', 'Congé', window.TABLETTE.entites.conge],
          ['g', 'Hilo'], ['i', 'Palier de chauffe', 'input_boolean.ib_climate_hilo_heating_stage', 'confirmer'], ['c', '', 'sensor.tp_climate_hilo_heating_stage']],
        // [room key in plan-heating.js, name on the card, thermostat].
        chauffage: { interrupteur: 'input_boolean.automatisation_climate', pompe: 'climate.aq_t_thermopompe', pompeHumidite: 'sensor.aq_t_thermopompe_humidity',
          pieces: [['ch', 'Chambre', 'climate.z2m_t_chambre_principale'], ['sdb', 'Salle de bain', 'climate.z2m_t_salle_de_bain'], ['bur', 'Bureau', 'climate.z2m_t_bureau'],
            ['cor', 'Corridor', 'climate.z2m_t_corridor'], ['cui', 'Cuisine', 'climate.z2m_t_cuisine'], ['sal', 'Salon', 'climate.z2m_t_salon'], ['gar', 'Garçons', 'climate.z2m_t_chambre_garcons']] } }
    ] },

    'Sécurité': { onglets: [
      { nom: 'Sécurité', mise: 'secu', tuiles: [
        ['g', 'Alarme', '', 'h'],
        ['s', 'Alarme', 'input_select.is_security_alarm_status', 'alarme'],
        ['g', 'Serrures', '', 's'],
        ['v', 'Entrée', 'lock.aq_dl_porte_principale_lock'], ['v', 'Véranda', 'lock.aq_dl_porte_veranda_lock'],
        ['v', 'Cabanon', 'lock.aq_dl_porte_cabanon_lock'], ['v', 'Sortie de secours', 'lock.aq_dl_porte_sortie_de_secours_2'],
        ['g', 'À surveiller', '', 'e'],
        ['x', "Fuite d'eau", 'sensor.tp_dash_secu_fuite', 'grave'], ['x', 'Fumée', 'sensor.tp_dash_secu_fumee', 'grave'],
        ['x', 'Portes', 'sensor.tp_dash_secu_portes', 'alerte'], ['x', 'Fenêtres', 'sensor.tp_dash_secu_fenetres', 'alerte'],
        ['g', 'Présence', '', 'x'],
        ['x', 'Occupation', 'sensor.tp_dash_secu_occupation', 'info'], ['x', 'Mouvement', 'sensor.tp_dash_secu_mouvement', 'info']
      ] }
    ] },

    // A single page: what is playing, featured on the left (TV or speaker), all devices on the right.
    // TV shortcuts are the same as on the phone dashboard.
    'Média': { onglets: [
      { nom: 'Média', special: 'media', appareils: [
        ['tv', 'Télé du salon', 'media_player.sony_bravia_kd_55x85k', { telecommande: 'remote.television_salon', android: 'media_player.television_salon',
          applis: [['YouTube', 'https://www.youtube.com'], ['Netflix', 'com.netflix.ninja'], ['Prime', 'https://app.primevideo.com'], ['Disney+', 'com.disney.disneyplus'], ['Fizz', 'ca.fizz_app.tv']],
          entrees: [['Disque', 'HDMI 2'], ['Xbox', 'HDMI 4'], ['Wii', 'HDMI 1']] }],
        ['tv', 'Télé de la chambre', 'media_player.tcl_8116x_8a28', { telecommande: 'remote.television_marc', android: 'media_player.television_marc',
          applis: [['YouTube', 'https://www.youtube.com'], ['Netflix', 'com.netflix.ninja'], ['Prime', 'https://app.primevideo.com'], ['Disney+', 'com.disney.disneyplus']] }],
        ['hp', 'Cuisine', 'media_player.cuisine'], ['hp', 'Salon', 'media_player.salon'], ['hp', 'Chambre principale', 'media_player.chambre_principale'],
        ['hp', 'Salle de bain', 'media_player.salle_de_bain'], ['hp', 'Chambre garçons', 'media_player.chambre_garcons'],
        ['hp', 'Cabanon', 'media_player.cabanon'], ['hp', 'Speaker', 'media_player.speaker']
      ] }
    ] },

    'Ménage': { onglets: [
      { nom: 'Bobotte', mise: 'robot', tuiles: [['g', '', '', 'h'], ['robot', 'Bobotte', B, 'sensor.tp_dash_bobotte_statut', 'noir', 'sensor.tp_dash_robot_salon_alert']].concat(robot(B), [
        ['g', 'Zones', '', 'a'],
        ['b', 'Aire commune', 'button.press:button.ir_vac_salon_fav_air_commune'], ['b', 'Comptoir', 'button.press:button.ir_vac_salon_fav_comptoir'],
        ['b', 'Tapis', 'button.press:button.ir_vac_salon_fav_tapis'], ['b', 'Oiseau', 'button.press:button.ir_vac_salon_fav_oiseau'],
        ['b', 'Partout 1 fois', 'button.press:button.ir_vac_salon_fav_partout_1_fois'], ['b', 'Partout 2 fois', 'button.press:button.ir_vac_salon_fav_partout_2_fois'],
        ['g', 'Pièces et réglages', '', 'b'],
        ['pop', 'Choisir les pièces', 'pieces-bobotte', LB], ['pop', 'Momoppe après', 'momoppe-apres', APRES],
        ['s', 'Passages', 'select.ir_vac_salon_cleaning_passes']
      ]) },
      { nom: 'Bobotinne', mise: 'robot', tuiles: [['g', '', '', 'h'], ['robot', 'Bobotinne', V, 'sensor.tp_dash_bobotinne_statut', 'gris', 'sensor.tp_dash_robot_veranda_alert']].concat(robot(V), [
        ['g', 'Façon de nettoyer', '', 'a quatre'],
        ordre('Intelligent', V, 'smart'), ordre('Aléatoire', V, 'random'), ordre('Bordures', V, 'wall_follow'), ['b', 'Ciblé', 'vacuum.clean_spot:' + V],
        ['g', 'Télécommande', '', 'b croix'],
        ordre('Avancer', V, 'forward'), ordre('Gauche', V, 'left'), ordre('Arrêter', V, 'stop'), ordre('Droite', V, 'right'), ordre('Reculer', V, 'reverse')
      ]) },
      { nom: 'Momoppe', mise: 'robot', tuiles: [['g', '', '', 'h'], ['robot', 'Momoppe', M, 'sensor.tp_dash_momoppe_statut', 'blanc', 'sensor.tp_dash_robot_momoppe_alert']].concat(robot(M), [
        ['g', 'Lavage', '', 'a'],
        ['b', 'Laver partout', 'button.press:button.momoppe_fav_dddce8cac15ca6ec5e2d8e6b44bded87'],
        ['b', 'Copier les pièces de Bobotte', 'script.turn_on:script.menage_momoppe_copier_bobotte'],
        ['g', 'Réglages', '', 'b'],
        ['pop', 'Choisir les pièces', 'pieces-momoppe', LM],
        ['s', 'Passages', 'select.momoppe_cleaning_passes'], ['s', 'Eau', 'select.momoppe_reusable_pad_wetness']
      ]) },
      // Automatic cleaning: the switch, what is due, and the rules in plain words.
      { nom: 'Automatique', mise: 'auto', tuiles: [
        ['g', 'Ménage automatique', '', 'a'],
        ['i', 'Ménage automatique', 'input_boolean.automatisation_menage_intelligent'],
        ['du', 'À faire au prochain départ', 'sensor.tp_vacuum_bobotte_du_depart'],
        ['du', 'À faire cette nuit', 'sensor.tp_vacuum_bobotte_du_nuit'],
        ['g', 'Comment ça marche', '', 'b'],
        ['note', [
          ['Départ', 'tu sors 3 minutes, Bobotte part'],
          ["Tapis d'entrée, cage de Jack", 'aux 2 jours'],
          ['Cuisine, salon, couloir, bain, bureau', 'aux 4 jours'],
          ['Chambre principale, chambre des garçons', 'aux 8 jours'],
          ['Rattrapage', 'la nuit, 1 heure après ton coucher'],
          ['Momoppe', 'part 1 minute après Bobotte, si « Momoppe après » est allumé'],
          ['Ne part pas', 'si un des garçons est là, ou en mode invités']
        ]]
      ] }
    ] },

    // A single page: it lets the living sky of the home screen show through (ciel: true), the panels float above it.
    // No notice tile here: the banner at the top of the screen already shows it (a tap opens the full text). The radar is small, a tap opens it large.
    'Météo': { onglets: [
      { nom: 'Maintenant', mise: 'meteo', ciel: true, tuiles: [
        ['g', '', '', 'h'], ['meteo', '', 'sensor.maison_temperature'],
        ['g', '', '', 'r'], ['radar', 'Radar', window.TABLETTE.entites.radar],
        // The next two sun events, in the order they come: [body, '', sun.sun, rank].
        ['g', 'Soleil', '', 'o'], ['astre', '', 'sun.sun', 0], ['astre', '', 'sun.sun', 1],
        // Forecasts: the next 10 hours, then 7 days.
        ['g', 'Par heure', '', 'e'], ['heures', '', 'weather.maison'],
        ['g', 'Sept jours', '', 'j'], ['jours', '', 'weather.maison'],
        ['g', 'En ce moment', '', 'd'],
        ['p', 'Probabilité de pluie', 'sensor.maison_precipitation_probability'], ['c', 'Intensité', 'sensor.maison_precipitation_intensity'], ['p', 'Orage', 'sensor.maison_thunderstorm_probability'],
        ['vent', 'Vent', 'sensor.maison_wind_speed', 'sensor.maison_wind_direction'], ['c', 'Rafales', 'sensor.maison_wind_gust_speed'], ['p', 'Couvert', 'sensor.maison_cloud_coverage'], ['c', 'Visibilité', 'sensor.maison_visibility'], ['c', 'Indice UV', 'sensor.maison_uv_index'],
        ['p', 'Humidité', 'sensor.maison_humidity'], ['c', 'Pression', 'sensor.maison_atmospheric_pressure'], ['c', 'Tendance', window.TABLETTE.entites.pressionTendance],
        ['c', "Qualité de l'air", 'sensor.maison_aqhi_ca_aqi'], ['c', 'Risque pour la santé', 'sensor.maison_aqhi_ca_category'], ['c', 'Air, indice mondial', 'sensor.maison_uaqi_category']
      ] }
    ] },

    // A single page: today in large, the next six days, and all tasks on the right (filter by list).
    'Agenda': { onglets: [
      { nom: 'Agenda', special: 'agenda', listes: [['Entretien', 'todo.house_to_do'], ['Domotique', 'todo.domotique'], ['Maison', 'todo.maison'], ['Mes tâches', 'todo.mes_taches']] }
    ] },

    // Glucose page. Not in the left column: it opens from the Glucose square of the home screen.
    // All numbers come from the summary computed by Home Assistant (entites.glycemieBilan).
    'Glycémie': { onglets: [
      { nom: 'Maintenant', special: 'glycemie', vue: 'maintenant' },
      { nom: 'Bilan', special: 'glycemie', vue: 'bilan' },
      { nom: 'Journée type', special: 'glycemie', vue: 'journee' }
    ] }
  };
})();


// ===== ha.js =====
// Link with Home Assistant: token kept in the browser, WebSocket, live states, service calls.
window.HA = (function () {
  'use strict';
  var C = window.TABLETTE;
  var CLE = 'tablette.jeton';
  var etats = {};
  var ws = null;
  var numero = 1;
  var relance = null;
  var attente = {};      // pending replies, by id
  var gardes = {};       // timers of commands waiting for their reply, by id
  var abonnes = {};      // subscriptions, by id
  var opts = {};
  var generation = 0;    // counts successful logins: a new link means older subscriptions are gone
  var changees = {};     // entities changed since the last read (HA.changees), to redraw only what moves

  // Fixed token (Dec. 5 2026): long-lived token of a dedicated non-admin user, served by the web server as jeton.js
  // (kept on the server outside git, for the tablet only). It takes precedence over everything else and is never erased:
  // no more login window. Without jeton.js, the page keeps the old way (token in the browser, login through Home Assistant).
  var FIXE = typeof window.TABLETTE_JETON === 'string' && window.TABLETTE_JETON.length > 20 ? window.TABLETTE_JETON : '';
  function lireJeton() { if (FIXE) { return FIXE; } try { return window.localStorage.getItem(CLE) || ''; } catch (e) { return ''; } }
  function garderJeton(j) { try { window.localStorage.setItem(CLE, j); return true; } catch (e) { return false; } }
  function oublierJeton() { try { window.localStorage.removeItem(CLE); window.localStorage.removeItem(CLE_R); } catch (e) { /* nothing */ } }

  // Login through the Home Assistant page, without a token to copy: the page sends the user there, who comes back with a code.
  // The code is exchanged for a refresh token kept in this browser; on each connection, it gives a fresh access token.
  var CLE_R = 'tablette.renouvellement';
  var BASE = String(C.ha).replace(/^ws/, 'http').replace(/\/api\/websocket$/, '');
  var MOI = window.location.origin + '/';
  function lireRenouvellement() { try { return window.localStorage.getItem(CLE_R) || ''; } catch (e) { return ''; } }
  function demanderJeton(corps, suite) {
    var x = new XMLHttpRequest();
    x.open('POST', BASE + '/auth/token');
    x.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    x.onload = function () {
      var r = null;
      try { r = JSON.parse(x.responseText); } catch (e) { /* nothing */ }
      suite(x.status === 200 && r && r.access_token ? r : null, x.status);
    };
    x.onerror = function () { suite(null, 0); };
    x.send(corps + '&client_id=' + encodeURIComponent(MOI));
  }
  function connecter() {
    var etat = String(Math.random()).substring(2) + String(Date.now());
    try { window.sessionStorage.setItem('tablette.etat', etat); } catch (e) { /* nothing */ }
    window.location.href = BASE + '/auth/authorize?client_id=' + encodeURIComponent(MOI) + '&redirect_uri=' + encodeURIComponent(MOI) + '&state=' + etat;
  }
  // Back from Home Assistant, the URL carries ?code=...&state=...: exchange the code, then clean the URL.
  function codeParAdresse() {
    var m = /[?&]code=([^&]+)/.exec(window.location.search || ''), e = /[?&]state=([^&]+)/.exec(window.location.search || ''), voulu = '';
    if (!m) { return false; }
    try { voulu = window.sessionStorage.getItem('tablette.etat') || ''; window.sessionStorage.removeItem('tablette.etat'); } catch (err) { /* nothing */ }
    if (!e || !voulu || decodeURIComponent(e[1]) !== voulu) { window.location.replace(window.location.pathname); return true; }
    demanderJeton('grant_type=authorization_code&code=' + encodeURIComponent(decodeURIComponent(m[1])), function (r) {
      if (r && r.refresh_token) { try { window.localStorage.setItem(CLE_R, r.refresh_token); } catch (err) { /* nothing */ } garderJeton(r.access_token); }
      window.location.replace(window.location.pathname);
    });
    return true;
  }

  // First setup: the token can arrive once through the URL (#jeton=...), it is removed right away.
  function jetonParAdresse() {
    var h = window.location.hash || '';
    if (h.indexOf('#jeton=') !== 0) { return false; }
    var j = decodeURIComponent(h.substring(7));
    if (j.length > 20) { garderJeton(j); }
    window.location.replace(window.location.pathname);
    return true;
  }

  function dire(etat, detail) { if (opts.surEtat) { opts.surEtat(etat, detail || ''); } }
  function refus(t) { if (opts.surRefus) { opts.surRefus(t); } }
  // Drops the current link without its close event starting a second connection.
  function abandonner() {
    var v = ws;
    ws = null; viderGardes();
    if (!v) { return; }
    v.onclose = null; v.onerror = null; v.onmessage = null;
    try { v.close(); } catch (e) { /* nothing */ }
  }
  function changer() { if (opts.surChangement) { opts.surChangement(); } }
  // A command still unanswered after 10 seconds: a notice, so as not to suggest it went through.
  function garder(n) {
    gardes[n] = window.setTimeout(function () {
      delete gardes[n];
      if (attente[n]) { delete attente[n]; refus('Pas de réponse de Home Assistant à la dernière commande.'); }
    }, 10000);
  }
  function viderGardes() { var k; for (k in gardes) { window.clearTimeout(gardes[k]); } gardes = {}; }

  function envoyer(objet, reponse, evenement) {
    if (!ws || ws.readyState !== 1) { return 0; }
    objet.id = numero++;
    if (reponse) { attente[objet.id] = reponse; }
    if (evenement) { abonnes[objet.id] = evenement; }
    ws.send(JSON.stringify(objet));
    return objet.id;
  }

  // Compact format of subscribe_entities: a = added, c = changed (+ adds, - removes), r = removed.
  function entites(ev) {
    var id, d, k, i;
    if (ev.a) { for (id in ev.a) { etats[id] = { state: ev.a[id].s, attributes: ev.a[id].a || {} }; changees[id] = 1; } }
    if (ev.r) { for (i = 0; i < ev.r.length; i++) { delete etats[ev.r[i]]; changees[ev.r[i]] = 1; } }
    if (ev.c) {
      for (id in ev.c) {
        changees[id] = 1;
        d = ev.c[id];
        if (!etats[id]) { etats[id] = { state: '', attributes: {} }; }
        if (d['+']) {
          if (d['+'].s !== undefined) { etats[id].state = d['+'].s; }
          if (d['+'].a) { for (k in d['+'].a) { etats[id].attributes[k] = d['+'].a[k]; } }
        }
        if (d['-'] && d['-'].a) { for (i = 0; i < d['-'].a.length; i++) { delete etats[id].attributes[d['-'].a[i]]; } }
      }
    }
    changer();
  }

  function brancher() {
    var r = lireRenouvellement();
    if (FIXE) { ouvrirLien(); return; }
    if (!r) { ouvrirLien(); return; }
    // A Home Assistant access token lives only 30 minutes: get a fresh one before each connection.
    dire('connexion');
    demanderJeton('grant_type=refresh_token&refresh_token=' + encodeURIComponent(r), function (rep, code) {
      if (rep) { garderJeton(rep.access_token); ouvrirLien(); return; }
      if (code === 400 || code === 401 || code === 403) { oublierJeton(); dire('jeton-manquant'); return; }
      dire('erreur-connexion');
      window.clearTimeout(relance);
      relance = window.setTimeout(brancher, 10000);
    });
  }

  function ouvrirLien() {
    var jeton = lireJeton();
    if (!jeton) { dire('jeton-manquant'); return; }
    dire('connexion');
    try { ws = new WebSocket(C.ha); } catch (e) { dire('erreur-adresse', String(e)); return; }
    ws.onmessage = function (m) {
      var msg;
      try { msg = JSON.parse(m.data); } catch (e) { return; }
      if (msg.type === 'auth_required') {
        ws.send(JSON.stringify({ type: 'auth', access_token: jeton }));
      } else if (msg.type === 'auth_invalid') {
        oublierJeton();
        dire('erreur-jeton');
        // Fixed token refused: do not erase it, retry in a minute (Home Assistant restarting, for example).
        if (FIXE) { window.clearTimeout(relance); relance = window.setTimeout(brancher, 60000); }
      } else if (msg.type === 'auth_ok') {
        viderGardes(); numero = 1; attente = {}; abonnes = {}; etats = {}; changees = { '*': 1 }; generation++;
        envoyer({ type: 'subscribe_entities', entity_ids: opts.entites || [] }, null, entites);
        dire('ok', msg.ha_version || '');
      } else if (msg.type === 'result') {
        if (attente[msg.id]) { attente[msg.id](msg.success ? msg.result : null, msg); delete attente[msg.id]; }
      } else if (msg.type === 'pong') {
        vivant = Date.now();
      } else if (msg.type === 'event') {
        if (abonnes[msg.id]) { abonnes[msg.id](msg.event); }
      }
    };
    ws.onclose = function () {
      viderGardes();
      if (lireJeton()) {
        dire('debranche');
        window.clearTimeout(relance);
        relance = window.setTimeout(brancher, 10000);
      }
    };
    ws.onerror = function () { dire('erreur-connexion'); };
  }

  // The network is back (or the page is visible again): do not wait the 10 seconds of the retry.
  // If the link still looks open, probe it; without an answer in 5 seconds it is dead: the same notice as
  // for an outage ("Home Assistant ne répond pas"), then reconnect right away.
  var vivant = 0, sonde = null;
  function presser() {
    var depart = Date.now(), lien = ws;
    if (!lireJeton()) { return; }
    if (ws && ws.readyState === 0) { return; }
    if (ws && ws.readyState === 1) {
      if (sonde) { return; }
      envoyer({ type: 'ping' });
      sonde = window.setTimeout(function () {
        sonde = null;
        if (vivant < depart && ws === lien && ws && ws.readyState === 1) { dire('debranche'); abandonner(); window.clearTimeout(relance); brancher(); }
      }, 5000);
      return;
    }
    window.clearTimeout(relance); brancher();
  }
  // Home Assistant says nothing when nothing changes: a ping every 30 seconds finds a dead link without waiting.
  window.setInterval(function () { if (ws && ws.readyState === 1) { presser(); } }, 30000);
  window.addEventListener('online', presser);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { presser(); } });
  // Fully Kiosk itself reports the network coming back when its JavaScript interface is enabled.
  if (window.fully && typeof window.fully.bind === 'function') {
    window.TABLETTE_RESEAU = presser;
    try { window.fully.bind('networkReconnect', 'TABLETTE_RESEAU();'); window.fully.bind('internetReconnect', 'TABLETTE_RESEAU();'); } catch (e) { /* nothing */ }
  }

  return {
    // opts: entites (list of ids), surEtat(state, detail), surChangement()
    demarrer: function (o) { opts = o || {}; if (jetonParAdresse() || codeParAdresse()) { return false; } brancher(); return true; },
    connecter: connecter,
    etat: function (id) { return etats[id] || null; },
    valeur: function (id) {
      var e = etats[id];
      return (!e || e.state === 'unavailable' || e.state === 'unknown' || e.state === '' || e.state === null) ? null : e.state;
    },
    nombre: function (id) {
      var v = this.valeur(id);
      return (v === null || isNaN(parseFloat(v))) ? null : parseFloat(v);
    },
    // Entities changed since the last call (then the list starts over). null: anything may have changed (reconnection).
    changees: function () { var c = changees; changees = {}; return c; },
    compte: function () { var n = 0, k; for (k in etats) { n++; } return n; },
    appeler: function (domaine, service, cible, donnees, reponse) {
      var o = { type: 'call_service', domain: domaine, service: service, service_data: donnees || {} }, n;
      if (cible) { o.target = { entity_id: cible }; }
      if (reponse) { o.return_response = true; }
      // Without a reply callback it is a command: a refusal from Home Assistant becomes an on-screen notice.
      n = envoyer(o, reponse ? function (r) { reponse(r ? r.response : null); } : function (r, msg) {
        var e = msg && msg.error;
        if (msg && gardes[msg.id]) { window.clearTimeout(gardes[msg.id]); delete gardes[msg.id]; }
        if (!msg || msg.success) { return; }
        refus('Commande refusée par Home Assistant' + (e && e.message ? ' : ' + String(e.message).substring(0, 90) : '.'));
      });
      if (!n && !reponse) { refus('Commande pas envoyée : Home Assistant ne répond pas.'); }
      if (n && !reponse) { garder(n); }
      return n;
    },
    abonner: function (objet, evenement) { return envoyer(objet, null, evenement); },
    // Command with both a reply and events (assist_pipeline/run). The reply tells whether Home Assistant accepted it.
    executer: function (objet, reponse, evenement) { return envoyer(objet, reponse, evenement); },
    // Raw binary frame (audio for an Assist pipeline). False when the link is down.
    binaire: function (donnees) { if (!ws || ws.readyState !== 1) { return false; } ws.send(donnees); return true; },
    // 0 while disconnected, otherwise a number that changes with every new login.
    lien: function () { return ws && ws.readyState === 1 && etats !== null && generation ? generation : 0; },
    demander: function (objet, reponse) { return envoyer(objet, reponse); },
    nouveauJeton: function (j) { if (j.length < 20 || !garderJeton(j)) { return false; } try { window.localStorage.removeItem(CLE_R); } catch (e) { /* nothing */ } brancher(); return true; }
  };
})();


// ===== scene.js =====
// The scenery: the mobile home under the snow, its outdoor lamps and its driveway. Drawn in SVG, no images.
// Windows and lamps follow the lights, the sky follows the sun, snow and rain follow the weather.
// Lights, in config.js order: 0 to 5 the front windows, 6 the entrance, 7 and 8 the driveway lamps,
// 9 the gable window (kids' room, the one facing the driveway, since 0.65.0).
// Mirrored since 0.61.0: the house and the driveway are drawn as before, then flipped
// as a whole by MIROIR (driveway on the left, like the Lights page plan). Texts are flipped a second time
// to read the right way (function droit). scenery.js uses MIROIR to place what goes on the house.
window.Scene = (function () {
  'use strict';
  var W = 1280, H = 800;
  // x of the 6 front windows (lights 0 to 5). Since 0.65.0, the door is between window 3 and window 4
  // (on screen: between Kitchen and Corridor). scenery.js also uses it (frost), through Scene.WX.
  var WX = [22, 110, 198, 286, 440, 528];
  // Home screen touch zones [light, x, y, width, height], in the house coordinates (before mirroring).
  // 1 unit = 1.25 px on screen (1600 px for 1280): 52 units = 65 px. No zone overlaps another, except the kids' room (9),
  // placed above the driveway ones (7 and 8), around the gable window, without covering the two lanterns
  // (x 622 and 690). Window 3 is narrowed to 84 so it does not touch the entrance zone.
  var ZONES = [[0, 8, 44, 86, 160], [1, 96, 44, 86, 160], [2, 184, 44, 86, 160], [3, 272, 44, 84, 160], [4, 426, 44, 86, 160], [5, 514, 44, 86, 160],
    [6, 358, 44, 66, 160], [7, 600, 10, 88, 200], [8, 688, 10, 92, 200], [9, 629, 32, 54, 74]];
  var LANTERNES = [622, 690];
  var CIELS = {
    nuit: { ciel: ['#030615', '#0A1642', '#1E3B7E', '#3E63AE'], monts: ['#16255A', '#1B2D66'], foret: '#0C1740', sapins: '#071030' },
    crepuscule: { ciel: ['#161A4A', '#4A2F73', '#C2587A', '#F7A56B'], monts: ['#2B2458', '#352C66'], foret: '#1A163F', sapins: '#120F33' },
    jour: { ciel: ['#3F86D9', '#6AA9E8', '#A9D0F5', '#DCEBFA'], monts: ['#7F9CCB', '#93AEDA'], foret: '#2E4A6E', sapins: '#1F3A4F' }
  };
  var racine = null, noms = [];
  // The mirror: scenery x = 860 - house x. Same place on screen as before (84 to 876 in the scenery).
  var MIROIR = 'translate(860,566) scale(-1,1)';
  function mx(x) { return 860 - x; }
  // Text inside the flipped house: flipped once more, it reads the right way.
  function droit(x) { return 'transform="scale(-1,1)" x="' + (-x) + '"'; }

  function hasard(graine) {
    return function () { graine = (graine * 1664525 + 1013904223) >>> 0; return graine / 4294967296; };
  }
  function entre(r, a, b) { return a + r() * (b - a); }
  function choix(r, t) { return t[Math.floor(r() * t.length)]; }
  function n(x) { return Math.round(x); }

  function sapin(x, base, h, w, neige, couches) {
    var p = '', i, t, haut, bas, hw;
    for (i = 0; i < couches; i++) {
      t = i / couches;
      haut = base - h + h * t * 0.82;
      bas = base - h + h * (t * 0.82 + 0.42);
      hw = w * (0.38 + 0.62 * (i + 1) / couches) / 2;
      p += '<path d="M' + x + ' ' + n(haut) + ' L' + n(x - hw) + ' ' + n(bas) + ' Q' + x + ' ' + n(bas - 6) + ' ' + n(x + hw) + ' ' + n(bas) + ' Z"/>';
      if (neige) {
        p += '<path d="M' + x + ' ' + n(haut) + ' L' + n(x - hw * 0.62) + ' ' + n(haut + (bas - haut) * 0.62) + ' Q' + n(x - hw * 0.2) + ' ' + n(haut + (bas - haut) * 0.5) + ' ' + n(x + hw * 0.1) + ' ' + n(haut + (bas - haut) * 0.56) + ' L' + n(x + hw * 0.3) + ' ' + n(haut + (bas - haut) * 0.34) + ' Z" class="hiver" fill="#E6EEFC" opacity=".92"/>';
      }
    }
    return p + '<rect x="' + (x - 4) + '" y="' + n(base - h * 0.1) + '" width="8" height="' + n(h * 0.12) + '"/>';
  }

  function etoiles() {
    var r = hasard(11), o = '', i;
    for (i = 0; i < 150; i++) {
      o += '<circle cx="' + n(entre(r, 0, W)) + '" cy="' + n(entre(r, 60, 500)) + '" r="' + choix(r, [0.6, 0.8, 0.8, 1, 1.2, 1.6]) + '" fill="#fff" opacity="' + choix(r, [0.35, 0.5, 0.7, 0.95]) + '"/>';
    }
    return o;
  }
  function foret() {
    var r = hasard(4), o = '', x;
    for (x = -10; x < 1300; x += 26) { o += sapin(x + n(entre(r, -6, 6)), 648 + n(entre(r, -10, 6)), n(entre(r, 50, 96)), n(entre(r, 26, 40)), false, 3); }
    return o;
  }
  function brillants() {
    var r = hasard(9), o = '', i;
    for (i = 0; i < 90; i++) {
      o += '<circle cx="' + n(entre(r, 0, W)) + '" cy="' + n(entre(r, 668, 795)) + '" r="' + choix(r, [0.8, 1, 1.3]) + '" fill="#fff" opacity="' + choix(r, [0.5, 0.8, 1]) + '"/>';
    }
    return o;
  }

  // A light's name, its percentage below, and the touch zone on top.
  function etiquette(i, x, nom, y) {
    y = y || 178;
    return '<text class="nomlum" id="nomlum' + i + '" ' + droit(x) + ' y="' + y + '" text-anchor="middle">' + nom + '</text>' +
      '<text class="pctlum" id="pctlum' + i + '" ' + droit(x) + ' y="' + (y + 17) + '" text-anchor="middle"></text>';
  }
  function zones(de, a) {
    return ZONES.filter(function (z) { return z[0] >= de && z[0] <= a; }).map(function (z) { return touche(z[0], z[1], z[2], z[3], z[4]); }).join('');
  }
  function touche(i, x, y, w, h) {
    return '<rect class="touche" data-lumiere="' + i + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#000" fill-opacity="0"/>';
  }

  function lueurMurale(i, x) {
    return '<g class="lueur" id="lueur' + i + '"><polygon points="' + (x - 11) + ',78 ' + (x + 11) + ',78 ' + (x + 49) + ',200 ' + (x - 49) + ',200" fill="url(#spill)" filter="url(#b8)" opacity=".8"/></g>';
  }
  function murale(i, x, dy) {
    return '<g class="lum" id="lum' + i + '" transform="translate(0,' + (dy || 0) + ')"><circle class="allumee force" cx="' + x + '" cy="69" r="20" fill="#FFC14D" opacity=".7" filter="url(#b8)"/>' +
      '<rect x="' + (x - 2.5) + '" y="56" width="5" height="5" fill="#0E1332"/><path d="M' + (x - 6) + ' 61h12l-2 16h-8z" fill="#0E1332"/>' +
      '<path class="eteinte" d="M' + (x - 3.8) + ' 63h7.6l-1.4 12h-4.8z" fill="#3B4780"/><path class="allumee force" d="M' + (x - 3.8) + ' 63h7.6l-1.4 12h-4.8z" fill="#FFE7A8"/></g>';
  }

  function maison() {
    var o = '', r = hasard(5), i, x, y, L, c;
    var cols = ['#FF5B5B', '#5BE08A', '#5BA8FF', '#FFD25B'];
    for (i = 0; i < WX.length; i++) {
      x = WX[i];
      o += '<g class="lueur" id="lueur' + i + '"><polygon points="' + (x + 2) + ',112 ' + (x + 56) + ',112 ' + (x + 104) + ',200 ' + (x - 46) + ',200" fill="url(#spill)" filter="url(#b8)" opacity=".8"/>' +
        '<rect x="' + (x - 14) + '" y="42" width="86" height="78" rx="10" fill="#FFC14D" opacity=".55" filter="url(#b14)"/></g>';
    }
    o += lueurMurale(6, 361) + lueurMurale(7, 622) + lueurMurale(8, 690);
    // The end wall (the gable), in perspective, like the real house: its window in the middle, the number,
    // and the two driveway lamps in the upper corners.
    o += '<polygon points="600,30 710,8 710,120 600,142" fill="url(#murcote)"/><polygon points="600,128 710,106 710,120 600,142" fill="#0C1030"/>';
    o += '<polygon points="598,31 655,-16 712,8" fill="#2A3263"/><rect x="649" y="2" width="12" height="9" rx="1" fill="#161B3C"/>';
    for (y = 42; y < 130; y += 11) { o += '<line x1="600" y1="' + y + '" x2="710" y2="' + (y - 22) + '" stroke="#fff" stroke-opacity=".03"/>'; }
    // The gable window: the kids' room (light 9), in perspective like the wall. Its halo on the wall goes underneath.
    o += '<g class="lueur" id="lueur9"><polygon points="616,46 694,30 694,104 616,120" fill="#FFC14D" opacity=".5" filter="url(#b14)"/></g>';
    o += '<g class="lum" id="lum9"><polygon points="632,51.6 678,42.4 678,88.4 632,97.6" fill="#0C1130" stroke="#5C69A6" stroke-width="3"/>' +
      '<path class="eteinte" d="M655 47V93M632 74.6L678 65.4" stroke="#2A3468" stroke-width="3"/>' +
      '<path class="eteinte" d="M637 90 L648 58" stroke="#8FA4E0" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>' +
      '<polygon class="allumee force" points="633.5,53 676.5,44.4 676.5,87.2 633.5,95.8" fill="url(#lit)"/>' +
      '<path class="allumee" d="M655 47V93M632 74.6L678 65.4" stroke="#B6781A" stroke-width="3"/>' +
      '<polygon points="628,97.6 682,86.8 682,91.8 628,102.6" fill="#F6F9FF"/></g><text ' + droit(605) + ' text-anchor="end" y="92" font-family="Fraunces, serif" font-style="italic" font-size="14" fill="#C9D5F1">73</text>';
    // The gable roof: the front slope, covered with snow, rises to the ridge.
    o += '<polygon points="-16,20 612,20 663,-24 35,-24" fill="url(#toit)"/>';
    o += '<rect x="0" y="128" width="600" height="14" fill="#121736"/><rect x="0" y="30" width="600" height="100" fill="url(#mur)"/>';
    for (y = 42; y < 130; y += 11) { o += '<line x1="0" y1="' + y + '" x2="600" y2="' + y + '" stroke="#fff" stroke-opacity=".045"/>'; }
    o += '<rect x="-12" y="16" width="624" height="17" fill="#4A568F"/><rect x="-12" y="30" width="624" height="3" fill="#2A3263"/>';
    o += '<path class="hiver" d="M-20 18 Q-22 -2 6 -4 Q80 -12 160 -6 Q260 -14 340 -7 Q450 -13 540 -6 Q590 -10 612 -2 Q624 4 620 18 Q610 26 596 20 Q586 28 570 20 L30 20 Q14 28 4 20 Q-10 26 -20 18Z" fill="#F6F9FF"/>';
    o += '<path class="hiver" d="M-20 18 Q-10 26 4 20 Q14 28 30 20 L570 20 Q586 28 596 20 Q610 26 620 18 L620 14 L-20 14Z" fill="#CBD8F2" opacity=".7"/>';
    // The gable edge: the snow follows both roof slopes.
    o += '<path d="M604 27 L657 -19 L716 5" fill="none" stroke="#39437A" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path class="hiver" d="M606 21 L657 -23 L718 1" fill="none" stroke="#F6F9FF" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>';
    for (x = -4; x < 610; x += 17) { L = n(entre(r, 4, 12)); o += '<path class="hiver" d="M' + x + ' 32 L' + (x + 2.5) + ' ' + (32 + L) + ' L' + (x + 5) + ' 32Z" fill="#E3ECFF" opacity=".85"/>'; }
    o += '<g id="noel">';
    for (i = 0, x = 4; x < 600; x += 21, i++) {
      c = cols[i % 4]; y = 40 + (i % 2 ? 2 : 0);
      o += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + c + '" opacity=".45" filter="url(#b3)"/><circle cx="' + x + '" cy="' + y + '" r="3" fill="' + c + '"/>';
    }
    // Christmas lights continue under the gable edge: they go up to the ridge and back down.
    for (L = 0; L <= 11; L++, i++) {
      c = cols[i % 4];
      x = L <= 5 ? 608 + 49 * L / 5 : 657 + 57 * (L - 5) / 6;
      y = L <= 5 ? 36 - 46 * L / 5 : -10 + 24 * (L - 5) / 6;
      o += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" fill="' + c + '" opacity=".45" filter="url(#b3)"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3" fill="' + c + '"/>';
    }
    o += '</g>';
    for (i = 0; i < WX.length; i++) {
      x = WX[i];
      o += '<g class="lum" id="lum' + i + '">' +
        '<rect x="' + x + '" y="58" width="58" height="50" rx="3" fill="#0C1130" stroke="#5C69A6" stroke-width="3"/>' +
        '<path class="eteinte" d="M' + (x + 29) + ' 58V108M' + x + ' 80H' + (x + 58) + '" stroke="#2A3468" stroke-width="3"/>' +
        '<path class="eteinte" d="M' + (x + 6) + ' 100 L' + (x + 20) + ' 64" stroke="#8FA4E0" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>' +
        '<rect class="allumee force" x="' + (x + 1.5) + '" y="59.5" width="55" height="47" rx="2" fill="url(#lit)"/>' +
        '<path class="allumee" d="M' + (x + 29) + ' 58V108M' + x + ' 80H' + (x + 58) + '" stroke="#B6781A" stroke-width="3"/>' +
        '<rect x="' + (x - 4) + '" y="108" width="66" height="5" rx="2" fill="#F6F9FF"/></g>';
    }
    // The door, its wreath, and the entrance lamp on its left (on the right on screen). Between windows 3 and 4 since 0.65.0.
    o += '<rect x="376" y="54" width="38" height="76" rx="2" fill="#161D46" stroke="#5C69A6" stroke-width="3"/><rect x="384" y="62" width="22" height="22" rx="2" fill="#FFD27A" opacity=".55"/>';
    o += '<g id="couronne"><circle cx="395" cy="96" r="8" fill="none" stroke="#3FAE6B" stroke-width="5"/><circle cx="395" cy="104" r="2.6" fill="#FF5B5B"/><circle cx="408" cy="98" r="1.8" fill="#FFD25B"/></g>';
    // The two driveway lamps are on the end wall, on the driveway side.
    o += murale(6, 361, 0) + murale(7, 622, -20) + murale(8, 690, -34);
    o += '<rect x="368" y="130" width="54" height="7" fill="#3B4780"/><rect x="361" y="137" width="68" height="7" fill="#323D72"/><rect class="hiver" x="366" y="128" width="58" height="4" rx="2" fill="#F6F9FF"/>';
    o += '<ellipse class="hiver" cx="300" cy="147" rx="345" ry="11" fill="#EEF3FD"/>';
    for (i = 0; i < WX.length; i++) { o += etiquette(i, WX[i] + 29, noms[i] || ''); }
    o += etiquette(6, 393, noms[6] || '');
    return o + zones(0, 6);
  }

  // The driveway: a cleared square and the car. Its two lamps are on the house; touch here to turn them on.
  // In the same coordinates as the house: the driveway is against the gable, the car nose towards the wall.
  // The car, side view: the only car drawing of the tablet (home screen, screensaver and Lights plan use it).
  function auto() {
    return '<path d="M40 146 V128 Q40 122 47 121 L58 119 L70 104 Q73 100 79 100 H110 Q116 100 119 105 L126 119 Q134 121 134 128 V146 Z" fill="#3A4685"/>' +
      '<path d="M63 119 L73 106 Q75 104 78 104 H90 V119Z M94 104 H109 Q112 104 114 107 L120 119 H94Z" fill="#0C1130"/>' +
      '<path class="hiver" d="M70 100 H112 Q116 96 110 95 H74 Q68 96 70 100Z" fill="#F6F9FF"/>' +
      '<rect x="40" y="140" width="94" height="6" fill="#222950"/><rect x="40" y="126" width="5" height="5" rx="1" fill="#FFE7A8"/><rect x="130" y="126" width="4" height="5" rx="1" fill="#FF5B5B"/>' +
      '<circle cx="60" cy="146" r="9" fill="#0A0E28"/><circle cx="60" cy="146" r="4" fill="#5C69A6"/><circle cx="114" cy="146" r="9" fill="#0A0E28"/><circle cx="114" cy="146" r="4" fill="#5C69A6"/>';
  }
  function stationnement() {
    // The asphalt starts at the foot of the gable and comes towards us, with a small snowbank on each side.
    var o = '<polygon points="598,147 713,123 776,151 661,175" fill="#2B3156"/>' +
      '<path class="hiver" d="M713 123 L776 151" stroke="#F4F7FE" stroke-width="5" stroke-linecap="round" opacity=".7"/><path class="hiver" d="M598 147 L661 175 L776 151" fill="none" stroke="#F4F7FE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>';
    // Light from the kids' room window on the asphalt (lit with lueur9, see lumiere).
    o += '<g class="lueur" id="lueur9-sol"><polygon points="636,104 678,95 744,140 650,164" fill="url(#spill)" filter="url(#b8)" opacity=".8"/></g>';
    // What covers the asphalt under the car (0.79.0, set by scenery.js): slush during a thaw, a glaze after freezing rain.
    o += '<polygon id="sol-entree" points="598,147 713,123 776,151 661,175" fill="#7C8494" opacity="0"/><path id="sol-traits" d="" fill="none" stroke="#59606F" stroke-width="6" stroke-linecap="round" opacity="0"/>';
    // The car, side view, facing the driveway window: always drawn (no detection).
    o += '<g id="auto1" transform="translate(610,8)">' + auto() + '</g>';
    // Kids' room: its name under the gable, on the same line as Driveway (a bit lower than the other names,
    // so it does not fall on the asphalt, where it was hard to read on the snow). Driveway label pushed towards the car.
    o += etiquette(9, 616, noms[9] || '', 192);
    o += '<text class="nomlum" id="nomlum7" ' + droit(712) + ' y="190" text-anchor="middle">Stationnement</text>' +
      '<text class="pctlum" id="pctlum7" ' + droit(712) + ' y="205" text-anchor="middle" data-groupe="1"></text>';
    // Driveway zones, then the kids' room one on top.
    return o + zones(7, 9);
  }

  function construire(svg, lumieres) {
    racine = svg;
    noms = (lumieres || []).map(function (l) { return l.nom; });
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
    svg.innerHTML = '<defs>' +
      '<linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop id="c0" offset="0"/><stop id="c1" offset=".45"/><stop id="c2" offset=".78"/><stop id="c3" offset="1"/></linearGradient>' +
      '<linearGradient id="neige" x1="0" y1="0" x2="0" y2="1"><stop id="n0" offset="0" stop-color="#EAF1FC"/><stop id="n1" offset="1" stop-color="#8CA5DA"/></linearGradient>' +
      '<linearGradient id="aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2BE6A0" stop-opacity="0"/><stop offset=".3" stop-color="#2BE6A0"/><stop offset=".65" stop-color="#46C8FF"/><stop offset="1" stop-color="#9A6BFF" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="mur" x1="0" y1="0" x2="0" y2="1"><stop id="m0" offset="0" stop-color="#343E72"/><stop id="m1" offset="1" stop-color="#222950"/></linearGradient>' +
      '<linearGradient id="murcote" x1="0" y1="0" x2="0" y2="1"><stop id="mc0" offset="0" stop-color="#252C5A"/><stop id="mc1" offset="1" stop-color="#161B3C"/></linearGradient>' +
      '<linearGradient id="toit" x1="0" y1="0" x2="0" y2="1"><stop id="t0" offset="0" stop-color="#C9D6F0"/><stop id="t1" offset="1" stop-color="#EEF3FD"/></linearGradient>' +
      '<linearGradient id="spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC65C" stop-opacity=".55"/><stop offset="1" stop-color="#FFC65C" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="lit" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#FFF0B8"/><stop offset="1" stop-color="#FFB534"/></radialGradient>' +
      '<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6D0" stop-opacity=".55"/><stop offset=".35" stop-color="#BFD2FF" stop-opacity=".22"/><stop offset="1" stop-color="#BFD2FF" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="halojour" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF9DC" stop-opacity=".9"/><stop offset=".3" stop-color="#FFE9A8" stop-opacity=".4"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="lune" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#FFFEF4"/><stop offset=".6" stop-color="#F3E9C4"/><stop offset="1" stop-color="#CFC395"/></radialGradient>' +
      // 0.79.0: the cloud bank of what is coming and the heavy sky of a falling barometer (scenery.js sets their colours).
      '<radialGradient id="front" cx=".5" cy=".5" r=".5"><stop id="f0" offset=".25" stop-color="#4C546B" stop-opacity=".95"/><stop id="f1" offset="1" stop-color="#4C546B" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="lourd" x1="0" y1="0" x2="0" y2="1"><stop id="l0" offset="0" stop-color="#3A4158" stop-opacity="0"/><stop id="l1" offset="1" stop-color="#3A4158" stop-opacity=".95"/></linearGradient>' +
      '<filter id="b30" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="30"/></filter>' +
      '<filter id="b14" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="b8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>' +
      '<filter id="b3" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3"/></filter></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#ciel)"/>' +
      '<g id="astres-nuit">' +
      '<path class="aurore" d="M-60 330 C 180 180, 420 310, 700 220 S 1080 120, 1360 240" fill="none" stroke="url(#aur)" stroke-width="120" opacity=".55" filter="url(#b30)"/>' +
      '<path class="aurore" d="M-60 410 C 240 290, 520 390, 820 300 S 1160 230, 1360 330" fill="none" stroke="url(#aur)" stroke-width="60" opacity=".26" filter="url(#b30)"/>' +
      etoiles() +
      '<g id="lune-g"><circle id="halolune" cx="742" cy="196" r="150" fill="url(#halo)"/><circle cx="742" cy="196" r="42" fill="url(#lune)"/><circle cx="730" cy="184" r="7" fill="#B9AE84" opacity=".22"/><circle cx="756" cy="208" r="10" fill="#B9AE84" opacity=".18"/><circle cx="748" cy="180" r="4" fill="#B9AE84" opacity=".2"/><path id="lune-ombre" fill="#0A1642" opacity=".88"/></g></g>' +
      '<g id="astre-jour"><circle id="halosoleil" cx="742" cy="196" r="170" fill="url(#halojour)"/><circle id="soleil" cx="742" cy="196" r="38" fill="#FFF3C4"/></g>' +
      '<g id="nuages"><ellipse cx="760" cy="238" rx="150" ry="20" fill="#C6D4F6" opacity=".22" filter="url(#b14)"/><ellipse cx="430" cy="360" rx="260" ry="22" fill="#9FB6EA" opacity=".12" filter="url(#b14)"/></g>' +
      '<g id="couvert"><ellipse cx="300" cy="250" rx="420" ry="70" fill="#C9D3EA" filter="url(#b30)"/><ellipse cx="820" cy="210" rx="460" ry="80" fill="#B9C5E0" filter="url(#b30)"/><ellipse cx="1150" cy="300" rx="320" ry="60" fill="#C9D3EA" filter="url(#b30)"/></g>' +
      '<g id="horizon"></g>' +
      '<path id="mont1" d="M0 640 L90 580 L170 624 L270 556 L360 612 L470 566 L560 622 L690 548 L800 618 L900 574 L1010 628 L1120 560 L1210 612 L1280 580 V800 H0Z"/>' +
      '<path id="mont2" d="M0 640 C 200 590, 420 620, 640 606 S 1050 580, 1280 616 V800 H0Z"/>' +
      '<g id="foret">' + foret() + '</g>' +
      '<path d="M0 668 C 260 640, 520 662, 800 650 S 1150 664, 1280 644 V800 H0Z" id="sol1" fill="url(#neige)"/>' +
      '<path d="M0 730 C 300 700, 640 742, 1280 712 V800 H0Z" id="sol2" fill="#B5C6EA" opacity=".45"/>' + '<g class="hiver">' + brillants() + '</g>' +
      '<g id="sapins">' + sapin(62, 716, 150, 78, true, 4) + sapin(930, 706, 160, 80, true, 4) + sapin(968, 712, 112, 58, true, 4) + '</g>' +
      '<g id="chez-nous" transform="' + MIROIR + '">' + maison() + '</g>' +
      '<g id="chez-nous-auto" transform="' + MIROIR + '">' + stationnement() + '</g>' +
      '<g id="saison"></g>' +
      '<path d="M0 786 C 300 768, 760 792, 1280 772 V800 H0Z" id="sol3" fill="#F4F7FE" opacity=".8"/>';
    ciel('nuit', 'clear-night');
  }

  function voir(id, oui) { var e = racine.querySelector('#' + id); if (e) { e.setAttribute('display', oui ? 'inline' : 'none'); } }
  function attr(id, nom, v) { var e = racine.querySelector('#' + id); if (e) { e.setAttribute(nom, v); } }

  // moment: nuit, crepuscule or jour (night, dusk, day). meteo: state of the Home Assistant weather entity.
  function ciel(moment, meteo) {
    var p = CIELS[moment] || CIELS.nuit, i;
    var gris = /cloudy|fog|rainy|pouring|snowy|hail|lightning/.test(meteo || '') && meteo !== 'partlycloudy';
    for (i = 0; i < 4; i++) { attr('c' + i, 'stop-color', p.ciel[i]); }
    attr('mont1', 'fill', p.monts[0]); attr('mont2', 'fill', p.monts[1]);
    attr('foret', 'fill', p.foret); attr('sapins', 'fill', p.sapins);
    voir('astres-nuit', moment === 'nuit' && !gris);
    voir('astre-jour', moment !== 'nuit' && !gris);
    attr('soleil', 'cy', moment === 'crepuscule' ? 560 : 196); attr('halosoleil', 'cy', moment === 'crepuscule' ? 560 : 196);
    attr('soleil', 'fill', moment === 'crepuscule' ? '#FFD9A0' : '#FFF3C4');
    voir('nuages', meteo === 'partlycloudy' || !gris);
    voir('couvert', gris);
    attr('couvert', 'opacity', moment === 'nuit' ? 0.2 : 0.75);
  }

  // allumee: true or false. intensite: 0 to 1 for a dimmable light, otherwise null.
  // absente: the light is unavailable in Home Assistant (dashed frame, "indisponible" under its name).
  function lumiere(i, allumee, intensite, absente) {
    var g = racine.querySelector('#lum' + i), l = racine.querySelector('#lueur' + i), t = racine.querySelector('#nomlum' + i), p = racine.querySelector('#pctlum' + i);
    var force = allumee ? (intensite === null ? 1 : 0.4 + 0.6 * intensite) : 1, f, k, texte;
    if (g) {
      g.setAttribute('class', allumee ? 'lum on' : (absente ? 'lum absent' : 'lum'));
      f = g.querySelectorAll('.force');
      for (k = 0; k < f.length; k++) { f[k].setAttribute('opacity', force.toFixed(2)); }
    }
    if (l) { l.setAttribute('class', allumee ? 'lueur on' : 'lueur'); l.setAttribute('opacity', force.toFixed(2)); }
    l = racine.querySelector('#lueur' + i + '-sol');
    if (l) { l.setAttribute('class', allumee ? 'lueur on' : 'lueur'); l.setAttribute('opacity', force.toFixed(2)); }
    if (t && i !== 7) { t.setAttribute('class', allumee ? 'nomlum on' : (absente ? 'nomlum absent' : 'nomlum')); }
    if (p && !p.hasAttribute('data-groupe')) {
      texte = absente ? 'indisponible' : (allumee && intensite !== null ? Math.round(intensite * 100) + ' %' : '');
      if (p.textContent !== texte) { p.textContent = texte; }
      p.setAttribute('class', absente ? 'pctlum absent' : 'pctlum');
    }
  }

  function noel(oui) { voir('noel', oui); voir('couronne', oui); }

  // Falling snow or rain, in an HTML layer above the scenery.
  function tombe(couche, sorte) {
    if (couche.getAttribute('data-sorte') === sorte) { return; }
    couche.setAttribute('data-sorte', sorte);
    couche.textContent = '';
    if (!sorte) { return; }
    var r = hasard(21), i, f, nb = sorte === 'neige' ? 46 : 60;
    for (i = 0; i < nb; i++) {
      f = document.createElement('i');
      f.className = sorte;
      f.style.left = entre(r, 0, 100).toFixed(1) + '%';
      f.style.animationDuration = (sorte === 'neige' ? entre(r, 9, 18) : entre(r, 0.7, 1.3)).toFixed(2) + 's';
      f.style.animationDelay = (-entre(r, 0, 18)).toFixed(2) + 's';
      if (sorte === 'neige') { f.style.width = f.style.height = choix(r, [4, 5, 6, 8]) + 'px'; f.style.opacity = choix(r, [0.5, 0.7, 0.9]); }
      couche.appendChild(f);
    }
  }

  // Percentage of a group (the driveway): a single text for two lamps.
  function pourcentGroupe(i, pct) { var p = racine && racine.querySelector('#pctlum' + i), t = pct > 0 ? pct + ' %' : ''; if (p && p.textContent !== t) { p.textContent = t; } }
  return { MIROIR: MIROIR, mx: mx, WX: WX, ZONES: ZONES, LANTERNES: LANTERNES, auto: auto, construire: construire, ciel: ciel, lumiere: lumiere, noel: noel, tombe: tombe, pourcentGroupe: pourcentGroupe, hasard: hasard, entre: entre, choix: choix };
})();


// ===== scenery.js =====
// Living scenery: the sky, weather and seasons of the home screen and screensaver follow what happens outside.
// - The sky changes colour with the sun's elevation. The sun moves, the moon shows its real phase.
// - Home Assistant weather brings clouds, rain, snow, sleet, fog and lightning.
// - The ground, the roof and small details follow the month: snow, snowman, melting, tulips, mowed lawn,
//   fireflies, falling leaves, pumpkins, Canada geese.
// - Christmas lights twinkle, and disappear when the Christmas theme switch is off.
// Everything that moves is made of small HTML elements animated by transform or opacity: the large SVG drawing is not redrawn.
// Since 0.79.0, Home Assistant also gives: the real rain and light at home, the wet ground, what is coming in the next hours,
// the fine strength of rain and snow, freezing rain, dew, hoar frost and mist, and the snow of the current storm.
// The wind turns a weather vane and bends the firs, the sun casts shadows, the thaw drips from the roof.
// To try a combination: add to the URL  #decor=meteo:lightning-rainy,elev:-20,mois:7,jour:15,vent:30,noel:on
window.Vivant = (function () {
  'use strict';
  var C = window.TABLETTE, K = 1778 / 1280, DY = 1000 - 800 * K;
  var cle = '', couches = null, horloge = null, vu = {}, essai = lireEssai(), reel = null, minuterieApercu = null, plie = false;

  function lireEssai() {
    var m = /decor=([^&]+)/.exec(decodeURIComponent(window.location.hash || '')), o = {};
    if (m) { m[1].split(',').forEach(function (x) { var p = x.split(':'); o[p[0]] = p[1]; }); }
    return o;
  }
  function el(id) { return document.getElementById(id); }
  function borne(x, a, b) { return Math.max(a, Math.min(b, x)); }
  var hasard = window.Scene.hasard, entre = window.Scene.entre, choix = window.Scene.choix;
  function rvb(c) { return [parseInt(c.substr(1, 2), 16), parseInt(c.substr(3, 2), 16), parseInt(c.substr(5, 2), 16)]; }
  function melange(a, b, t) {
    var x = rvb(a), y = rvb(b), i, o = '#', v;
    for (i = 0; i < 3; i++) { v = Math.round(x[i] + (y[i] - x[i]) * t).toString(16); o += v.length < 2 ? '0' + v : v; }
    return o;
  }
  function attr(id, nom, v) { var e = el(id); if (e && e.getAttribute(nom) !== String(v)) { e.setAttribute(nom, v); } }
  // On the screensaver, glucose takes the top centre: the sun and moon move to the left corner of the sky.
  var VEILLE = document.body.classList.contains('veille'), LX = VEILLE ? 96 : 742, LY = VEILLE ? 170 : 196;
  function astreX(e) { return VEILLE ? 96 : 470 + (borne(e.azim, 60, 300) - 60) / 240 * 770; }
  function ecranX(x) { return x * K; }
  function ecranY(y) { return y * K + DY; }

  // What is happening outside, with the test values from the URL when there are any.
  function soleil() {
    var s = window.HA && HA.etat(C.entites.soleil), a = (s && s.attributes) || {}, d = new Date(), h = d.getHours() + d.getMinutes() / 60;
    if (essai.elev !== undefined) { return { elev: +essai.elev, azim: essai.azim !== undefined ? +essai.azim : 180 }; }
    if (typeof a.elevation === 'number') { return { elev: a.elevation, azim: typeof a.azimuth === 'number' ? a.azimuth : 180 }; }
    return { elev: 35 * Math.sin((h - 6) / 12 * Math.PI), azim: 90 + (h - 6) * 15 };
  }
  function moment() { var e = soleil().elev; return e > 6 ? 'jour' : (e > -6 ? 'crepuscule' : 'nuit'); }
  function mesure(cle, nom, defaut) {
    var v = window.HA && C.entites[cle] ? HA.nombre(C.entites[cle]) : null;
    return essai[nom] !== undefined ? +essai[nom] : (v === null ? defaut : v);
  }
  // A text state of Home Assistant, with its test value in the URL (underscores stand for spaces).
  function texte(cle, nom, defaut) {
    var v = window.HA && C.entites[cle] ? HA.valeur(C.entites[cle]) : null;
    if (essai[nom] !== undefined) { return String(essai[nom]).replace(/_/g, ' '); }
    return v === null || v === undefined || v === 'unknown' || v === 'unavailable' ? defaut : String(v);
  }
  // What is coming in the next hours, written by a Home Assistant automation as "type|hours|pressure drop|sentence":
  // type is neige, pluie, fin-neige, fin-pluie or rien; the drop is in hPa over the next three hours.
  // Test: #decor=vient:neige,vienth:2,chute:6
  function vient() {
    var p = texte('bientot', 'bientot', 'rien|0|0|').split('|'), o = { type: p[0] || 'rien', h: +p[1] || 0, chute: +p[2] || 0, texte: p[3] || '' };
    if (essai.vient !== undefined) { o.type = essai.vient; o.h = essai.vienth !== undefined ? +essai.vienth : 2; o.texte = ''; }
    if (essai.chute !== undefined) { o.chute = +essai.chute; }
    return o;
  }
  // Weather alerts in effect (Environment Canada, through the "Météo - Alerte" sensors of Home Assistant), on a single line.
  function avis() {
    var t = [];
    if (essai.avis !== undefined) { return essai.avis.replace(/_/g, ' '); }
    ['avisMeteo', 'avisTemp', 'avisVent'].forEach(function (c) {
      var v = window.HA && C.entites[c] ? HA.valeur(C.entites[c]) : null;
      if (v && ['off', 'unknown', 'unavailable', 'Désactivé'].indexOf(v) < 0) { t.push(String(v).replace(/\s+/g, ' ')); }
    });
    return t.join('   /   ');
  }
  // Snow on the ground comes from Home Assistant. The tablet only keeps the time of the last snowfall (fresh tracks)
  // and of the last rain (puddles, rainbow).
  function suivre(e) {
    var m = {}, t = Date.now(), mouille;
    try { m = JSON.parse(window.localStorage.getItem('tablette.dehors') || '{}') || {}; } catch (x) { m = {}; }
    // During a preview of a coming day (apercu), nothing is remembered: the real weather keeps its own traces.
    if (reel === null && (t - (m.t || 0) >= 60000 || !m.t)) {
      m.t = t;
      if (/snowy/.test(e.meteo) && e.temp <= 2) { m.fraiche = t; }
      if (/rainy|pouring/.test(e.meteo)) { m.pluie = t; }
      delete m.neige;
      try { window.localStorage.setItem('tablette.dehors', JSON.stringify(m)); } catch (x) { /* nothing */ }
    }
    mouille = /rainy|pouring/.test(e.meteo);
    // In test mode, snow on the ground follows the calendar, unless the URL gives it.
    e.neige = essai.neige !== undefined ? +essai.neige : (essai.mois !== undefined ? (e.saison === 'hiver' ? 5 : 0) : borne(lu('neigeSol'), 0, 10));
    e.blanc = e.neige > 0.6;
    e.fraiche = essai.fraiche !== undefined ? essai.fraiche === 'on' : (!!m.fraiche && t - m.fraiche < 6 * 3600000);
    e.mouille = essai.mouille !== undefined ? essai.mouille === 'on' : (mouille || e.sol >= 1 || e.pleut || (!!m.pluie && t - m.pluie < 45 * 60000));
    // Puddle size, 1 to 3: the wet ground level of Home Assistant (yard rain sensor and rain fallen at the nearby station).
    e.flaques = e.mouille ? borne(Math.round(e.sol) || 2, 1, 3) : 0;
    // Thaw: snow on the ground and above zero. Glaze: freezing rain left ice behind.
    e.degel = e.blanc && e.temp > 0.5 && !/snowy/.test(e.meteo);
    e.verglas = e.glace >= 0.08;
    e.arc = essai.arc !== undefined ? essai.arc === 'on' : (!mouille && !!m.pluie && t - m.pluie < 45 * 60000 && e.elev > 4 && e.elev < 42 && (COUVERT[e.meteo] || 0) < 0.5);
  }
  // Moon elevation and snow on the ground come from Home Assistant (template sensors "TP - Décor - Hauteur lune" and "TP - Décor - Neige au sol").
  function lu(cle) { return window.HA && C.entites[cle] ? HA.nombre(C.entites[cle]) : null; }
  // Date and season come from Home Assistant (sensor.date and sensor.season), not from the device clock.
  var SAISONS = { winter: 'hiver', spring: 'printemps', summer: 'ete', autumn: 'automne' };
  function dateHA() {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(window.HA && C.entites.date ? (HA.valeur(C.entites.date) || '') : '');
    return m ? { mois: +m[2], jour: +m[3] } : null;
  }
  var PHASES = { new_moon: 0, waxing_crescent: 0.125, first_quarter: 0.25, waxing_gibbous: 0.375, full_moon: 0.5, waning_gibbous: 0.625, last_quarter: 0.75, waning_crescent: 0.875 };
  function dehors() {
    var d = new Date(), s = soleil(), w = window.HA && HA.etat(C.entites.meteo), a = (w && w.attributes) || {};
    var calcul = (((d.getTime() / 86400000 - 10962.76) % 29.530588) + 29.530588) % 29.530588 / 29.530588;
    var nom = window.HA && C.entites.lune ? HA.valeur(C.entites.lune) : null, q = window.HA && C.entites.aqhi ? HA.nombre(C.entites.aqhi) : null;
    // The moon phase comes from Home Assistant. Between two phases, the computation gives the exact shape, as long as it stays in the same phase.
    if (nom === 'full_moon') { calcul = 0.5; } else if (nom === 'new_moon') { calcul = 0; }
    else if (PHASES[nom] !== undefined && Math.abs(calcul - PHASES[nom]) > 0.09) { calcul = PHASES[nom]; }
    var dh = dateHA(), mois = essai.mois !== undefined ? +essai.mois : (dh ? dh.mois : null), jour = essai.jour !== undefined ? +essai.jour : (dh ? dh.jour : null);
    // In test mode (#decor=mois:7), the season follows the month given in the URL; otherwise it is Home Assistant's.
    var saison = essai.mois !== undefined ? ((mois === 12 || mois <= 2 || (mois === 3 && jour < 20) || (mois === 11 && jour >= 25)) ? 'hiver'
      : ((mois < 6 || (mois === 6 && jour < 21)) ? 'printemps' : ((mois < 9 || (mois === 9 && jour < 22)) ? 'ete' : 'automne')))
      : (window.HA && C.entites.saison ? (SAISONS[HA.valeur(C.entites.saison)] || null) : null);
    return {
      elev: s.elev, azim: s.azim, mois: mois, jour: jour, saison: saison,
      meteo: essai.meteo !== undefined ? essai.meteo : ((w && w.state) || ''),
      vent: essai.vent !== undefined ? +essai.vent : (typeof a.wind_speed === 'number' ? a.wind_speed : 8),
      noel: essai.noel !== undefined ? essai.noel === 'on' : (!!window.HA && HA.valeur(C.entites.noel) === 'on'),
      lune: essai.lune !== undefined ? +essai.lune : calcul,
      // The moon is only in the sky when it has really risen. Test: #decor=luneh:20
      luneh: essai.luneh !== undefined ? +essai.luneh : lu('luneHauteur'),
      aqhi: essai.aqhi !== undefined ? +essai.aqhi : (q === null ? 1 : q),
      couverture: typeof a.cloud_coverage === 'number' ? a.cloud_coverage : null,
      // Other weather and air quality measurements. Each has its test value in the URL.
      temp: mesure('dehors', 'temp', 10), humidex: mesure('humidex', 'humidex', 10), froid: mesure('refroidissement', 'froid', 0),
      rafale: mesure('rafales', 'rafale', 10), dir: mesure('directionVent', 'dir', 270), mmh: mesure('intensitePluie', 'mmh', 1),
      risque: mesure('risqueOrage', 'risque', 0), uv: mesure('uv', 'uv', 3), visi: mesure('visibilite', 'visi', 16), pm25: mesure('pm25', 'pm25', 5),
      humid: mesure('humiditeDehors', 'humid', 60), proba: mesure('probaPluie', 'proba', 0), avis: avis(),
      // Alert level, given by Home Assistant. Test: #decor=niveau:rouge
      niveau: essai.niveau !== undefined ? essai.niveau : ((window.HA && C.entites.avisNiveau && HA.valeur(C.entites.avisNiveau)) || 'aucun'),
      arrose: essai.arrose !== undefined ? essai.arrose === 'on' : (C.arrosage || []).some(function (id) { return !!window.HA && HA.valeur(id) === 'on'; }),
      // 0.79.0: computed by Home Assistant (template sensors "TP - Décor - ..."), each with its test value in the URL.
      // sol: wet ground, 0 to 3. pleut: real rain at home. sombre: real darkness of the sky, 0 to 1. glace: freezing rain glaze, 0 to 1.
      // tempete: centimetres of snow fallen in the current storm. force: fine strength of rain or snow (faible, moyenne, normale, forte,
      // with "averses" for showers). rosee: words among rosee (dew), gelee (hoar frost), brume (mist). vient: what is coming.
      // Test: #decor=sol:3,pleut:on,sombre:0.8,glace:0.7,tempete:12,force:forte_averses,rosee:gelee_brume
      sol: mesure('solMouille', 'sol', 0), pleut: texte('ilPleut', 'pleut', 'off') === 'on', sombre: borne(mesure('cielSombre', 'sombre', 0), 0, 1),
      glace: borne(mesure('verglas', 'glace', 0), 0, 1), tempete: Math.max(0, mesure('tempete', 'tempete', 0)),
      force: texte('forcePrecip', 'force', 'normale'), rosee: texte('rosee', 'rosee', 'rien'), vient: vient()
    };
  }

  var CIEL = [
    [-12, ['#030615', '#0A1642', '#1E3B7E', '#3E63AE']],
    [-6, ['#0B1440', '#27357F', '#6A5AA6', '#E08A7A']],
    [0, ['#1E2A6A', '#5A4A9A', '#E0708A', '#FFB36B']],
    [6, ['#3E73C8', '#7FA6E0', '#F2C4A0', '#FFD9A0']],
    [15, ['#3F86D9', '#6AA9E8', '#A9D0F5', '#DCEBFA']]
  ];
  var GRIS_JOUR = ['#667189', '#8791A4', '#A9B1BF', '#C6CCD6'], GRIS_NUIT = ['#05070F', '#0E1424', '#1B2438', '#2A3550'];
  var COUVERT = { 'partlycloudy': 0.15, 'cloudy': 0.6, 'fog': 0.7, 'rainy': 0.7, 'pouring': 0.85, 'snowy': 0.65, 'snowy-rainy': 0.7,
    'hail': 0.8, 'lightning': 0.88, 'lightning-rainy': 0.92, 'windy': 0.1, 'windy-variant': 0.4, 'exceptional': 0.5 };
  var NB_NUAGES = { 'sunny': 1, 'clear-night': 1, 'partlycloudy': 5, 'cloudy': 10, 'fog': 4, 'rainy': 11, 'pouring': 12, 'snowy': 9, 'snowy-rainy': 10,
    'hail': 11, 'lightning': 12, 'lightning-rainy': 12, 'windy': 3, 'windy-variant': 7, 'exceptional': 8 };
  // Daytime ground, by month: gradient top, gradient bottom, middle wave, front edge.
  var SOLS = {
    hiver: ['#F4F8FF', '#B9CBEF', '#DCE6F8', '#FFFFFF'], 3: ['#D9D6C2', '#A9A183', '#C9C4A8', '#E8E6DA'], 4: ['#B9C987', '#86A05C', '#9DB56E', '#C9D79C'],
    5: ['#9BD46E', '#58AA52', '#7CC062', '#B4E08A'], 6: ['#86CC66', '#3F9A4C', '#62B455', '#A2DB7C'], 7: ['#86CC66', '#3F9A4C', '#62B455', '#A2DB7C'],
    8: ['#93CC62', '#4C9A48', '#70B453', '#ACDB78'], 9: ['#A6C766', '#6B9A48', '#8AB257', '#BFD887'], 10: ['#CBB05C', '#9A7C3C', '#B4974B', '#DCC47A'],
    11: ['#A99C7E', '#7B6F59', '#93876B', '#C2B699']
  };

  function cielCouleurs(elev) {
    var i, a, b, t, o = [];
    if (elev <= CIEL[0][0]) { return CIEL[0][1].slice(); }
    for (i = 1; i < CIEL.length; i++) {
      if (elev <= CIEL[i][0]) {
        a = CIEL[i - 1]; b = CIEL[i]; t = (elev - a[0]) / (b[0] - a[0]);
        for (t = t, o = [], i = 0; i < 4; i++) { o.push(melange(a[1][i], b[1][i], t)); }
        return o;
      }
    }
    return CIEL[CIEL.length - 1][1].slice();
  }

  function creer(parent, classe) { var d = document.createElement('div'); d.className = classe; parent.appendChild(d); return d; }
  function preparer() {
    var s = el('tombe'), racine;
    if (couches || !s) { return !!couches; }
    racine = document.createElement('div'); racine.id = 'vif'; racine.className = 'abs';
    s.parentNode.insertBefore(racine, s.nextSibling);
    couches = { racine: racine, rayons: creer(racine, 'v-rayons'), voile: creer(racine, 'v-voile'), smog: creer(racine, 'v-smog'), chaleur: creer(racine, 'v-chaleur'), givre: creer(racine, 'v-givre'), etoiles: creer(racine, 'v-couche'), nuages: creer(racine, 'v-couche'),
      brume: creer(racine, 'v-couche'), vol: creer(racine, 'v-couche'), noel: creer(racine, 'v-couche'), betes: creer(racine, 'v-couche'),
      tombe: creer(racine, 'v-couche'), eclair: creer(racine, 'v-eclair') };
    couches.fond = document.createElement('div'); couches.fond.className = 'v-couche'; racine.insertBefore(couches.fond, couches.voile);
    couches.vapeur = creer(racine, 'v-couche'); couches.vent = creer(racine, 'v-couche'); couches.arrosoir = creer(racine, 'v-couche');
    // 0.79.0: low mist, the weather vane on the roof, and the glints and drops of dew, frost, glaze and thaw.
    couches.bas = creer(racine, 'v-couche'); couches.toit = creer(racine, 'v-couche v-chez'); couches.glace = creer(racine, 'v-couche');
    // The glass: above everything else on screen, for raindrops and the weather alert strip.
    couches.vitre = creer(el('s'), 'v-vitre');
    couches.eclair.innerHTML = '<svg width="1778" height="700" viewBox="0 0 1778 700"><path id="v-foudre" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>';
    return true;
  }
  function vider(c) { c.textContent = ''; }
  // Each layer keeps the key of what it shows: it is only rebuilt if what concerns it has changed.
  // Before, everything started over (clouds, flakes, stars, alert strip) as soon as a single number moved outside.
  var cles = {};
  // Rebuild a layer with a crossfade: the old one fades out in three seconds while the new one appears.
  function remplacer(nom) {
    var vieux = couches[nom], neuf = document.createElement('div');
    neuf.className = vieux.className.replace(/ v-(part|arrive)/g, '') + ' v-arrive';
    vieux.parentNode.insertBefore(neuf, vieux.nextSibling);
    vieux.className = vieux.className.replace(/ v-(part|arrive)/g, '') + ' v-part';
    window.setTimeout(function () { if (vieux.parentNode) { vieux.parentNode.removeChild(vieux); } }, 3200);
    couches[nom] = neuf;
    return neuf;
  }
  function point(parent, classe, x, y) { var i = document.createElement('i'); i.className = classe; i.style.left = Math.round(x) + 'px'; i.style.top = Math.round(y) + 'px'; parent.appendChild(i); return i; }

  // Clouds: blurry patches crossing the sky, more or fewer, darker or lighter.
  function nuages(e, couvert, jourT) {
    var nb = NB_NUAGES[e.meteo] === undefined ? 2 : NB_NUAGES[e.meteo], r, i, n, teinte, largeur, duree, k;
    // In fair weather, the number of clouds follows the cloud cover given by the weather.
    if (nb <= 5 && e.couverture !== null && essai.meteo === undefined) { nb = Math.max(nb <= 1 ? 0 : 3, Math.min(6, Math.round(e.couverture / 12))); }
    // Rain is coming (60 % and more): clouds multiply, darken and speed up.
    var menace = e.proba >= 60 && !/rainy|pouring|snowy|hail|lightning/.test(e.meteo);
    if (menace) { nb = Math.min(12, nb + 3); }
    r = hasard(31 + nb);
    var orage = /lightning|pouring/.test(e.meteo), pluie = /rainy|hail/.test(e.meteo);
    teinte = melange(couvert > 0.5 ? '#1E2742' : '#3A4670', orage ? '#565E70' : (pluie ? '#8690A2' : (couvert > 0.5 ? '#C4CBD6' : '#FFFFFF')), jourT);
    if (e.elev > -5 && e.elev < 7 && couvert < 0.5) { teinte = melange(teinte, '#FFB08A', 0.55); }
    if (menace) { teinte = melange(teinte, melange('#141A2E', '#5A6274', jourT), 0.5); }
    k = [nb, e.meteo, Math.round(e.vent / 10), menace, couvert > 0.5].join('|');
    if (k === cles.nuages) {
      // Same clouds as before: they keep going, only their tint follows the hour.
      Array.prototype.forEach.call(couches.nuages.children, function (c) { c.style.color = teinte; });
    } else {
    cles.nuages = k; remplacer('nuages');
    for (i = 0; i < nb; i++) {
      n = creer(couches.nuages, 'v-nuage v-n' + (i % 3));
      largeur = entre(r, 300, 620) * (couvert > 0.5 ? 1.35 : 1);
      n.style.width = Math.round(largeur) + 'px'; n.style.height = Math.round(largeur * entre(r, 0.24, 0.34)) + 'px';
      n.style.top = Math.round(entre(r, -30, couvert > 0.5 ? 380 : 250)) + 'px';
      n.style.color = teinte; n.style.opacity = (nb <= 1 ? 0.4 : entre(r, 0.55, 0.92)).toFixed(2);
      duree = entre(r, 150, 300) / borne(0.6 + e.vent / 25, 0.6, 3.2) / (menace ? 1.7 : 1);
      n.style.animationDuration = duree.toFixed(0) + 's'; n.style.animationDelay = (-entre(r, 0, duree)).toFixed(0) + 's';
    }
    }
    // The real light outside (0.79.0): when it is much darker than a clear day, the veil thickens and darkens.
    couches.voile.style.opacity = borne(Math.max((couvert - 0.3) * 0.9, e.sombre * 0.5), 0, 0.55).toFixed(2);
    couches.voile.style.color = melange(melange('#0C1224', orage ? '#3F4656' : '#9AA5B8', jourT), '#2A3142', e.sombre * 0.7);
    vider(couches.brume);
    // Fog, or a lighter mist when visibility drops below 4 km.
    if (e.meteo === 'fog' || e.visi < 4) {
      for (i = 0; i < 4; i++) {
        n = creer(couches.brume, 'v-brume'); n.style.opacity = (e.meteo === 'fog' ? 0.55 : borne((4 - e.visi) / 4 * 0.5, 0.12, 0.5)).toFixed(2);
        n.style.top = (300 + i * 90) + 'px'; n.style.color = melange('#33405E', '#E3E8F0', jourT);
        n.style.animationDuration = (70 + i * 25) + 's'; n.style.animationDelay = (-i * 19) + 's';
        n.style.animationDirection = i % 2 ? 'alternate-reverse' : 'alternate';
      }
    }
  }

  // Everything that falls: rain, shower, snow, sleet, leaves, petals.
  function semer(sorte, nb, r, e) {
    var i, f, duree;
    for (i = 0; i < nb; i++) {
      f = document.createElement('i'); f.className = 'v-' + sorte;
      f.style.left = entre(r, -8, 100).toFixed(1) + '%';
      duree = sorte === 'neige' ? entre(r, 8, 16) : (sorte === 'feuille' || sorte === 'petale' ? entre(r, 9, 17) : (sorte === 'gresil' ? entre(r, 0.9, 1.5) : entre(r, 0.6, 1.1)));
      f.style.animationDuration = duree.toFixed(2) + 's'; f.style.animationDelay = (-entre(r, 0, duree)).toFixed(2) + 's';
      // Showers: flakes and drops come in bursts (a second animation, the same rhythm for all of them).
      if (/averses/.test(e.force) && (sorte === 'neige' || sorte === 'pluie')) { f.style.animationDuration = duree.toFixed(2) + 's, 16s'; f.style.animationDelay = (-entre(r, 0, duree)).toFixed(2) + 's, 0s'; }
      if (sorte === 'neige') { f.style.width = f.style.height = choix(r, /forte/.test(e.force) ? [5, 6, 8, 11] : (/faible/.test(e.force) ? [3, 4, 5] : [4, 5, 6, 8])) + 'px'; f.style.opacity = choix(r, [0.5, 0.7, 0.9]); }
      if (sorte === 'feuille') { f.style.color = choix(r, ['#E0762A', '#C9462C', '#E8B33A', '#A8521F', '#D99A2B']); }
      if (sorte === 'petale') { f.style.color = choix(r, ['#FFC4DA', '#FFE3EE', '#FFFFFF']); }
      couches.tombe.appendChild(f);
    }
  }
  function tombe(e) {
    var r = hasard(21), m = e.meteo, sec = !/rainy|pouring|snowy|hail/.test(m), souffle = borne(Math.max(e.vent, e.rafale * 0.6) * 3, 10, 240), i, f;
    // 0.79.0: Google's fine condition gives the strength (light, moderate, heavy) and tells showers from steady precipitation.
    var force = /faible/.test(e.force) ? 0.4 : (/moyenne/.test(e.force) ? 0.7 : (/forte/.test(e.force) ? 1.7 : 1)), averses = /averses/.test(e.force) && !sec;
    // Real rain at home (yard sensor and nearby station) that the weather service does not see yet: a light rain falls.
    var vraie = e.pleut && sec && e.temp > 0 && !e.blanc;
    var gouttes = Math.round(borne((45 + e.mmh * 22) * borne(force, 0.6, 1.3), 28, 190));
    var kt = [m, e.mois, e.saison, Math.round(e.vent / 10), Math.round(e.rafale / 10), Math.round(e.mmh), e.blanc, e.rafale >= 40, e.dir > 20 && e.dir < 160, e.temp <= 0, e.force, vraie].join('|');
    if (kt === cles.tombe) { return; }
    cles.tombe = kt; remplacer('tombe');
    couches.tombe.className = couches.tombe.className.replace(/ v-bouffees/g, '') + (averses ? ' v-bouffees' : '');
    couches.tombe.style.setProperty('--dx', Math.round(souffle) + 'px');
    couches.tombe.style.setProperty('--penche', (-Math.atan(souffle / 1060) * 180 / Math.PI).toFixed(1) + 'deg');
    if (m === 'rainy') { semer('pluie', gouttes, r, e); }
    if (vraie) { semer('pluie', 40, r, e); }
    if (m === 'pouring' || m === 'lightning-rainy') { semer('pluie', Math.max(120, gouttes), r, e); }
    // Blowing snow: in winter, when gusts exceed 40 km/h, snow streaks along the ground.
    if (e.blanc && e.rafale >= 40) {
      for (i = 0; i < 46; i++) {
        f = point(couches.tombe, 'v-poudre', entre(r, -400, -40), entre(r, 600, 990));
        f.style.animationDuration = entre(r, 1.6, 3.4).toFixed(2) + 's'; f.style.animationDelay = (-entre(r, 0, 3.4)).toFixed(2) + 's'; f.style.width = Math.round(entre(r, 30, 110)) + 'px';
      }
    }
    if (m === 'snowy') { semer('neige', Math.round(64 * force), r, e); }
    if (m === 'snowy-rainy') { semer('neige', Math.round(30 * force), r, e); semer('pluie', Math.round(40 * borne(force, 0.6, 1.3)), r, e); }
    if (m === 'hail') { semer('gresil', 60, r, e); }
    if (sec && e.saison === 'automne') { semer('feuille', e.mois === 10 ? 16 : 7, r, e); }
    if (sec && e.mois === 5) { semer('petale', 10, r, e); }
  }

  // Small creatures and stars: fireflies on summer nights, butterflies on nice days, twinkling stars.
  function betes(e, couvert) {
    var r = hasard(77), i, b, sec = !/rainy|pouring|snowy|hail|lightning|fog/.test(e.meteo);
    var kb = [e.meteo, e.saison, e.mois, e.jour, Math.round(e.elev / 5), e.elev < -8, e.elev < -4, e.elev > 8, Math.round(couvert * 5)].join('|');
    if (kb === cles.betes) { return; }
    cles.betes = kb; remplacer('betes'); remplacer('etoiles');
    if (sec && e.saison === 'ete' && e.elev < -4) {
      for (i = 0; i < 14; i++) {
        b = point(couches.betes, 'v-luciole', entre(r, 100, 1240), entre(r, 640, 960));
        b.style.animationDuration = entre(r, 3, 6).toFixed(1) + 's, ' + entre(r, 9, 16).toFixed(1) + 's'; b.style.animationDelay = (-entre(r, 0, 6)).toFixed(1) + 's, ' + (-entre(r, 0, 16)).toFixed(1) + 's';
      }
    }
    if (sec && e.elev > 8 && (e.saison === 'ete' || e.mois === 5)) {
      for (i = 0; i < 3; i++) {
        b = point(couches.betes, 'v-papillon', entre(r, 140, 1100), entre(r, 870, 950));
        b.style.color = choix(r, ['#FFB02E', '#FFFFFF', '#FFE36B']);
        b.style.animationDuration = entre(r, 14, 22).toFixed(1) + 's'; b.style.animationDelay = (-entre(r, 0, 20)).toFixed(1) + 's';
        b.innerHTML = '<b></b><b></b>';
      }
    }
    if (e.elev < -6 && couvert < 0.5) {
      for (i = 0; i < 26; i++) {
        b = point(couches.etoiles, 'v-etoile', entre(r, 100, 1770), entre(r, 6, 420));
        b.style.animationDuration = entre(r, 2.2, 5.5).toFixed(1) + 's'; b.style.animationDelay = (-entre(r, 0, 5)).toFixed(1) + 's';
      }
    }
  }

  // Christmas lights: a small glow twinkling above each bulb of the drawing.
  // Christmas string lights: the same code everywhere (home screen, screensaver, Lights and Heating page plans).
  // points: a list of [x, y] in page pixels; each bulb twinkles at its own pace.
  function guirlande(couche, points) {
    var cols = ['#FF5B5B', '#5BE08A', '#5BA8FF', '#FFD25B'], r = hasard(5), b;
    vider(couche);
    points.forEach(function (p, i) {
      b = point(couche, 'v-ampoule', p[0] - 5, p[1] - 5);
      b.style.color = cols[i % 4]; b.style.animationDuration = entre(r, 1.4, 3.6).toFixed(2) + 's'; b.style.animationDelay = (-entre(r, 0, 3)).toFixed(2) + 's';
    });
  }
  function noel(e) {
    var pts = [], i, x, y, L;
    if (cles.noel === String(e.noel)) { return; }
    cles.noel = String(e.noel);
    if (!e.noel) { vider(couches.noel); return; }
    for (i = 0, x = 4; x < 600; x += 21, i++) { pts.push([ecranX(Scene.mx(x)), ecranY(40 + (i % 2 ? 2 : 0) + 566)]); }
    for (L = 0; L <= 11; L++) {
      x = L <= 5 ? 608 + 49 * L / 5 : 657 + 57 * (L - 5) / 6;
      y = L <= 5 ? 36 - 46 * L / 5 : -10 + 24 * (L - 5) / 6;
      pts.push([ecranX(Scene.mx(x)), ecranY(y + 566)]);
    }
    guirlande(couches.noel, pts);
    sapins();
  }
  // String lights wound around the two snowy fir trees of the scenery (the same drawing as scene.js: sapin(62, 716, 150, 78) and sapin(930, 706, 160, 80)).
  function sapins() {
    var cols = ['#FF5B5B', '#5BE08A', '#5BA8FF', '#FFD25B', '#FFFFFF'], r = hasard(11), b, n = 0;
    // Their own box, so that the lights bend with the firs in the gusts (0.79.0).
    var boite = creer(couches.noel, 'v-sapins-lum');
    [[62, 716, 150, 78], [930, 706, 160, 80]].forEach(function (s) {
      var haut = s[1] - s[2] + 14, bas = s[1] - s[2] * 0.14, t, a, x, y;
      for (t = 0; t <= 1.0001; t += 0.018) {
        a = t * 4.5 * 2 * Math.PI;
        if (Math.cos(a) < -0.15) { continue; }
        y = haut + t * (bas - haut);
        x = s[0] + Math.sin(a) * (s[3] / 2) * (0.18 + 0.72 * t);
        b = point(boite, 'v-ampoule v-sapin', ecranX(x) - 4, ecranY(y + t * 6) - 4);
        b.style.color = cols[n++ % cols.length]; b.style.animationDuration = entre(r, 1.2, 3.2).toFixed(2) + 's'; b.style.animationDelay = (-entre(r, 0, 3)).toFixed(2) + 's';
      }
      // The star on top.
      b = point(boite, 'v-etoile-sapin', ecranX(s[0]) - 9, ecranY(s[1] - s[2]) - 14);
    });
  }

  // Ground by month: what grows, what lies around, what melts. Drawn once in the SVG, without animation.
  function fleur(x, y, c, h) {
    return '<path d="M' + x + ' ' + y + 'v-' + h + '" stroke="#3F8A45" stroke-width="2"/><circle cx="' + x + '" cy="' + (y - h) + '" r="4" fill="' + c + '"/><circle cx="' + x + '" cy="' + (y - h) + '" r="1.6" fill="#FFE36B"/>';
  }
  function tulipe(x, y, c) {
    return '<path d="M' + x + ' ' + y + 'v-13" stroke="#3F8A45" stroke-width="2"/><path d="M' + (x - 4) + ' ' + (y - 13) + 'q4 6 8 0 l-1 -8 l-3 4 l-3 -4z" fill="' + c + '"/>';
  }
  function touffe(x, y, c) { return '<path d="M' + x + ' ' + y + 'l-3 -8M' + x + ' ' + y + 'v-10M' + x + ' ' + y + 'l3 -8" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round"/>'; }
  function citrouille(x, y, k) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + k + ')"><ellipse cx="0" cy="-8" rx="12" ry="9" fill="#E8791F"/><ellipse cx="0" cy="-8" rx="5" ry="9" fill="#F29A3A"/><path d="M0 -17 q2 -6 6 -5" stroke="#4F7A2E" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  }
  // The house is mirrored (scene.js): what touches the house is drawn as before then flipped with it (x -> 960 - x).
  function surMaison(m) { return m ? '<g transform="translate(960,0) scale(-1,1)">' + m + '</g>' : ''; }
  // The three firs of the scenery, as scene.js draws them: x, base, height, width.
  var SAPINS = [[62, 716, 150, 78], [930, 706, 160, 80], [968, 712, 112, 58]];
  // What lies on the fir branches: a glaze with small icicles (freezing rain) or a white edge (hoar frost).
  function surSapins(c, op, glacons) {
    var p = '', q = '';
    SAPINS.forEach(function (s) {
      var i, t, bas, hw, k;
      for (i = 0; i < 4; i++) {
        t = i / 4; bas = s[1] - s[2] + s[2] * (t * 0.82 + 0.42); hw = s[3] * (0.38 + 0.62 * (i + 1) / 4) / 2;
        p += 'M' + (s[0] - hw).toFixed(0) + ' ' + bas.toFixed(0) + ' Q' + s[0] + ' ' + (bas - 6).toFixed(0) + ' ' + (s[0] + hw).toFixed(0) + ' ' + bas.toFixed(0);
        if (glacons) { for (k = -2; k <= 2; k++) { q += 'M' + (s[0] + k * hw * 0.42).toFixed(0) + ' ' + (bas - 3 + Math.abs(k) * 1.5).toFixed(0) + 'v' + (4 + Math.abs(k + i) % 3 * 2); } }
      }
    });
    return '<g class="v-chez-svg" fill="none" stroke="' + c + '" stroke-linecap="round" opacity="' + op.toFixed(2) + '"><path d="' + p + '" stroke-width="' + (glacons ? 2.4 : 4) + '"/>' + (q ? '<path d="' + q + '" stroke-width="1.5"/>' : '') + '</g>';
  }
  // Shadows (0.79.0): the house and the firs cast a shadow away from the sun, long when it is low, gone under an overcast sky.
  function ombres(e, couvert) {
    var op = borne((0.5 - couvert) * 0.7, 0, 0.3) * borne((e.elev - 2) / 8, 0, 1) * (1 - e.sombre), sx = astreX(e), o = '', j;
    function jet(x, h) { var L = borne(h / Math.tan(Math.max(e.elev, 3) * Math.PI / 180), 0, h * 2.2) * 0.42; return [borne((x - sx) / 500, -1.2, 1.2) * L, 4 + L * 0.3]; }
    if (op < 0.03) { return ''; }
    SAPINS.forEach(function (s) {
      var q = jet(s[0], s[2]);
      o += '<polygon points="' + (s[0] - s[3] * 0.4).toFixed(0) + ',' + s[1] + ' ' + (s[0] + s[3] * 0.4).toFixed(0) + ',' + s[1] + ' ' + (s[0] + q[0]).toFixed(0) + ',' + (s[1] + q[1]).toFixed(0) + '"/>';
    });
    j = jet(560, 170); j[0] = borne(j[0], -90, 90);
    o += '<polygon points="262,721 858,721 ' + (858 + j[0]).toFixed(0) + ',' + (721 + j[1]).toFixed(0) + ' ' + (262 + j[0]).toFixed(0) + ',' + (721 + j[1]).toFixed(0) + '"/>';
    return '<g class="v-chez-svg" fill="' + (e.blanc ? '#4A63A8' : '#0B1A3A') + '" opacity="' + op.toFixed(2) + '">' + o + '</g>';
  }
  // Weather dependent details: snowbanks, fresh tracks, puddles, frosted windows, icicles, thaw, frosted or snowy car, freezing rain glaze.
  function details(e) {
    var o = '', m = '', WX = Scene.WX, i, x, r = hasard(90), L, t, g, base;
    // Snowbanks: deep snow on the ground, or a storm in progress. They rise with the centimetres fallen in the storm (0.79.0).
    if (e.blanc && (e.neige >= 6 || e.tempete >= 2)) {
      base = e.neige >= 6 ? e.neige : 3; t = Math.min(e.tempete, 20);
      // They only grow upwards: their foot stays where it was, clear of the room names.
      m += '<ellipse cx="400" cy="' + (716 - t * 0.35).toFixed(0) + '" rx="345" ry="' + (8 + base + t * 0.35).toFixed(0) + '" fill="#F4F8FF"/>';
      o += '<ellipse cx="930" cy="' + (742 - t * 0.5).toFixed(0) + '" rx="90" ry="' + (6 + base * 1.5 + t * 0.5).toFixed(0) + '" fill="#F4F8FF"/><ellipse cx="30" cy="' + (750 - t * 0.4).toFixed(0) + '" rx="60" ry="' + (5 + base + t * 0.4).toFixed(0) + '" fill="#EEF3FD"/>';
    }
    if (e.blanc && e.fraiche) {
      for (i = 0; i < 9; i++) { x = 495 + i * 13 + (i % 2 ? 5 : -5); m += '<ellipse cx="' + x + '" cy="' + (724 + i * 8.6).toFixed(0) + '" rx="4" ry="2.4" fill="#7F93C9" opacity=".55"/>'; }
      m += '<path d="M770 742 L850 800 M800 735 L890 800" stroke="#8FA3D6" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none"/>';
    }
    // Puddles: few and small when the ground is only wet, more and larger when a lot of rain fell (0.79.0).
    if (e.mouille && !e.blanc) {
      m += '<polygon points="698,713 813,689 876,717 761,741" fill="#9FC0FF" opacity=".16"/><path d="M722 706v22M790 694v22" stroke="#FFC65C" stroke-width="5" stroke-linecap="round" opacity=".25"/>';
      L = e.flaques; t = L === 1 ? 0.6 : (L === 3 ? 1.35 : 1);
      for (i = 0; i < (L === 1 ? 2 : (L === 3 ? 6 : 4)); i++) {
        x = [150, 520, 700, 880, 330, 1060][i];
        o += '<ellipse cx="' + x + '" cy="' + (778 + i % 2 * 8) + '" rx="' + ((46 + i % 4 * 8) * t).toFixed(0) + '" ry="' + (6 * t).toFixed(1) + '" fill="#C4DBFF" opacity=".75"/><ellipse cx="' + (x - 10) + '" cy="' + (776 + i % 2 * 8) + '" rx="' + (16 * t).toFixed(0) + '" ry="1.6" fill="#fff" opacity=".6"/>';
      }
    }
    if (e.temp <= -12) {
      for (i = 0; i < WX.length; i++) {
        x = WX[i] + 100;
        m += '<path d="M' + x + ' 674 v-16 q12 10 22 8 q10 -6 18 2 q10 6 18 -4 v10z" fill="#EAF2FF" opacity=".5"/><path d="M' + x + ' 624 h16 l-16 14z M' + (x + 58) + ' 624 h-14 l14 12z" fill="#EAF2FF" opacity=".45"/>';
      }
    }
    if (e.temp <= -15) { for (x = 104; x < 700; x += 31) { L = Math.round(entre(r, 14, 30)); m += '<path d="M' + x + ' 598 L' + (x + 3) + ' ' + (598 + L) + ' L' + (x + 6) + ' 598Z" fill="#E3ECFF" opacity=".92"/>'; } }
    // Thaw (0.79.0): what is left of the icicles drips from the roof edge (the slush of the driveway is under the car, see maj).
    if (e.degel) {
      for (x = 120; x < 700; x += 62) { L = Math.round(entre(r, 7, 13)); m += '<path d="M' + x + ' 598 L' + (x + 2.5) + ' ' + (598 + L) + ' L' + (x + 5) + ' 598Z" fill="#E3ECFF" opacity=".85"/>'; }
    }
    // Snow on the car while it snows, thicker as the storm goes on (0.79.0); otherwise frosted windows at zero and below.
    t = Math.min(e.tempete, 14) * 0.6;
    if (/snowy/.test(e.meteo) || (e.blanc && e.tempete >= 1)) {
      m += '<g transform="translate(710,574)"><path d="M67 102 Q70 ' + (86 - t).toFixed(0) + ' 92 ' + (86 - t).toFixed(0) + ' Q114 ' + (86 - t).toFixed(0) + ' 117 102 Z" fill="#FFFFFF"/><path d="M40 127 Q44 ' + (116 - t * 0.6).toFixed(0) + ' 59 ' + (117 - t * 0.6).toFixed(0) + ' L60 122 Q47 122 45 128Z" fill="#FFFFFF"/></g>';
    } else if (e.temp <= 0) { m += '<g transform="translate(710,574)"><path d="M63 119 L73 106 Q75 104 78 104 H90 V119Z M94 104 H109 Q112 104 114 107 L120 119 H94Z" fill="#EAF2FF" opacity=".55"/></g>'; }
    // Freezing rain (0.79.0): a shiny glaze on the car, the driveway, the lawn and the fir branches.
    if (e.verglas) {
      g = borne(0.3 + e.glace * 0.6, 0.3, 0.9);
      m += '<g transform="translate(710,574)" fill="none" stroke="#E6F4FF" stroke-linecap="round" opacity="' + g.toFixed(2) + '"><path d="M68 101 H116" stroke-width="3"/><path d="M42 125 Q46 117 59 118" stroke-width="2.5"/><path d="M72 103v6M84 103v9M97 103v5M110 103v8" stroke-width="1.6"/></g>';
      for (i = 0; i < 4; i++) {
        x = [210, 560, 760, 1090][i];
        o += '<ellipse cx="' + x + '" cy="' + (780 + i % 2 * 7) + '" rx="' + (70 + i * 10) + '" ry="5" fill="#E4F0FF" opacity="' + (g * 0.5).toFixed(2) + '"/><path d="M' + (x - 30) + ' ' + (778 + i % 2 * 7) + ' h34" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity="' + (g * 0.8).toFixed(2) + '"/>';
      }
      o += surSapins('#DFF1FF', g, true);
    } else if (/gelee/.test(e.rosee)) { o += surSapins('#F2F7FF', 0.6, false); }
    return o + surMaison(m);
  }
  function sol(e) {
    var r = hasard(40 + e.mois), o = '', mm = '', i, x, y, m = e.mois, vert = SOLS[m] ? melange(SOLS[m][1], '#1F4A2A', 0.45) : '#2F6B3A';
    if (e.blanc) {
      if (m === 1 || m === 2) {
        // The snowman: right of the house, in front of the fir tree (the driveway is on the left since mirroring).
        o += '<g transform="translate(885,744)"><ellipse cx="0" cy="2" rx="20" ry="5" fill="#8CA5DA" opacity=".5"/><circle cx="0" cy="-12" r="14" fill="#FFFFFF"/><circle cx="0" cy="-33" r="10" fill="#FFFFFF"/><circle cx="0" cy="-49" r="7.5" fill="#FFFFFF"/>' +
          '<circle cx="-2.6" cy="-51" r="1.2" fill="#1B2140"/><circle cx="2.6" cy="-51" r="1.2" fill="#1B2140"/><path d="M0 -48 l8 2 l-8 1z" fill="#F0862A"/><path d="M-7 -42 h14 l-2 4 h-10z" fill="#D93A3A"/><path d="M4 -40 l5 12 h-5z" fill="#D93A3A"/>' +
          '<rect x="-6" y="-62" width="12" height="7" fill="#1B2140"/><rect x="-9" y="-56" width="18" height="2.5" fill="#1B2140"/><path d="M-10 -34 l-12 -8M10 -34 l12 -8" stroke="#6B4A2E" stroke-width="2" stroke-linecap="round"/>' +
          '<circle cx="0" cy="-30" r="1.3" fill="#1B2140"/><circle cx="0" cy="-24" r="1.3" fill="#1B2140"/>' + (m === 2 ? '<path d="M-4 -14 q-5 -6 0 -8 q4 0 4 4 q0 -4 4 -4 q5 2 0 8 l-4 4z" fill="#E0457B"/>' : '') + '</g>';
      }
      return o + details(e);
    }
    // Mower stripes, all summer.
    if (m >= 6 && m <= 8) { for (x = -80; x < 1300; x += 150) { o += '<polygon points="' + x + ',668 ' + (x + 66) + ',668 ' + (x + 116) + ',800 ' + (x + 20) + ',800" fill="#fff" opacity=".07"/>'; } }
    // Melting snow patches, in March and April.
    if (m === 3 || m === 4) {
      for (i = 0; i < (m === 3 ? 12 : 5); i++) { x = entre(r, 0, 1280); y = choix(r, [entre(r, 778, 797), entre(r, 778, 797), x < 90 || x > 900 ? entre(r, 700, 730) : entre(r, 778, 797)]); o += '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + entre(r, 26, 60).toFixed(0) + '" ry="' + entre(r, 4, 8).toFixed(0) + '" fill="#F4F8FF" opacity=".88"/>'; }
      mm += '<ellipse cx="400" cy="716" rx="300" ry="7" fill="#F4F8FF" opacity="' + (m === 3 ? 0.85 : 0.35) + '"/>';
    }
    // Grass: tufts, thicker as the season goes on.
    for (i = 0; i < (m === 3 ? 0 : (m === 4 ? 40 : (m === 11 ? 30 : (m === 12 || m <= 2 ? 14 : 90)))); i++) {
      x = entre(r, 0, 1280); y = choix(r, [entre(r, 702, 730), entre(r, 768, 798), entre(r, 768, 798)]);
      o += touffe(x.toFixed(0), y.toFixed(0), vert);
    }
    // The flower bed along the house (not in front of the door), and flowers in the lawn.
    if (m === 4) { for (x = 112; x < 690; x += 46) { if (x < 460 || x > 526) { mm += '<path d="M' + x + ' 718v-7" stroke="#3F8A45" stroke-width="2"/><ellipse cx="' + x + '" cy="709" rx="2.6" ry="4" fill="' + choix(r, ['#8E6BD9', '#FFE36B', '#FFFFFF']) + '"/>'; } } }
    if (m === 5) { for (x = 110; x < 692; x += 15) { if (x < 460 || x > 526) { mm += tulipe(x, 719, choix(r, ['#E8423F', '#FFC83A', '#FF7FB0', '#FFFFFF', '#B36BE0'])); } } }
    if (m >= 6 && m <= 9) {
      for (x = 108; x < 694; x += 12) { if (x < 460 || x > 526) { mm += fleur(x, 720, choix(r, ['#FF6B8A', '#FFFFFF', '#FFB02E', '#B58CFF', '#FF5B5B', '#6BC6FF']), Math.round(entre(r, 7, 14))); } }
      for (i = 0; i < 26; i++) { o += fleur(entre(r, 0, 1280).toFixed(0), entre(r, 772, 797).toFixed(0), choix(r, ['#FFFFFF', '#FFE36B', '#FFB8D1']), 6); }
    }
    if (m === 5) { for (i = 0; i < 34; i++) { x = entre(r, 0, 1280); y = entre(r, 772, 797); o += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="3" fill="#FFD83A"/>'; } }
    // Autumn dead leaves, then October pumpkins on each side of the door.
    if (m >= 9 && m <= 11) {
      for (i = 0; i < (m === 9 ? 30 : (m === 10 ? 130 : 70)); i++) {
        x = entre(r, 0, 1280); y = choix(r, [entre(r, 700, 730), entre(r, 766, 798), entre(r, 766, 798)]);
        o += '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="5" ry="2.6" fill="' + choix(r, ['#E0762A', '#C9462C', '#E8B33A', '#A8521F', '#8A5A2B']) + '" transform="rotate(' + Math.round(entre(r, -60, 60)) + ' ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"/>';
      }
    }
    if (m === 10) { mm += citrouille(460, 720, 1) + citrouille(534, 722, 0.8) + citrouille(546, 724, 0.55); }
    return o + surMaison(mm) + details(e);
  }

  // What happens now and then: a lightning bolt, a flock of birds, a shooting star.
  function eclair() {
    var r = Math.random, x = 250 + r() * 1300, y = 0, d = 'M' + x.toFixed(0) + ' 0', c = couches.eclair;
    while (y < 420 + r() * 160) { x += (r() - 0.5) * 120; y += 40 + r() * 60; d += ' L' + x.toFixed(0) + ' ' + y.toFixed(0); }
    el('v-foudre').setAttribute('d', d);
    c.className = 'v-eclair'; void c.offsetWidth; c.className = 'v-eclair flash';
    // Thunderclap: the screen shakes for a fraction of a second.
    el('s').classList.add('v-secousse'); window.setTimeout(function () { el('s').classList.remove('v-secousse'); }, 450);
  }
  function vol(e) {
    var g = creer(couches.vol, 'v-vol'), nb, i, o, outardes = (e.mois === 10 || e.mois === 4) && Math.random() < 0.6;
    nb = outardes ? 9 : 2 + Math.floor(Math.random() * 4);
    g.style.top = Math.round(40 + Math.random() * 260) + 'px';
    if (Math.random() < 0.5) { g.className = 'v-vol v-retour'; }
    for (i = 0; i < nb; i++) {
      o = creer(g, 'v-oiseau');
      if (outardes) { o.style.left = (Math.abs(i - 4) * 26) + 'px'; o.style.top = ((i - 4) * 14) + 'px'; }
      else { o.style.left = Math.round(Math.random() * 90) + 'px'; o.style.top = Math.round(Math.random() * 50) + 'px'; }
      o.style.animationDelay = (-Math.random()).toFixed(2) + 's';
    }
    window.setTimeout(function () { if (g.parentNode) { g.parentNode.removeChild(g); } }, 46000);
  }
  function filante() {
    var f = point(couches.vol, 'v-filante', 500 + Math.random() * 1100, 20 + Math.random() * 180);
    window.setTimeout(function () { if (f.parentNode) { f.parentNode.removeChild(f); } }, 1500);
  }
  function plier(e) {
    var s = el('sapins'), b = couches.noel.querySelector('.v-sapins-lum'), a = borne(e.rafale / 10, 2, 7) * ((e.dir > 20 && e.dir < 160) ? 1 : -1);
    if (!s) { return; }
    plie = true;
    [s, b].forEach(function (x) { if (x) { x.style.setProperty('--plie', a.toFixed(1) + 'deg'); x.classList.add('v-plie'); } });
    window.setTimeout(function () { [s, b].forEach(function (x) { if (x) { x.classList.remove('v-plie'); } }); }, 1300);
    window.setTimeout(function () { plie = false; }, 2800);
  }
  // The weather vane on the roof (0.79.0): its arrow points where the wind comes from, seen from the front
  // (east on the right, like the clouds), and it wobbles more and faster as the gusts grow.
  function girouette(e) {
    var k = [Math.round(e.dir / 10), Math.round(e.rafale / 5)].join('|'), g = couches.toit.firstChild, s;
    if (k === cles.girouette && g) { return; }
    cles.girouette = k;
    if (!g) {
      g = creer(couches.toit, 'v-girouette'); g.innerHTML = '<i class="v-mat"></i><i class="v-croix"></i><i class="v-fleche"></i>';
      g.style.left = Math.round(ecranX(Scene.mx(120)) - 30) + 'px'; g.style.top = Math.round(ecranY(566 - 24) - 54) + 'px';
    }
    s = Math.sin(e.dir * Math.PI / 180); if (Math.abs(s) < 0.22) { s = s < 0 ? -0.22 : 0.22; }
    g.style.setProperty('--s', s.toFixed(2)); g.style.setProperty('--a', borne(e.rafale / 250, 0.02, 0.3).toFixed(2));
    g.style.setProperty('--t', borne(5 - e.rafale / 12, 0.7, 5).toFixed(1) + 's');
  }
  // The horizon, behind the mountains, drawn in the SVG (0.79.0).
  // What is coming: a bank of clouds on the side the wind comes from, bigger as the hour gets closer (six hours and less).
  // Barometer: when the pressure is to fall by 3 hPa and more in three hours, a heavy sky weighs on the horizon.
  function horizon(e, jourT) {
    var h = el('horizon'), o = '', c, k, x, neige = e.vient.type === 'neige', gauche = !(e.dir > 20 && e.dir < 160);
    if (!h) { return; }
    if (/^(neige|pluie)$/.test(e.vient.type) && e.vient.h <= 6) {
      c = melange(neige ? '#39425E' : '#161C30', neige ? '#98A1B6' : '#3E465C', jourT);
      attr('f0', 'stop-color', c); attr('f1', 'stop-color', c);
      // The home screen hides the horizon behind the house and the squares: the bank towers from the side, well into the sky.
      k = borne(1 - e.vient.h / 7, 0.2, 0.95); x = gauche ? -40 : 1320;
      o += '<g opacity="' + k.toFixed(2) + '" fill="url(#front)"><ellipse cx="' + x + '" cy="600" rx="' + (420 + k * 260).toFixed(0) + '" ry="' + (230 + k * 200).toFixed(0) + '"/><ellipse cx="' + (x + (gauche ? 380 : -380)) + '" cy="640" rx="' + (300 + k * 160).toFixed(0) + '" ry="' + (110 + k * 110).toFixed(0) + '"/></g>';
    }
    if (e.vient.chute >= 3) {
      c = melange('#05070F', '#3A4158', jourT); attr('l0', 'stop-color', c); attr('l1', 'stop-color', c);
      o += '<rect x="0" y="180" width="1280" height="480" fill="url(#lourd)" opacity="' + borne((e.vient.chute - 2) / 6, 0.25, 0.8).toFixed(2) + '"/>';
    }
    if (h.getAttribute('data-cle') !== o) { h.setAttribute('data-cle', o); h.innerHTML = o; }
  }
  function tic() {
    var e = vu, sec;
    if (!e.meteo && e.meteo !== '') { return; }
    sec = !/rainy|pouring|snowy|hail|lightning|fog/.test(e.meteo);
    if (/lightning/.test(e.meteo) && Math.random() < 1 / 6) { eclair(); }
    // Gusts (0.79.0): now and then the firs bend with the wind, their lights with them, then straighten up.
    // The drawing only moves during the gust, about a second: the rest of the time nothing is redrawn.
    if (e.rafale >= 20 && !plie && !document.body.classList.contains('en-ciel') && Math.random() < borne(e.rafale / 300, 0.07, 0.3)) { plier(e); }
    // Thunderstorm coming: when the thunderstorm risk is 40 % or more, heat lightning in the distance, without bolts.
    if (!/lightning/.test(e.meteo) && e.risque >= 40 && e.elev < 10 && Math.random() < 1 / 22) { el('v-foudre').setAttribute('d', ''); couches.eclair.className = 'v-eclair'; void couches.eclair.offsetWidth; couches.eclair.className = 'v-eclair flash loin'; }
    if (sec && e.elev > 5 && e.saison !== 'hiver' && couches.vol.childNodes.length < 2 && Math.random() < 1 / 50) { vol(e); }
    // Shooting stars, many more during the Perseids (around August 12) and the Geminids (around December 13).
    if (sec && e.elev < -8 && (COUVERT[e.meteo] || 0) < 0.3 && Math.random() < (((e.mois === 8 && e.jour >= 10 && e.jour <= 14) || (e.mois === 12 && e.jour >= 12 && e.jour <= 15)) ? 1 / 6 : 1 / 70)) { filante(); }
  }

  // Extra effects: sunrise and sunset, milky way, moon halo, rainbow, morning mist, vent steam,
  // visible wind, sprinkler, drops on the glass, weather alert strip, snow on the panels, glass tinted by the weather.
  function extras(e, couvert) {
    var r = hasard(53), i, g, t, pluie = /rainy|pouring/.test(e.meteo), sec = !/rainy|pouring|snowy|hail|lightning|fog/.test(e.meteo);
    var vraie = e.pleut && sec && e.temp > 0 && !e.blanc, rosee = /rosee/.test(e.rosee) && !e.blanc, gelee = /gelee/.test(e.rosee), brume = /brume/.test(e.rosee), r2 = hasard(59);
    var illum = e.luneh > 0 ? 1 - Math.abs(e.lune - 0.5) * 2 : 0, b = document.body;
    var sx = ecranX(astreX(e)), sy = ecranY(252 - borne(e.elev, -4, 65) / 65 * 112);
    var aube = e.elev > -4 && e.elev < 8 && couvert < 0.6;
    var kx = [e.meteo, e.mois, aube ? Math.round(e.elev) + '/' + Math.round(e.azim / 2) : '', e.elev < -12, e.elev < -6, e.elev > -2 && e.elev < 12, e.azim < 180, Math.round(couvert * 5), Math.round(illum * 4),
      e.humid >= 85, e.arc, Math.round(astreX(e) / 100), e.temp <= -5, Math.round(e.rafale / 10), e.dir > 20 && e.dir < 160, e.arrose, e.blanc, e.avis, e.humidex >= 30 && e.elev > 0, e.froid <= -15, e.rosee, e.degel, e.verglas, vraie, Math.round(e.elev / 4)].join('|');
    if (kx === cles.extras) { return; }
    cles.extras = kx; remplacer('fond'); remplacer('vapeur'); remplacer('vent'); remplacer('arrosoir'); remplacer('vitre'); remplacer('bas'); remplacer('glace');
    if (e.elev > -4 && e.elev < 8 && couvert < 0.6) {
      g = creer(couches.fond, 'v-aube'); g.style.left = Math.round(sx - 700) + 'px'; g.style.top = Math.round(sy - 330) + 'px'; g.style.opacity = (0.8 - couvert).toFixed(2);
    }
    if (e.elev < -12 && couvert < 0.15 && illum < 0.3) {
      g = creer(couches.fond, 'v-voie');
      for (i = 0; i < 80; i++) { point(g, 'v-poussiere', entre(r, 0, 1500), 150 + entre(r, -1, 1) * entre(r, 0, 1) * 125).style.opacity = entre(r, 0.3, 0.9).toFixed(2); }
    }
    if (e.elev < -6 && e.humid >= 85 && couvert < 0.6 && illum > 0.4) {
      g = creer(couches.fond, 'v-anneau'); g.style.left = Math.round(ecranX(LX) - 190) + 'px'; g.style.top = Math.round(ecranY(LY) - 190) + 'px';
    }
    if (e.arc) { g = creer(creer(couches.fond, 'v-arc-ciel'), 'v-arc'); g.style.left = (sx < 889 ? 500 : -140) + 'px'; }
    // Low mist near the ground: humid summer mornings, or whenever the air is saturated (temperature at the dew point, 0.79.0).
    // It has its own layer: the fog layer is emptied each time the clouds are checked.
    if ((sec && e.mois >= 6 && e.mois <= 9 && e.elev > -2 && e.elev < 12 && e.azim < 180 && e.humid >= 85) || brume) {
      for (i = 0; i < 2; i++) {
        g = creer(couches.bas, 'v-brume'); g.style.top = (590 + i * 70) + 'px'; g.style.color = melange('#56638A', '#F1F5FA', borne((e.elev + 6) / 21, 0, 1));
        g.style.opacity = (brume ? 0.45 : borne((12 - e.elev) / 24, 0.15, 0.5)).toFixed(2); g.style.animationDuration = (60 + i * 30) + 's';
      }
    }
    // Dew on the lawn, hoar frost: small glints in the grass (0.79.0).
    if (rosee || gelee) {
      for (i = 0; i < 18; i++) {
        g = point(couches.glace, 'v-eclat' + (rosee ? ' v-rosee' : ''), ecranX(entre(r2, 0, 1280)), ecranY(choix(r2, [entre(r2, 704, 728), entre(r2, 772, 798), entre(r2, 772, 798)])));
        t = entre(r2, 2.4, 5.5); g.style.animationDuration = t.toFixed(1) + 's'; g.style.animationDelay = (-entre(r2, 0, t)).toFixed(1) + 's';
      }
    }
    // Freezing rain glaze: glints on the car, the firs, the driveway and the lawn.
    if (e.verglas) {
      [[158, 674, 1], [200, 696, 1], [173, 715, 1], [62, 640, 1], [40, 690, 1], [930, 625, 1], [950, 680, 1], [968, 650, 1], [560, 782, 0], [760, 780, 0], [1090, 786, 0], [210, 780, 0]].forEach(function (p) {
        g = point(couches.glace, 'v-eclat' + (p[2] ? ' v-chez' : ''), ecranX(p[0]), ecranY(p[1]));
        t = entre(r2, 1.8, 4.5); g.style.animationDuration = t.toFixed(1) + 's'; g.style.animationDelay = (-entre(r2, 0, t)).toFixed(1) + 's';
      });
    }
    // Thaw: drops fall from the roof edge, under each melting icicle.
    if (e.degel) {
      for (i = 0; i < 10; i++) {
        g = point(couches.glace, 'v-degel v-chez', ecranX(960 - (122.5 + i * 62)) - 2, ecranY(606));
        t = entre(r2, 1.6, 3.4); g.style.animationDuration = t.toFixed(1) + 's'; g.style.animationDelay = (-entre(r2, 0, t)).toFixed(1) + 's';
      }
    }
    if (e.temp <= -5) { for (i = 0; i < 3; i++) { point(couches.vapeur, 'v-vapeur', ecranX(Scene.mx(655)) - 10, ecranY(566) - 8).style.animationDelay = (-i * 1.7).toFixed(1) + 's'; } }
    couches.noel.style.setProperty('--balance', borne(e.rafale / 10, 0, 6).toFixed(1) + 'px');
    if (e.rafale >= 30) {
      for (i = 0; i < 7; i++) {
        g = point(couches.vent, 'v-vent', entre(r, -500, -200), entre(r, 120, 900)); g.style.width = Math.round(entre(r, 160, 380)) + 'px';
        t = entre(r, 4, 8); g.style.animationDuration = t.toFixed(1) + 's'; g.style.animationDelay = (-entre(r, 0, t)).toFixed(1) + 's';
      }
    }
    couches.vent.style.transform = (e.dir > 20 && e.dir < 160) ? 'scaleX(-1)' : '';
    if (e.arrose && !e.blanc) { g = creer(couches.arrosoir, 'v-arrosoir'); for (i = 0; i < 12; i++) { point(g, 'v-jet', 0, 0).style.animationDelay = (-i * 0.1).toFixed(1) + 's'; } }
    if (pluie || vraie || e.meteo === 'lightning-rainy') {
      for (i = 0; i < (vraie ? 6 : (e.meteo === 'rainy' ? 10 : 16)); i++) {
        g = point(couches.vitre, 'v-goutte', entre(r, 110, 1740), entre(r, 20, 880));
        t = entre(r, 8, 16); g.style.width = t.toFixed(0) + 'px'; g.style.height = (t * 1.25).toFixed(0) + 'px';
        t = entre(r, 7, 15); g.style.animationDuration = t.toFixed(1) + 's'; g.style.animationDelay = (-entre(r, 0, t)).toFixed(1) + 's';
      }
    }
    if (e.avis) {
      g = creer(couches.vitre, 'v-avis'); t = document.createElement('span'); t.textContent = e.avis; g.appendChild(t);
      t.style.animationDuration = Math.round(borne(e.avis.length / 5, 16, 120)) + 's';
    }
    b.classList.toggle('v-accumule', /snowy/.test(e.meteo));
    b.classList.toggle('v-alerte', !!e.avis);
    b.classList.toggle('v-t-chaud', e.humidex >= 30 && e.elev > 0);
    b.classList.toggle('v-t-froid', e.froid <= -15);
    b.classList.toggle('v-t-pluie', pluie);
  }

  function maj() {
    var e, k, c, i, couvert, jourT, gris, orage, p, s, scene, r, x, y, d, f, palette, clair;
    if (!preparer()) { return; }
    e = dehors();
    // No date or season from Home Assistant: wait, do not guess.
    if (!e.mois || !e.jour || !e.saison) { return; }
    // No moon elevation or snow on the ground from Home Assistant: wait as well.
    if (e.luneh === null || (essai.neige === undefined && essai.mois === undefined && lu('neigeSol') === null)) { return; }
    suivre(e);
    if (document.body.getAttribute('data-avis') !== e.niveau) { document.body.setAttribute('data-avis', e.niveau); }
    k = [e.saison, e.mois, e.meteo, Math.round(e.elev), Math.round(e.azim / 2), e.noel, Math.round(e.vent / 5), Math.round(e.lune * 30), Math.round(borne(e.luneh, -1, 3) * 2), Math.round(e.aqhi), e.couverture === null ? '' : Math.round(e.couverture / 12),
      Math.round(e.neige), e.fraiche, e.mouille, e.arc, e.avis, e.arrose, e.proba >= 60, Math.round(e.humid / 5), e.temp <= -5, e.temp <= -12, e.temp <= -15, e.humidex >= 30, e.froid <= -15,
      Math.round(e.temp / 2), e.humidex >= 35, e.froid <= -25, Math.round(e.rafale / 10), e.dir > 20 && e.dir < 160, Math.round(e.mmh), e.risque >= 40, Math.round(e.uv / 3), Math.round(Math.min(e.visi, 5)), Math.round(e.pm25 / 10),
      e.sol, e.pleut, Math.round(e.sombre * 10), Math.round(e.glace * 5), Math.round(e.tempete), e.force, e.rosee, e.vient.type, Math.round(e.vient.h), Math.round(e.vient.chute), e.temp > 0.5, Math.round(e.dir / 10)].join('|');
    if (k === cle) { return; }
    cle = k; vu = e;
    scene = el('scene');
    couvert = COUVERT[e.meteo] || 0; jourT = borne((e.elev + 6) / 21, 0, 1); orage = /lightning|pouring/.test(e.meteo);

    // The sky: the colour of the hour, pulled towards grey by the cloud cover.
    c = cielCouleurs(e.elev);
    for (i = 0; i < 4; i++) {
      gris = melange(GRIS_NUIT[i], GRIS_JOUR[i], jourT);
      if (orage) { gris = melange(gris, '#10131C', 0.38); }
      // The real light outside (0.79.0): a truly dark day pulls the sky towards a darker grey, whatever the weather service says.
      if (e.sombre > 0) { gris = melange(gris, '#1A1F2E', e.sombre * 0.45); }
      attr('c' + i, 'stop-color', melange(c[i], gris, borne(couvert * 1.3 + e.sombre * 0.5, 0, 1)));
    }
    attr('nuages', 'display', 'none'); attr('couvert', 'display', 'none');

    // The sun follows its real path: it rises on the left, peaks in the middle, sets on the right.
    x = astreX(e); y = e.elev >= 0 ? 252 - borne(e.elev, 0, 65) / 65 * 112 : 252 - e.elev * 12;
    attr('soleil', 'cx', x.toFixed(0)); attr('soleil', 'cy', y.toFixed(0)); attr('halosoleil', 'cx', x.toFixed(0)); attr('halosoleil', 'cy', y.toFixed(0));
    // The sun reddens behind smoke (fine particles), and grows during a heat wave.
    attr('soleil', 'fill', e.pm25 >= 35 ? '#FF8A4A' : (e.elev < 8 ? '#FFD9A0' : '#FFF3C4'));
    attr('halosoleil', 'r', e.humidex >= 35 ? 240 : 170);
    attr('astre-jour', 'display', e.elev > -5 ? 'inline' : 'none'); attr('astre-jour', 'opacity', borne(1 - couvert * 1.15 - e.sombre, 0, 1).toFixed(2));
    s = couches.rayons.style;
    s.left = Math.round(ecranX(x) - 260) + 'px'; s.top = Math.round(ecranY(y) - 260) + 'px';
    s.opacity = (e.elev > 8 && couvert < 0.3 && e.pm25 < 35 && e.sombre < 0.3 ? borne(0.4 + e.uv * 0.04 + (e.humidex >= 35 ? 0.2 : 0), 0.4, 0.9) : 0);

    // Moon, stars and aurora: at night only. The moon shows its phase.
    attr('astres-nuit', 'display', e.elev < -4 ? 'inline' : 'none');
    attr('astres-nuit', 'opacity', (borne((-e.elev - 4) / 5, 0, 1) * borne(1 - couvert * 1.2, 0, 1)).toFixed(2));
    if (VEILLE) { attr('lune-g', 'transform', 'translate(' + (LX - 742) + ',' + (LY - 196) + ')'); }
    // Not risen: no moon. It fades in during its first degrees above the horizon.
    attr('lune-g', 'opacity', borne((e.luneh + 0.5) / 3, 0, 1).toFixed(2));
    p = e.lune; r = 42 * Math.abs(Math.cos(2 * Math.PI * p));
    d = 'M742 154 A42 42 0 0 ' + (p < 0.5 ? 0 : 1) + ' 742 238 A' + r.toFixed(1) + ' 42 0 0 ' + ((p < 0.25 || (p >= 0.5 && p < 0.75)) ? 0 : 1) + ' 742 154Z';
    attr('lune-ombre', 'd', Math.abs(p - 0.5) < 0.03 ? '' : d);
    // The full moon has a large halo. At new moon, almost nothing is left.
    attr('halolune', 'r', Math.round(60 + 190 * (1 - Math.abs(p - 0.5) * 2)));
    // Smog: when the air quality health index rises, a yellowish veil covers the sky and the landscape.
    couches.smog.style.opacity = borne(Math.max((e.aqhi - 3) * 0.07, (e.pm25 - 25) / 150), 0, 0.5).toFixed(2);
    // Heat wave (humidex 35 and more): the air shimmers above the ground. Deep cold (wind chill -25 and below): frost in the corners.
    couches.chaleur.className = 'v-chaleur' + (e.humidex >= 35 && e.elev > 0 ? ' on' : '');
    couches.givre.style.opacity = e.froid <= -25 ? borne((-e.froid - 20) / 20, 0.25, 0.8).toFixed(2) : 0;
    // East wind pushes clouds and rain to the left, west wind to the right.
    couches.nuages.style.transform = couches.tombe.style.transform = (e.dir > 20 && e.dir < 160) ? 'scaleX(-1)' : '';
    scene.classList.toggle('sans-aurore', !(e.saison === 'hiver' && couvert < 0.2 && (e.jour % 3 === 0 || essai.aurore === 'on')));

    // The house: its walls lighten during the day, the roof is white with snow in winter and shingled the rest of the year.
    attr('m0', 'stop-color', melange('#343E72', '#5E6CA8', jourT)); attr('m1', 'stop-color', melange('#222950', '#4A5790', jourT));
    attr('mc0', 'stop-color', melange('#252C5A', '#4A5790', jourT)); attr('mc1', 'stop-color', melange('#161B3C', '#3A4578', jourT));
    if (e.blanc) { attr('t0', 'stop-color', melange('#C9D6F0', '#E8EEFA', jourT)); attr('t1', 'stop-color', melange('#EEF3FD', '#FFFFFF', jourT)); }
    else { attr('t0', 'stop-color', melange('#2E3764', '#59638F', jourT)); attr('t1', 'stop-color', melange('#3A4478', '#6C77A6', jourT)); }
    scene.classList.toggle('sans-neige', !e.blanc);

    // The ground: the month's colour, darkened in the evening and at night. Snow stays light under the moon.
    palette = e.blanc ? SOLS.hiver : (SOLS[e.mois] || SOLS[11]);
    f = [];
    for (i = 0; i < 4; i++) {
      if (e.blanc) { f.push(melange(melange(['#EAF1FC', '#8CA5DA', '#B5C6EA', '#F4F7FE'][i], ['#F6E6EC', '#B0A8D8', '#D5C8E6', '#FBEFF2'][i], borne((e.elev + 8) / 8, 0, 1)), palette[i], borne((e.elev - 2) / 10, 0, 1))); }
      else { f.push(melange(melange(melange(palette[i], '#0B1540', 0.7), melange(palette[i], '#6A4A7A', 0.35), borne((e.elev + 8) / 8, 0, 1)), palette[i], borne((e.elev - 2) / 10, 0, 1))); }
      // Ground frost: outside winter, when it is zero or below, the lawn turns white.
      if (!e.blanc && (e.temp <= 0 || /gelee/.test(e.rosee))) { f[i] = melange(f[i], '#E8F0FF', 0.38); }
    }
    attr('n0', 'stop-color', f[0]); attr('n1', 'stop-color', f[1]); attr('sol2', 'fill', f[2]); attr('sol3', 'fill', f[3]);
    scene.classList.toggle('sol-fonce', !e.blanc);
    // The driveway surface under the car (scene.js, 0.79.0): slush during a thaw, a glaze after freezing rain.
    attr('sol-entree', 'fill', e.verglas ? '#DCEBFF' : '#7C8494'); attr('sol-entree', 'opacity', e.verglas ? (0.2 + e.glace * 0.4).toFixed(2) : (e.degel ? 0.55 : 0));
    attr('sol-traits', 'd', e.verglas ? 'M635 146 l40 -9 M680 156 l46 -10' : 'M630 142 L692 170 M686 130 L748 158'); attr('sol-traits', 'stroke', e.verglas ? '#FFFFFF' : '#59606F');
    attr('sol-traits', 'stroke-width', e.verglas ? 2 : 6); attr('sol-traits', 'opacity', e.verglas ? 0.6 : (e.degel ? 0.45 : 0));
    s = el('saison');
    if (s) {
      k = [e.blanc, e.mois, e.fraiche, e.mouille, e.temp <= -12, e.temp <= -15, e.temp <= 0, /snowy/.test(e.meteo), Math.round(e.neige), e.flaques, e.degel, e.verglas, Math.round(e.glace * 5), Math.round(e.tempete), /gelee/.test(e.rosee),
        Math.round(astreX(e) / 40), Math.round(Math.min(e.elev, 40) / 3), Math.round(Math.min(couvert, 0.5) * 10), Math.round(e.sombre * 5)].join('|');
      if (s.getAttribute('data-cle') !== k) { s.setAttribute('data-cle', k); s.innerHTML = ombres(e, couvert) + sol(e); } s.setAttribute('opacity', (0.5 + 0.5 * jourT).toFixed(2));
    }

    nuages(e, couvert, jourT); tombe(e); betes(e, couvert); noel(e); extras(e, couvert); girouette(e); horizon(e, jourT);
    if (!horloge) { horloge = window.setInterval(tic, 1000); }
  }

  // Preview (0.79.0, Weather page): play the weather of a coming day in the sky for a few seconds, then come back to the real one.
  // o: test values like those of the URL (meteo, temp, vent...); without o, the preview stops at once.
  function apercu(o, ms) {
    var k;
    if (minuterieApercu) { window.clearTimeout(minuterieApercu); minuterieApercu = null; }
    if (reel === null) { reel = essai; }
    if (o) { essai = {}; for (k in reel) { essai[k] = reel[k]; } for (k in o) { essai[k] = o[k]; } }
    else { essai = reel; reel = null; }
    cle = ''; maj();
    if (o) { minuterieApercu = window.setTimeout(function () { apercu(null); }, ms || 15000); }
  }
  // oublier: the next maj redraws everything, even if nothing changed outside (after scene.js redid the base sky).
  // pause: the home screen is hidden behind the screensaver; the scenery timer stops (maj restarts it).
  function pause(oui) { if (oui && horloge) { window.clearInterval(horloge); horloge = null; } }
  // couche('tombe'): the layer of falling things, which the Lights page shows on its plan (0.62.0). Nothing changes on the home screen.
  return { maj: maj, moment: moment, dehors: dehors, guirlande: guirlande, pause: pause, apercu: apercu, enApercu: function () { return reel !== null; }, oublier: function () { cle = ''; },
    couche: function (nom) { return couches ? couches[nom] || null : null; } };
})();


// ===== common.js =====
// What the home screen and the screensaver share: texts, formats, scaling, scenery wired to Home Assistant.
window.Commun = (function () {
  'use strict';
  var C = window.TABLETTE, HA = window.HA, Scene = window.Scene;
  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var METEO = {
    'clear-night': 'ciel dégagé', 'sunny': 'ensoleillé', 'partlycloudy': 'partiellement nuageux', 'cloudy': 'nuageux',
    'fog': 'brouillard', 'rainy': 'pluie', 'pouring': 'forte pluie', 'snowy': 'neige', 'snowy-rainy': 'neige et pluie',
    'windy': 'venteux', 'windy-variant': 'venteux', 'lightning': 'orage', 'lightning-rainy': 'orage', 'hail': 'grêle', 'exceptional': 'temps exceptionnel'
  };

  // Fonts are loaded upfront, so that text appearing later is not shown in a fallback font.
  if (document.fonts && document.fonts.load) {
    ['400 20px Outfit', '500 20px Outfit', '600 20px Outfit', '300 20px Fraunces', '500 20px Fraunces', 'italic 400 20px Fraunces'].forEach(function (f) { document.fonts.load(f); });
  }

  function el(id) { return document.getElementById(id); }
  // Helpers shared by the home screen, the pages and the screensaver (they used to exist in three copies).
  // propre: text coming from Home Assistant, made safe before it enters the page.
  function propre(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // variable: true if this light's brightness can be set. pourcent: its brightness from 0 to 100 (100 for a light that is on without dimming).
  function variable(id) {
    var e = HA.etat(id), m = e && e.attributes && e.attributes.supported_color_modes;
    return !!m && m.length > 0 && !(m.length === 1 && m[0] === 'onoff');
  }
  function pourcent(id) {
    var e = HA.etat(id);
    if (!e || e.state !== 'on') { return 0; }
    return typeof e.attributes.brightness === 'number' ? Math.max(1, Math.round(e.attributes.brightness / 2.55)) : 100;
  }
  function texte(id, t) { var e = el(id); if (e && e.textContent !== t) { e.textContent = t; } }
  // The large animated weather icon (Weather page, home screen, screensaver): its parts are shown or hidden by the w-... classes of style.css.
  function iconeMeteo() {
    var nuage = '<svg viewBox="0 0 100 62" aria-hidden="true"><path d="M26 58a19 19 0 0 1 1-38 27 27 0 0 1 51 6 16 16 0 0 1-2 32z"/></svg>';
    return '<span class="mi-soleil"><svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#FFD25B" stroke-width="7" stroke-linecap="round"><path d="M50 6v12M50 82v12M6 50h12M82 50h12M19 19l9 9M72 72l9 9M19 81l9-9M72 28l9-9"/></g><circle cx="50" cy="50" r="23" fill="#FFD25B"/></svg></span>' +
      '<span class="mi-lune"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M70 62A32 32 0 1 1 42 18a26 26 0 0 0 28 44z" fill="#F4EBC8"/></svg><i></i><i></i><i></i></span>' +
      '<span class="mi-nuage n2">' + nuage + '</span><span class="mi-nuage n1">' + nuage + '</span>' +
      '<span class="mi-eclair"><svg viewBox="0 0 40 60" aria-hidden="true"><path d="M24 2L6 34h12l-5 24 21-34H21z" fill="#FFE36B"/></svg></span>' +
      '<span class="mi-gouttes"><i></i><i></i><i></i><i></i><i></i></span><span class="mi-flocons"><i></i><i></i><i></i><i></i><i></i></span><span class="mi-brume"><i></i><i></i><i></i></span>';
  }
  // Text too long for its box scrolls gently back and forth instead of being cut (what is playing on the radio).
  function defile(e, t) {
    var i, d;
    if (!e) { return; }
    if (!t) { if (e.textContent !== '') { e.textContent = ''; } e.classList.remove('df'); return; }
    i = e.firstChild && e.firstChild.className && String(e.firstChild.className).indexOf('dfi') === 0 ? e.firstChild : null;
    if (!i) { e.textContent = ''; i = document.createElement('i'); i.className = 'dfi'; e.appendChild(i); e.classList.add('df'); }
    if (i.textContent !== t) { i.textContent = t; }
    d = Math.round(i.offsetWidth - e.clientWidth);
    if (d > 4) {
      if (e.getAttribute('data-d') !== String(d)) { e.setAttribute('data-d', String(d)); i.style.setProperty('--d', (-d - 6) + 'px'); i.style.animationDuration = Math.max(7, Math.round(d / 20) + 5) + 's'; }
      if (i.className !== 'dfi va') { i.className = 'dfi va'; }
    } else if (i.className !== 'dfi') { i.className = 'dfi'; e.removeAttribute('data-d'); }
  }
  function fr(x, decimales) {
    if (x === null) { return null; }
    var t = x.toFixed(decimales);
    if (parseFloat(t) === 0) { t = t.replace('-', ''); }
    return t.replace('.', ',');
  }
  function degres(id, decimales) { var v = fr(HA.nombre(id), decimales || 0); return v === null ? '?' : v + '°'; }

  // The page is drawn for 1778 x 1000, then fitted to the screen: everything is 10 % smaller than at 1600 x 900.
  // Using "zoom" (the page is laid out again at the right size, crisp text, and the thunderstorm shake no longer loses the scale).
  // To try the old way (transform: scale): #echelle=transform in the URL.
  function echelle() {
    var s = el('s'), k = Math.min(window.innerWidth / 1778, window.innerHeight / 1000);
    var x = Math.round((window.innerWidth - 1778 * k) / 2), y = Math.round((window.innerHeight - 1000 * k) / 2);
    if ('zoom' in s.style && !/echelle=transform/.test(window.location.hash)) {
      s.style.zoom = String(k);
      s.style.transform = (x || y) ? 'translate(' + (x / k).toFixed(1) + 'px,' + (y / k).toFixed(1) + 'px)' : '';
    } else {
      s.style.zoom = '';
      s.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + k + ')';
    }
  }

  function horloge() {
    var d = new Date(), m = d.getMinutes();
    texte('heure', d.getHours() + ':' + (m < 10 ? '0' + m : m));
    texte('date', JOURS[d.getDay()] + ' ' + d.getDate() + (d.getDate() === 1 ? 'er ' : ' ') + MOIS[d.getMonth()]);
  }
  // Runs fn right away, then just after each new minute (0.73.0): the clock turns on time instead of up to
  // 10 seconds late, and the page wakes up 6 times less often. The delay is recomputed each time, so it never drifts.
  function chaqueMinute(fn) {
    fn();
    window.setTimeout(function () { chaqueMinute(fn); }, 60250 - Date.now() % 60000);
  }

  function moment() {
    var s = HA.etat(C.entites.soleil), h;
    if (window.Vivant) { return window.Vivant.moment(); }
    if (s && s.attributes && typeof s.attributes.elevation === 'number') {
      return s.attributes.elevation > 6 ? 'jour' : (s.attributes.elevation > -6 ? 'crepuscule' : 'nuit');
    }
    h = new Date().getHours();
    return (h >= 8 && h < 16) ? 'jour' : ((h >= 7 && h < 17) ? 'crepuscule' : 'nuit');
  }

  function decor() {
    var m = HA.valeur(C.entites.meteo) || '', i, e, allumee, k = moment() + '|' + m;
    // The base sky is only redrawn if the time of day or the weather changes. Otherwise it put the sun back at its starting
    // position on every Home Assistant update, while its rays stayed at the right height.
    if (k !== decor.cle) { decor.cle = k; Scene.ciel(moment(), m); if (window.Vivant) { window.Vivant.oublier(); } }
    Scene.noel(window.Vivant ? window.Vivant.dehors().noel : HA.valeur(C.entites.noel) === 'on');
    for (i = 0; i < C.lumieres.length; i++) {
      e = HA.etat(C.lumieres[i].id); allumee = !!e && e.state === 'on';
      Scene.lumiere(i, allumee, allumee && e.attributes && typeof e.attributes.brightness === 'number' ? e.attributes.brightness / 255 : null, !!e && e.state === 'unavailable');
      // A lamp in a group: the percentage shown is the group's, under the first lamp of the group.
      if (C.lumieres[i].groupe && (i === 0 || C.lumieres[i - 1].groupe !== C.lumieres[i].groupe)) {
        e = HA.etat(C.lumieres[i].groupe);
        Scene.pourcentGroupe(i, e && e.state === 'on' ? (typeof e.attributes.brightness === 'number' ? Math.max(1, Math.round(e.attributes.brightness / 2.55)) : 0) : 0);
      }
    }
    if (window.Vivant) {
      // The living scenery handles the sky, the weather and the seasons. An error in there must never block the page.
      Scene.tombe(el('tombe'), '');
      try { window.Vivant.maj(); } catch (erreur) { if (window.console) { window.console.error(erreur); } }
    } else {
      Scene.tombe(el('tombe'), /snowy/.test(m) ? 'neige' : (/rainy|pouring/.test(m) ? 'pluie' : ''));
    }
    document.body.classList.remove('nuit', 'crepuscule', 'jour');
    document.body.classList.add(moment());
  }

  function meteo() {
    var m = HA.valeur(C.entites.meteo), r = fr(HA.nombre(C.entites.ressenti), 0);
    texte('dehors', degres(C.entites.dehors));
    texte('ciel-texte', (r === null ? '' : 'ressenti ' + r + '°, ') + (m ? (METEO[m] || m) : 'météo indisponible'));
  }

  // Active alerts: one line per alert, across all cards.
  function alertes() {
    var t = [], i, v;
    for (i = 0; i < C.alertes.length; i++) {
      v = HA.valeur(C.alertes[i]);
      if (v !== null && v !== 'off' && v !== 'Désactivé') { t = t.concat(String(v).split('\n')); }
    }
    return t.filter(function (x) { return x.trim() !== ''; });
  }

  // True if this calendar's events must not be shown: work during a day off.
  function cache(id) { return id === C.calendrierTravail && HA.valeur(C.entites.conge) === 'on'; }

  function identifiants() {
    var t = [], k;
    for (k in C.entites) { t.push(C.entites[k]); }
    C.lumieres.forEach(function (f) { t.push(f.id); if (f.groupe) { t.push(f.groupe); } });
    C.lecteurs.forEach(function (l) { t.push(l.id); });
    if (window.Pages) { t = t.concat(window.Pages.entites()); }
    return t.concat(C.alertes).filter(function (id, i, tous) { return tous.indexOf(id) === i; });
  }

  // Glucose trend arrow, for a 34 by 24 drawing: flat, diagonal or straight,
  // and two arrows side by side when rising or falling quickly. Nothing if the trend is unknown.
  var FLECHES = { rising: -90, rising_slightly: -45, steady: 0, falling_slightly: 45, falling: 90 };
  function fleche(t) {
    if (t === 'rising_quickly') { return '<path d="M10 20V4M5 9l5-5 5 5M24 20V4M19 9l5-5 5 5"/>'; }
    if (t === 'falling_quickly') { return '<path d="M10 4v16M5 15l5 5 5-5M24 4v16M19 15l5 5 5-5"/>'; }
    if (FLECHES[t] === undefined) { return ''; }
    return '<g transform="rotate(' + FLECHES[t] + ' 17 12)"><path d="M9 12h16M19 6l6 6-6 6"/></g>';
  }
  // Scale of the glucose curves: 2 to 10 over 55 % of the height, 10 to 22 over the rest, so lows stand out.
  function glyY(v) { var c = Math.max(2, Math.min(22, v)); return c <= 10 ? (c - 2) / 8 * 0.55 : 0.55 + (c - 10) / 12 * 0.45; }
  // Glucose curve (screensaver and Glucose page): it draws the readings as Home Assistant gives them.
  // pts: [{ t, v }], v null when there is no reading: the line stops and resumes, the gap stays visible.
  function courbeGly(pts, heures, L, H, id) {
    var duree = heures * 3600000, debut = Date.now() - duree, s = C.seuils, haut = 8, bas = H - 32, i, n = 0, d = '', leve = true, h = '', t, px, pas, dernier = null;
    var p = pts.filter(function (q) { return q.t >= debut; });
    function y(v) { return bas - glyY(v) * (bas - haut); }
    function x(q) { return Math.max(0, (q - debut) / duree * (L - 14)); }
    function o(v) { return ((y(v) - y(22)) / (y(2) - y(22))).toFixed(3); }
    for (i = 0; i < p.length; i++) {
      if (p[i].v === null) { leve = true; continue; }
      d += (leve ? 'M' : 'L') + x(p[i].t).toFixed(1) + ' ' + y(p[i].v).toFixed(1); leve = false; dernier = p[i]; n++;
    }
    if (n < 2) { return ''; }
    pas = heures <= 6 ? 1 : 3;
    t = new Date(debut); t.setMinutes(0, 0, 0); t = t.getTime() + 3600000;
    for (; t <= Date.now(); t += 3600000) {
      if (new Date(t).getHours() % pas) { continue; }
      px = x(t);
      if (px < 60 || px > L - 25) { continue; }
      h += '<path d="M' + px.toFixed(1) + ' ' + (H - 28) + 'v6" stroke="#fff" stroke-opacity=".3" stroke-width="2"/><text x="' + px.toFixed(1) + '" y="' + (H - 3) + '" text-anchor="middle" font-size="19" fill="#fff" fill-opacity=".6">' + new Date(t).getHours() + ' h</text>';
    }
    // Colours: red below 3, green in range, yellow towards 15, red at 20 and above.
    return '<defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="' + y(22).toFixed(1) + '" y2="' + y(2).toFixed(1) + '">' +
      '<stop offset="' + o(20) + '" stop-color="#FF4D4D"/><stop offset="' + o(15) + '" stop-color="#E8BC2A"/><stop offset="' + o(8.5) + '" stop-color="#27C05A"/><stop offset="' + o(4.4) + '" stop-color="#27C05A"/><stop offset="' + o(3) + '" stop-color="#FF4D4D"/></linearGradient></defs>' +
      '<rect x="0" y="' + y(s.haut).toFixed(1) + '" width="' + L + '" height="' + (y(s.bas) - y(s.haut)).toFixed(1) + '" fill="#fff" fill-opacity=".08"/>' +
      '<path d="M0 ' + y(s.tresHaut).toFixed(1) + 'H' + L + '" stroke="#fff" stroke-opacity=".16" stroke-width="2" stroke-dasharray="4 10"/>' +
      '<text x="8" y="' + (y(s.tresHaut) - 6).toFixed(1) + '" font-size="18" fill="#fff" fill-opacity=".5">' + fr(s.tresHaut, 0) + '</text>' +
      '<text x="8" y="' + (y(s.haut) - 6).toFixed(1) + '" font-size="18" fill="#fff" fill-opacity=".5">' + fr(s.haut, 0) + '</text>' +
      '<text x="8" y="' + (y(s.bas) - 6).toFixed(1) + '" font-size="18" fill="#fff" fill-opacity=".5">' + fr(s.bas, 1) + '</text>' +
      '<path d="' + d + '" fill="none" stroke="url(#' + id + ')" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' + h +
      '<circle cx="' + x(dernier.t).toFixed(1) + '" cy="' + y(dernier.v).toFixed(1) + '" r="8" fill="#F7F3E8"/>';
  }
  // Glucose readings of the last hours, for the screensaver and Glucose page curves.
  // One reading per sensor update: its time comes from the "reading time" entity, its value from the glucose entity
  // (Home Assistant does not store the same value twice in a row, so the value alone does not tell whether there was a reading).
  // When more than 15 minutes are missing between two readings, an empty point is inserted between them:
  // the curve stops and resumes. No data, nothing invented.
  var TROU = 15 * 60000;
  function lecturesGly(heures, suite) {
    var id = C.entites.glycemie, idL = C.entites.glycemieLecture;
    HA.demander({ type: 'history/history_during_period', start_time: new Date(Date.now() - heures * 3600000).toISOString(), entity_ids: [id, idL],
      minimal_response: true, no_attributes: true, significant_changes_only: false }, function (r) {
      var vals = (r && r[id]) || [], lect = (r && r[idL]) || [], pts = [], vu = {}, i, k = 0, t, v;
      if (lect.length > 1 && vals.length) {
        for (i = 0; i < lect.length; i++) {
          t = Date.parse(lect[i].s);
          if (isNaN(t) || vu[t] || !lect[i].lu) { continue; }
          vu[t] = 1;
          // The value in effect for this reading: the last one that arrived at most 5 seconds after it.
          while (k + 1 < vals.length && vals[k + 1].lu <= lect[i].lu + 5) { k++; }
          if (vals[k].lu > lect[i].lu + 5) { continue; }
          v = parseFloat(vals[k].s);
          pts.push({ t: t, v: isNaN(v) ? null : v });
        }
        pts.sort(function (a, b) { return a.t - b.t; });
        for (i = pts.length - 1; i > 0; i--) {
          if (pts[i].v !== null && pts[i - 1].v !== null && pts[i].t - pts[i - 1].t > TROU) { pts.splice(i, 0, { t: pts[i - 1].t + 1, v: null }); }
        }
      } else {
        // Without the reading time history, values are drawn as is.
        for (i = 0; i < vals.length; i++) { v = parseFloat(vals[i].s); if (vals[i].lu) { pts.push({ t: Math.round(vals[i].lu * 1000), v: isNaN(v) ? null : v }); } }
      }
      suite(pts, vals.length);
    });
  }
  // Weather alert popup (a special weather statement, which has no colour at Environment Canada, gets a blue stroke): the full text of the Environment Canada alerts (and the house Temperature and Wind alerts).
  // Opens with a tap on the top banner, the home Weather card or an alert on the Weather page; a tap outside or on Close closes it.
  // Environment Canada gives the colour in English or in French (yellow since Dec. 2026). Without a known colour: grey.
  var NIVEAUX = { red: 'rouge', rouge: 'rouge', orange: 'orange', yellow: 'jaune', jaune: 'jaune' };
  function quand(t) {
    var d = new Date(t || '');
    if (isNaN(d.getTime())) { return ''; }
    return JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()] + ', ' + d.getHours() + ' h ' + ('0' + d.getMinutes()).slice(-2);
  }
  function fermerAvis() { var b = el('p-avis'); if (b) { b.parentNode.removeChild(b); } }
  function popupAvis() {
    var e = HA.etat(C.entites.avisDetail), a = (e && e.attributes && e.attributes.alerts) || {}, h = '', b, v;
    ['warnings', 'watches', 'advisories', 'statements'].forEach(function (k) {
      (a[k] || []).forEach(function (x) {
        var n = NIVEAUX[String(x.alert_colour_level || '').toLowerCase()] || (k === 'statements' ? 'bleu' : 'gris'), fin = x.event_end_time || x.expiry_time;
        h += '<article class="pa-a pa-' + n + '"><h4>' + propre(x.title || 'Alerte météo') + '</h4>' +
          '<div class="pa-q">' + [x.area ? propre(x.area) : '', x.date ? 'Émise ' + quand(x.date) : '', fin ? "Jusqu'à " + quand(fin) : ''].filter(Boolean).join(' · ') + '</div>' +
          '<div class="pa-t">' + propre(String(x.text || '').trim()) + '</div></article>';
      });
    });
    ['avisTemp', 'avisVent'].forEach(function (c) {
      var v = HA.valeur(C.entites[c]);
      if (v && ['off', 'unknown', 'unavailable', 'Désactivé'].indexOf(v) < 0) { h += '<article class="pa-a pa-orange"><div class="pa-t">' + propre(v) + '</div></article>'; }
    });
    if (!h) { v = HA.valeur(C.entites.avisMeteo); h = '<article class="pa-a"><div class="pa-t">' + propre(v && v !== 'off' ? v : 'Aucune alerte météo en ce moment.') + '</div></article>'; }
    fermerAvis();
    b = document.createElement('div'); b.id = 'p-avis';
    b.innerHTML = '<div class="pa"><div class="pp-h"><h3 class="gt">Alerte météo</h3><button type="button" class="pp-f" data-paf="1">Fermer</button></div><div class="pa-c">' + h + '</div></div>';
    b.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (ev.target === b || ev.target.closest('[data-paf]')) { fermerAvis(); }
    });
    el('s').appendChild(b);
  }

  // A time given by Home Assistant ("07:05") written as on the tablet ("7 h 05").
  // Only digits and the colon are kept: this text goes into the page as is.
  function heureHA(t) { return t ? String(t).replace(/[^0-9:]/g, '').replace(/^0/, '').replace(':', ' h ') : ''; }

  // Minutes without a reading, in words: "47 minutes", then "3 h" or "1 h 41".
  function duree(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return min < 60 ? min + ' minutes' : h + ' h' + (m ? ' ' + (m < 10 ? '0' : '') + m : '');
  }
  // Volume after a tap on + or - (level and step in %). Unknown level (null): null, nothing is sent, because counting
  // from 0 would set the device to 3 % or mute it.
  function volumeApres(niveau, pas) { return typeof niveau === 'number' ? Math.max(0, Math.min(100, niveau + pas)) : null; }
  // Watches a sound being played: calls bloque(started) once if it has not moved for "depart" seconds before its first
  // sound, or for "gel" seconds after it. Returns the function that stops watching.
  function surveillerSon(son, depart, gel, bloque) {
    var vu = 0, calme = 0, t = window.setInterval(function () {
      var p = son.currentTime || 0;
      if (p > vu) { vu = p; calme = 0; return; }
      calme++;
      if (calme >= (vu ? gel : depart)) { window.clearInterval(t); bloque(vu > 0); }
    }, 1000);
    return function () { window.clearInterval(t); };
  }

  return { duree: duree, volumeApres: volumeApres, surveillerSon: surveillerSon, propre: propre, variable: variable, pourcent: pourcent, fleche: fleche, glyY: glyY, courbeGly: courbeGly, lecturesGly: lecturesGly, TROU: TROU, heureHA: heureHA, el: el, texte: texte, fr: fr, degres: degres, echelle: echelle, horloge: horloge, chaqueMinute: chaqueMinute, decor: decor, meteo: meteo,
    alertes: alertes, popupAvis: popupAvis, fermerAvis: fermerAvis, identifiants: identifiants, cache: cache, defile: defile, iconeMeteo: iconeMeteo, JOURS: JOURS, MOIS: MOIS, METEO: METEO };
})();


// ===== plan-svg.js =====
// Static drawing of the Lights page floor plan seen from above, "illustrated house at night" look (design choice 5, Dec. 4 2026).
// Taken as is from the design mockup: floor, furniture, walls, in three layers.
// House at 2 px per inch. Mapping: screen X = 1656 minus 2 times plan y, screen Y = 412 plus 2 times plan x.
// The mockup colours (--ink, --fill, ...) are hard coded: the page's CSP forbids inline styles in the HTML.
// Strokes that change with the lights (patio string lights, bedroom Ambiance, outdoor Ambiance) have an id: plan-lights.js colours them.
// Performance (measured Dec. 4 2026): relief filters redrawn on every frame made the tablet lag (50 % of frames late).
// So the static drawing is shown as SVG images (<img>), rendered once with their filters: same look, nothing to redo afterwards.
// The shed and the tree on its left: 40 px lower than in the mockup.
// Layer order: below (lawn, tree), patio string lights, above (shed, house), top strokes (bedroom and outdoor Ambiance).
window.TABLETTE_PLAN = {
  // Relief filters (cab3d, mur3d, meu3d) and patterns (wood, hatch), for both images.
  defs: '<defs><filter id="cab3d" x="-10%" y="-10%" width="125%" height="130%" color-interpolation-filters="sRGB"><feFlood flood-color="#6C79A4" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in" result="s0"/><feOffset in="s0" dx="0.4" dy="2" result="s1"/><feOffset in="s0" dx="0.7" dy="4" result="s2"/><feOffset in="s0" dx="1.1" dy="6" result="s3"/>' +
    '<feOffset in="s0" dx="1.4" dy="8" result="s4"/><feOffset in="s0" dx="1.8" dy="10" result="s5"/><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/><feOffset in="b" dx="2.5" dy="13" result="bo"/><feFlood flood-color="#01030C" flood-opacity=".8" result="k"/><feComposite in="k" in2="bo" operator="in" result="omb"/><feMerge><feMergeNode in="omb"/><feMergeNode in="s5"/><feMergeNode in="s4"/>' +
    '<feMergeNode in="s3"/><feMergeNode in="s2"/><feMergeNode in="s1"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="mur3d" x="-5%" y="-5%" width="115%" height="110%" color-interpolation-filters="sRGB"><feFlood flood-color="#6C79A4" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in" result="s0"/><feOffset in="s0" dx="1" dy="-0.18" result="s1"/>' +
    '<feOffset in="s0" dx="2" dy="-0.36" result="s2"/><feOffset in="s0" dx="3" dy="-0.54" result="s3"/><feOffset in="s0" dx="4" dy="-0.72" result="s4"/><feOffset in="s0" dx="5" dy="-0.9" result="s5"/><feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/><feOffset in="b" dx="6.2" dy="-1.12" result="bo"/><feFlood flood-color="#01030C" flood-opacity="0.8" result="k"/>' +
    '<feComposite in="k" in2="bo" operator="in" result="omb"/><feMerge><feMergeNode in="omb"/><feMergeNode in="s5"/><feMergeNode in="s4"/><feMergeNode in="s3"/><feMergeNode in="s2"/><feMergeNode in="s1"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="meu3d" x="-5%" y="-5%" width="115%" height="110%" color-interpolation-filters="sRGB"><feFlood flood-color="#0A1330" result="c"/>' +
    '<feComposite in="c" in2="SourceAlpha" operator="in" result="s0"/><feOffset in="s0" dx="0.8" dy="-0.14" result="s1"/><feOffset in="s0" dx="1.6" dy="-0.29" result="s2"/><feOffset in="s0" dx="2.4" dy="-0.43" result="s3"/><feGaussianBlur in="SourceAlpha" stdDeviation="1.2" result="b"/><feOffset in="b" dx="3.6" dy="-0.65" result="bo"/><feFlood flood-color="#01030C" flood-opacity="0.7" result="k"/>' +
    '<feComposite in="k" in2="bo" operator="in" result="omb"/><feMerge><feMergeNode in="omb"/><feMergeNode in="s3"/><feMergeNode in="s2"/><feMergeNode in="s1"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="bois" width="7" height="46" patternUnits="userSpaceOnUse"><path d="M0 0V46M3.5 0V46M0 14H3.5M3.5 34H7" fill="none" stroke="#2A1A10" stroke-width=".35" opacity=".45"/></pattern>' +
    '<pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="#A9D6FF" stroke-width=".7" opacity=".28"/></pattern></defs>',
  // Lower image: the lawn, the tree and the patio string light wire.
  dessous: '<path d="M172 406L1386 79" fill="none" stroke="rgba(231,237,245,.28)" stroke-width="1.2"/>',
  // Inline SVG: the patio string lights (coloured from the light).
  patio: '<path id="pl-patio-h" d="M172 406L1386 79" fill="none" stroke="rgba(201,213,241,.42)" stroke-width="34" stroke-linecap="round" stroke-dasharray="0.1 52" opacity="0"/><path id="pl-patio" d="M172 406L1386 79" fill="none" stroke="rgba(201,213,241,.42)" stroke-width="17" stroke-linecap="round" stroke-dasharray="0.1 52"/>' +
    '<path id="pl-patio-c" d="M172 406L1386 79" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-dasharray="0.1 52" opacity="0"/>',
  // Upper image: the shed and the house (floor, furniture, walls).
  dessus: '<g transform="translate(0 40)"><rect x="1475" y="30" width="130" height="210" fill="#8A6644" transform="rotate(-22 1540 135)"/><g filter="url(#cab3d)"><g transform="rotate(-22 1540 135)"><rect x="1475" y="30" width="130" height="210" fill="none" stroke="#F4EEE2" stroke-width="4.5"/><line x1="1475" y1="50" x2="1475" y2="94" stroke="#0A1438" stroke-width="7"/>' +
    '<line x1="1475" y1="50" x2="1475" y2="94" stroke="#FF8A6A" stroke-width="3"/></g></g></g><g transform="matrix(0 2 -2 0 1656 412)"><rect x="0" y="0" width="159" height="743" fill="#6C4F37"/><rect x="0" y="0" width="159" height="743" fill="url(#bois)"/><rect x="-92" y="206.5" width="90" height="180" fill="url(#hatch)"/><rect x="0" y="0" width="159" height="120" fill="#8A6644"/>' +
    '<rect x="0" y="120" width="34" height="34" fill="#8A6644"/><g stroke="rgba(40,28,20,.55)" stroke-width=".8" fill="none"><line x1="32" y1="154" x2="32" y2="126"/><path d="M4 154A28 28 0 0 1 32 126" stroke-dasharray="2 2"/><line x1="156" y1="120" x2="150" y2="95"/><path d="M130 120A26 26 0 0 1 150 95" stroke-dasharray="2 2"/></g><g transform="translate(34 125.5)">' +
    '<rect x="0" y="33" width="125" height="58" fill="#8A6644"/><rect x="26" y="0" width="67" height="33" fill="#8A6644"/><g stroke="rgba(40,28,20,.55)" stroke-width=".8" fill="none"><line x1="0" y1="42" x2="28" y2="42"/><path d="M0 70A28 28 0 0 0 28 42" stroke-dasharray="2 2"/></g></g><g transform="translate(34 216.5)"><rect x="0" y="0" width="125" height="83" fill="#8A6644"/>' +
    '<g stroke="rgba(40,28,20,.55)" stroke-width=".8" fill="none"><line x1="0" y1="82.3" x2="28" y2="82.3"/><path d="M0 55A28 28 0 0 1 28 83" stroke-dasharray="2 2"/></g></g><rect x="0" y="154" width="34" height="177.5" fill="#8A6644"/><g transform="translate(0 328)"><rect x="0" y="3.5" width="159" height="287.5" fill="#8A6644"/>' +
    '<line x1="4" y1="291" x2="32" y2="291" stroke="rgba(40,28,20,.55)" stroke-width="1" stroke-dasharray="2 2"/></g><g transform="translate(0 619)"><rect x="0" y="0" width="159" height="124" fill="#8A6644"/><rect x="131" y="49" width="28" height="75" fill="#6C4F37"/><g stroke="rgba(40,28,20,.55)" stroke-width=".8" fill="none"><line x1="4" y1="0" x2="4" y2="28"/>' +
    '<path d="M32 0A28 28 0 0 1 4 28" stroke-dasharray="2 2"/></g></g><g filter="url(#meu3d)"><g fill="#E3D6C0" stroke="#F4EEE2" stroke-width=".8"><rect x="-90" y="358" width="28" height="27" rx="1"/><rect x="-90.5" y="322" width="16" height="34" rx="1"/><rect x="-90.5" y="209" width="24" height="71" rx="1"/><rect x="-62" y="210" width="48" height="22" rx="1"/>' +
    '<rect x="-14" y="262" width="11" height="28" rx="1"/></g><g fill="#E3D6C0" stroke="#F4EEE2" stroke-width=".8"><rect x="38" y="1.5" width="58" height="79" rx="2"/><rect x="20" y="1.5" width="16" height="19" rx="1"/><rect x="98" y="1.5" width="16" height="19" rx="1"/><rect x="66" y="108" width="41" height="12" rx="1"/><rect x="139" y="80" width="20" height="32" rx="1"/>' +
    '<rect x="146" y="62" width="13" height="16" rx="1"/></g><g fill="none" stroke="rgba(40,28,20,.55)" stroke-width=".8"><rect x="43" y="5" width="22" height="12" rx="3"/><rect x="69" y="5" width="22" height="12" rx="3"/></g><g transform="translate(34 125.5)"><g fill="#E3D6C0" stroke="#F4EEE2" stroke-width=".8"><rect x="29" y="2" width="27" height="27" rx="1.5"/>' +
    '<rect x="57" y="2" width="27" height="27" rx="1.5"/><path d="M125 33V69A36 36 0 0 1 89 33Z"/><rect x="110" y="69" width="15" height="15" rx="1"/><rect x="71" y="83" width="16" height="8" rx="1.5"/><ellipse cx="79" cy="73.5" rx="7.5" ry="10"/><rect x="1" y="69" width="49" height="22" rx="1"/></g><ellipse cx="28" cy="80.5" rx="9" ry="6.5" fill="none" stroke="rgba(40,28,20,.55)" stroke-width=".8"/>' +
    '</g><g transform="translate(34 216.5)"><g fill="#E3D6C0" stroke="#F4EEE2" stroke-width=".8"><rect x="1" y="1.5" width="24" height="40" rx="1"/><rect x="1" y="42.5" width="20" height="11.5" rx="1"/><rect x="26" y="1.5" width="60" height="24" rx="1"/><rect x="105" y="1.5" width="19" height="19" rx="1"/><rect x="111" y="65" width="13" height="14" rx="1"/></g></g><g transform="translate(0 328)">' +
    '<g fill="#E3D6C0" stroke="#F4EEE2" stroke-width=".8"><rect x="36" y="4.5" width="16" height="12" rx="1"/><rect x="52" y="4.5" width="33" height="24" rx="1"/><path d="M85 4.5H158V110H135V28.5H85Z"/><rect x="128" y="110" width="30" height="32" rx="1"/><rect x="78" y="56" width="36" height="60" rx="2"/>' +
    '<rect x="-14.5" y="-6" width="29" height="12" rx="1" transform="translate(143.5 159.5) rotate(45)"/><rect x="141" y="190" width="17" height="50" rx="1"/><rect x="-6" y="-6" width="12" height="12" rx="1" transform="translate(149.5 281.5) rotate(45)"/><rect x="72" y="278.5" width="36" height="11.5" rx="1"/><rect x="40" y="184" width="38" height="78" rx="4"/>' +
    '<rect x="4" y="244" width="28" height="24" rx="1"/><rect x="1" y="122" width="14" height="40" rx="1"/></g><g fill="none" stroke="rgba(40,28,20,.55)" stroke-width=".8"><rect x="100" y="5.5" width="30" height="22"/><circle cx="108" cy="12" r="3"/><circle cx="122" cy="12" r="3"/><circle cx="108" cy="22" r="3"/><circle cx="122" cy="22" r="3"/><rect x="139" y="46" width="16" height="30" rx="2"/>' +
    '<line x1="139" y1="61" x2="155" y2="61"/><line x1="135" y1="80" x2="158" y2="80"/><line x1="135" y1="104" x2="158" y2="104"/><line x1="49" y1="186" x2="49" y2="260"/><line x1="49" y1="210" x2="78" y2="210"/><line x1="49" y1="236" x2="78" y2="236"/></g><rect x="156.6" y="194" width="1.8" height="42" fill="#F4EEE2"/></g><g transform="translate(0 619)">' +
    '<g fill="#E3D6C0" stroke="#F4EEE2" stroke-width=".8"><rect x="2" y="47" width="40" height="76" rx="2"/><rect x="80" y="2" width="78" height="42" rx="2"/><rect x="42" y="1.5" width="26" height="12.5" rx="1"/><rect x="105" y="111" width="25" height="12" rx="1"/><rect x="80" y="111" width="25" height="12" rx="1"/></g><g fill="none" stroke="rgba(40,28,20,.55)" stroke-width=".8">' +
    '<rect x="7" y="107" width="30" height="12" rx="3"/><rect x="142" y="8" width="12" height="30" rx="3"/></g></g></g><g filter="url(#mur3d)"><path d="M-2 206.5H-26M-66 206.5H-92V282M-92 320V386.5H-60M-28 386.5H-2" fill="none" stroke="#F4EEE2" stroke-width="1.6"/><g stroke="#A9D6FF" stroke-width="1.2"><line x1="-66" y1="205" x2="-26" y2="205"/><line x1="-66" y1="208" x2="-26" y2="208"/>' +
    '<line x1="-93.5" y1="282" x2="-93.5" y2="320"/><line x1="-90.5" y1="282" x2="-90.5" y2="320"/></g><line x1="-60" y1="386.5" x2="-28" y2="386.5" stroke="#FF8A6A" stroke-width="2"/><g stroke="#F4EEE2" stroke-width="3" fill="none" stroke-linecap="square"><path d="M0 30V0H159V30M159 58V154M0 58V78M0 110V154"/></g><g stroke="#F4EEE2" stroke-width="1.6" fill="none">' +
    '<path d="M34 120H130M156 120H159M34 120V126M34 148V158.5M0 154H4M32 154H34"/></g><g stroke="#A9D6FF" stroke-width="1.4"><line x1="-2" y1="30" x2="-2" y2="58"/><line x1="2" y1="30" x2="2" y2="58"/><line x1="157" y1="30" x2="157" y2="58"/><line x1="161" y1="30" x2="161" y2="58"/></g><line x1="0" y1="78" x2="0" y2="110" stroke="#FF8A6A" stroke-width="2"/><g transform="translate(34 125.5)">' +
    '<g stroke="#F4EEE2" fill="none"><path d="M0 42V33H26V0H93V33H125M125 91H0V70" stroke-width="1.6"/><path d="M125 33V91" stroke-width="3" stroke-linecap="square"/></g></g><g transform="translate(34 216.5)"><g stroke="#F4EEE2" fill="none"><path d="M0 55V0H125M0 83H46M116 83H125M36 83V115" stroke-width="1.6"/><path d="M125 0V33M125 60.5V115" stroke-width="3" stroke-linecap="square"/>' +
    '<path d="M46 83l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4l3.5 -4l3.5 4" stroke-width=".8"/></g><g stroke="#A9D6FF" stroke-width="1.4"><line x1="123" y1="33" x2="123" y2="60.5"/><line x1="127" y1="33" x2="127" y2="60.5"/></g></g><g stroke="#F4EEE2" fill="none" stroke-linecap="square">' +
    '<path d="M0 154V230M0 258V331.5" stroke-width="3"/><path d="M34 299.5V306" stroke-width="1.6"/></g><g stroke="#A9D6FF" stroke-width="1.4"><line x1="-2" y1="230" x2="-2" y2="258"/><line x1="2" y1="230" x2="2" y2="258"/></g><g transform="translate(0 328)"><g stroke="#F4EEE2" fill="none" stroke-linecap="square">' +
    '<path d="M0 36.5V66.5M0 106.5V176.5M0 251.5V291M159 3.5V47.5M159 74.5V291" stroke-width="3"/><path d="M34 3.5H159M0 291H4M32 291H159M34 -4V3.5" stroke-width="1.6"/></g><g stroke="#A9D6FF" stroke-width="1.4"><line x1="-2" y1="66.5" x2="-2" y2="106.5"/><line x1="2" y1="66.5" x2="2" y2="106.5"/><line x1="-2" y1="176.5" x2="-2" y2="251.5"/><line x1="2" y1="176.5" x2="2" y2="251.5"/>' +
    '<line x1="157" y1="47.5" x2="157" y2="74.5"/><line x1="161" y1="47.5" x2="161" y2="74.5"/></g><line x1="0" y1="3.5" x2="0" y2="36.5" stroke="#FF8A6A" stroke-width="2"/><line x1="126" y1="143.5" x2="159" y2="143.5" stroke="#F4EEE2" stroke-width="2.4"/></g><g transform="translate(0 619)"><g stroke="#F4EEE2" fill="none" stroke-linecap="square"><path d="M0 0V124H39M98 124H159V0" stroke-width="3"/>' +
    '<path d="M0 0H4M32 0H159M159 49H131V68M131 116V124" stroke-width="1.6"/><path d="M131 68l-3.5 4l3.5 4l-3.5 4l3.5 4l-3.5 4l3.5 4l-3.5 4l3.5 4l-3.5 4l3.5 4l-3.5 4l3.5 4" stroke-width=".8"/></g><g stroke="#A9D6FF" stroke-width="1.4"><line x1="39" y1="122" x2="98" y2="122"/><line x1="39" y1="126" x2="98" y2="126"/></g></g></g></g>',
  // Inline SVG: the bedroom Ambiance and the outdoor Ambiance (coloured from the light).
  haut: '<path id="pl-ch" d="M1357 421H1647V721H1425V471H1357Z" fill="none" stroke="rgba(201,213,241,.3)" stroke-width="2" stroke-dasharray="7 6" stroke-linejoin="round"/><path id="pl-ext-h" d="M760 737H163V405H876V221H1250V405" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="17" stroke-dasharray="8 18" opacity="0"/>' +
    '<path id="pl-ext" d="M760 737H163V405H876V221H1250V405" fill="none" stroke="rgba(255,255,255,.42)" stroke-width="7" stroke-dasharray="8 18"/>',
  // Room names, above the night veil so they stay readable.
  noms: '<svg class="pl-svg pl-noms" viewBox="0 0 1676 740" aria-hidden="true"><text x="295" y="662">Garçons</text><text x="570" y="539">Salon</text><text x="886" y="500">Cuisine</text><text x="1152" y="456">Corridor</text><text x="1140" y="542">Bureau</text><text x="1302" y="540" class="petit">Bain</text><text x="1498" y="693">Chambre</text><text x="1063" y="392">Véranda</text>' +
    '<text x="1596" y="326">Cabanon</text></svg>'
};


// ===== plan-lights.js =====
// Lights page as a floor plan seen from above, "illustrated house at night" look (mockup of Dec. 4 2026, design choice 5).
// The static drawing comes from plan-svg.js. Here: fixtures, glows, night veil, touch zones and the settings bar.
// Each bulb is drawn in place, but a tap controls the whole group.
// The page computes nothing: it shows the Home Assistant state and calls light.turn_on, turn_off and toggle.
// The Heating page (0.64.0) uses the same plan, without the lights: a tab with "chauffage" draws no fixtures, names, zones or bar,
// and lets plan-heating.js place its coloured rooms and cards (PlanChauffage).
(function () {
  'use strict';
  var propre = window.Commun.propre, variable = window.Commun.variable, pourcent = window.Commun.pourcent;

  // Mockup positions, converted once and for all to map px (1676 x 742).
  // Spot fixtures: key, centre x, centre y, number of bulbs, shape (0 horizontal, 1 vertical, 2 round plate), length.
  var F = [['gar-plafond', 294.5, 570.7, 4, 0, 120], ['sal-plafond', 570, 598, 4, 0, 120], ['cui-plafond', 808.2, 559.8, 6, 1, 240], ['cui-plafond', 861.8, 702.5, 3, 0, 76.4],
    ['cor-plafond', 1247.3, 446.2, 3, 2, 0], ['bur-plafond', 1140, 608, 3, 2, 0], ['sdb-plafond', 1244.5, 530.7, 3, 1, 76.4], ['sdb-vent', 1280.9, 640.7, 4, 0, 94.5], ['ch-plafond', 1515.5, 570.7, 4, 1, 120]];
  // Single point lights: key, x, y, kind (o round ceiling light, l cylinder lamp, a lampshade, x outdoor lantern, m wall lamp).
  var D = [['gr-entree', 1025.5, 515.3, 'o'], ['ver-plafond', 1062.7, 318, 'o'], ['ch-lampe-g', 1633.6, 468, 'l'], ['ch-lampe-d', 1633.6, 623.5, 'l'], ['bur-lampe', 1200.9, 708.9, 'l'],
    ['cui-lampe', 979.1, 499.8, 'l'], ['sal-lampe', 431.8, 706.2, 'a'], ['sal-oiseau', 488.2, 448, 'a'], ['entree', 853.6, 284.4, 'x'], ['cab-ext', 1431, 113, 'x'],
    ['stat', 153.6, 433.5, 'x'], ['stat', 153.6, 708, 'x'], ['sal-murales', 500.9, 718.9, 'm'], ['sal-murales', 642.7, 718.9, 'm'], ['arbre', 632, 452, 't']];
  // LED strips: key, left, top, width, height, rotated like the shed (1).
  var S = [['sdb-bande', 1396.4, 539.8, 5.5, 118.2], ['cor-led', 1038.2, 442.5, 54.5, 5.5], ['cui-comptoir', 985.5, 582.5, 5.5, 27.3], ['cui-comptoir', 985.5, 673.5, 5.5, 52.7],
    ['cui-comptoir', 908.2, 722.5, 81.8, 5.5], ['cui-comptoir', 780, 722.5, 68.2, 5.5], ['cui-comptoir', 680, 438.9, 71.8, 5], ['sal-tv', 524.5, 686.2, 90.9, 5.5], ['ver-led', 928.2, 348, 270, 5.5],
    ['cab-led', 1552, 246, 78, 6, 1], ['cab-plafond', 1529, 133, 8, 90, 1], ['cab-plafond', 1543, 127, 8, 90, 1]];
  // Ambiance strips around the ceiling: key, left, top, width, height. (The bedroom one follows the walls: an SVG stroke.)
  var R = [['bur-bande', 1064.5, 487.1, 150.9, 235.5], ['gar-bande', 177.3, 419.8, 233.6, 302.7]];
  // Labels: key, text, x, y, alignment (0 left, 1 centre, 2 right). Always visible since 0.62.0 (pale when off).
  var E = [['gar-bande', 'Ambiance', 290, 438, 0], ['sal-oiseau', 'Oiseau', 506.4, 438.9, 0], ['sal-lampe', 'Lampe', 446, 672, 1], ['sal-murales', 'Murales', 572, 650, 1],
    ['sal-tv', 'LED télé', 570, 711, 1], ['cui-lampe', 'Lampe', 986.4, 462, 1], ['cui-comptoir', 'Comptoir', 930, 646.2, 2], ['cor-led', 'LED', 1034, 468, 0],
    ['gr-entree', 'Garde-robe', 1025, 553, 1], ['bur-lampe', 'Lampe', 1160, 716, 2], ['bur-bande', 'Ambiance', 1066, 654, 0], ['sdb-bande', 'LED', 1364, 598.9, 1],
    ['sdb-vent', 'Ventilo', 1250, 664.4, 1], ['ch-bande', 'Ambiance', 1361, 447, 0], ['ch-lampe-g', 'Lampe g.', 1615.5, 458.9, 2], ['ch-lampe-d', 'Lampe d.', 1674, 664, 2],
    ['ver-led', 'LED', 934, 374, 0], ['arbre', 'Arbre', 632, 496, 1], ['ver-plafond', 'Plafonnier', 1086, 318, 0], ['entree', 'Entrée', 830, 284.4, 2], ['cab-ext', 'Extérieur', 1404, 142, 2],
    ['cab-led', 'LED', 1615, 214, 1], ['ext-ambiance', 'Ambiance extérieur', 1335, 390, 1], ['patio', 'Patio', 486, 284, 1], ['stat', 'Stationnement', 8, 571, 0]];
  // Touch zones of the "top" lights (ceiling lights, lamps, lanterns, wall lamps, neon): key, left, top, width, height.
  // All at least 64 x 64 and not overlapping each other (tested in tests/unit.js).
  var Z = [['gar-plafond', 220, 539, 150, 64], ['sal-plafond', 495, 566, 150, 64], ['cui-plafond', 776, 422, 64, 276], ['cui-plafond', 810, 671, 104, 64], ['cor-plafond', 1215, 414, 64, 64],
    ['bur-plafond', 1108, 576, 64, 64], ['sdb-plafond', 1213, 483, 64, 96], ['sdb-vent', 1221, 609, 120, 64], ['ch-plafond', 1483, 496, 64, 150], ['gr-entree', 993, 483, 64, 64],
    ['ver-plafond', 1031, 278, 64, 64], ['ch-lampe-g', 1591, 436, 64, 64], ['ch-lampe-d', 1591, 591, 64, 64], ['bur-lampe', 1169, 677, 64, 64], ['cui-lampe', 929, 468, 64, 64],
    ['sal-lampe', 414, 667, 64, 64], ['sal-oiseau', 456, 416, 64, 64], ['entree', 834, 241, 64, 64], ['cab-ext', 1399, 81, 64, 64], ['stat', 147, 412, 64, 64], ['stat', 147, 671, 64, 64],
    ['sal-murales', 478, 668, 64, 64], ['sal-murales', 611, 668, 64, 64], ['arbre', 600, 420, 64, 64], ['cab-plafond', 1494, 120, 64, 116]];
  // LEDs (0.62.0): they turn on wherever you press. Their zones follow the whole LED and go UNDER the others:
  // level, key, left, top, width, height. Level 0 outdoor Ambiance, 1 patio, 2 room ambiance strips, 3 strips; the Z zones are at level 4.
  // A zone of a higher level wins where they touch; each light still keeps at least 64 x 64 of its own (tested).
  function ligne(cle, n, x1, y1, x2, y2, e, pas) {
    var t = [], k = Math.max(1, Math.ceil(Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) / pas)), i;
    for (i = 0; i <= k; i++) {
      t.push([n, cle, Math.min(1676 - e, Math.max(0, Math.round(x1 + (x2 - x1) * i / k - e / 2))), Math.min(742 - e, Math.max(0, Math.round(y1 + (y2 - y1) * i / k - e / 2))), e, e]);
    }
    return t;
  }
  var ZL = [
    // Outdoor Ambiance, along the path M760 737H163V405H876V221H1250V405, outside the walls (the bottom is against the map edge: thin strip).
    [0, 'ext-ambiance', 163, 714, 597, 28], [0, 'ext-ambiance', 99, 405, 64, 337], [0, 'ext-ambiance', 99, 341, 777, 64],
    [0, 'ext-ambiance', 812, 157, 64, 248], [0, 'ext-ambiance', 812, 157, 502, 64], [0, 'ext-ambiance', 1250, 157, 64, 248],
    // Ambiance strips: all around the room, inside the walls. Office: thin sides to leave the centre to the ceiling light and the lamp.
    [2, 'gar-bande', 177, 420, 234, 64], [2, 'gar-bande', 177, 659, 234, 64], [2, 'gar-bande', 177, 420, 64, 303], [2, 'gar-bande', 347, 420, 64, 303],
    [2, 'bur-bande', 1064, 487, 151, 64], [2, 'bur-bande', 1064, 659, 151, 64], [2, 'bur-bande', 1064, 487, 40, 236], [2, 'bur-bande', 1175, 487, 40, 236],
    [2, 'ch-bande', 1357, 421, 290, 64], [2, 'ch-bande', 1583, 421, 64, 300], [2, 'ch-bande', 1425, 657, 222, 64], [2, 'ch-bande', 1425, 471, 64, 250],
    // Strips: their whole length, 64 thick.
    [3, 'sdb-bande', 1367, 535, 64, 128], [3, 'cor-led', 1033, 414, 64, 64], [3, 'sal-tv', 524, 652, 91, 64], [3, 'cab-led', 1550, 210, 80, 72], [3, 'ver-led', 915, 342, 297, 64],
    [3, 'cui-comptoir', 956, 564, 64, 64], [3, 'cui-comptoir', 969, 657, 64, 74], [3, 'cui-comptoir', 908, 678, 82, 64], [3, 'cui-comptoir', 780, 678, 68, 64], [3, 'cui-comptoir', 680, 410, 72, 64]
  ].concat(ligne('patio', 1, 172, 406, 1386, 79, 64, 44));
  // Each room, so a light's glow does not go through walls: left, top, width, height.
  var PIECE = { 'Garçons': [170, 412, 248, 318], 'Salon': [418, 412, 575, 318], 'Cuisine': [418, 412, 575, 318], 'Corridor': [993, 412, 423, 68], 'Garde-robe d\'entrée': [993, 480, 64, 66],
    'Bureau': [1057, 480, 166, 250], 'Salle de bain': [1223, 480, 182, 250], 'Chambre': [1348, 412, 308, 318], 'Véranda': [883, 228, 360, 180] };
  // Bar colours: the same as the previous page (8 colours, 3 whites), in 64 px circles.
  var COULEURS = [['255,214,150', null], ['255,255,255', null], ['255,110,190', [255, 110, 190]], ['255,70,70', [255, 70, 70]], ['255,150,60', [255, 150, 60]],
    ['110,170,255', [110, 170, 255]], ['120,240,170', [120, 240, 170]], ['185,140,255', [185, 140, 255]]];
  var BLANCS = [['Chaud', 2700, '255,206,140'], ['Neutre', 4000, '255,236,214'], ['Froid', 6000, '226,236,255']];
  var CHAUD = '255,211,138';
  // Outdoors (0.62.0): the straight path from the veranda at the end of the house, and the 5 fir trees of the Christmas hedges in a column. Drawing only.
  var DEHORS_DESSIN = '<rect x="163" y="290" width="713" height="105" rx="4" fill="#8E8778" stroke="#1E2230" stroke-width="3"/><rect class="pl-sur-neige" x="165" y="292" width="709" height="101" rx="4" fill="#E6EDF8"/><path d="M166 342H873" stroke="#6F6A5E" stroke-width="1.5"/><g stroke="#6F6A5E" stroke-width="1.5"><path d="M189 293V392"/><path d="M215 293V392"/><path d="M241 293V392"/><path d="M267 293V392"/><path d="M293 293V392"/><path d="M319 293V392"/><path d="M345 293V392"/><path d="M371 293V392"/><path d="M397 293V392"/><path d="M423 293V392"/><path d="M449 293V392"/><path d="M475 293V392"/><path d="M501 293V392"/><path d="M527 293V392"/><path d="M553 293V392"/><path d="M579 293V392"/><path d="M605 293V392"/><path d="M631 293V392"/><path d="M657 293V392"/><path d="M683 293V392"/><path d="M709 293V392"/><path d="M735 293V392"/><path d="M761 293V392"/><path d="M787 293V392"/><path d="M813 293V392"/><path d="M839 293V392"/><path d="M865 293V392"/></g><path d="M170.0 229.0L174.7 242.1L186.7 235.1L181.9 248.1L195.6 250.5L183.6 257.4L192.5 268.0L178.9 265.6L178.9 279.4L170.0 268.8L161.1 279.4L161.1 265.6L147.5 268.0L156.4 257.4L144.4 250.5L158.1 248.1L153.3 235.1L165.3 242.1Z" fill="#14432B" stroke="#0A2618" stroke-width="1.5"/><path d="M176.1 238.1L176.2 247.6L185.5 246.0L179.5 253.3L187.7 258.1L178.3 259.8L181.5 268.7L173.3 264.0L170.0 272.9L166.7 264.0L158.5 268.7L161.7 259.8L152.3 258.1L160.5 253.3L154.5 246.0L163.8 247.6L163.9 238.1L170.0 245.4Z" fill="#1F5C3A"/><path d="M170.0 245.1L172.5 249.8L177.7 248.8L175.6 253.7L179.6 257.2L174.5 258.6L174.3 263.9L170.0 260.7L165.7 263.9L165.5 258.6L160.4 257.2L164.4 253.7L162.3 248.8L167.5 249.8Z" fill="#2E7A4E"/><g class="pl-sur-neige"><path d="M173.4 235.8L172.5 250.7L184.9 242.5L174.6 253.3L189.5 255.0L174.6 256.7L184.9 267.5L172.5 259.3L173.4 274.2L169.1 259.9L160.2 271.9L166.2 258.2L151.7 261.7L165.1 255.0L151.7 248.3L166.2 251.8L160.2 238.1L169.1 250.1Z" fill="#F4F8FF" opacity=".85"/><path d="M170.0 246.9L171.0 252.9L176.3 250.0L172.3 254.5L177.9 256.8L171.8 256.5L173.5 262.3L170.0 257.3L166.5 262.3L168.2 256.5L162.1 256.8L167.7 254.5L163.7 250.0L169.0 252.9Z" fill="#FFFFFF" opacity=".9"/></g><circle cx="170" cy="255" r="3" fill="#0A2618"/><path d="M175.6 182.6L177.2 195.9L190.0 192.0L182.7 203.1L195.0 208.3L182.2 212.2L188.3 224.0L176.0 218.8L173.0 231.8L167.0 219.9L156.4 228.0L159.4 215.0L146.1 214.3L156.8 206.3L147.0 197.2L160.3 198.0L158.7 184.7L168.4 193.8Z" fill="#14432B" stroke="#0A2618" stroke-width="1.5"/><path d="M179.4 192.5L177.4 201.4L186.5 202.0L179.2 207.5L185.9 213.7L176.8 213.3L177.8 222.4L171.1 216.2L166.1 223.8L165.0 214.8L156.2 217.4L161.2 209.7L152.8 206.1L161.5 203.4L157.4 195.2L165.8 198.8L167.9 189.9L172.1 198.0Z" fill="#1F5C3A"/><path d="M172.1 197.7L173.4 202.7L178.6 202.9L175.5 207.0L178.5 211.1L173.4 211.3L172.1 216.3L168.8 212.4L164.1 214.4L165.0 209.4L160.5 207.0L165.1 204.6L164.1 199.6L168.8 201.6Z" fill="#2E7A4E"/><g class="pl-sur-neige"><path d="M177.3 189.7L173.2 203.5L186.7 198.5L174.7 206.4L188.3 211.2L174.0 209.6L181.3 222.0L171.4 211.5L169.0 225.7L168.1 211.4L157.2 220.7L165.8 209.2L151.4 209.3L165.4 205.9L154.3 196.8L167.1 203.2L164.5 189.1L170.2 202.3Z" fill="#F4F8FF" opacity=".85"/><path d="M171.7 199.4L171.4 205.2L177.0 203.7L172.2 207.0L177.0 210.4L171.4 208.8L171.7 214.6L169.5 209.2L165.2 213.0L168.0 208.0L162.3 207.0L168.0 206.0L165.2 200.9L169.5 204.8Z" fill="#FFFFFF" opacity=".9"/></g><circle cx="170" cy="207" r="3" fill="#0A2618"/><path d="M181.0 136.5L179.5 149.8L192.8 148.8L183.2 158.1L194.0 165.9L180.7 166.8L184.0 179.7L173.2 171.9L167.4 183.9L164.2 170.9L152.0 176.4L157.9 164.4L145.1 160.7L157.3 155.3L149.8 144.3L162.6 148.0L164.0 134.7L171.4 145.8Z" fill="#14432B" stroke="#0A2618" stroke-width="1.5"/><path d="M182.4 147.0L178.5 155.2L187.2 157.8L178.9 161.5L184.0 169.1L175.2 166.7L174.2 175.7L169.0 168.2L162.4 174.5L163.3 165.4L154.2 166.0L160.8 159.6L153.4 154.2L162.5 153.6L160.4 144.7L167.8 150.0L171.8 141.8L174.1 150.7Z" fill="#1F5C3A"/><path d="M174.2 150.5L174.3 155.6L179.3 156.9L175.4 160.3L177.4 165.0L172.4 164.0L170.0 168.5L167.6 163.9L162.5 164.9L164.6 160.2L160.7 156.8L165.7 155.5L165.9 150.4L170.0 153.5Z" fill="#2E7A4E"/><g class="pl-sur-neige"><path d="M181.0 143.8L173.9 156.3L188.2 154.5L174.7 159.5L186.9 167.2L173.3 162.4L177.6 176.1L170.3 163.7L164.8 177.0L167.2 162.8L154.5 169.5L165.4 160.1L151.4 157.0L165.7 156.9L157.0 145.5L168.1 154.7L168.7 140.3L171.3 154.4Z" fill="#F4F8FF" opacity=".85"/><path d="M173.4 152.0L171.8 157.6L177.6 157.3L172.2 159.5L176.0 163.9L171.0 161.0L170.0 166.7L169.0 161.0L163.9 163.8L167.8 159.5L162.5 157.2L168.2 157.6L166.7 152.0L170.0 156.8Z" fill="#FFFFFF" opacity=".9"/></g><circle cx="170" cy="159" r="3" fill="#0A2618"/><path d="M185.1 93.3L180.9 105.4L193.6 107.4L182.6 114.0L191.0 123.6L178.3 121.6L178.6 134.4L170.2 124.7L162.2 134.7L162.0 121.9L149.4 124.4L157.5 114.4L146.3 108.2L158.9 105.8L154.3 93.9L165.4 100.1L169.6 88.0L174.1 100.0Z" fill="#14432B" stroke="#0A2618" stroke-width="1.5"/><path d="M184.2 103.5L178.7 110.3L186.4 114.6L177.8 116.3L180.9 124.5L173.2 120.3L170.3 128.6L167.1 120.4L159.6 124.9L162.4 116.6L153.7 115.2L161.2 110.6L155.5 104.0L164.2 105.3L164.1 96.5L169.8 103.1L175.4 96.3L175.6 105.1Z" fill="#1F5C3A"/><path d="M175.7 104.9L174.8 109.7L179.1 112.1L174.7 114.3L175.6 119.2L171.1 117.2L167.9 120.9L166.7 116.1L161.8 115.9L164.7 112.0L161.8 108.0L166.7 107.8L168.0 103.1L171.2 106.9Z" fill="#2E7A4E"/><g class="pl-sur-neige"><path d="M183.6 100.2L174.3 110.4L188.0 111.7L174.3 113.5L184.0 123.3L172.3 115.9L173.4 129.7L169.3 116.5L161.3 127.7L166.6 115.0L153.2 118.5L165.4 112.1L153.0 106.1L166.5 109.1L160.7 96.6L169.1 107.5L172.8 94.2L172.2 108.0Z" fill="#F4F8FF" opacity=".85"/><path d="M174.7 106.2L172.0 111.1L177.4 112.1L171.9 113.0L174.6 117.9L170.5 114.1L168.3 119.2L168.6 113.7L163.3 115.2L167.8 112.0L163.3 108.7L168.7 110.3L168.4 104.7L170.5 109.9Z" fill="#FFFFFF" opacity=".9"/></g><circle cx="170" cy="112" r="3" fill="#0A2618"/><path d="M188.1 51.8L181.6 62.2L193.0 66.8L181.3 70.6L187.1 81.4L175.7 76.8L173.2 88.8L167.5 77.9L157.8 85.5L160.4 73.5L148.1 73.1L157.8 65.6L148.7 57.4L160.9 57.8L159.2 45.7L168.3 53.9L174.8 43.5L176.5 55.7Z" fill="#14432B" stroke="#0A2618" stroke-width="1.5"/><path d="M185.1 61.1L178.5 66.3L184.7 71.9L176.3 71.7L177.5 80.0L171.2 74.4L166.7 81.5L165.5 73.2L157.5 75.8L161.9 68.6L154.1 65.4L162.1 62.8L158.2 55.4L166.0 58.5L167.8 50.3L171.8 57.7L178.4 52.5L176.7 60.8Z" fill="#1F5C3A"/><path d="M176.9 60.6L174.9 64.9L178.5 68.0L173.9 69.2L173.7 73.9L169.9 71.1L166.1 73.8L166.0 69.1L161.5 67.9L165.1 64.8L163.2 60.5L167.9 61.4L170.1 57.3L172.2 61.5Z" fill="#2E7A4E"/><g class="pl-sur-neige"><path d="M185.2 57.9L174.3 65.4L186.9 69.6L173.7 68.3L180.6 79.6L171.4 70.2L169.4 83.2L168.4 70.1L158.5 78.8L166.1 68.1L152.9 68.4L165.7 65.1L155.4 56.9L167.3 62.6L164.7 49.6L170.2 61.6L176.5 50.0L172.9 62.8Z" fill="#F4F8FF" opacity=".85"/><path d="M175.6 61.6L172.0 65.6L176.9 67.7L171.6 67.3L173.0 72.5L170.0 68.1L166.8 72.4L168.4 67.3L163.0 67.5L168.0 65.5L164.5 61.5L169.1 64.1L170.1 58.9L170.9 64.1Z" fill="#FFFFFF" opacity=".9"/></g><circle cx="170" cy="66" r="3" fill="#0A2618"/>';
  // Bulbs of the Christmas hedges in the fir trees (map px), the hedge's main entity, not its segments: hedge 01 (the 3 lower trees, near the path), hedge 02 (the 2 upper ones).
  var HAIES_PTS = [[178.1,241.0],[184.0,263.1],[161.9,269.0],[156.0,246.9],[177.8,193.6],[177.8,220.4],[154.5,207.0],[177.8,145.6],[177.8,172.4],[154.5,159.0]];
  var HAIES_PTS2 = [[177.4,99.1],[184.6,115.1],[171.6,126.8],[156.4,118.1],[160.0,100.9],[177.1,53.7],[183.9,69.0],[171.5,80.2],[157.0,71.8],[160.5,55.4]];
  var SAPIN = '<g id="pl-sapin"><path d="M1388.0 44.0L1393.8 60.0L1408.6 51.5L1402.7 67.5L1419.5 70.4L1404.7 79.0L1415.7 92.0L1398.9 89.0L1398.9 106.1L1388.0 93.0L1377.1 106.1L1377.1 89.0L1360.3 92.0L1371.3 79.0L1356.5 70.4L1373.3 67.5L1367.4 51.5L1382.2 60.0Z" fill="#14432B" stroke="#0A2618" stroke-width="1.5"/><path d="M1395.5 55.3L1395.7 66.8L1407.1 65.0L1399.8 73.9L1409.7 79.8L1398.4 82.0L1402.1 92.9L1392.1 87.3L1388.0 98.0L1383.9 87.3L1373.9 92.9L1377.6 82.0L1366.3 79.8L1376.2 73.9L1368.9 65.0L1380.3 66.8L1380.5 55.3L1388.0 64.0Z" fill="#1F5C3A"/><path d="M1388.0 64.0L1391.0 69.7L1397.4 68.5L1394.8 74.4L1399.7 78.7L1393.5 80.4L1393.2 86.8L1388.0 83.0L1382.8 86.8L1382.5 80.4L1376.3 78.7L1381.2 74.4L1378.6 68.5L1385.0 69.7Z" fill="#2E7A4E"/><g class="pl-sapin-neige"><path d="M1392.2 52.4L1391.0 70.8L1406.4 60.6L1393.6 73.9L1412.0 76.0L1393.6 78.1L1406.4 91.4L1391.0 81.2L1392.2 99.6L1387.0 81.9L1376.0 96.8L1383.4 79.9L1365.4 84.2L1382.0 76.0L1365.4 67.8L1383.4 72.1L1376.0 55.2L1387.0 70.1Z" fill="#F4F8FF" opacity=".85"/><path d="M1388.0 66.0L1389.3 73.3L1395.8 69.8L1390.9 75.3L1397.7 78.2L1390.3 77.9L1392.3 85.0L1388.0 79.0L1383.7 85.0L1385.7 77.9L1378.3 78.2L1385.1 75.3L1380.2 69.8L1386.7 73.3Z" fill="#FFFFFF" opacity=".9"/></g><circle cx="1388" cy="76" r="3" fill="#0A2618"/></g>';
  // The living room tree (0.68.2): a branchy tree in a round pot full of pebbles, seen from above, there all year.
  // Its small bulbs on the branches take the colour and brightness of light.aq_led_arbre.
  var ARBRE_SVG = '<svg viewBox="-30 -30 60 60" width="60" height="60" aria-hidden="true">' +
    '<circle r="17" fill="#3E3A36" stroke="#1E1B18" stroke-width="2"/><circle r="14.5" fill="none" stroke="#6E655B" stroke-width="1.2"/>' +
    '<g fill="#B9AFA2" stroke="#7D7468" stroke-width=".6"><ellipse cx="-7" cy="-5" rx="3.2" ry="2.4"/><ellipse cx="5" cy="-8" rx="2.8" ry="2.2"/><ellipse cx="8" cy="4" rx="3" ry="2.3"/><ellipse cx="-3" cy="8" rx="3.3" ry="2.4"/><ellipse cx="-10" cy="5" rx="2.4" ry="2"/><ellipse cx="1" cy="-1" rx="2.6" ry="2"/></g>' +
    '<g fill="none" stroke="#2A1D14" stroke-linecap="round"><path d="M0 0L-12 -22M-6 -11L-18 -14M0 0L14 -21M7 -10L20 -10M0 0L24 4M12 2L19 15M0 0L6 25M3 12L-8 21M0 0L-24 6M-12 3L-22 -6M0 0L-15 19" stroke-width="1.8"/></g></svg>';
  var ARBRE_AMP = [[-12, -22], [-18, -14], [14, -21], [20, -10], [24, 4], [19, 15], [6, 25], [-8, 21], [-24, 6], [-22, -6], [-15, 19], [-7, -14], [8, -14], [16, 3], [-14, 4], [3, 15]];
  // Hedge string lights (0.68.0): one wire per fir tree, bulbs on it. Hedge 01: 4, 3, 3 bulbs; hedge 02: 5, 5.
  var HAIES_FILS = [[4, 3, 3], [5, 5]];
  var HAIES_COUL = ['#FF5B5B', '#5BE08A', '#5BA8FF', '#FFD25B'];
  var CH = 'M1357 421H1647V721H1425V471H1357Z', EXT = 'M760 737H163V405H876V221H1250V405', PATIO = 'M172 406L1386 79';

  // The shed and the tree on its left are 40 px lower than in the mockup.
  var boite = null, onglet = null, lum = {}, choisie = null, voulu = {}, glisse = null, minuterieGlisse = null, dernierEnvoi = 0;
  var haies = [], sol = null, cleSol = '', cleTombe = '', voile = null, barreEl = null, noelEl = null, cleVoile = null, cleNoel = null, cleBarre = '', pieces = [], appui = null, appuiFait = false;

  // ===== Pure functions, tested in tests/unit.js =====
  // Glow opacity from brightness (mockup: 0.3 to 0.62).
  function forceLueur(p) { return Math.round(Math.min(0.62, 0.3 + p * 0.003) * 100) / 100; }
  // Brightness (f, 0 to 1) changes the size of the hole in the veil (taille) and its clarity (ouverture).
  function taille(f) { return Math.round((0.6 + 0.4 * f) * 100) / 100; }
  function ouverture(f) { return Math.round((0.4 + 0.6 * f) * 100) / 100; }
  // The veil is only rebuilt in 10 % steps: sliding the brightness does not rebuild it at every percent.
  function palier(p) { return Math.max(1, Math.round(p / 10)) / 10; }
  // Clipping a glow to its room rectangle (clip-path inset), so it does not go through walls.
  function decoupe(x, y, w, h, r) {
    if (!r) { return 'none'; }
    return 'inset(' + Math.max(0, r[1] - y) + 'px ' + Math.max(0, x + w - r[0] - r[2]) + 'px ' + Math.max(0, y + h - r[1] - r[3]) + 'px ' + Math.max(0, r[0] - x) + 'px)';
  }
  // Do two touch zones of different lights overlap? Returns the list of offending pairs.
  function chevauchements(zones) {
    var t = [];
    zones.forEach(function (a, i) {
      zones.forEach(function (b, j) {
        if (j <= i || a[0] === b[0]) { return; }
        if (Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]) > 0 && Math.min(a[2] + a[4], b[2] + b[4]) - Math.max(a[2], b[2]) > 0) { t.push(a[0] + '/' + b[0]); }
      });
    });
    return t;
  }
  // Which bar circles get the ring: the light colour ("r,g,b"), its mode and its temperature.
  // Returns 'c3' (colour number 3), 'w1' (white number 1), several separated by a space, or ''.
  // In white: 2700 K rings "Chaud" and circle 1 together (both send 2700 K), 5000 K rings circle 2.
  var TEMPS = [[2700, 'c0 w0'], [4000, 'w1'], [5000, 'c1'], [6000, 'w2']];
  function teinteChoisie(mode, rgb, kelvin) {
    var i, d, meilleur = '', dMin = 60, c;
    if (mode === 'color_temp' && typeof kelvin === 'number') {
      dMin = 501;
      for (i = 0; i < TEMPS.length; i++) { d = Math.abs(TEMPS[i][0] - kelvin); if (d < dMin) { dMin = d; meilleur = TEMPS[i][1]; } }
      return meilleur;
    }
    if (!rgb) { return ''; }
    c = rgb.split(',').map(Number);
    for (i = 2; i < COULEURS.length; i++) {
      d = Math.abs(COULEURS[i][1][0] - c[0]) + Math.abs(COULEURS[i][1][1] - c[1]) + Math.abs(COULEURS[i][1][2] - c[2]);
      if (d < dMin) { dMin = d; meilleur = 'c' + i; }
    }
    return meilleur;
  }
  // Does each light keep a 64 x 64 square of its own? zones: [level, key, x, y, w, h].
  // A square counts if it is in one of its zones and no zone of another light of equal or higher level touches it.
  // Returns { key: [x, y] of the centre of the square found, or null }.
  function aSaPlace(zones, cote) {
    var t = {}, e = cote || 64;
    zones.forEach(function (z) { if (!(z[1] in t)) { t[z[1]] = null; } });
    Object.keys(t).forEach(function (cle) {
      zones.forEach(function (z) {
        var xs = [z[2], z[2] + z[4] - e], ys = [z[3], z[3] + z[5] - e];
        if (t[cle] || z[1] !== cle || z[4] < e || z[5] < e) { return; }
        zones.forEach(function (o) { if (o[1] !== cle) { xs.push(o[2] + o[4], o[2] - e); ys.push(o[3] + o[5], o[3] - e); } });
        xs.forEach(function (x) {
          ys.forEach(function (y) {
            if (t[cle] || x < z[2] || y < z[3] || x + e > z[2] + z[4] || y + e > z[3] + z[5]) { return; }
            if (zones.every(function (o) { return o[1] === cle || o[0] < z[0] || Math.min(x + e, o[2] + o[4]) <= Math.max(x, o[2]) || Math.min(y + e, o[3] + o[5]) <= Math.max(y, o[3]); })) { t[cle] = [x + e / 2, y + e / 2]; }
          });
        });
      });
    });
    return t;
  }
  // All zones with their level, in the order they are laid (bottom to top).
  function toutesZones() { return ZL.slice().sort(function (a, b) { return a[0] - b[0]; }).concat(Z.map(function (z) { return [4].concat(z); })); }
  // The state word, for the screen reader and the bar.
  function motEtat(cle, absent, on) { return absent ? 'indisponible' : (on ? (cle === 'sdb-vent' ? 'en marche' : 'allumé') : 'éteint'); }

  // ===== Reading Home Assistant =====
  function couleurDe(e) {
    var a = (e && e.attributes) || {}, r = a.rgb_color;
    if (r && r.length === 3) { return r[0] + ',' + r[1] + ',' + r[2]; }
    if (typeof a.color_temp_kelvin === 'number') { return a.color_temp_kelvin < 3300 ? '255,206,140' : (a.color_temp_kelvin < 4800 ? '255,236,214' : '226,236,255'); }
    return CHAUD;
  }
  function modes(id) { var e = HA.etat(id); return (e && e.attributes && e.attributes.supported_color_modes) || []; }
  function enCouleur(id) { return modes(id).some(function (m) { return /^(hs|xy|rgb|rgbw|rgbww)$/.test(m); }); }
  function niveauId(id) { var v = voulu[id]; return v && (v.fin === 0 || v.fin > Date.now()) ? v.pct : pourcent(id); }
  function etatDe(l) {
    var e = HA.etat(l.id), absent = !e || e.state === 'unavailable' || e.state === 'unknown', p = absent ? 0 : niveauId(l.id);
    return { e: e, absent: absent, p: p, on: p > 0, c: couleurDe(e) };
  }

  // ===== Building =====
  // A "source": what gives the state of a piece of the drawing. Usually the light itself (its group).
  // For ceiling fixtures with bulbs (living room, kitchen, office, bedroom), each bulb is its own source:
  // its circle and glow take its own colour and brightness. The tap still controls the group.
  var courant = null;
  function source(l, id) {
    var i, s;
    for (i = 0; i < l.src.length; i++) { if (l.src[i].id === id) { return l.src[i]; } }
    s = { id: id, els: [], lueurs: [], trous: [], k: null, cle: l.cle + '|' + id, ampoule: id !== l.id };
    l.src.push(s);
    return s;
  }
  function bloc(parent, classe, x, y, w, h) {
    var d = document.createElement(parent === null ? 'button' : 'i');
    d.className = classe;
    d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.width = w + 'px'; d.style.height = h + 'px';
    return d;
  }
  function trait(couche, cle, classe, x, y, w, h) {
    var d = bloc(couche, 'pl-t ' + classe, x, y, w, h), l = lum[cle];
    couche.appendChild(d);
    if (l) { (courant && courant.cle.indexOf(cle + '|') === 0 ? courant : source(l, l.id)).els.push(d); }
    return d;
  }
  // A glow on the floor, clipped to its room walls, and its hole in the night veil.
  // The hole grows and brightens with brightness (f 0 to 1).
  function lueur(couche, cle, cx, cy, w, h) {
    var l = lum[cle], x = cx - w / 2, y = cy - h / 2, r, d, s;
    if (!l) { return; }
    s = courant && courant.cle.indexOf(cle + '|') === 0 ? courant : source(l, l.id);
    r = PIECE[l.piece];
    d = bloc(couche, 'pl-lueur', x, y, w, h);
    d.style.clipPath = decoupe(x, y, w, h, r);
    couche.appendChild(d); s.lueurs.push(d);
    r = r || [0, 0, 1676, 742];
    s.trous.push(function (f) {
      var t = taille(f);
      return '<svg x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '"><ellipse cx="' + (cx - r[0]) + '" cy="' + (cy - r[1]) + '" rx="' + (w * 0.62 * t) + '" ry="' + (h * 0.62 * t) + '" opacity="' + ouverture(f) + '" fill="url(#g)"/></svg>';
    });
  }
  function trouDirect(cle, fn) { var l = lum[cle]; if (l) { (courant && courant.cle.indexOf(cle + '|') === 0 ? courant : source(l, l.id)).trous.push(fn); } }
  // A piece of a fixture (a driveway lantern, a wall lamp, a part of the counter): its own bulb in Home Assistant,
  // if onglet.morceaux gives it (in drawing order). Otherwise, the group. The tap still controls the group.
  function morceau(cle, rang) {
    var l = lum[cle], m = onglet.morceaux && onglet.morceaux[cle], n = rang[cle] = (rang[cle] || 0) + 1;
    courant = l && m && m[n - 1] ? source(l, m[n - 1]) : null;
  }
  function construire() {
    var T = window.TABLETTE_PLAN || { defs: '', dessous: '', patio: '', dessus: '', haut: '', noms: '' }, carte, fixe, lueurs, traits, noms, zones, i, rang = {}, chauffage = !!onglet.chauffage;
    // A static part of the drawing as an SVG image: rendered once by the tablet, relief filters included.
    function image(x) { return '<img class="pl-svg" alt="" src="data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1676 740" width="1676" height="740">' + T.defs + x + '</svg>') + '">'; }
    function direct(x) { return '<svg class="pl-svg" viewBox="0 0 1676 740" aria-hidden="true">' + x + '</svg>'; }
    lum = {};
    boite.classList.toggle('pl-chauffage', chauffage);
    (onglet.plan || []).forEach(function (u) { lum[u[0]] = { cle: u[0], piece: u[1], nom: u[2], id: u[3], simple: u[4] === 'simple', dimSeul: u[4] === 'dim', src: [], zones: [], noms: [], k: null, led: false }; });
    ZL.forEach(function (z) { if (lum[z[1]]) { lum[z[1]].led = true; } });
    Object.keys(lum).forEach(function (c) { source(lum[c], lum[c].id); });
    // Performance: everything that does not move (drawing, veil, glows, fixtures, names) is in a single layer, rendered once.
    // Falling things (home screen layer) and the string lights go on top without causing a redraw.
    carte = document.createElement('div'); carte.className = 'pl-carte';
    fixe = document.createElement('div'); fixe.className = 'pl-fixe';
    fixe.innerHTML = '<i class="pl-sol"></i>' + image(T.dessous) + direct(DEHORS_DESSIN + autosPlan() + SAPIN + T.patio) + image(T.dessus) + direct('<defs><clipPath id="pl-ch-in"><path d="' + CH + '"/></clipPath></defs>' +
      [44, 24, 10].map(function (w, n) { return '<path id="pl-ch-g' + n + '" d="' + CH + '" fill="none" stroke="rgb(' + CHAUD + ')" stroke-width="' + w + '" clip-path="url(#pl-ch-in)" opacity="0"/>'; }).join('') + T.haut) +
      '<i class="pl-voile"></i>' + T.noms;
    // Room names: they light up when a light in the room is on. "Bain" is the "Salle de bain" room.
    pieces = Array.prototype.map.call(fixe.querySelectorAll('.pl-noms text'), function (t) { return [t, t.textContent === 'Bain' ? 'Salle de bain' : t.textContent]; });
    carte.appendChild(fixe); boite.appendChild(carte);
    voile = fixe.querySelector('.pl-voile'); sol = fixe.querySelector('.pl-sol');
    lueurs = document.createElement('div'); lueurs.className = 'pl-couche'; fixe.appendChild(lueurs);
    traits = document.createElement('div'); traits.className = 'pl-couche'; fixe.appendChild(traits);
    // Spot fixtures: the metal bar (or round plate) and its bulbs. (Not on the Heating page.)
    (chauffage ? [] : F).forEach(function (f) {
      var cle = f[0], n = f[3], pas = n > 1 ? f[5] / (n - 1) : 0, a, k, x, y, l = lum[cle], amp;
      rang[cle] = (rang[cle] || 0);
      amp = onglet.ampoules && onglet.ampoules[cle] && onglet.ampoules[cle][rang[cle]];
      rang[cle]++;
      if (amp && amp.length !== n) { amp = null; }
      courant = null;
      if (f[4] === 2) { if (!amp) { lueur(lueurs, cle, f[1], f[2], 290, 290); } trait(traits, cle, 'pl-plaque', f[1] - 25, f[2] - 25, 50, 50); }
      else if (f[4] === 1) { if (!amp) { lueur(lueurs, cle, f[1], f[2], 280, f[5] + 240); } trait(traits, cle, 'pl-rail', f[1] - 2.5, f[2] - f[5] / 2, 5, f[5]); }
      else { if (!amp) { lueur(lueurs, cle, f[1], f[2], f[5] + 240, 280); } trait(traits, cle, 'pl-rail', f[1] - f[5] / 2, f[2] - 2.5, f[5], 5); }
      for (k = 0; k < n; k++) {
        a = (k * 360 / n - 90) * Math.PI / 180;
        x = f[4] === 2 ? f[1] + 13 * Math.cos(a) : f[4] === 1 ? f[1] : f[1] - f[5] / 2 + k * pas;
        y = f[4] === 2 ? f[2] + 13 * Math.sin(a) : f[4] === 1 ? f[2] - f[5] / 2 + k * pas : f[2];
        // With its bulbs: each its own source, glow (smaller) and circle. Order: like the Home Assistant numbers.
        if (amp && l) { courant = source(l, amp[k]); lueur(lueurs, cle, x, y, f[4] === 2 ? 190 : 220, f[4] === 2 ? 190 : 220); }
        trait(traits, cle, 'pl-spot', x - 10, y - 10, 20, 20);
      }
      courant = null;
    });
    var rangM = {};
    (chauffage ? [] : D).forEach(function (d) {
      var cle = d[0], x = d[1], y = d[2], t;
      morceau(cle, rangM);
      if (d[3] === 't') {
        // The living room tree: the pebble pot, the branches and their small bulbs.
        lueur(lueurs, cle, x, y, 230, 230); t = trait(traits, cle, 'pl-arbre', x - 30, y - 30, 60, 60); t.innerHTML = ARBRE_SVG;
        ARBRE_AMP.forEach(function (a) { trait(traits, cle, 'pl-arbre-amp', x + a[0] - 2.5, y + a[1] - 2.5, 5, 5); });
      } else if (d[3] === 'm') {
        // Living room wall lamp, from a photo: a round chrome base and a frosted glass cylinder.
        lueur(lueurs, cle, x, y - 50, 230, 190); trait(traits, cle, 'pl-mur-base', x - 12, y - 16, 24, 24); trait(traits, cle, 'pl-mur-verre', x - 11, y - 50, 22, 40);
      } else if (d[3] === 'x') {
        lueur(lueurs, cle, x, y + 6, 250, 250); trait(traits, cle, 'pl-lant-cadre', x - 19, y - 29, 38, 58); trait(traits, cle, 'pl-lant-verre', x - 13, y - 17, 26, 40);
      } else if (d[3] === 'l') {
        lueur(lueurs, cle, x, y, 230, 230); trait(traits, cle, 'pl-cyl', x - 11, y - 19, 22, 38);
      } else if (d[3] === 'a') {
        lueur(lueurs, cle, x, y + 10, 220, 220); trait(traits, cle, 'pl-abat', x - 19, y - 17, 38, 34);
      } else {
        lueur(lueurs, cle, x, y, 260, 260); trait(traits, cle, 'pl-rond', x - 15, y - 15, 30, 30);
      }
    });
    (chauffage ? [] : S).forEach(function (b) {
      var x = b[1], y = b[2], w = b[3], h = b[4], d;
      morceau(b[0], rangM);
      if (b[0] !== 'cab-plafond') { if (w < h) { x -= (9 - w) / 2; w = 9; } else { y -= (9 - h) / 2; h = 9; } }
      d = trait(traits, b[0], 'pl-bande', x, y, w, h);
      if (b[5]) { d.style.transform = 'rotate(-22deg)'; }
      trouDirect(b[0], function (f) { var t = taille(f); return '<ellipse cx="' + (b[1] + b[3] / 2) + '" cy="' + (b[2] + b[4] / 2) + '" rx="' + ((Math.max(b[3], 30) / 2 + 70) * t) + '" ry="' + ((Math.max(b[4], 30) / 2 + 70) * t) + '" opacity="' + ouverture(f) + '" fill="url(#g)"/>'; });
    });
    courant = null;
    (chauffage ? [] : R).forEach(function (r) {
      trait(traits, r[0], 'pl-ruban', r[1], r[2], r[3], r[4]);
      trouDirect(r[0], function (f) { return '<rect x="' + r[1] + '" y="' + r[2] + '" width="' + r[3] + '" height="' + r[4] + '" opacity="' + (0.8 * ouverture(f)).toFixed(2) + '" filter="url(#f)"/>'; });
    });
    trouDirect('ch-bande', function (f) { return '<path d="' + CH + '" opacity="' + (0.8 * ouverture(f)).toFixed(2) + '" filter="url(#f)"/>'; });
    trouDirect('ext-ambiance', function (f) { return '<path d="' + EXT + '" fill="none" stroke="#000" stroke-width="' + Math.round(64 * taille(f)) + '" opacity="' + (0.7 * ouverture(f)).toFixed(2) + '" filter="url(#f)"/>'; });
    trouDirect('patio', function (f) { return '<path d="' + PATIO + '" fill="none" stroke="#000" stroke-width="' + Math.round(80 * taille(f)) + '" stroke-linecap="round" opacity="' + (0.8 * ouverture(f)).toFixed(2) + '" filter="url(#f)"/>'; });
    // Labels, then the word "indisponible" under lights that have no label.
    noms = document.createElement('div'); noms.className = 'pl-couche'; fixe.appendChild(noms);
    E.forEach(function (e) {
      var d = document.createElement('span'), l = lum[e[0]];
      if (!l) { return; }
      d.className = 'pl-nom'; d.style.left = e[2] + 'px'; d.style.top = e[3] + 'px';
      d.style.transform = 'translate(' + (e[4] === 1 ? '-50%' : e[4] === 2 ? '-100%' : '0') + ', -50%)';
      noms.appendChild(d); l.noms.push({ el: d, txt: e[1] });
    });
    Object.keys(lum).forEach(function (cle) {
      var l = lum[cle], z, d;
      if (l.noms.length) { return; }
      for (i = 0; i < Z.length; i++) { if (Z[i][0] === cle) { z = Z[i]; break; } }
      if (!z) { return; }
      d = document.createElement('span'); d.className = 'pl-nom pl-ind'; d.style.left = (z[1] + z[3] / 2) + 'px'; d.style.top = (z[2] + z[4] + 4) + 'px'; d.style.transform = 'translate(-50%, 0)';
      noms.appendChild(d); l.noms.push({ el: d, txt: '', ind: true });
    });
    // Falling things (snow, rain, sleet, leaves) are no longer drawn here: it is the home screen layer, placed over the map (majTombe).
    // Christmas string lights (at the top, full width), as on the other pages.
    noelEl = document.createElement('div'); noelEl.className = 'm-guirlande'; carte.appendChild(noelEl);
    // Christmas hedges in the fir trees (0.68.0): one string per tree, in its own layer (it blinks without redrawing the plan).
    // Display only, in Christmas mode: on, they blink in colours; off, dark bulbs. No zone, no name, not in the count.
    haies = [];
    (function () {
      var couche = document.createElement('div'), fils = '', r = 7;
      couche.className = 'pl-couche pl-haies';
      (onglet.haies || []).forEach(function (h, n) {
        var pts = n === 0 ? HAIES_PTS : HAIES_PTS2, j = 0;
        (HAIES_FILS[n] || [pts.length]).forEach(function (nb) {
          var tour = pts.slice(j, j + nb);
          fils += '<path class="pl-haie-fil" d="M' + tour.concat([tour[0]]).map(function (q) { return q[0] + ' ' + q[1]; }).join('L') + '"/>';
          j += nb;
        });
        pts.forEach(function (p, k) {
          var d = bloc(couche, 'pl-t pl-haie', p[0] - 4.5, p[1] - 4.5, 9, 9), i = haies.length;
          d.style.color = HAIES_COUL[i % 4];
          r = (r * 9301 + 49297) % 233280;
          d.style.animationDuration = (1.4 + 2.2 * r / 233280).toFixed(2) + 's'; d.style.animationDelay = (-3 * ((r * 7) % 233280) / 233280).toFixed(2) + 's';
          haies.push({ el: d, haie: h, k: null });
        });
      });
      couche.innerHTML = '<svg class="pl-svg" viewBox="0 0 1676 740" aria-hidden="true">' + fils + '</svg>';
      haies.forEach(function (b) { couche.appendChild(b.el); });
      carte.appendChild(couche);
    })();
    // Touch zones, above everything.
    zones = document.createElement('div'); zones.className = 'pl-couche pl-zones'; carte.appendChild(zones);
    toutesZones().forEach(function (z) {
      var d = bloc(null, 'pl-z', z[2], z[3], z[4], z[5]), l = lum[z[1]];
      if (!l) { return; }
      d.type = 'button'; d.setAttribute('data-plz', z[1]);
      if (z[0] < 4) { d.setAttribute('data-led', '1'); }
      zones.appendChild(d); l.zones.push(d);
    });
    // Heating page: its rooms and cards; its bottom bar is page.js's.
    if (chauffage) { if (window.PlanChauffage) { window.PlanChauffage.construire(fixe, carte, boite, onglet); } return; }
    barreEl = document.createElement('div'); barreEl.className = 'pl-bar'; boite.appendChild(barreEl);
  }

  // ===== Update (on each Home Assistant state change) =====
  function mettreSvg(id, attrs) {
    var el = boite.querySelector('#' + id);
    if (!el) { return; }
    Object.keys(attrs).forEach(function (a) { if (el.getAttribute(a) !== String(attrs[a])) { el.setAttribute(a, attrs[a]); } });
  }
  // A source: its pieces and glows take its colour and brightness (--c colour, --f brightness 0 to 1, --a glow strength).
  function majSource(s, st) {
    var f = String(Math.round(st.p) / 100), k = (st.on ? 1 : 0) + '|' + (st.absent ? 1 : 0) + '|' + st.c + '|' + st.p, fin = (st.on ? ' on' : '') + (st.absent ? ' absent' : ''), a = String(Math.round(forceLueur(st.p) * (s.ampoule ? 0.8 : 1) * 100) / 100);
    if (s.k === k) { return; }
    s.k = k;
    s.els.forEach(function (d) { var c = d.className.replace(/ (on|absent)\b/g, '') + fin; if (d.className !== c) { d.className = c; } d.style.setProperty('--c', st.c); d.style.setProperty('--f', f); });
    s.lueurs.forEach(function (d) { d.className = 'pl-lueur' + (st.on ? ' on' : ''); d.style.setProperty('--c', st.c); d.style.setProperty('--a', a); d.style.setProperty('--f', f); });
  }
  function majLumiere(l, allumees) {
    var blanc, eteint, s = etatDe(l), k = (s.on ? 1 : 0) + '|' + (s.absent ? 1 : 0) + '|' + s.c + '|' + s.p + '|' + (choisie === l.cle ? 1 : 0), fin, f;
    // Each source (the group, or each bulb): its own state, and its hole in the veil if it is on.
    l.src.forEach(function (src) {
      var st = src.id === l.id ? s : etatDe({ id: src.id });
      majSource(src, st);
      if (st.on && src.trous.length) { allumees.push([src, palier(st.p)]); }
    });
    if (l.k === k) { return s; }
    l.k = k; fin = (s.on ? ' on' : '') + (s.absent ? ' absent' : ''); f = s.p / 100;
    // The selected light: a ring around its zone; for a LED (strip zones), around its drawing and its name.
    l.zones.forEach(function (d) {
      d.className = 'pl-z' + fin + (choisie === l.cle && !l.led ? ' choisie' : '');
      d.setAttribute('aria-label', l.piece + ', ' + l.nom + ', ' + motEtat(l.cle, s.absent, s.on));
    });
    if (l.led) { l.src[0].els.forEach(function (d) { d.classList.toggle('choisie', choisie === l.cle); }); }
    l.noms.forEach(function (n) {
      // Unavailable: the name keeps its size (dashed pill, italic); the word "indisponible" is in the bar and for the screen reader.
      n.el.textContent = s.absent && n.ind ? 'indisponible' : n.txt;
      n.el.className = 'pl-nom' + (n.ind ? ' pl-ind' : '') + (s.on ? ' on' : '') + (s.absent ? ' absent' : '') + (l.led && choisie === l.cle ? ' choisie' : '');
    });
    // Drawing strokes that follow a light: their colour, and their strength from brightness.
    blanc = boite.classList.contains('pl-blanc'); eteint = blanc ? 'rgba(24,32,62,.85)' : 'rgba(201,213,241,.42)';
    if (l.cle === 'patio') {
      mettreSvg('pl-patio-h', { stroke: s.on ? 'rgb(' + s.c + ')' : eteint, opacity: s.on ? (0.1 + 0.3 * f).toFixed(2) : 0 });
      mettreSvg('pl-patio', { stroke: s.on ? 'rgb(' + s.c + ')' : eteint, opacity: s.on ? (0.55 + 0.45 * f).toFixed(2) : 1, 'stroke-dasharray': s.absent ? '0.1 26' : '0.1 52' });
      mettreSvg('pl-patio-c', { opacity: s.on ? (0.4 + 0.5 * f).toFixed(2) : 0 });
    } else if (l.cle === 'ch-bande') {
      // Like the ambiance strips: a thin stroke of its colour and a soft glow inwards. Off: thin pale dashes.
      mettreSvg('pl-ch', { stroke: s.on ? 'rgba(' + s.c + ',.95)' : 'rgba(140,154,194,.45)', opacity: 1, 'stroke-width': s.on ? 2 : 1.5, 'stroke-dasharray': s.on ? 'none' : (s.absent ? '1.5 7' : '6 6') });
      [0.3, 0.32, 0.4].forEach(function (o, n) { mettreSvg('pl-ch-g' + n, { stroke: 'rgb(' + s.c + ')', opacity: s.on ? (o * (0.4 + 0.6 * Math.max(f, 0.35))).toFixed(2) : 0 }); });
    } else if (l.cle === 'ext-ambiance') {
      mettreSvg('pl-ext-h', { stroke: s.on ? 'rgb(' + s.c + ')' : (blanc ? eteint : 'rgba(255,255,255,.42)'), opacity: s.on ? (0.1 + 0.3 * f).toFixed(2) : 0 });
      mettreSvg('pl-ext', { stroke: s.on ? 'rgb(' + s.c + ')' : (blanc ? eteint : 'rgba(255,255,255,.42)'), opacity: s.on ? (0.55 + 0.45 * f).toFixed(2) : 1, 'stroke-dasharray': s.absent ? '3 18' : '8 18' });
    }
    return s;
  }
  // Outdoors, the veil is paler (45 % instead of 80 %): the home screen ground shows (lawn, snow), the path, the fir trees, the car.
  // In the mask, grey 143 of 255: 80 % x 143 / 255 = 45 %. Same outline as for falling things (without house, veranda or shed).
  function voileDehors() {
    return '<path fill-rule="evenodd" fill="rgb(143,143,143)" d="' + DEHORS.map(function (poly) { return 'M' + poly.map(function (q) { return q[0] + ' ' + q[1]; }).join('L') + 'Z'; }).join(' ') + '"/>';
  }
  // Night veil: rebuilt only when a source turns on, off or changes brightness step (never on every frame).
  function majVoile(allumees) {
    var k = allumees.map(function (x) { return x[0].cle + '@' + x[1]; }).join(','), trous;
    if (k === cleVoile || !voile) { return; }
    cleVoile = k;
    trous = allumees.map(function (x) { return x[0].trous.map(function (fn) { return fn(x[1]); }).join(''); }).join('');
    k = 'url(\'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1676 742" preserveAspectRatio="none"><defs><radialGradient id="g"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#000" stop-opacity=".82"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="20"/></filter><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1676" height="742"><rect width="1676" height="742" fill="#fff"/>' + voileDehors() + trous + '</mask></defs><rect width="1676" height="742" mask="url(#m)"/></svg>') + '\')';
    voile.style.webkitMaskImage = k; voile.style.maskImage = k;
  }
  // Outdoor ground (0.62.0): exactly the home screen one, snow or lawn depending on the month and weather, darkened in the evening.
  // Nothing is computed here: read the two colours the home screen put in its drawing (#n0 at the top, #n1 at the bottom).
  function majSol() {
    var a = document.getElementById('n0'), b = document.getElementById('n1'), k;
    if (!sol || !a || !b) { return; }
    k = a.getAttribute('stop-color') + '|' + b.getAttribute('stop-color');
    if (k === cleSol) { return; }
    cleSol = k; sol.style.setProperty('--sol0', a.getAttribute('stop-color')); sol.style.setProperty('--sol1', b.getAttribute('stop-color'));
    // Snow on the ground: the home screen says so through the "sans-neige" class of its drawing. The fir tree gets dusted and the outdoor strokes that are off darken.
    k = !!(document.getElementById('scene') && !document.getElementById('scene').classList.contains('sans-neige'));
    if (boite.classList.contains('pl-blanc') !== k) {
      boite.classList.toggle('pl-blanc', k);
      ['patio', 'ext-ambiance'].forEach(function (c) { if (lum[c]) { lum[c].k = null; } });
    }
  }
  // Falling things (0.62.0): the #tombe layer of the home screen, which already follows the real Home Assistant weather.
  // While the plan is shown, it goes above the page, clipped so it only falls outside (not on the house, veranda or shed).
  // Outlines in map px: the outdoors, then the shed (rectangle rotated 22°), removed by the evenodd rule.
  var DEHORS = [[[0, 0], [1676, 0], [1676, 405], [1250, 405], [1250, 221], [876, 221], [876, 405], [163, 405], [163, 742], [0, 742]],
    [[1438, 100], [1561, 50], [1643, 248], [1519, 300]]];
  function majTombe() {
    var v = document.getElementById('vif'), t = window.Vivant && window.Vivant.couche ? window.Vivant.couche('tombe') : null, c = boite && boite.querySelector('.pl-carte'), rv, rc, k, sc, ox, oy, d;
    if (!v || !t || !c) { return; }
    rv = v.getBoundingClientRect(); rc = c.getBoundingClientRect();
    if (!rv.width || !rc.width) { return; }
    k = rv.width / 1778; sc = rc.width / k / 1676; ox = (rc.left - rv.left) / k; oy = (rc.top - rv.top) / k;
    d = DEHORS.map(function (poly) { return 'M' + poly.map(function (q) { return (ox + q[0] * sc).toFixed(1) + ' ' + (oy + q[1] * sc).toFixed(1); }).join('L') + 'Z'; }).join(' ');
    // The class follows the layer: when the weather changes, scenery.js creates a new one by copying its classes.
    if (!t.classList.contains('sur-plan')) { t.classList.add('sur-plan'); }
    if (d === cleTombe) { return; }
    cleTombe = d; v.style.setProperty('--pl-dehors', 'path(evenodd, "' + d + '")');
  }
  function lacherTombe() {
    var v = document.getElementById('vif');
    if (v) { Array.prototype.forEach.call(v.querySelectorAll('.sur-plan'), function (x) { x.classList.remove('sur-plan'); }); v.style.removeProperty('--pl-dehors'); }
    cleTombe = '';
  }
  // The car in the driveway: always drawn, under the "Stationnement" label (no detection).
  // Exactly the home screen car (Scene.auto), nose towards the house (the driveway window). Drawing: 94 x 60, centre (87, 125).
  function autosPlan() {
    var a = window.Scene && window.Scene.auto ? window.Scene.auto().replace(/class="hiver"/g, 'class="pl-sur-neige"') : '';
    return a ? '<g id="pl-auto" transform="translate(162 518) scale(-1 1)">' + a + '</g>' : '';
  }
  // Home screen Christmas mode (entites.noel), read in the same place for the hedges and the string lights.
  function noelOui() { return window.Vivant ? !!window.Vivant.dehors().noel : false; }
  function majHaies() {
    var noel = noelOui();
    haies.forEach(function (b) {
      // Colours are fixed (multicolour): only the hedge's main entity, never the segments.
      var h = HA.etat(b.haie), on = noel && h && h.state === 'on',
        p = on ? pourcent(b.haie) : 0, k = on + '|' + p;
      if (b.k === k) { return; }
      b.k = k; b.el.className = 'pl-t pl-haie' + (on ? ' on' : '');
      b.el.style.setProperty('--f', String(p / 100));
    });
  }
  function majNoel() {
    var oui = noelOui(), pts = [], x, i;
    // Christmas mode: the pl-noel class shows the hedges (hidden the rest of the year).
    if (boite && boite.classList.contains('pl-noel') !== oui) { boite.classList.toggle('pl-noel', oui); }
    if (!noelEl || cleNoel === String(oui)) { return; }
    cleNoel = String(oui);
    if (!oui) { noelEl.textContent = ''; return; }
    for (i = 0, x = 12; x < 1670; x += 21, i++) { pts.push([x, 14 + (i % 2 ? 3 : 0)]); }
    window.Vivant.guirlande(noelEl, pts);
  }
  function barre() {
    var l = choisie && lum[choisie], s, h, cc = '', t, simple, dim;
    if (!barreEl) { return; }
    if (!l) {
      h = '<p class="pl-msg">Un tap allume ou éteint une lumière. Appui long : ses réglages, sans la changer.' +
        (Object.keys(lum).some(function (c) { return etatDe(lum[c]).absent; }) ? '<br>Pointillé : Home Assistant ne voit pas cette lumière.' : '') + '</p>'; if (cleBarre !== h) { cleBarre = h; barreEl.innerHTML = h; } barreEl.className = 'pl-bar vide'; return; }
    s = etatDe(l); simple = l.simple; dim = s.on && !simple && variable(l.id);
    h = '<div class="pl-q"><span>' + propre(l.piece) + '</span><b>' + propre(l.nom) + '</b></div><button type="button" class="pl-sw" role="switch" data-pls="1" aria-checked="' + (s.on ? 'true' : 'false') + '" aria-label="' + (s.absent ? 'Indisponible' : (s.on ? 'Éteindre' : 'Allumer')) + '">' +
      (s.absent ? 'Indisponible' : l.cle === 'sdb-vent' ? (s.on ? 'En marche' : 'Arrêté') : (s.on ? 'Allumée' : 'Éteinte')) + '</button>';
    if (dim) {
      h += '<div class="pl-gg"><div class="pl-gt"><span>Intensité</span><b class="pl-gp"></b></div><div class="pl-g" data-plg="1"><i class="pl-gi"></i></div></div>';
      if (enCouleur(l.id) && !l.dimSeul) { COULEURS.forEach(function (c, n) { cc += '<button type="button" class="pl-c" data-plc="' + n + '" data-k="' + c[0] + '" aria-label="Couleur ' + (n + 1) + '"></button>'; }); }
      if (modes(l.id).indexOf('color_temp') >= 0 && !l.dimSeul) { BLANCS.forEach(function (c, n) { cc += '<button type="button" class="pl-c blanc" data-plw="' + n + '" data-k="' + c[2] + '">' + c[0] + '</button>'; }); }
      if (cc) { h += '<div class="pl-cc">' + cc + '</div>'; }
    } else if (s.absent) {
      h += '<p class="pl-msg">Home Assistant ne la voit pas pour le moment.</p>';
    } else {
      h += '<p class="pl-msg">' + (s.on ? (simple || !variable(l.id) ? 'Cette lumière s\'allume et s\'éteint, sans autre réglage.' : '') : 'Éteinte. Un tap l\'allume.') + '</p>';
    }
    if (cleBarre !== h) {
      cleBarre = h; barreEl.innerHTML = h;
      // The page's CSP forbids inline styles in the HTML: each circle's colour is set here.
      Array.prototype.forEach.call(barreEl.querySelectorAll('[data-k]'), function (x) { x.style.setProperty('--k', x.getAttribute('data-k')); });
    }
    barreEl.className = 'pl-bar' + (s.on ? ' on' : '') + (s.absent ? ' absent' : '');
    barreEl.style.setProperty('--c', s.c);
    if (dim) {
      barreEl.querySelector('.pl-gi').style.width = s.p + '%';
      t = barreEl.querySelector('.pl-gp'); if (t.textContent !== s.p + ' %') { t.textContent = s.p + ' %'; }
      t = s.e && s.e.attributes ? teinteChoisie(s.e.attributes.color_mode, couleurDe(s.e), s.e.attributes.color_temp_kelvin) : '';
      Array.prototype.forEach.call(barreEl.querySelectorAll('.pl-c'), function (b) {
        var moi = b.hasAttribute('data-plw') ? 'w' + b.getAttribute('data-plw') : 'c' + b.getAttribute('data-plc');
        b.classList.toggle('choisie', (' ' + t + ' ').indexOf(' ' + moi + ' ') >= 0);
      });
    }
  }
  function maj() {
    var allumees = [];
    if (!boite || !onglet) { return; }
    var vives = {};
    majSol();
    Object.keys(lum).forEach(function (cle) { if (majLumiere(lum[cle], allumees).on) { vives[lum[cle].piece] = true; } });
    pieces.forEach(function (p) { if (p[0].classList.contains('vive') !== !!vives[p[1]]) { p[0].classList.toggle('vive', !!vives[p[1]]); } });
    majVoile(allumees);
    majTombe();
    majHaies();
    majNoel();
    barre();
    if (onglet.chauffage && window.PlanChauffage) { window.PlanChauffage.maj(); }
  }

  // ===== Touch =====
  function choisir(cle) { choisie = cle; Object.keys(lum).forEach(function (c) { lum[c].k = null; }); maj(); }
  function envoyer(id, p) { if (p <= 0) { HA.appeler('light', 'turn_off', id); } else { HA.appeler('light', 'turn_on', id, { brightness_pct: p }); } }
  function niveauEnvoi(id, p, fini) {
    voulu[id] = { pct: p, fin: fini ? Date.now() + 2500 : 0 };
    window.clearTimeout(minuterieGlisse);
    if (fini || Date.now() - dernierEnvoi > 350) { dernierEnvoi = Date.now(); envoyer(id, p); }
    else { minuterieGlisse = window.setTimeout(function () { dernierEnvoi = Date.now(); envoyer(id, p); }, 360); }
    if (fini) { window.setTimeout(maj, 2600); }
    if (lum[choisie]) { lum[choisie].k = null; }
    maj();
  }
  function pctDu(ev, r) { return Math.max(1, Math.min(100, Math.round((ev.clientX - r.left) / r.width * 100))); }
  function brancher(page) {
    page.addEventListener('pointerdown', function (ev) {
      var g, l, r, z;
      if (!boite || !ev.target.closest) { return; }
      appuiFait = false;
      z = ev.target.closest('[data-plz]');
      if (z && boite.contains(z)) {
        if (appui) { window.clearTimeout(appui.t); }
        appui = { cle: z.getAttribute('data-plz'), x: ev.clientX, y: ev.clientY, pid: ev.pointerId };
        appui.t = window.setTimeout(function () { if (appui && lum[appui.cle]) { appuiFait = true; choisir(appui.cle); } appui = null; }, 500);
        return;
      }
      g = ev.target.closest('[data-plg]'); l = choisie && lum[choisie];
      if (!g || !l || !boite.contains(g)) { return; }
      r = g.getBoundingClientRect(); glisse = { id: l.id, r: r, pid: ev.pointerId };
      try { g.setPointerCapture(ev.pointerId); } catch (e) { /* nothing */ }
      niveauEnvoi(l.id, pctDu(ev, r), false);
    });
    page.addEventListener('pointermove', function (ev) {
      if (appui && ev.pointerId === appui.pid && Math.abs(ev.clientX - appui.x) + Math.abs(ev.clientY - appui.y) > 14) { window.clearTimeout(appui.t); appui = null; }
      if (!glisse || ev.pointerId !== glisse.pid) { return; }
      niveauEnvoi(glisse.id, pctDu(ev, glisse.r), false);
    });
    function lacher(ev) { if (appui && ev.pointerId === appui.pid) { window.clearTimeout(appui.t); appui = null; } }
    page.addEventListener('pointercancel', lacher);
    // No browser menu on a long press in the map.
    page.addEventListener('contextmenu', function (ev) { if (boite && boite.contains(ev.target)) { ev.preventDefault(); } });
    page.addEventListener('pointerup', function (ev) {
      var v;
      lacher(ev);
      if (!glisse || ev.pointerId !== glisse.pid) { return; }
      v = voulu[glisse.id]; if (v) { niveauEnvoi(glisse.id, v.pct, true); }
      glisse = null;
    });
    page.addEventListener('click', function (ev) {
      var z, l, e, c;
      if (!boite || !ev.target.closest) { return; }
      z = ev.target.closest('[data-plz]');
      if (z && boite.contains(z)) {
        // After a long press, the click that follows changes nothing: the light is only selected.
        if (appuiFait) { appuiFait = false; return; }
        l = lum[z.getAttribute('data-plz')]; if (!l) { return; }
        e = HA.etat(l.id);
        // A single tap toggles (0.62.0): off, it turns on; on, it turns off. Unavailable: nothing.
        if (e && e.state === 'off') { HA.appeler('light', 'turn_on', l.id); }
        else if (e && e.state === 'on') { HA.appeler('light', 'turn_off', l.id); }
        choisir(l.cle); return;
      }
      l = choisie && lum[choisie]; if (!l || !boite.contains(ev.target)) { return; }
      if (ev.target.closest('[data-pls]')) { e = HA.etat(l.id); if (e && e.state !== 'unavailable') { HA.appeler('light', 'toggle', l.id); } return; }
      c = ev.target.closest('[data-plc]');
      if (c) { c = COULEURS[+c.getAttribute('data-plc')]; if (c[1]) { HA.appeler('light', 'turn_on', l.id, { rgb_color: c[1] }); } else { HA.appeler('light', 'turn_on', l.id, { color_temp_kelvin: c[0] === '255,255,255' ? 5000 : 2700 }); } return; }
      c = ev.target.closest('[data-plw]');
      if (c) { HA.appeler('light', 'turn_on', l.id, { color_temp_kelvin: BLANCS[+c.getAttribute('data-plw')][1] }); }
    });
  }

  function monter(conteneur, tab) {
    boite = conteneur; onglet = tab; choisie = null; voulu = {}; glisse = null; cleVoile = null; cleNoel = null; cleSol = ''; cleTombe = ''; cleBarre = ''; appui = null; appuiFait = false;
    boite.innerHTML = '';
    // For performance measurements: ":sans-neige", ":sans-noel", ":sans-voile", ":sans-lueurs", ":sans-image" in the URL
    // remove a part of the drawing for the duration of a measurement. None of this in normal use.
    (window.location.hash.match(/:sans-[a-z]+/g) || []).forEach(function (m) { boite.classList.add('pl-' + m.substring(1)); });
    construire();
    // For screenshot checks: ":l-sal-tv" in the URL selects this light without touching it.
    if (/:l-/.test(window.location.hash) && lum[window.location.hash.split(':l-')[1]]) { choisie = window.location.hash.split(':l-')[1]; }
    maj();
  }
  function demonter() { if (window.PlanChauffage) { window.PlanChauffage.demonter(); } if (boite) { boite.classList.remove('pl-chauffage', 'pc-ete'); } if (appui) { window.clearTimeout(appui.t); } lacherTombe(); boite = null; onglet = null; lum = {}; sol = null; voile = null; barreEl = null; noelEl = null; glisse = null; pieces = []; appui = null; haies = []; }

  window.Plan = { monter: monter, demonter: demonter, maj: maj, brancher: brancher,
    forceLueur: forceLueur, taille: taille, ouverture: ouverture, palier: palier, decoupe: decoupe, chevauchements: chevauchements, teinteChoisie: teinteChoisie, motEtat: motEtat, zones: Z, zonesLed: ZL, toutesZones: toutesZones, aSaPlace: aSaPlace, PIECE: PIECE };
}());


// ===== plan-heating.js =====
// Heating page on the floor plan seen from above (0.64.0, Dec. 5 2026).
// The plan, the outdoors, the Christmas lights and the night veil are those of the Lights page (plan-lights.js, without the lights).
// Here, only what is specific to heating:
//   - winter (Automatisation - Climate on): each room takes the colour of its thermostat (orange: heating, pale blue: idle,
//     dashed hatching: unavailable) and has its card, the same as the old page: temperature, "set to", - and + buttons.
//   - summer (Automatisation - Climate off): the thermostats disappear; the heat pump has a large card in the middle of the house,
//     with everything Home Assistant allows (on/off, mode, setpoint, preset). The whole house takes its colour.
// The bottom bar (Mode, Schedule, Hilo) and the numbers at the top stay those of page.js, as before.
// The page computes nothing: it shows what Home Assistant says and calls its services.
(function () {
  'use strict';
  var propre = window.Commun.propre;
  // Rooms in map px (1676 x 742): rectangles to colour, centre of the thermostat card.
  var GEO = {
    gar: [[[170, 412, 248, 318]], 294, 600], sal: [[[418, 412, 298, 318]], 565, 600], cui: [[[716, 412, 277, 318]], 855, 600],
    cor: [[[993, 412, 355, 68]], 1235, 446], bur: [[[1057, 480, 166, 250]], 1140, 640], sdb: [[[1223, 480, 202, 250]], 1322, 640],
    ch: [[[1425, 412, 231, 318], [1348, 412, 77, 68]], 1540, 600]
  };
  // The card: the one from the old Heating page (190 x 134), scaled to 92 %. Its buttons keep a 70 x 70 touch zone (64 x 64 on the card).
  var ECHELLE = 0.92, CW = 190, CH = 134;
  // Heat pump labels, in French. Modes: only those Home Assistant offers.
  var MODES = [['heat', 'Chauffage'], ['cool', 'Climatisation'], ['heat_cool', 'Auto']];
  var PRESETS = { home: 'Maison', away: 'Absent', going_to_sleep: 'Coucher', sleep: 'Nuit', vacation: 'Vacances', none: 'Aucun' };

  var boite = null, def = null, pieces = [], cartes = null, pompeEl = null, consignes = {}, clePompe = '';

  function mettre(e, n, v) { v = String(v); if (e.getAttribute(n) !== v) { e.setAttribute(n, v); } }
  function ecrire(e, t) { if (e.textContent !== t) { e.textContent = t; } }
  function montrer(e, oui) { if (oui) { e.removeAttribute('display'); } else { mettre(e, 'display', 'none'); } }
  function degres(v) { return typeof v === 'number' ? v.toFixed(1).replace('.', ',') + '°' : ''; }

  // ===== Pure functions, tested in tests/unit.js =====
  // Touch zones of the - and + buttons of each card, in map px: [key, left, top, width, height].
  function zonesBoutons() {
    var t = [];
    Object.keys(GEO).forEach(function (cle) {
      var x0 = GEO[cle][1] - CW * ECHELLE / 2, y0 = GEO[cle][2] - CH * ECHELLE / 2;
      [[2, '-'], [118, '+']].forEach(function (b) { t.push([cle + b[1], x0 + b[0] * ECHELLE, y0 + 66 * ECHELLE, 70 * ECHELLE, 70 * ECHELLE]); });
    });
    return t;
  }
  // Colour of a room. Winter: from its thermostat; summer: from the heat pump (whole house).
  function couleurPiece(absent, action) {
    if (absent) { return 'absent'; }
    return action === 'heating' ? 'chauffe' : (action === 'cooling' ? 'clim' : 'repos');
  }
  // Next setpoint, bounded by Home Assistant. Step: the thermostat's, or half a degree.
  function pas(v, sens, a) {
    var p = a && typeof a.target_temp_step === 'number' ? a.target_temp_step : 0.5, mn = a && typeof a.min_temp === 'number' ? a.min_temp : 5, mx = a && typeof a.max_temp === 'number' ? a.max_temp : 30;
    return Math.round(Math.max(mn, Math.min(mx, v + sens * p)) * 10) / 10;
  }
  // Summer? Only when Automatisation - Climate is really off (unavailable: we stay in winter).
  function ete(e) { return !!e && e.state === 'off'; }

  // ===== Building =====
  function carte(cle, nom) {
    function bouton(bx, sens, signe) {
      return '<g class="m-tb" data-pcb="' + sens + '"><rect x="' + (bx - 10) + '" y="66" width="70" height="70" fill="#000" fill-opacity="0"/><rect x="' + bx + '" y="80" width="50" height="42" rx="13" fill="#ffffff" fill-opacity=".12" stroke="#ffffff" stroke-opacity=".4" stroke-width="1.5"/>' +
        '<text class="m-b" x="' + (bx + 25) + '" y="111" text-anchor="middle" fill="#F7F3E8">' + signe + '</text></g>';
    }
    var x = GEO[cle][1] - CW * ECHELLE / 2, y = GEO[cle][2] - CH * ECHELLE / 2;
    return '<g data-pc="' + cle + '" transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') scale(' + ECHELLE + ')"><rect x="3" y="5" width="' + CW + '" height="' + CH + '" rx="20" fill="#000" opacity=".35"/>' +
      '<rect class="m-tf" width="' + CW + '" height="' + CH + '" rx="20" fill="#080e2c" fill-opacity=".9" stroke="#ffffff" stroke-opacity=".28" stroke-width="2"/>' +
      '<text class="m-n2" x="95" y="27" text-anchor="middle" fill="#C9D5F1">' + propre(nom) + '</text><text class="m-tv" x="95" y="66" text-anchor="middle" fill="#ffffff"></text>' +
      bouton(12, -1, '-') + '<text class="m-tr" x="95" y="93" text-anchor="middle" fill="#C9D5F1">réglé à</text><text class="m-tc" x="95" y="116" text-anchor="middle" fill="#F7F3E8"></text>' + bouton(128, 1, '+') +
      '<text class="m-ti" x="95" y="86" text-anchor="middle" fill="#C9D5F1" display="none">indisponible</text></g>';
  }
  function construire(fixe, carteEl, plan, onglet) {
    var teintes = document.createElement('div'), svg = '', noms;
    boite = plan; def = onglet.chauffage; pieces = []; consignes = {}; clePompe = '';
    teintes.className = 'pl-couche pc-teintes';
    // Room colours go under the room names and above the night veil.
    def.pieces.forEach(function (p) {
      var g = GEO[p[0]];
      if (!g) { return; }
      var o = { cle: p[0], nom: p[1], id: p[2], rects: [], g: null, k: null };
      g[0].forEach(function (r) {
        var d = document.createElement('i'); d.className = 'pc-piece';
        d.style.left = r[0] + 'px'; d.style.top = r[1] + 'px'; d.style.width = r[2] + 'px'; d.style.height = r[3] + 'px';
        teintes.appendChild(d); o.rects.push(d);
      });
      svg += carte(p[0], p[1]);
      pieces.push(o);
    });
    noms = fixe.querySelector('.pl-noms');
    fixe.insertBefore(teintes, noms);
    // Names of rooms that have a card are hidden: the card already shows the name. Veranda and Shed stay.
    if (noms) { Array.prototype.forEach.call(noms.querySelectorAll('text'), function (t) { if (!/^(Véranda|Cabanon)$/.test(t.textContent)) { t.classList.add('pc-cache'); } }); }
    cartes = document.createElement('div'); cartes.className = 'pl-couche pc-cartes';
    cartes.innerHTML = '<svg viewBox="0 0 1676 742" width="1676" height="742">' + svg + '</svg>';
    pieces.forEach(function (o) { o.g = cartes.querySelector('[data-pc="' + o.cle + '"]'); });
    pompeEl = document.createElement('div'); pompeEl.className = 'pc-pompe';
    carteEl.appendChild(cartes); carteEl.appendChild(pompeEl);
  }
  function demonter() { boite = null; def = null; pieces = []; cartes = null; pompeEl = null; clePompe = ''; }

  // ===== Update =====
  function consigneDe(id) { return consignes[id] && consignes[id].fin > Date.now() ? consignes[id] : null; }
  function majPiece(o, couleur) {
    var e = HA.etat(o.id), a = (e && e.attributes) || {}, absent = !e || e.state === 'unavailable' || e.state === 'unknown',
      chauffe = !absent && a.hvac_action === 'heating', v = consigneDe(o.id), c = v ? v.t : (typeof a.temperature === 'number' ? a.temperature : null), t, k;
    k = (couleur || couleurPiece(absent, a.hvac_action)) + '|' + absent + '|' + chauffe + '|' + a.current_temperature + '|' + c;
    if (o.k === k) { return; }
    o.k = k;
    o.rects.forEach(function (d) { d.className = 'pc-piece ' + (couleur === '' ? '' : (couleur || couleurPiece(absent, a.hvac_action))); });
    t = o.g.querySelector('.m-tf');
    mettre(t, 'fill', chauffe ? '#3a1a08' : '#080e2c'); mettre(t, 'stroke', chauffe ? '#FF8A4A' : (absent ? '#B9C4DE' : '#ffffff'));
    mettre(t, 'stroke-opacity', chauffe ? 1 : (absent ? 0.8 : 0.28)); mettre(t, 'stroke-dasharray', absent ? '7 6' : 'none');
    mettre(o.g.querySelector('.m-n2'), 'font-style', absent ? 'italic' : 'normal');
    ecrire(o.g.querySelector('.m-tv'), absent ? '' : degres(a.current_temperature));
    t = o.g.querySelector('.m-tc'); ecrire(t, absent || c === null ? '' : degres(c)); mettre(t, 'fill', chauffe ? '#FFD9A8' : '#F7F3E8');
    montrer(o.g.querySelector('.m-tr'), !absent);
    montrer(o.g.querySelector('.m-ti'), absent);
    Array.prototype.forEach.call(o.g.querySelectorAll('.m-tb'), function (b) { montrer(b, !absent && c !== null); });
    o.g.setAttribute('aria-label', o.nom + (absent ? ', indisponible' : ', ' + degres(a.current_temperature) + ', réglé à ' + degres(c) + (chauffe ? ', chauffe' : '')));
  }
  function majPompe() {
    var e = HA.etat(def.pompe), a = (e && e.attributes) || {}, absent = !e || e.state === 'unavailable' || e.state === 'unknown', h = '', modes = a.hvac_modes || [], presets = a.preset_modes || [],
      hum = typeof a.current_humidity === 'number' ? a.current_humidity : (def.pompeHumidite ? HA.nombre(def.pompeHumidite) : null), marche = !absent && e.state !== 'off', v = consigneDe(def.pompe), auto = e && e.state === 'heat_cool';
    function reglage(nom, cle, val) {
      return '<span class="pc-mot">' + nom + '</span><button type="button" class="pc-pm" data-pcp="' + cle + '" data-sens="-1" aria-label="' + nom + ' : baisser">-</button><b class="pc-val">' + degres(val) +
        '</b><button type="button" class="pc-pm" data-pcp="' + cle + '" data-sens="1" aria-label="' + nom + ' : monter">+</button>';
    }
    h = '<div class="pc-tete"><span class="pc-nom">Thermopompe</span>';
    if (absent) {
      h += '</div><p class="pc-ind">indisponible</p>';
    } else {
      h += '<b class="pc-temp">' + degres(a.current_temperature) + '</b>' + (typeof hum === 'number' ? '<span class="pc-hum">' + Math.round(hum) + ' %</span>' : '') +
        '<button type="button" class="pc-sw" role="switch" data-pcs="1" aria-checked="' + marche + '">' + (marche ? 'En marche' : 'Arrêtée') + '</button></div>';
      h += '<div class="pc-ligne"><span class="pc-mot">Mode</span>' + MODES.filter(function (m) { return modes.indexOf(m[0]) >= 0; }).map(function (m) {
        return '<button type="button" class="pc-bo' + (e.state === m[0] ? ' on' : '') + '" data-pcm="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>';
      // In Auto, two setpoints on the same line: the minimum (it heats below) and the maximum (it cools above).
      if (marche && auto) { h += '<div class="pc-ligne">' + reglage('Min.', 'target_temp_low', v ? v.bas : a.target_temp_low) + '<i class="pc-esp"></i>' + reglage('Max.', 'target_temp_high', v ? v.haut : a.target_temp_high) + '</div>'; }
      else if (marche) { h += '<div class="pc-ligne">' + reglage('Réglée à', 'temperature', v ? v.t : a.temperature) + '</div>'; }
      if (presets.length) {
        h += '<div class="pc-ligne pc-pre">' + presets.map(function (p) { return '<button type="button" class="pc-bo' + (a.preset_mode === p ? ' on' : '') + '" data-pcr="' + p + '">' + propre(PRESETS[p] || p) + '</button>'; }).join('') + '</div>';
      }
    }
    if (h !== clePompe) { clePompe = h; pompeEl.innerHTML = h; }
    pompeEl.className = 'pc-pompe' + (absent ? ' absent' : '') + (marche ? ' marche' : '') + (!absent && a.hvac_action === 'heating' ? ' chauffe' : '') + (!absent && a.hvac_action === 'cooling' ? ' clim' : '');
    return absent ? '' : (a.hvac_action === 'heating' || a.hvac_action === 'cooling' ? couleurPiece(false, a.hvac_action) : '');
  }
  function maj() {
    var l = ete(HA.etat(def && def.interrupteur)), teinte;
    if (!boite || !def) { return; }
    boite.classList.toggle('pc-ete', l);
    if (l) { teinte = majPompe(); pieces.forEach(function (o) { majPiece(o, teinte); }); }
    else { pieces.forEach(function (o) { majPiece(o); }); }
  }

  // ===== Touch =====
  // The - and + buttons: the setpoint changes by one step, sending happens one second after the last tap (like the old page).
  function envoyerPlus(id, a, cle, sens) {
    var v = consigneDe(id) || { t: a.temperature, bas: a.target_temp_low, haut: a.target_temp_high };
    window.clearTimeout(v.minuterie);
    if (cle === 'target_temp_low') { v.bas = pas(v.bas, sens, a); } else if (cle === 'target_temp_high') { v.haut = pas(v.haut, sens, a); } else { v.t = pas(v.t, sens, a); }
    if (isNaN(cle === 'target_temp_low' ? v.bas : (cle === 'target_temp_high' ? v.haut : v.t))) { return; }
    v.fin = Date.now() + 6000;
    v.minuterie = window.setTimeout(function () {
      if (cle === 'temperature') { HA.appeler('climate', 'set_temperature', id, { temperature: v.t }); }
      else { HA.appeler('climate', 'set_temperature', id, { target_temp_low: v.bas, target_temp_high: v.haut }); }
    }, 1000);
    consignes[id] = v;
    window.setTimeout(maj, 6100);
    pieces.forEach(function (o) { o.k = null; }); clePompe = '';
    maj();
  }
  function brancher(page) {
    page.addEventListener('click', function (ev) {
      var b, g, o, e, x;
      if (!boite || !def || !ev.target.closest || !boite.contains(ev.target)) { return; }
      b = ev.target.closest('[data-pcb]'); g = b && b.closest('[data-pc]');
      if (g) {
        o = pieces.filter(function (p) { return p.cle === g.getAttribute('data-pc'); })[0]; e = o && HA.etat(o.id);
        if (e && typeof e.attributes.temperature === 'number') { envoyerPlus(o.id, e.attributes, 'temperature', +b.getAttribute('data-pcb')); }
        return;
      }
      e = HA.etat(def.pompe);
      if (!e || e.state === 'unavailable' || e.state === 'unknown') { return; }
      if ((x = ev.target.closest('[data-pcs]'))) { HA.appeler('climate', e.state === 'off' ? 'turn_on' : 'turn_off', def.pompe); return; }
      if ((x = ev.target.closest('[data-pcm]'))) { HA.appeler('climate', 'set_hvac_mode', def.pompe, { hvac_mode: x.getAttribute('data-pcm') }); return; }
      if ((x = ev.target.closest('[data-pcr]'))) { HA.appeler('climate', 'set_preset_mode', def.pompe, { preset_mode: x.getAttribute('data-pcr') }); return; }
      if ((x = ev.target.closest('[data-pcp]'))) { envoyerPlus(def.pompe, e.attributes, x.getAttribute('data-pcp'), +x.getAttribute('data-sens')); }
    });
  }

  window.PlanChauffage = { construire: construire, demonter: demonter, maj: maj, brancher: brancher,
    zonesBoutons: zonesBoutons, couleurPiece: couleurPiece, pas: pas, ete: ete, GEO: GEO };
}());


// ===== page.js =====
// Category pages: a panel above the scenery, with tabs and tiles.
// Content comes from pages.js. Without a gesture for 90 seconds, the page closes and the home screen comes back.
// Tile kinds: i switch, s select list, c sensor (read only), p percentage with its bar, v lock,
// b one-tap action, x text,
// robot: a robot hero tile (its drawing, state, status), meteo: the Weather page hero,
// g: a group title, [g, title, '', key]; the key places the group in the tab layout ("mise").
window.Pages = (function () {
  'use strict';
  var C = window.TABLETTE, HA = window.HA, K = window.Commun;
  var el = K.el, fr = K.fr, DEF = C.pages || {};
  var ouverte = null, onglet = 0, retour = null, doigt = null, voulu = null;
  var attente = {}, ORDRE_ALARME = ['Disarmed', 'Home', 'Away', 'Night'], alarmeVise = null, minuterieAlarme = null;
  var aConfirmer = null, minuterieConfirmer = null, minuterieListe = null, minuterieRadar = null;
  var ETATS = { playing: 'En lecture', paused: 'En pause', idle: 'Arrêté', off: 'Éteint', standby: 'En veille', buffering: 'Chargement', on: 'Allumé',
    locked: 'Verrouillée', unlocked: 'Déverrouillée', locking: 'Verrouillage', unlocking: 'Déverrouillage', jammed: 'Coincée',
    docked: 'Sur sa base', cleaning: 'En ménage', returning: 'Retour à la base', error: 'Erreur', heat: 'Chauffe', cool: 'Climatise', auto: 'Auto',
    Disarmed: 'Désarmée', Home: 'Maison', Away: 'Absent', Night: 'Nuit', Sleep: 'Sommeil', Off: 'Arrêt',
    'One pass': 'Une fois', 'Two passes': 'Deux fois',
    low_health_risk: 'Risque faible', moderate_health_risk: 'Risque modéré', high_health_risk: 'Risque élevé', very_high_health_risk: 'Risque très élevé',
    excellent_air_quality: 'Excellente', good_air_quality: 'Bonne', moderate_air_quality: 'Modérée', low_air_quality: 'Faible', poor_air_quality: 'Mauvaise' };

  var propre = K.propre;
  function cible(u) { return u[0] === 'b' ? u[2].split(':')[1] : (u[0] === 'pop' || u[0] === 'note' ? null : u[2]); }

  // Each page's colour, the same as its button in the left column.
  var TEINTES = { 'Lumières': '255, 198, 92', 'Chauffage': '255, 143, 110', 'Sécurité': '107, 224, 165', 'Média': '185, 160, 255', 'Ménage': '95, 214, 232',
    'Météo': '191, 224, 255', 'Agenda': '255, 159, 198', 'Glycémie': '120, 220, 200' };
  // Line icons, on a 24 grid.
  var TRAITS = {
    prec: 'M19 5L9 12l10 7zM6 5v14', suiv: 'M5 5l10 7-10 7zM18 5v14', moins: 'M5 12h14', plus: 'M12 5v14M5 12h14',
    pause2: 'M8 5v14M16 5v14', hp: 'M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM12 11a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 7.4v.2', tele: 'M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 21h8',
    ampoule: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z',
    jouer: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14', base: 'M4 11l8-7 8 7M6 10v9h12v-9M10 19v-5h4v5',
    ferme: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3', ouvert: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 5.6-1.5',
    marche: 'M12 4v8M7.5 7a7 7 0 1 0 9 0', zone: 'M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10zM12 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    personne: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0', dodo: 'M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z',
    haut: 'M12 19V5M6 11l6-6 6 6', bas: 'M12 5v14M6 13l6 6 6-6', gauche: 'M19 12H5M11 6l-6 6 6 6', droite: 'M5 12h14M13 6l6 6-6 6', arret: 'M7 7h10v10H7z',
    goutte: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z', vent: 'M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h6',
    oeil: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    soleil: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',
    nuage: 'M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z', eclair: 'M13 2L5 14h6l-1 8 8-12h-6z',
    pression: 'M12 14l4-4M4 18a9 9 0 1 1 16 0', feuille: 'M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7',
    horloge: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', porte: 'M6 21V4h12v17M4 21h16M14 12v1', fenetre: 'M5 4h14v16H5zM12 4v16M5 12h14',
    pas: 'M13.5 5.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM9 21l2-6-2-3 1-5 4 2 3 2M11 15l3 2 1 4', flamme: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',
    bouclier: 'M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z', etoile: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
    copier: 'M9 9h10v10H9zM5 15V5h10', thermo: 'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z', valise: 'M4 8h16v11H4zM9 8V5h6v3',
    main: 'M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V5a1.5 1.5 0 0 1 3 0v6M14 11V7a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6c-3 0-4-2-6-6l-1-2a1.4 1.4 0 0 1 2.4-1.4L8 14',
    ecran: 'M4 5h16v11H4zM9 20h6M12 16v4', palier: 'M4 20h4v-4h4v-4h4V8h4', enceinte: 'M7 3h10v18H7zM12 16a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 7v0',
    lever: 'M3 19h18M7 19a5 5 0 0 1 10 0M12 11V4M9 7l3-3 3 3', coucher: 'M3 19h18M7 19a5 5 0 0 1 10 0M12 4v7M9 8l3 3 3-3',
    oiseau: 'M4 15c1-5 5-8 10-7l3-3 1 3 3 1-3 2c0 5-4 8-9 7l-4 3 1-5c-1 0-2-.5-2-1zM15 10v0',
    calendrier: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4', coche: 'M5 12.5l4.5 4.5L19 7', spirale: 'M12 12a2 2 0 1 0 2 2 4 4 0 1 0-4 4 6 6 0 1 0-6-6', tendance: 'M4 17l6-6 4 4 6-8M15 7h5v5'
  };
  var PAR_NOM = { 'Démarrer': 'jouer', 'Pause': 'pause', 'Retour à la base': 'base', 'Avancer': 'haut', 'Reculer': 'bas', 'Gauche': 'gauche', 'Droite': 'droite', 'Arrêter': 'arret',
    'Garçons ZzZ': 'dodo', 'Bureau': 'ecran', 'Manuel': 'main', 'Congé': 'valise',
    'Palier de chauffe': 'palier', 'Niveau du palier': 'thermo', 'Portes': 'porte', 'Fenêtres': 'fenetre', 'Mouvement': 'pas', 'Occupation': 'personne', "Fuite d'eau": 'goutte', 'Fumée': 'flamme',
    'Probabilité de pluie': 'goutte', 'Intensité': 'goutte', 'Humidité': 'goutte', 'Pression': 'pression', 'Indice UV': 'soleil', 'Couvert': 'nuage', 'Orage': 'eclair', 'Visibilité': 'oeil',
    'Rafales': 'vent', 'Tendance': 'tendance', 'AQHI': 'feuille', 'Qualité AQHI': 'feuille', 'Qualité UAQI': 'feuille', 'Température': 'thermo', 'Avis': 'bouclier', 'Vent': 'vent',
    'Copier les pièces de Bobotte': 'copier', 'Calendrier annuel': 'calendrier', 'Silencieux': 'dodo', 'Intelligent': 'etoile', 'Aléatoire': 'spirale', 'Bordures': 'fenetre', 'Ciblé': 'zone',
    'Ménage manuel': 'main', 'Lavage manuel': 'main', 'Laver partout': 'goutte', 'Oiseau': 'oiseau' };
  // Names of people come from local.js (C.iconesParNom), not from this file.
  (function () { var k; for (k in C.iconesParNom || {}) { if (Object.prototype.hasOwnProperty.call(C.iconesParNom, k)) { PAR_NOM[k] = C.iconesParNom[k]; } } }());
  var PAR_SORTE = { i: 'marche', b: 'zone', x: 'coche', c: '', p: '' };
  function trait(nom) { return TRAITS[nom] ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + TRAITS[nom] + '"/></svg>' : ''; }
  function picto(u) {
    var n = PAR_NOM[u[1]] || PAR_SORTE[u[0]] || '';
    if (u[0] === 'v') { return '<span class="ti"><span class="if">' + trait('ferme') + '</span><span class="io">' + trait('ouvert') + '</span></span>'; }
    return n ? '<span class="ti">' + trait(n) + '</span>' : '';
  }
  // A robot drawn on its dock. teinte: noir, gris or blanc (the mop, with its water tank).
  function dessinRobot(teinte) {
    var c = { noir: ['#2A3152', '#454E78', '#171C36'], gris: ['#5C678F', '#8792B8', '#3A4368'], blanc: ['#DFE6F5', '#FFFFFF', '#AEB9D6'] }[teinte] || ['#2A3152', '#454E78', '#171C36'];
    return '<svg viewBox="0 0 360 250" aria-hidden="true"><path d="M24 156h312" stroke="rgba(255,255,255,.16)" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M128 78h104a8 8 0 0 1 8 8v70H120V86a8 8 0 0 1 8-8z" fill="#1B2347" stroke="rgba(255,255,255,.2)" stroke-width="2"/><rect x="164" y="92" width="32" height="8" rx="4" class="voyant"/>' +
      '<ellipse cx="180" cy="214" rx="150" ry="22" fill="rgba(0,0,0,.35)"/>' +
      '<g class="bot"><path d="M60 168v18c0 26 54 46 120 46s120-20 120-46v-18z" fill="' + c[2] + '"/><ellipse cx="180" cy="168" rx="120" ry="48" fill="' + c[0] + '"/>' +
      '<ellipse cx="180" cy="164" rx="96" ry="36" fill="' + c[1] + '"/><ellipse cx="180" cy="162" rx="30" ry="12" fill="' + c[0] + '"/><ellipse cx="180" cy="162" rx="16" ry="6.5" class="voyant"/>' +
      (teinte === 'blanc' ? '<path d="M96 150q84 -30 168 0q-84 22 -168 0z" fill="#8CC7FF" opacity=".75"/>' : '') +
      // Its face, on the bumper: it blinks when awake, sleeps on its dock, pouts on error.
      '<g class="yeux"><ellipse cx="148" cy="196" rx="12" ry="14" fill="#fff"/><ellipse cx="212" cy="196" rx="12" ry="14" fill="#fff"/><circle cx="151" cy="199" r="6" fill="#101633"/><circle cx="215" cy="199" r="6" fill="#101633"/></g>' +
      '<g class="dodo" fill="none" stroke="' + (teinte === 'blanc' ? '#59648C' : '#fff') + '" stroke-width="3.5" stroke-linecap="round"><path d="M136 197q12 10 24 0M200 197q12 10 24 0"/></g>' +
      '<path class="sourire" d="M164 215q16 13 32 0" fill="none" stroke="' + (teinte === 'blanc' ? '#59648C' : '#fff') + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path class="moue" d="M164 222q16 -12 32 0" fill="none" stroke="#FF8F6E" stroke-width="3.5" stroke-linecap="round"/></g></svg>' +
      '<span class="zz"><i>z</i><i>z</i><i>Z</i></span><span class="pouss"><i></i><i></i><i></i><i></i><i></i></span>';
  }
  // Animated weather icon of the Weather page: spinning sun, moon, floating clouds, rain, snow, lightning, mist.
  var iconeMeteo = K.iconeMeteo;

  // Popups (Cleaning page): a panel above the page, to pick rooms or set an option without leaving the screen.
  var POP = window.TABLETTE.popups || {}, pop = null, popVise = false, minuteriePop = null;
  var NOMS_PIECES = { Comptoirdeux: 'Comptoir 2', Comptoirun: 'Comptoir 1' };
  function choisies(id) {
    return String(HA.valeur(id) || '').split('|').map(function (x) { return x.trim(); }).filter(function (x) { return x && !/^(unknown|unavailable)$/.test(x); });
  }
  function majPop() {
    var d = POP[pop], c = el('pp-c'), h = '';
    if (!d || !c) { return; }
    d.blocs.forEach(function (u, i) {
      var e, a, opts, liste, n;
      if (u.si && [].concat(u.si).some(function (x) { return HA.valeur(x) !== 'on'; })) { return; }
      if (u[0] === 'choix') {
        e = HA.etat(u[2]); a = (e && e.attributes) || {}; liste = choisies(u[3]);
        opts = (a.options || []).filter(function (x) { return ((a.segment_type || {})[x] || 'room') === u[5]; });
        if (!opts.length) { return; }
        h += '<div class="pp-t">' + propre(u[1]) + '</div><div class="pp-g">';
        opts.forEach(function (x) {
          var t = x.trim(); n = liste.indexOf(t) + 1;
          h += '<button type="button" class="pp-p' + (n ? ' on' : '') + '" data-ppp="' + i + '" data-v="' + propre(t) + '"><b>' + (n || '') + '</b><span>' + propre(NOMS_PIECES[t] || t) + '</span></button>';
        });
        h += '</div>';
      } else if (u[0] === 'i') {
        h += '<button type="button" class="pp-i' + (HA.valeur(u[2]) === 'on' ? ' on' : '') + '" data-ppi="' + i + '">' + propre(u[1]) + '<span class="sw"></span></button>';
      } else if (u[0] === 'deux') {
        e = HA.valeur(u[3]) === 'on';
        h += '<div class="pp-d"><button type="button" class="pp-o' + (e ? '' : ' on') + '" data-ppd="' + i + '" data-v="off">' + propre(u[1]) + '</button>' +
          '<button type="button" class="pp-o' + (e ? ' on' : '') + '" data-ppd="' + i + '" data-v="on">' + propre(u[2]) + '</button></div>';
      } else if (u[0] === 's') {
        e = HA.etat(u[2]); opts = (e && e.attributes && e.attributes.options) || [];
        h += '<div class="pp-s"><span>' + propre(u[1]) + '</span><div>';
        opts.forEach(function (x) { h += '<button type="button" class="pp-o' + (e.state === x ? ' on' : '') + '" data-pps="' + i + '" data-v="' + propre(x) + '">' + propre(ETATS[x] || x) + '</button>'; });
        h += '</div></div>';
      } else if (u[0] === 'go') {
        n = choisies(u[3]).length;
        h += '<button type="button" class="pp-go' + (popVise ? ' conf' : '') + '"' + (n ? '' : ' disabled') + ' data-ppg="' + i + '">' +
          (n ? (popVise ? 'Confirmer ? ' + n + (n > 1 ? ' endroits' : ' endroit') : propre(u[1])) : 'Choisis au moins un endroit') + '</button>' + (u[4] ? '<p class="pp-n">' + propre(u[4]) + '</p>' : '');
      }
    });
    if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
  }
  function fermerPop() {
    var b = el('p-pop');
    if (b) { b.parentNode.removeChild(b); }
    pop = null; popVise = false; window.clearTimeout(minuteriePop);
  }
  function ouvrirPop(id) {
    var d = POP[id], b;
    if (!d) { return; }
    fermerPop(); pop = id;
    b = document.createElement('div'); b.id = 'p-pop';
    b.innerHTML = '<div class="pp"><div class="pp-h"><h3 class="gt">' + propre(d.titre) + '</h3><button type="button" class="pp-f" data-ppf="1">Fermer</button></div><div class="pp-c" id="pp-c"></div></div>';
    el('page').appendChild(b); majPop();
  }

  function entites() {
    var t = [], nom;
    for (nom in DEF) {
      DEF[nom].onglets.forEach(function (o) {
        if (o.compte) { t.push(o.compte); }
        (o.chiffres || []).forEach(function (u) { t.push(u[1]); });
        (o.barre || []).forEach(function (u) { if (u[2]) { t.push(u[2]); } });
        (o.plan || []).forEach(function (u) { t.push(u[3]); });
        Object.keys(o.ampoules || {}).forEach(function (k) { o.ampoules[k].forEach(function (l) { l.forEach(function (x) { t.push(x); }); }); });
        Object.keys(o.morceaux || {}).forEach(function (k) { o.morceaux[k].forEach(function (x) { t.push(x); }); });
        (o.haies || []).forEach(function (h) { t.push(h); });
        if (o.chauffage) { t.push(o.chauffage.interrupteur, o.chauffage.pompe, o.chauffage.pompeHumidite); o.chauffage.pieces.forEach(function (p) { t.push(p[2]); }); }
        (o.autres || []).forEach(function (u) { t.push(u[2]); });
        (o.appareils || []).forEach(function (u) { t.push(u[2]); if (u[3]) { if (u[3].telecommande) { t.push(u[3].telecommande); } if (u[3].android) { t.push(u[3].android); } } });
        (o.tuiles || []).forEach(function (u) { if (cible(u)) { t.push(cible(u)); } if ((u[0] === 'robot' || u[0] === 'vent' || u[0] === 'pop') && u[3]) { t.push(u[3]); } if (u[0] === 'robot' && u[5]) { t.push(u[5]); } });
      });
    }
    for (nom in POP) {
      POP[nom].blocs.forEach(function (u) { [u[2], u[3]].concat(u.si || []).forEach(function (x) { if (typeof x === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(x) && x.indexOf('script.') !== 0) { t.push(x); } }); });
    }
    return t;
  }

  // The left column shows which page is open: its button takes its full colour.
  function marquer() {
    var b = document.querySelectorAll('#rail .ri'), i;
    for (i = 0; i < b.length; i++) { b[i].classList.toggle('ici', b[i].getAttribute('data-page') === ouverte); }
  }
  function rester() {
    window.clearTimeout(retour);
    retour = window.setTimeout(fermer, 90000);
  }

  // Special tabs: the calendar of the next 7 days and the task lists.
  function jourCourt(d) { return K.JOURS[d.getDay()] + ' ' + d.getDate() + (d.getDate() === 1 ? 'er' : ''); }
  var MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juill.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  // Tasks open on the Maintenance list; the other filter buttons stay there.
  var agenda = { ev: null, taches: {}, filtre: 'Entretien' }, congeAgenda = null;
  // An event that started before today: "commencé hier" (started yesterday), or since which date.
  function depuis(debutEv, aujourdhui) {
    var d = jourDe(debutEv), n = Math.round((aujourdhui - d) / 86400000);
    return n <= 1 ? 'commencé hier' : 'depuis le ' + d.getDate() + (d.getDate() === 1 ? 'er ' : ' ') + MOIS_COURTS[d.getMonth()];
  }
  function jourDe(t) { var d = new Date(String(t).length === 10 ? t + 'T00:00:00' : t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function sorteCal(id) { return C.calendriersCollectes.indexOf(id) >= 0 ? 'bac' : (/canadiens|football|hockey/.test(id) ? 'sport' : (/scolaire|birthdays/.test(id) ? 'gars' : 'perso')); }
  function nomPropre(t) { return String(t || '').replace(/^[^0-9A-Za-zÀ-ÿ(]+|[^0-9A-Za-zÀ-ÿ).!?]+$/g, ''); }
  // Calendar and tasks on one screen: today in large, the next six days, tasks on the right.
  function dessinerAgenda(o) {
    var boite = el('p-liste'), a = new Date(), t = [], id, i, j, ev, d, n, h, jours = [], bacs = [], k = [], l, x, haut, compte = {}, total = 0, s;
    if (!boite || !ouverte || o.special !== 'agenda') { return; }
    a.setHours(0, 0, 0, 0);
    for (id in agenda.ev || {}) { if (K.cache(id)) { continue; } for (i = 0; agenda.ev[id].events && i < agenda.ev[id].events.length; i++) { ev = agenda.ev[id].events[i]; t.push({ e: ev, c: sorteCal(id) }); } }
    t.sort(function (p, q) { return new Date(p.e.start.length === 10 ? p.e.start + 'T00:00:00' : p.e.start) - new Date(q.e.start.length === 10 ? q.e.start + 'T00:00:00' : q.e.start); });
    for (j = 0; j < 7; j++) { jours.push(''); }
    for (i = 0; i < t.length; i++) {
      ev = t[i].e; d = new Date(ev.start.length === 10 ? ev.start + 'T00:00:00' : ev.start); x = d < a; if (x) { d = a; }
      n = Math.round((jourDe(d) - a) / 86400000);
      if (n < 0 || n > 6) { continue; }
      if (t[i].c === 'bac') { bacs.push(nomPropre(ev.summary) + ' ' + (n === 0 ? "aujourd'hui" : (n === 1 ? 'demain' : K.JOURS[d.getDay()]))); }
      jours[n] += '<div class="je c-' + t[i].c + (ev.end && ev.start.length !== 10 && new Date(ev.end) < new Date() ? ' passe' : '') + '">' + propre(nomPropre(ev.summary)) +
        '<b>' + (ev.start.length === 10 ? 'toute la journée' : x ? depuis(ev.start, a) : d.getHours() + ' h' + (d.getMinutes() ? ' ' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes() : '')) + '</b></div>';
    }
    d = new Date();
    h = '<div class="ag-a"><div class="ag-q">Aujourd\'hui, ' + K.JOURS[d.getDay()] + '</div><div class="ag-n">' + d.getDate() + (d.getDate() === 1 ? '<sup>er</sup>' : '') + '</div><div class="ag-j">' + K.MOIS[d.getMonth()] + '</div>' +
      '<div class="ag-l">' + (agenda.ev ? (jours[0] || '<div class="je vide">Rien de prévu</div>') : '<div class="je vide">Chargement...</div>') + '</div>' +
      (bacs.length ? '<div class="ag-c">' + trait('goutte').replace('viewBox', 'class="ag-ci" viewBox') + '<span>' + propre(bacs.slice(0, 3).join(', ')) + '</span></div>' : '') + '</div>';
    h += '<div class="ag-b"><h3 class="gt">Les prochains jours</h3><div class="ag-bl">';
    for (j = 1; j < 7; j++) {
      d = new Date(a.getTime() + j * 86400000 + 43200000);
      h += '<div class="ag-r"><div class="ag-d"><b>' + d.getDate() + '</b><span>' + (j === 1 ? 'demain' : K.JOURS[d.getDay()]) + '</span></div><div class="ag-e">' + (jours[j] || '<div class="je vide">Rien de prévu</div>') + '</div></div>';
    }
    h += '</div></div>';
    // Tasks: overdue first, then by date, then those without a date.
    o.listes.forEach(function (li) {
      compte[li[0]] = 0;
      (agenda.taches[li[1]] || []).forEach(function (it) {
        var j2 = null;
        if (it.status === 'completed') { return; }
        compte[li[0]]++; total++;
        if (it.due) { j2 = Math.round((jourDe(it.due) - a) / 86400000); }
        k.push({ t: it, l: li, j: j2 });
      });
    });
    k.sort(function (p, q) { return (p.j === null ? 99999 : p.j) - (q.j === null ? 99999 : q.j); });
    h += '<div class="ag-t"><div class="ag-f"><button type="button" class="ag-fb' + (agenda.filtre === '' ? ' on' : '') + '" data-agf="">Toutes<b>' + total + '</b></button>';
    o.listes.forEach(function (li, n2) { h += '<button type="button" class="ag-fb l' + n2 + (agenda.filtre === li[0] ? ' on' : '') + '" data-agf="' + propre(li[0]) + '">' + propre(li[0]) + '<b>' + compte[li[0]] + '</b></button>'; });
    h += '</div><div class="ag-tl" id="ag-tl">';
    n = 0;
    for (i = 0; i < k.length; i++) {
      x = k[i]; if (agenda.filtre && agenda.filtre !== x.l[0]) { continue; }
      n++;
      if (x.j === null) { s = 'sans date'; }
      else if (x.j < 0) { s = 'en retard de ' + (-x.j) + (x.j === -1 ? ' jour' : ' jours'); }
      else if (x.j === 0) { s = "aujourd'hui"; } else if (x.j === 1) { s = 'demain'; } else if (x.j <= 14) { s = 'dans ' + x.j + ' jours'; }
      else { d = jourDe(x.t.due); s = 'le ' + d.getDate() + (d.getDate() === 1 ? 'er ' : ' ') + MOIS_COURTS[d.getMonth()] + (d.getFullYear() !== a.getFullYear() ? ' ' + d.getFullYear() : ''); }
      h += '<button type="button" class="ag-k' + (x.j !== null && x.j < 0 ? ' retard' : '') + '" data-agt="' + propre(x.t.uid) + '" data-agl="' + x.l[1] + '"><i></i><span class="k1">' + propre(x.t.summary) + '<span class="k2">' + s + '</span></span>' +
        '<em class="l' + o.listes.indexOf(x.l) + '">' + propre(x.l[0]) + '</em></button>';
    }
    if (!n) { h += '<div class="je vide">' + (Object.keys(agenda.taches).length ? 'Aucune tâche à faire.' : 'Chargement...') + '</div>'; }
    h += '</div></div>';
    if (boite.getAttribute('data-h') === h) { return; }
    haut = el('ag-tl') ? el('ag-tl').scrollTop : 0;
    boite.className = 'p-liste ag'; boite.setAttribute('data-h', h); boite.innerHTML = h;
    if (el('ag-tl')) { el('ag-tl').scrollTop = haut; }
  }
  function chargerTaches(o, id) {
    HA.demander({ type: 'todo/item/list', entity_id: id }, function (r) { agenda.taches[id] = (r && r.items) || []; dessinerAgenda(o); });
  }
  function liste(o) {
    var a, b;
    if (!el('p-liste') || !ouverte) { return; }
    if (o.special === 'media') { majMedia(o); return; }
    if (o.special === 'glycemie') { chargerGlycemie(o); return; }
    if (o.special === 'agenda') {
      a = new Date(); a.setHours(0, 0, 0, 0); b = new Date(a.getTime() + 7 * 86400000);
      dessinerAgenda(o);
      HA.appeler('calendar', 'get_events', C.calendriers, { start_date_time: a.toISOString(), end_date_time: b.toISOString() }, function (r) { agenda.ev = r || {}; dessinerAgenda(o); });
      o.listes.forEach(function (li) { chargerTaches(o, li[1]); });
    }
  }

  // Glucose page: shows the summary Home Assistant computes (sensor.tp_dash_glycemie_bilan, a Home Assistant package)
  // and draws the readings as Home Assistant gives them. No computation here: averages, estimated A1c, ranges and episodes come from there.
  var gly = { pts: [], heures: 24, periode: 'p7j', cle: '' };
  var GLY_T = { rising_quickly: 'Monte vite', rising: 'Monte', rising_slightly: 'Monte un peu', steady: 'Stable', falling_slightly: 'Baisse un peu', falling: 'Baisse', falling_quickly: 'Baisse vite' };
  var GLY_B = [['tres_bas', 'Très bas', 'sous 3,0', '#D93A3A'], ['bas', 'Bas', '3,0 à 3,8', '#FF8A7A'], ['cible', 'Dans la cible', '3,9 à 10', '#27C05A'], ['haut', 'Haut', '10,1 à 15', '#E8BC2A'], ['tres_haut', 'Très haut', 'plus de 15', '#F08A24']];
  var GLY_P = [['p24h', '24 heures'], ['p7j', '7 jours'], ['p14j', '14 jours'], ['p30j', '30 jours'], ['p90j', '90 jours']];
  function glyBilan() { var e = HA.etat(C.entites.glycemieBilan); return (e && e.attributes) || {}; }
  function glyN(v, d, s) { return typeof v === 'number' ? fr(v, d) + (s || '') : null; }
  var glyHeure = K.heureHA;
  function glyHm(d) { var m = d.getMinutes(); return d.getHours() + ' h ' + (m < 10 ? '0' + m : m); }
  function glyCarre(titre, v, sous) {
    return '<div class="gl-ca"><span class="l">' + titre + '</span><span class="v' + (v === null ? ' rien' : '') + '">' + (v === null ? 'à venir' : v) + '</span>' + (sous || '') + '</div>';
  }
  function glySous(t) { return t ? '<span class="l">' + t + '</span>' : ''; }
  // The five range bar: each piece is as wide as the percentage given by Home Assistant.
  function glyBarre(b, sorte) {
    var h = '', x = 0, i, v;
    if (!b || typeof b.cible !== 'number') { return ''; }
    for (i = 0; i < GLY_B.length; i++) { v = b[GLY_B[i][0]] || 0; h += '<rect x="' + x + '" y="0" width="' + Math.max(0, v - 0.3) + '" height="10" fill="' + GLY_B[i][3] + '"/>'; x += v; }
    return '<svg class="gl-bar' + (sorte || '') + '" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">' + h + '</svg>';
  }
  function glyCourbe() {
    var c = K.courbeGly(gly.pts, gly.heures, 1180, 560, 'gl-seuils');
    return c ? '<svg class="gl-tr" viewBox="0 0 1180 560" role="img" aria-label="Courbe de glycémie des ' + gly.heures + ' dernières heures">' + c + '</svg>' : '<div class="gl-rien">Pas assez de lectures pour tracer la courbe.</div>';
  }
  // Each day's average, as bars: the numbers come from the "jours" list of the summary.
  function glyJours(jours) {
    var L = 760, H = 330, n = jours.length, w, h = '', i, m, d, hb, etiq;
    if (!n) { return '<div class="gl-rien">Pas encore de données.</div>'; }
    w = L / n;
    for (i = 0; i < n; i++) {
      m = jours[i].moyenne; d = String(jours[i].jour || '').split('-');
      if (typeof m !== 'number') { continue; }
      hb = Math.max(4, Math.min(1, m / 20) * (H - 62));
      etiq = String(+d[2]) + (+d[2] === 1 ? 'er' : '') + ((i === 0 || +d[2] === 1) && d[1] ? ' ' + MOIS_COURTS[+d[1] - 1] : '');
      h += '<rect x="' + (i * w + 5).toFixed(1) + '" y="' + (H - 30 - hb).toFixed(1) + '" width="' + (w - 10).toFixed(1) + '" height="' + hb.toFixed(1) + '" rx="7" fill="rgb(120,220,200)" fill-opacity="' + (i === n - 1 ? '.95' : '.55') + '"/>' +
        '<text x="' + (i * w + w / 2).toFixed(1) + '" y="' + (H - 36 - hb).toFixed(1) + '" text-anchor="middle" font-size="19" font-weight="600" fill="#F7F3E8">' + fr(m, 1) + '</text>' +
        '<text x="' + (i * w + w / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="16" fill="#C9D5F1">' + etiq + '</text>';
    }
    return '<svg class="gl-js" viewBox="0 0 ' + L + ' ' + H + '" role="img" aria-label="Moyenne de glycémie par jour">' + h + '</svg>';
  }
  // Typical day: for each hour, the median (the line) and the band where half of the days fall, computed by Home Assistant.
  function glyJournee(e) {
    var t = (e && e.attributes && e.attributes.heures) || [], jours = e ? parseInt(e.state, 10) : NaN, L = 1560, H = 600, haut = 14, bas = H - 40, s = C.seuils, i, d = '', z1 = '', z2 = '', leve = true, n = 0, h = '', px;
    function y(v) { return bas - K.glyY(v) * (bas - haut); }
    function x(k) { return 70 + k / 23 * (L - 110); }
    for (i = 0; i < t.length; i++) {
      if (typeof t[i].mediane !== 'number') { leve = true; continue; }
      d += (leve ? 'M' : 'L') + x(t[i].h).toFixed(1) + ' ' + y(t[i].mediane).toFixed(1); leve = false; n++;
      z1 += (z1 ? 'L' : 'M') + x(t[i].h).toFixed(1) + ' ' + y(t[i].haut).toFixed(1);
      z2 = 'L' + x(t[i].h).toFixed(1) + ' ' + y(t[i].bas).toFixed(1) + z2;
    }
    if (n < 12 || isNaN(jours) || jours < 2) {
      return '<div class="gl-c gl-large"><div class="gl-rien">La journée type demande au moins 2 jours de lectures complètes. Home Assistant en a ' + (isNaN(jours) ? 0 : jours) + ' pour le moment.</div></div>';
    }
    for (i = 0; i < 24; i += 3) {
      px = x(i);
      h += '<path d="M' + px.toFixed(1) + ' ' + (bas + 6) + 'v7" stroke="#fff" stroke-opacity=".3" stroke-width="2"/><text x="' + px.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="22" fill="#fff" fill-opacity=".65">' + i + ' h</text>';
    }
    return '<div class="gl-c gl-large"><div class="gl-h"><span class="gl-q">Journée type, sur ' + jours + ' jours</span><span class="gl-s">La ligne : la médiane de chaque heure. La zone pâle : là où tombe la moitié des jours.</span></div>' +
      '<svg class="gl-tr" viewBox="0 0 ' + L + ' ' + H + '" role="img" aria-label="Journée type de la glycémie, heure par heure">' +
      '<rect x="0" y="' + y(s.haut).toFixed(1) + '" width="' + L + '" height="' + (y(s.bas) - y(s.haut)).toFixed(1) + '" fill="#fff" fill-opacity=".08"/>' +
      '<path d="M0 ' + y(s.tresHaut).toFixed(1) + 'H' + L + '" stroke="#fff" stroke-opacity=".16" stroke-width="2" stroke-dasharray="4 10"/>' +
      '<text x="8" y="' + (y(s.tresHaut) - 7).toFixed(1) + '" font-size="20" fill="#fff" fill-opacity=".55">' + fr(s.tresHaut, 0) + '</text>' +
      '<text x="8" y="' + (y(s.haut) - 7).toFixed(1) + '" font-size="20" fill="#fff" fill-opacity=".55">' + fr(s.haut, 0) + '</text>' +
      '<text x="8" y="' + (y(s.bas) - 7).toFixed(1) + '" font-size="20" fill="#fff" fill-opacity=".55">' + fr(s.bas, 1) + '</text>' +
      '<path d="' + z1 + z2 + 'Z" fill="rgb(120,220,200)" fill-opacity=".22"/>' +
      '<path d="' + d + '" fill="none" stroke="#F7F3E8" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>' + h + '</svg></div>';
  }
  function dessinerGlycemie(o, force) {
    var boite = el('p-liste'), e = C.entites, s = C.seuils, a = glyBilan(), v = HA.nombre(e.glycemie), tend = HA.valeur(e.glycemieTendance), lu = HA.valeur(e.glycemieLecture);
    var quand, age, vieux, etat = '', cle, h, p, b, q, i, nuit, ecart = HA.nombre(e.glycemieEcart);
    if (!boite || !ouverte || o.special !== 'glycemie') { return; }
    cle = [o.vue, v, tend, lu, ecart, HA.valeur(e.glycemiePrevision), HA.valeur(e.glycemieDepuis), (HA.etat(e.glycemieJournee) || {}).state, a.mis_a_jour, gly.heures, gly.periode, gly.pts.length].join('|');
    if (!force && cle === gly.cle) { return; }
    gly.cle = cle;
    if (o.vue === 'journee') {
      h = glyJournee(HA.etat(e.glycemieJournee));
      boite.className = 'p-liste gly jt';
    } else if (o.vue === 'bilan') {
      p = a[gly.periode] || {}; b = p.bandes || {}; nuit = a.nuit || {};
      h = '<div class="gl-c gl-large"><div class="gl-h"><span class="gl-q">Temps dans chaque bande</span><span class="gl-pp">';
      for (i = 0; i < GLY_P.length; i++) { h += '<button type="button" class="gl-p' + (gly.periode === GLY_P[i][0] ? ' on' : '') + '" data-glp="' + GLY_P[i][0] + '">' + GLY_P[i][1] + '</button>'; }
      h += '</span></div>' + (glyBarre(b, ' gros') || '<div class="gl-rien">Home Assistant commence à compter le temps dans chaque bande' + (typeof p.couverture === 'number' ? ' : ' + p.couverture + ' % des données de cette période sont là' : '') + '. Les chiffres paraîtront à 70 %.</div>') + '<div class="gl-leg">';
      for (i = 0; i < GLY_B.length; i++) {
        h += '<div><span class="l"><svg width="16" height="16" aria-hidden="true"><rect width="16" height="16" rx="4" fill="' + GLY_B[i][3] + '"/></svg>' + GLY_B[i][1] + ', ' + GLY_B[i][2] + '</span>' + (glyN(b[GLY_B[i][0]], 0, ' %') === null ? '<span class="v rien">à venir</span>' : '<span class="v">' + glyN(b[GLY_B[i][0]], 0, ' %') + '</span>') + '</div>';
      }
      h += '</div><div class="gl-rep">Repères de l\'ISPAD pour les enfants et les ados : plus de 70 % dans la cible, moins de 4 % sous 3,9, moins de 1 % sous 3,0, moins de 25 % au-dessus de 10, moins de 5 % au-dessus de 13,9. À valider avec son équipe de soins.</div></div><div class="gl-k cinq">' +
        glyCarre('Capteur actif', glyN(((HA.etat(e.glycemieCapteur) || {}).attributes || {})[gly.periode], 0, ' %'), glySous('repère : 70 % et plus')) +
        glyCarre('Moyenne', glyN(p.moyenne, 1), glySous('mmol/L')) +
        glyCarre('A1c estimée (GMI)', glyN(p.gmi, 1, ' %'), glySous('repère : 7,0 % ou moins')) +
        glyCarre('Variabilité (CV)', glyN(p.cv, 0, ' %'), glySous('repère : 36 % ou moins')) +
        glyCarre('Plus bas et plus haut', glyN(p.min, 1) === null ? null : glyN(p.min, 1) + ' à ' + glyN(p.max, 1), glySous('mmol/L')) + '</div>' +
        '<div class="gl-c"><div class="gl-q">Moyenne par jour</div>' + glyJours(a.jours || []) + '</div>' +
        '<div class="gl-c"><div class="gl-q">La nuit dernière, 22 h à 7 h</div>' +
        '<div class="gl-n"><span>Plus haut</span><span>' + (glyN(nuit.max, 1) || '?') + (nuit.max_heure ? ', vers ' + glyHeure(nuit.max_heure) : '') + '</span></div>' +
        '<div class="gl-n"><span>Plus bas</span><span>' + (glyN(nuit.min, 1) || '?') + (nuit.min_heure ? ', vers ' + glyHeure(nuit.min_heure) : '') + '</span></div>' +
        '<div class="gl-n"><span>Moyenne</span><span>' + (glyN(nuit.moyenne, 1) || '?') + '</span></div>' +
        '<div class="gl-n"><span>Dans la cible</span><span>' + (glyN((nuit.bandes || {}).cible, 0, ' %') || 'à venir') + '</span></div></div>';
      boite.className = 'p-liste gly bil';
    } else {
      quand = lu ? new Date(lu) : null;
      age = quand && !isNaN(quand.getTime()) ? Math.round((Date.now() - quand.getTime()) / 60000) : null;
      vieux = v === null || (age !== null && age > 15);
      if (v !== null && !vieux) { etat = (v < s.tresBas || v >= s.tresHaut) ? ' urgent' : ((v < s.bas || v >= s.haut) ? ' attention' : ''); }
      p = a.p24h || {}; b = p.bandes || {}; q = a.p90j || {};
      h = '<div class="gl-c gl-a' + etat + (vieux ? ' vieux' : '') + '"><div class="gl-q">Maintenant</div><div class="gl-v"><b>' + (v === null ? '?' : fr(v, 1)) + '</b>' +
        (vieux || !K.fleche(tend) ? '' : '<svg viewBox="0 0 34 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + K.fleche(tend) + '</svg>') + '</div>' +
        '<div class="gl-s">mmol/L</div><div class="gl-t">' + (v === null ? 'Glycémie indisponible' : (vieux ? 'Pas de lecture depuis ' + K.duree(age) : (GLY_T[tend] || '') + (ecart === null ? '' : ', ' + (ecart > 0 ? '+' : '') + fr(ecart, 1)))) + '</div>' +
        '<div class="gl-s">' + (quand && age !== null && !vieux ? 'Lecture de ' + glyHm(quand) : '') + '</div>' +
        (vieux ? '' : '<div class="gl-f">' + propre(HA.valeur(e.glycemiePrevision) || '') + '</div><div class="gl-f">' + propre(HA.valeur(e.glycemieDepuis) || '') + '</div>') +
        '<div class="gl-bas"><div class="gl-s">Dernier épisode bas, 24 heures</div><div class="gl-d">' + (p.dernier_bas ? 'vers ' + glyHeure(p.dernier_bas) : 'aucun') + '</div></div></div>' +
        '<div class="gl-c"><div class="gl-h"><span class="gl-pp">';
      [3, 6, 12, 24].forEach(function (n) { h += '<button type="button" class="gl-p' + (gly.heures === n ? ' on' : '') + '" data-glh="' + n + '">' + n + ' h</button>'; });
      h += '</span><span class="gl-st"><span>Min, 24 h<b>' + (glyN(p.min, 1) || '?') + '</b>' + (p.min_heure ? 'vers ' + glyHeure(p.min_heure) : '') + '</span><span>Moyenne<b>' + (glyN(p.moyenne, 1) || '?') + '</b></span><span>Max<b>' + (glyN(p.max, 1) || '?') + '</b>' + (p.max_heure ? 'vers ' + glyHeure(p.max_heure) : '') + '</span></span></div>' + glyCourbe() + '</div>' +
        '<div class="gl-k">' +
        glyCarre('Dans la cible, 24 heures', glyN(b.cible, 0, ' %'), glyBarre(b) || glySous(typeof p.couverture === 'number' ? 'données reçues : ' + p.couverture + ' %' : '')) +
        glyCarre('Épisodes bas, 24 heures', typeof p.episodes_bas === 'number' ? String(p.episodes_bas) : null, glySous(p.dernier_bas ? 'le dernier vers ' + glyHeure(p.dernier_bas) : 'aucun')) +
        glyCarre('A1c estimée (GMI), 14 jours', glyN((a.p14j || {}).gmi, 1, ' %'), glySous(glyN((a.p14j || {}).moyenne, 1) ? 'moyenne de ' + glyN((a.p14j || {}).moyenne, 1) : '')) +
        glyCarre('A1c estimée (GMI), 90 jours', glyN(q.gmi, 1, ' %'), glySous(glyN(q.moyenne, 1) ? 'moyenne de ' + glyN(q.moyenne, 1) : '')) + '</div>';
      boite.className = 'p-liste gly';
    }
    boite.innerHTML = h;
  }
  // Readings of the last 24 hours, for the curve: taken as is from the Home Assistant history.
  function chargerGlycemie(o) {
    dessinerGlycemie(o, true);
    K.lecturesGly(24, function (pts) { gly.pts = pts; dessinerGlycemie(o, true); });
  }

  // Media: one featured device (what is playing, its image, controls, shortcuts), and the list of all devices.
  var vedette = null, vedetteChoisie = false;
  var APPLIS = { 'com.amazon.amazonvideo.livingroom': 'Prime', 'com.google.android.youtube.tv': 'YouTube', 'com.google.android.youtube.tvmusic': 'YouTube Music', 'com.netflix.ninja': 'Netflix',
    'com.disney.disneyplus': 'Disney+', 'ca.fizz_app.tv': 'Fizz', 'com.plexapp.android': 'Plex', 'com.spotify.tv.android': 'Spotify', 'com.google.android.tvlauncher': 'Accueil', 'com.sony.dtv.tvx': 'Télé' };
  function actif(e) { return !!e && (e.state === 'playing' || e.state === 'paused' || e.state === 'buffering' || e.state === 'on' || e.state === 'idle'); }
  function appli(u) {
    var r = u[3] && u[3].telecommande ? HA.etat(u[3].telecommande) : null, an = u[3] && u[3].android ? HA.etat(u[3].android) : null, id = '', i;
    if (an && an.attributes && an.attributes.app_name) { return String(an.attributes.app_name); }
    if (r && r.attributes && r.attributes.current_activity) { id = String(r.attributes.current_activity); }
    else if (an && an.attributes && an.attributes.app_id) { id = String(an.attributes.app_id); }
    if (!id) { return ''; }
    if (APPLIS[id]) { return APPLIS[id]; }
    for (i = 0; u[3].applis && i < u[3].applis.length; i++) { if (u[3].applis[i][1] === id) { return u[3].applis[i][0]; } }
    return id.split('.').pop();
  }
  function imageDe(u) {
    var ids = [u[2]].concat(u[3] && u[3].android ? [u[3].android] : []), i, e, h, m;
    for (i = 0; i < ids.length; i++) {
      e = HA.etat(ids[i]); h = e && e.attributes ? String(e.attributes.entity_picture_local || e.attributes.entity_picture || '') : '';
      // Over HTTPS the browser refuses the plain http image of Home Assistant: the page's own server relays it (/pochette, see deploy/).
      if (window.location.protocol === 'https:') {
        m = /\/api\/media_player_proxy\/(media_player\.[a-z0-9_]+)\?(.+)$/.exec(h);
        if (m) { return '/pochette?id=' + m[1] + '&' + m[2]; }
        continue;
      }
      if (h.charAt(0) === '/') { h = C.ha.replace('ws://', 'http://').replace('/api/websocket', '') + h; }
      // Only images served by Home Assistant itself (the CSP allows no other image host).
      if (h.indexOf(C.ha.replace('ws://', 'http://').replace('/api/websocket', '') + '/') === 0) { return h; }
    }
    return '';
  }
  function majMedia(o) {
    var boite = el('p-liste'), l = o.appareils, i, u, e, a, h, c, v, t, on, joue, src;
    if (!boite || !ouverte || o.special !== 'media') { return; }
    // Without a choice by finger, the featured one is what is playing (TVs first), else what is on, else the living room TV.
    if (!vedetteChoisie || vedette === null) {
      vedette = 0;
      for (i = l.length - 1; i >= 0; i--) { e = HA.etat(l[i][2]); if (actif(e) && e.state !== 'idle') { vedette = i; } }
      for (i = l.length - 1; i >= 0; i--) { e = HA.etat(l[i][2]); if (e && e.state === 'playing') { vedette = i; } }
    }
    if (boite.getAttribute('data-v') !== String(vedette)) {
      h = '<div class="mv"><div class="mv-h"><span class="mv-q"></span><span class="mv-p" id="mv-p"></span></div>' +
        '<div class="mv-c"><div class="mv-i" id="mv-i"><img alt="" id="mv-img"><div class="mv-e"><b id="mv-ea"></b><span id="mv-es"></span></div></div>' +
        '<div class="mv-d"><div class="mv-t" id="mv-t"></div><div class="mv-s" id="mv-s"></div>' +
        '<div class="mv-b"><button type="button" class="mb" data-mv="prec">' + trait('prec') + '</button><button type="button" class="mb gros" data-mv="jouer" id="mv-j"><span class="i1">' + trait('jouer') + '</span><span class="i2">' + trait('pause2') + '</span></button>' +
        '<button type="button" class="mb" data-mv="suiv">' + trait('suiv') + '</button><button type="button" class="mb coupe" data-mv="marche" id="mv-m">' + trait('marche') + '</button></div>' +
        '<div class="mv-v"><button type="button" class="mb petit" data-mv="moins">' + trait('moins') + '</button><div class="mv-g" id="mv-g" data-mv="glisse"><i id="mv-gi"></i></div><button type="button" class="mb petit" data-mv="plus">' + trait('plus') + '</button><b id="mv-vp"></b></div></div></div>' +
        '<div class="mv-r" id="mv-r"></div></div><div class="ml">';
      for (i = 0; i < l.length; i++) {
        h += '<button type="button" class="mr" data-ml="' + i + '"><span class="ti">' + trait(l[i][0] === 'tv' ? 'tele' : 'hp') + '</span><span class="mr-t"><b>' + propre(l[i][1]) + '</b><span class="mr-s"></span></span><em></em>' +
          '<span class="mr-j" data-mlp="' + i + '"><span class="i1">' + trait('jouer') + '</span><span class="i2">' + trait('pause2') + '</span></span></button>';
      }
      boite.className = 'p-liste media'; boite.setAttribute('data-v', String(vedette)); boite.innerHTML = h + '</div>';
    }
    // Featured device.
    u = l[vedette]; e = HA.etat(u[2]); a = (e && e.attributes) || {}; on = actif(e) && e.state !== 'idle'; joue = !!e && e.state === 'playing';
    c = boite.querySelector('.mv-q'); t = (on ? 'En ce moment · ' : '') + u[1]; if (c.textContent !== t) { c.textContent = t; }
    t = u[0] === 'tv' ? appli(u) : '';
    h = (t && on ? '<span>Application : ' + propre(t) + '</span>' : '') + (a.source && on ? '<span>' + (u[0] === 'tv' ? 'Entrée : ' : 'Source : ') + propre(a.source) + '</span>' : '');
    c = el('mv-p'); if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
    src = on ? imageDe(u) : '';
    c = el('mv-img'); if (c.getAttribute('data-s') !== src) { c.setAttribute('data-s', src); if (src) { c.src = src; } else { c.removeAttribute('src'); } }
    el('mv-i').className = 'mv-i' + (src ? ' photo' : '') + (on ? ' on' : '') + (u[0] === 'tv' ? ' tv' : ' hp');
    v = on ? (t || (u[0] === 'tv' ? 'Télé' : (a.source || 'Musique'))) : 'Éteinte'; c = el('mv-ea'); if (c.textContent !== v) { c.textContent = v; }
    v = !e || e.state === 'unavailable' ? 'indisponible' : (on ? (ETATS[e.state] || e.state) : ''); c = el('mv-es'); if (c.textContent !== v) { c.textContent = v; }
    K.defile(el('mv-t'), on ? String(a.media_title && a.media_title !== 'Smart TV' ? a.media_title : (t || u[1])) : u[1]);
    K.defile(el('mv-s'), on ? [a.media_artist, a.media_album_name || a.media_series_title, (!a.media_artist && e ? (ETATS[e.state] || '') : '')].filter(function (x) { return !!x; }).join(' · ') : (e && e.state === 'unavailable' ? 'indisponible' : 'Éteinte'));
    el('mv-j').className = 'mb gros' + (joue ? ' joue' : '');
    el('mv-m').className = 'mb coupe' + (on ? ' on' : '') + (on && el('mv-m').classList.contains('confirme') ? ' confirme' : '');
    v = typeof a.volume_level === 'number' ? Math.round(a.volume_level * 100) : null;
    if (voulu && voulu.id === u[2] && Date.now() < voulu.fin) { v = voulu.pct; }
    el('mv-gi').style.width = (v === null ? 0 : v) + '%'; c = el('mv-vp'); t = v === null ? '' : v + ' %'; if (c.textContent !== t) { c.textContent = t; }
    // Shortcuts: apps and inputs for a TV, favourite sources for a speaker.
    h = '';
    if (u[3] && u[3].applis) {
      t = appli(u); h += '<div class="mv-rt">Applications</div><div class="mv-rl">';
      u[3].applis.forEach(function (x, n) { h += '<button type="button" class="mc' + (on && t === x[0] ? ' on' : '') + '" data-ma="' + n + '">' + propre(x[0]) + '</button>'; });
      h += '</div>';
    }
    if (u[3] && u[3].entrees) {
      h += '<div class="mv-rt">Entrées</div><div class="mv-rl">';
      u[3].entrees.forEach(function (x, n) { h += '<button type="button" class="mc' + (on && a.source === x[1] ? ' on' : '') + '" data-me="' + n + '">' + propre(x[0]) + '</button>'; });
      h += '</div>';
    }
    if (u[0] === 'hp' && a.source_list && a.source_list.length) {
      h += '<div class="mv-rt">Sources</div><div class="mv-rl">';
      a.source_list.slice(0, 12).forEach(function (x) { h += '<button type="button" class="mc' + (a.source === x ? ' on' : '') + '" data-ms="' + propre(x) + '">' + propre(x) + '</button>'; });
      h += '</div>';
    }
    // A speaker without sources: the TV shortcuts, to launch an app without changing the featured device.
    if (u[0] === 'hp' && !h) {
      l.forEach(function (tv, nt) {
        if (tv[0] !== 'tv' || !tv[3] || !tv[3].applis) { return; }
        h += '<div class="mv-rt">' + propre(tv[1]) + '</div><div class="mv-rl">';
        tv[3].applis.forEach(function (x, n) { h += '<button type="button" class="mc" data-mta="' + nt + ':' + n + '">' + propre(x[0]) + '</button>'; });
        h += '</div>';
      });
    }
    c = el('mv-r'); if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
    // The list.
    c = boite.querySelectorAll('.mr');
    for (i = 0; i < c.length; i++) {
      u = l[i]; e = HA.etat(u[2]); a = (e && e.attributes) || {}; on = actif(e) && e.state !== 'idle';
      c[i].className = 'mr' + (on ? ' on' : '') + (i === vedette ? ' choisi' : '') + (e && e.state === 'playing' ? ' joue' : '') + (!e || e.state === 'unavailable' ? ' absent' : '');
      t = !e || e.state === 'unavailable' ? 'indisponible' : (on ? ([u[0] === 'tv' ? appli(u) : '', a.media_title && a.media_title !== 'Smart TV' ? a.media_title : '', a.media_artist].filter(function (x) { return !!x; }).join(' · ') || (ETATS[e.state] || e.state)) : (u[0] === 'tv' ? 'Éteinte' : 'Arrêtée'));
      K.defile(c[i].querySelector('.mr-s'), t);
      v = c[i].querySelector('em'); t = on && typeof a.volume_level === 'number' ? Math.round(a.volume_level * 100) + ' %' : ''; if (v.textContent !== t) { v.textContent = t; }
    }
  }
  function volumeMedia(o, p) {
    var u = o.appareils[vedette];
    p = Math.max(0, Math.min(100, Math.round(p)));
    voulu = { id: u[2], pct: p, fin: Date.now() + 2500 };
    HA.appeler('media_player', 'volume_set', u[2], { volume_level: p / 100 });
    majMedia(o); window.setTimeout(maj, 2600);
  }

  function construire() {
    var d = DEF[ouverte], o = d.onglets[onglet], h, i, u, b, dedans = false, plan = o.sorte === 'plan' && !!window.Plan, tuiles = plan ? [] : (o.tuiles || []);
    if (window.Plan) { Plan.demonter(); }
    h = '<div class="p-haut"><div class="p-titre">' + propre(ouverte) + '</div><div class="p-onglets">';
    for (i = 0; d.onglets.length > 1 && i < d.onglets.length; i++) {
      h += '<button type="button" class="p-onglet' + (i === onglet ? ' on' : '') + '" data-onglet="' + i + '">' + propre(d.onglets[i].nom) + '<b id="p-compte' + i + '"></b></button>';
    }
    // Numbers at the top (Heating): a few values next to the title.
    for (i = 0; o.chiffres && i < o.chiffres.length; i++) { h += '<span class="p-chiffre" id="p-chiffre' + i + '"><span>' + propre(o.chiffres[i][0]) + '</span><b></b></span>'; }
    h += '</div><button type="button" class="p-fermer" id="p-fermer">Accueil</button></div><div class="p-grille' + (o.mise ? ' m-' + o.mise : '') + (o.special || o.todo ? ' m-liste' : '') + '" id="p-grille">';
    if (o.special || o.todo) { h += '<div class="p-liste" id="p-liste"><div class="le"><span>Chargement...</span></div></div>'; }
    function groupe(titre, cle) { return (dedans ? '</div></section>' : '') + '<section class="gr g-' + String(cle || 'tout').split(' ').join(' g-') + '"><h3 class="gt">' + propre(titre) + '</h3><div class="gi">'; }
    for (i = 0; i < tuiles.length; i++) {
      u = tuiles[i];
      if (u[0] === 'g') { h += groupe(u[1], u[3]); dedans = true; continue; }
      if (!dedans) { h += groupe('', 'tout'); dedans = true; }
      if (u[0] === 's') {
        b = 'tu choix' + (u[3] ? ' ' + u[3] : '');
        h += '<div class="' + b + '" data-b="' + b + '" data-i="' + i + '">' + (u[3] === 'alarme' ? '<div class="bouclier">' + trait('bouclier') + '<span class="if">' + trait('ferme') + '</span><span class="io">' + trait('ouvert') + '</span></div><div class="tv2"></div>' : '') +
          '<span class="tn">' + propre(u[1]) + '</span><div class="tc" id="tc' + i + '"></div>' + (/bande/.test(u[3] || '') ? '<button type="button" class="ok" data-ok="1">Confirmer</button>' : '') + '</div>';
      } else if (u[0] === 'x' || u[0] === 'du') {
        h += '<div class="tu texte" data-b="tu texte" data-i="' + i + '">' + picto(u) + '<div class="tt"><span class="tn">' + propre(u[1]) + '</span><div class="tx"></div></div></div>';
      } else if (u[0] === 'note') {
        h += '<div class="note">' + u[1].map(function (l) { return '<div><span>' + propre(l[0]) + '</span><b>' + propre(l[1]) + '</b></div>'; }).join('') + '</div>';
      } else if (u[0] === 'pop') {
        h += '<button type="button" class="tu action pop" data-b="tu action pop" data-i="' + i + '"><i class="niv"></i><span class="ti">' + trait('zone') + '</span><span class="tt"><span class="tn">' + propre(u[1]) + '</span><span class="te"></span></span><span class="ch">&rsaquo;</span></button>';
      } else if (u[0] === 'robot') {
        h += '<div class="tu robot" data-b="tu robot" data-i="' + i + '"><div class="rb">' + dessinRobot(u[4]) + '</div><div class="rn">' + propre(u[1]) + '</div><div class="te"></div><div class="ts"></div><div class="ra"></div></div>';
      } else if (u[0] === 'astre') {
        h += '<div class="tu astre" data-b="tu astre" data-i="' + i + '"><span class="ti"><span class="if">' + trait('lever') + '</span><span class="io">' + trait('coucher') + '</span></span><span class="tt"><span class="tn"></span><span class="te"></span></span><b class="th"></b></div>';
      } else if (u[0] === 'vent') {
        // Wind: its speed, and a small compass whose needle points where it comes from (north up).
        h += '<div class="tu lecture vent" data-b="tu lecture vent" data-i="' + i + '"><svg class="bo" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>' +
          '<path d="M20 0.5v6M39.5 20h-4M20 39.5v-4M0.5 20h4" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/><g class="ai"><path d="M20 7l6.5 14h-13z" fill="#FFC65C"/><path d="M20 33l-5-10h10z" fill="#fff" fill-opacity=".45"/></g></svg>' +
          '<span class="tt"><span class="tn">' + propre(u[1]) + '</span><span class="te"></span></span></div>';
      } else if (u[0] === 'radar') {
        h += '<div class="tu radar" data-b="tu radar" data-i="' + i + '"><img alt="" id="rad' + i + '"><span class="tn">' + propre(u[1]) + '</span></div>';
      } else if (u[0] === 'heures' || u[0] === 'jours') {
        h += '<div class="tu prev ' + u[0] + '" data-b="tu prev ' + u[0] + '" data-i="' + i + '"><div class="pv" id="pv-' + u[0] + '"></div></div>';
      } else if (u[0] === 'meteo') {
        h += '<div class="tu mto" data-b="tu mto" data-i="' + i + '"><div class="mh"><b class="mt"></b><div class="mi">' + iconeMeteo() + '</div></div><div class="mc"></div><p class="mm"></p><p class="mn"></p></div>';
      } else {
        b = 'tu' + (u[0] === 'c' || u[0] === 'p' ? ' lecture' : '') + (u[0] === 'p' ? ' barre' : '') + (u[0] === 'b' ? ' action' : '') + (u[0] === 'v' ? ' serrure' : '') + (u[0] === 'i' ? ' inter' : '');
        h += '<button type="button" class="' + b + '" data-b="' + b + '" data-i="' + i + '"><i class="niv"></i>' + picto(u) +
          '<span class="tt"><span class="tn">' + propre(u[1]) + '</span><span class="te"></span>' + '</span>' +
          (u[0] === 'i' ? '<span class="sw"></span>' : '') + (u[0] === 'p' ? '<span class="ba"><i></i></span>' : '') + '</button>';
      }
    }
    h += dedans ? '</div></section>' : '';
    // A bit of life: light specks rise gently behind the panels (not on the living sky nor on the plan, which have their own).
    el('page').innerHTML = (plan || o.ciel ? '' : '<div class="p-vie"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>') + h + '</div>';
    // Christmas lights under the title (Security, Media, Cleaning, Weather, Calendar): the Lights and Heating plan already has its own; not on Glucose.
    noelEl = null; cleNoel = '';
    if (!plan && o.special !== 'glycemie') { noelEl = document.createElement('div'); noelEl.className = 'm-guirlande p-guirlande'; el('page').appendChild(noelEl); }
    el('page').style.setProperty('--acc', TEINTES[ouverte] || '201, 213, 241');
    el('page').className = 'abs verre' + (o.ciel ? ' ciel' : '');
    document.body.classList.toggle('en-ciel', !!o.ciel);
    // Lights and Heating seen from above: the plan replaces the tile grid.
    if (plan) { el('p-grille').className = 'p-plan'; Plan.monter(el('p-grille'), o); }
    aConfirmer = null; radarPlein = false; modeVise = null; biVise = null; alarmeVise = null; pop = null; popVise = false; vedetteChoisie = false; vedette = null;
    // Bottom bar (Heating): placed under the plan.
    if (o.barre) {
      h = '<div class="bg">';
      for (i = 0; i < o.barre.length; i++) {
        u = o.barre[i];
        if (u[0] === 'g') { h += '</div><div class="bg"><i>' + propre(u[1]) + '</i>'; }
        else if (u[0] === 'mode') { h += '<i>' + propre(u[1]) + '</i><span class="bm" id="p-bm"></span>'; }
        else if (u[0] === 'i') { h += '<button type="button" class="bo" data-bi="' + i + '">' + propre(u[1]) + '<span class="sw"></span></button>'; }
        else { h += '<span class="bc" data-bc="' + i + '"></span>'; }
      }
      b = document.createElement('div'); b.id = 'p-barre'; b.innerHTML = h + '</div>'; el('page').appendChild(b);
    }
    window.clearInterval(minuterieListe); window.clearInterval(minuterieRadar); window.clearInterval(minuteriePrev);
    if (tuiles.some(function (x) { return x[0] === 'heures' || x[0] === 'jours'; })) { dessinerPrev(); previsionsMeteo(); minuteriePrev = window.setInterval(previsionsMeteo, 600000); }
    if (o.special || o.todo) { liste(o); minuterieListe = window.setInterval(function () { liste(o); }, 60000); }
    if (tuiles.some(function (x) { return x[0] === 'radar'; })) { radar(); minuterieRadar = window.setInterval(radar, 4000); }
    maj();
  }

  // Weather page radar: an image from Home Assistant. It changes slowly, a new image every minute is enough.
  // Over HTTPS the browser refuses the plain http image of Home Assistant: the page's own server relays it (/radar, see deploy/).
  function radar() {
    var o, i, u, e, img, h;
    if (!ouverte) { return; }
    o = DEF[ouverte].onglets[onglet];
    for (i = 0; i < (o.tuiles || []).length; i++) {
      u = o.tuiles[i]; img = el('rad' + i);
      if (u[0] !== 'radar' || !img) { continue; }
      e = HA.etat(u[2]);
      if (e && e.attributes && e.attributes.access_token) { h = (window.location.protocol === 'https:' ? '/radar?id=' + u[2] + '&token=' : C.ha.replace('ws://', 'http://').replace('/api/websocket', '') + '/api/camera_proxy/' + u[2] + '?token=') + e.attributes.access_token + '&t=' + Math.floor(Date.now() / 60000); if (img.getAttribute('src') !== h) { img.src = h; } }
    }
  }

  function valeur(e) {
    var v = parseFloat(e.state), unite = (e.attributes && e.attributes.unit_of_measurement) || '';
    if (/^Stage \d/.test(e.state)) { return 'Palier ' + e.state.substring(6); }
    if (!isNaN(v) && isFinite(e.state)) { return fr(v, Math.abs(v) >= 100 || v === Math.round(v) ? 0 : 1) + (unite && unite !== 'UV index' ? (unite === '°C' ? '°' : ' ' + unite) : ''); }
    return ETATS[e.state] || e.state;
  }

  // Numbers at the top and bottom bar of the Heating page.
  var modeVise = null, minuterieMode = null, inutile = false;
  // A bar switch marked 'confirmer' takes two taps, on and off alike (the first targets, the second confirms, within 5 seconds).
  var biVise = null, minuterieBi = null;
  var MODES_CHAUFFAGE = { Home: 'Maison', Sleep: 'Nuit', Away: 'Absent', Vacance: 'Vacances', Off: 'Arrêt' };
  function majBarre(o) {
    var i, u, e, v, c, h, opts, unite, t;
    for (i = 0; o.chiffres && i < o.chiffres.length; i++) {
      u = o.chiffres[i]; e = HA.etat(u[1]); v = HA.nombre(u[1]); c = el('p-chiffre' + i);
      if (!c) { continue; }
      unite = (e && e.attributes && e.attributes.unit_of_measurement) || '';
      t = v === null ? '?' : (unite === 'W' ? fr(v / 1000, 1) + ' kW' : (unite === '°C' ? fr(v, 1) + '°' : fr(v, 1) + ' ' + unite));
      if (c.lastChild.textContent !== t) { c.lastChild.textContent = t; }
      t = 'p-chiffre' + (u[2] === 'chaud' && v !== null && v > 50 ? ' chaud' : '');
      if (c.className !== t) { c.className = t; }
    }
    if (!o.barre || !el('p-barre')) { return; }
    for (i = 0; i < o.barre.length; i++) {
      u = o.barre[i]; e = u[2] ? HA.etat(u[2]) : null;
      if (u[0] === 'mode') {
        opts = (e && e.attributes && e.attributes.options) || []; h = '';
        if (modeVise && e && modeVise === e.state) { modeVise = null; }
        // Home Assistant options stay in English (automations use them): only the label is translated.
        opts.forEach(function (x) { var nom = propre(MODES_CHAUFFAGE[x] || x); h += '<button type="button" class="bo' + (e.state === x ? ' on' : '') + (modeVise === x ? ' conf' : '') + '" data-bm="' + propre(x) + '">' + (modeVise === x ? 'Confirmer ' + nom + ' ?' : nom) + '</button>'; });
        c = el('p-bm'); if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
      } else if (u[0] === 'i') {
        c = el('p-barre').querySelector('[data-bi="' + i + '"]'); t = 'bo' + (e && e.state === 'on' ? ' allume' : '') + (biVise === i ? ' conf' : ''); if (c.className !== t) { c.className = t; }
        t = biVise === i ? (e && e.state === 'on' ? 'Désactiver ?' : 'Activer ?') : u[1]; if (c.firstChild.nodeValue !== t) { c.firstChild.nodeValue = t; }
      } else if (u[0] === 'c') {
        c = el('p-barre').querySelector('[data-bc="' + i + '"]'); t = e ? valeur(e) : ''; if (c.textContent !== t) { c.textContent = t; }
      }
    }
  }

  // Lights under the title: on with the Christmas theme (the same switch as the home screen and the Lights plan).
  // Bulbs are spread across the page width, zigzagging like on the plan; the page opens a little space under the title (class p-noel).
  var noelEl = null, cleNoel = '';
  function majNoel() {
    var oui = window.Vivant ? window.Vivant.dehors().noel : HA.valeur(C.entites.noel) === 'on', page = el('page'), haut = page.querySelector('.p-haut'), pts = [], x, i, y, L;
    if (!noelEl || !haut) { return; }
    L = page.clientWidth; y = haut.offsetTop + haut.offsetHeight;
    if (cleNoel === oui + '|' + L + '|' + y) { return; }
    page.classList.toggle('p-noel', oui);
    cleNoel = oui + '|' + L + '|' + y;
    if (!oui) { noelEl.textContent = ''; return; }
    noelEl.style.top = y + 'px';
    for (i = 0, x = 18; x < L - 12; x += 21, i++) { pts.push([x, 9 + (i % 2 ? 3 : 0)]); }
    window.Vivant.guirlande(noelEl, pts);
  }
  function maj() {
    var d, o, tuiles, i, u, e, n, v, p, on, absent, texte, h, k, opts, c, a, id, niv;
    if (!ouverte) { return; }
    d = DEF[ouverte]; o = d.onglets[onglet];
    majNoel();
    for (i = 0; i < d.onglets.length; i++) {
      c = el('p-compte' + i);
      if (c && d.onglets[i].compte) { v = HA.nombre(d.onglets[i].compte); c.textContent = v === null ? '' : String(Math.round(v)); c.className = v ? 'on' : ''; }
    }
    majBarre(o);
    if (pop) { majPop(); }
    if (o.special === 'media') { majMedia(o); return; }
    // The day off switch changes while the calendar is open: redraw it, with or without work.
    if (o.special === 'agenda' && HA.valeur(C.entites.conge) !== congeAgenda) { congeAgenda = HA.valeur(C.entites.conge); dessinerAgenda(o); }
    if (o.special === 'glycemie') { dessinerGlycemie(o); }
    if (o.special) { return; }
    if (o.sorte === 'plan' && window.Plan) { Plan.maj(); return; }
    tuiles = el('page').querySelectorAll('.tu');
    for (n = 0; n < tuiles.length; n++) {
      i = +tuiles[n].getAttribute('data-i'); u = o.tuiles[i]; id = cible(u); e = HA.etat(id); a = (e && e.attributes) || {};
      absent = !e || e.state === 'unavailable' || e.state === 'unknown';
      if (u[0] === 'pop') {
        // A button that opens a popup, with a word on what is set inside.
        e = u[3] ? HA.etat(u[3]) : null; on = false;
        if (u[2] === 'momoppe-apres') { on = !!e && e.state === 'on'; texte = !on ? 'Non' : (HA.valeur('input_boolean.ib_menage_momoppe_apres_choisir') === 'on' ? 'Oui, pièces choisies' : 'Oui, mêmes pièces que Bobotte'); }
        else { k = u[3] ? choisies(u[3]).length : 0; texte = k ? k + (k > 1 ? ' endroits choisis' : ' endroit choisi') : 'Rien de choisi'; }
        tuiles[n].className = 'tu action pop' + (on ? ' on' : '');
        c = tuiles[n].querySelector('.te'); if (c.textContent !== texte) { c.textContent = texte; }
        continue;
      }
      if (u[0] === 'du') {
        // Rooms due: one per line, in cleaning order.
        k = absent ? [] : String(e.state).split('|').map(function (x) { return x.trim(); }).filter(function (x) { return x && x !== 'aucune'; });
        h = k.length ? k.map(function (x) { return '<div>' + propre(x) + '</div>'; }).join('') : '<div class="calme">' + (absent ? 'indisponible' : 'Rien à faire') + '</div>';
        c = tuiles[n].querySelector('.tx');
        if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
        tuiles[n].className = 'tu texte du' + (absent ? ' absent' : '');
        continue;
      }
      if (u[0] === 's') {
        opts = a.options || []; h = '';
        // The alarm keeps the home screen order: Disarmed, Home, Away, Night.
        if (u[3] === 'alarme') { opts = ORDRE_ALARME.filter(function (x) { return opts.indexOf(x) >= 0; }); if (e && alarmeVise === e.state) { alarmeVise = null; } }
        for (k = 0; k < opts.length; k++) { h += '<button type="button" class="opt' + (e.state === opts[k] ? ' on' : '') + (u[3] === 'alarme' && alarmeVise === opts[k] ? ' conf' : '') + '" data-opt="' + propre(opts[k]) + '">' + (u[3] === 'alarme' && alarmeVise === opts[k] ? 'Confirmer ?' : propre(ETATS[opts[k]] || opts[k])) + '</button>'; }
        c = el('tc' + i);
        if (/bande/.test(u[3] || '')) {
          // The strip: choices slide on a row. A tap targets a choice, the Confirm button applies it.
          if (e && attente[id] === e.state) { delete attente[id]; }
          h = h.replace(/data-opt="/g, 'data-vise="');
          if (attente[id]) { h = h.replace('data-vise="' + propre(attente[id]) + '"', 'data-vise="' + propre(attente[id]) + '" data-v="1"'); }
          v = tuiles[n].querySelector('.ok'); v.className = 'ok' + (attente[id] ? ' vu' : '');
          if (c.getAttribute('data-h') !== h) {
            k = c.getAttribute('data-h') === null ? -1 : c.scrollLeft;
            c.setAttribute('data-h', h); c.innerHTML = h;
            v = c.querySelector('.on');
            // At first, the active choice is preceded by a single whole button: nothing is cut on the left.
            c.scrollLeft = k < 0 ? (v ? Math.max(0, (v.previousElementSibling || v).offsetLeft - c.firstChild.offsetLeft) : 0) : k;
          }
        } else if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
        tuiles[n].className = tuiles[n].getAttribute('data-b') + (absent ? ' absent' : ' e-' + String(e.state).replace(/[^A-Za-z]/g, ''));
        c = tuiles[n].querySelector('.tv2'); texte = absent ? 'indisponible' : (ETATS[e.state] || e.state);
        if (c && c.textContent !== texte) { c.textContent = texte; }
        continue;
      }
      if (u[0] === 'x') {
        on = !absent && e.state !== 'off' && e.state !== '' && e.state !== '0';
        h = on ? String(a.texte || e.state).split('\n').map(function (l) { return '<div>' + propre(l.replace(/<[^>]+>/g, '')) + '</div>'; }).join('') : '<div class="calme">' + (absent ? 'indisponible' : 'Rien à signaler') + '</div>';
        c = tuiles[n].querySelector('.tx');
        if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
        tuiles[n].className = 'tu texte' + (on ? ' ' + (u[3] || 'alerte') : ' calme') + (absent ? ' absent' : '');
        continue;
      }
      if (u[0] === 'radar') { tuiles[n].className = 'tu radar' + (radarPlein ? ' plein' : '') + (absent ? ' absent' : ''); continue; }
      if (u[0] === 'heures' || u[0] === 'jours') { continue; }
      if (u[0] === 'vent') {
        v = HA.nombre(u[3]);
        texte = absent ? 'indisponible' : valeur(e) + (v === null ? '' : ' ' + ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(v / 45) % 8]);
        c = tuiles[n].querySelector('.te'); if (c.textContent !== texte) { c.textContent = texte; }
        c = tuiles[n].querySelector('.ai'); h = 'rotate(' + (v === null ? 0 : Math.round(v)) + ' 20 20)'; if (c.getAttribute('transform') !== h) { c.setAttribute('transform', h); }
        tuiles[n].className = 'tu lecture vent' + (absent ? ' absent' : '');
        continue;
      }
      if (u[0] === 'robot') {
        on = !absent && (e.state === 'cleaning' || e.state === 'returning');
        tuiles[n].className = 'tu robot' + (on ? ' on' : '') + (!absent && e.state === 'docked' ? ' dort' : '') + (absent ? ' absent' : '') + (!absent && e.state === 'error' ? ' erreur' : '');
        texte = absent ? 'indisponible' : (ETATS[e.state] || e.state);
        c = tuiles[n].querySelector('.te'); if (c.textContent !== texte) { c.textContent = texte; }
        texte = String((u[3] && HA.valeur(u[3])) || '').replace(/^[^·]*·\s*/, '').replace('🔋', 'Pile :').replace(/\s+/g, ' ');
        if (/^(unknown|unavailable)$/.test(texte)) { texte = ''; }
        c = tuiles[n].querySelector('.ts'); if (c.textContent !== texte) { c.textContent = texte; }
        // The robot alert line (filter to change, bin full...), as on the phone dashboard.
        texte = u[5] ? String(HA.valeur(u[5]) || '') : ''; if (/^(off|unknown|unavailable)$/.test(texte)) { texte = ''; }
        c = tuiles[n].querySelector('.ra'); if (c.textContent !== texte) { c.textContent = texte; }
        tuiles[n].classList.toggle('avis', !!texte);
        continue;
      }
      if (u[0] === 'astre') {
        // Upcoming sunrise and sunset, the nearest first.
        k = [{ n: 'Lever', t: new Date(a.next_rising || 0), c: '' }, { n: 'Coucher', t: new Date(a.next_setting || 0), c: ' couche' }];
        k.sort(function (x, y) { return x.t - y.t; }); k = k[u[3] || 0];
        tuiles[n].className = 'tu astre' + k.c + (absent || !k.t.getTime() ? ' absent' : '');
        c = tuiles[n].querySelector('.tn'); if (c.textContent !== k.n) { c.textContent = k.n; }
        p = Math.max(0, Math.round((k.t - Date.now()) / 60000));
        texte = absent || !k.t.getTime() ? 'indisponible' : (k.t.toDateString() === new Date().toDateString() ? 'dans ' + (p >= 60 ? Math.floor(p / 60) + ' h ' + (p % 60 < 10 ? '0' : '') + (p % 60) : p + ' min') : 'demain');
        c = tuiles[n].querySelector('.te'); if (c.textContent !== texte) { c.textContent = texte; }
        texte = absent || !k.t.getTime() ? '?' : k.t.getHours() + ' h ' + (k.t.getMinutes() < 10 ? '0' : '') + k.t.getMinutes();
        c = tuiles[n].querySelector('.th'); if (c.textContent !== texte) { c.textContent = texte; }
        continue;
      }
      if (u[0] === 'meteo') {
        v = HA.nombre(C.entites.dehors); p = HA.nombre(C.entites.ressenti);
        texte = v === null ? '?' : fr(v, 0).replace('-0', '0') + '°';
        c = tuiles[n].querySelector('.mt'); if (c.textContent !== texte) { c.textContent = texte; }
        texte = (K.METEO[HA.valeur(C.entites.meteo)] || '') + (p === null ? '' : ', ressenti ' + fr(p, 0).replace('-0', '0') + '°');
        texte = texte.charAt(0).toUpperCase() + texte.substring(1);
        c = tuiles[n].querySelector('.mc'); if (c.textContent !== texte) { c.textContent = texte; }
        texte = 'mi w-' + String(HA.valeur(C.entites.meteo) || 'cloudy').replace(/[^a-z-]/g, '') + (HA.valeur(C.entites.soleil) === 'below_horizon' ? ' de-nuit' : ' de-jour');
        c = tuiles[n].querySelector('.mi'); if (c.className !== texte) { c.className = texte; }
        texte = String(HA.valeur(C.entites.mot) || ''); if (/^(unknown|unavailable)$/.test(texte)) { texte = ''; }
        texte = texte.replace(/^[^0-9A-Za-zÀ-ÿ]+|[^0-9A-Za-zÀ-ÿ.!?]+$/g, '');
        c = tuiles[n].querySelector('.mm'); if (c.textContent !== texte) { c.textContent = texte; }
        // 0.79.0: two sentences prepared by Home Assistant: the gap to the seasonal normal, and what is coming in the next hours.
        texte = [String(HA.valeur(C.entites.ecartNormale) || ''), String(HA.valeur(C.entites.bientot) || '').split('|')[3] || ''].filter(function (x) { return x && !/^(unknown|unavailable)$/.test(x); }).join('  ·  ');
        c = tuiles[n].querySelector('.mn'); if (c && c.textContent !== texte) { c.textContent = texte; }
        continue;
      }
      on = !absent && e.state === 'on'; niv = 100;
      texte = absent ? 'indisponible' : (ETATS[e.state] || e.state);
      if (u[0] === 'i') {
        texte = absent ? 'indisponible' : '';
      } else if (u[0] === 'c' || u[0] === 'p') {
        texte = absent ? 'indisponible' : valeur(e); on = false;
        if (u[0] === 'p') { tuiles[n].querySelector('.ba i').style.width = (absent ? 0 : Math.max(0, Math.min(100, parseFloat(e.state) || 0))) + '%'; }
      } else if (u[0] === 'v') {
        on = !absent && e.state !== 'locked';
        if (aConfirmer === id) { texte = 'Peser encore pour déverrouiller'; }
      } else if (u[0] === 'b') {
        texte = u[4] || ''; on = false;
        // Robot: Pause only makes sense while cleaning, Return to dock only away from the dock, Start not in the middle of cleaning.
        if (/^vacuum\.(pause|return_to_base|start):/.test(u[2])) {
          p = HA.valeur(u[2].split(':')[1]);
          inutile = /^vacuum\.pause:/.test(u[2]) ? p !== 'cleaning' && p !== 'returning' : (/^vacuum\.start:/.test(u[2]) ? p === 'cleaning' : p === 'docked');
        }
      }
      tuiles[n].className = tuiles[n].getAttribute('data-b') + (on ? ' on' : '') + (u.envoi > Date.now() ? ' envoye' : '') + (absent && u[0] !== 'b' ? ' absent' : '') + (aConfirmer === id ? ' confirme' : '') + (inutile ? ' inutile' : ''); inutile = false;
      tuiles[n].querySelector('.niv').style.width = (on ? niv : 0) + '%';
      v = tuiles[n].querySelector('.te');
      v.classList.remove('df'); if (v.textContent !== texte) { v.textContent = texte; }
    }
  }

  // Weather page forecasts: requested on open, then every 10 minutes while the page stays open.
  var prev = { hourly: [], daily: [], twice_daily: [] }, radarPlein = false, minuteriePrev = null;
  function previsionsMeteo() {
    ['hourly', 'daily', 'twice_daily'].forEach(function (t) {
      HA.appeler('weather', 'get_forecasts', C.entites.meteo, { type: t }, function (r) {
        var k;
        if (!r) { return; }
        for (k in r) { if (r[k] && r[k].forecast) { prev[t] = r[k].forecast; } }
        dessinerPrev();
      });
    });
  }
  // Preview of a coming day (0.79.0): a tap on a day plays its weather in the sky behind for 15 seconds, another tap stops it.
  // The page computes nothing: it hands the day's forecast, as Home Assistant gave it, to the scenery.
  var apercuJour = -1, minuterieJour = null;
  function apercuDuJour(i) {
    var f = prev.daily[i], pluie, neige;
    window.clearTimeout(minuterieJour);
    if (!window.Vivant || !window.Vivant.apercu) { return; }
    if (!f || apercuJour === i) { apercuJour = -1; window.Vivant.apercu(null); dessinerPrev(); return; }
    pluie = /rainy|pouring/.test(f.condition || ''); neige = /snowy/.test(f.condition || '');
    apercuJour = i;
    window.Vivant.apercu({ meteo: f.condition || 'cloudy', elev: 28, azim: 180, temp: f.temperature, humidex: f.temperature, froid: f.temperature,
      vent: typeof f.wind_speed === 'number' ? f.wind_speed : 8, rafale: typeof f.wind_gust_speed === 'number' ? f.wind_gust_speed : 10, dir: typeof f.wind_bearing === 'number' ? f.wind_bearing : 270,
      mmh: typeof f.precipitation === 'number' ? Math.max(0.3, Math.min(6, f.precipitation / 5)) : 1, proba: 0, risque: 0, visi: 16, humid: 60, luneh: -5,
      sol: pluie ? 2 : 0, pleut: 'off', sombre: 0, glace: 0, tempete: neige && typeof f.precipitation === 'number' ? Math.min(20, f.precipitation) : 0,
      force: 'normale', rosee: 'rien', vient: 'rien', chute: 0, fraiche: neige ? 'on' : 'off', mouille: pluie ? 'on' : 'off', arc: 'off', avis: '' }, 15000);
    minuterieJour = window.setTimeout(function () { apercuJour = -1; dessinerPrev(); }, 15000);
    dessinerPrev();
  }
  function dessinerPrev() {
    var ic = window.TABLETTE_ICONE || function () { return ''; }, nuit = window.TABLETTE_NUIT || function () { return false; };
    var c = el('pv-heures'), h = '', i, d, n = 0, f, p, auj = new Date().toDateString();
    function pluie(x) { p = typeof x.precipitation_probability === 'number' ? Math.round(x.precipitation_probability) : null; return '<span class="pr' + (p !== null && p >= 30 ? ' mouille' : '') + '">' + (p === null ? '' : p + ' %') + '</span>'; }
    function deg(x) { return fr(x, 0).replace('-0', '0') + '°'; }
    // What will fall during the day, from Google's half-day forecasts (day, then night), which give the type:
    // snow in cm (estimate: 5, 10 or 15 cm per 10 mm of water depending on temperature), rain in mm, mix in mm with "mêlé".
    // Rain forecast at 0° or below: possible freezing rain. If day and night differ, the larger of the two is shown.
    var PETITS = {
      pluie: '<svg viewBox="0 0 20 20"><path d="M10 2.5C7 6.5 5 9 5 12a5 5 0 0 0 10 0c0-3-2-5.5-5-9.5z" fill="#7FB6FF"/></svg>',
      neige: '<svg viewBox="0 0 20 20"><g stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M10 3v14M4 6.5l12 7M16 6.5l-12 7"/></g></svg>',
      mele: '<svg viewBox="0 0 20 20"><g stroke="#fff" stroke-width="1.6" stroke-linecap="round"><path d="M6 3.5v9M2.2 5.7l7.6 4.6M9.8 5.7l-7.6 4.6"/></g><path d="M14.5 8c-1.8 2.4-3 4-3 5.8a3 3 0 0 0 6 0c0-1.8-1.2-3.4-3-5.8z" fill="#7FB6FF"/></svg>',
      verglas: '<svg viewBox="0 0 20 20"><path d="M1.5 3h17v2.2h-1.2l-1.5 6-1.5-6h-1.3l-1.8 11-1.8-11H8.1l-1.5 7.5-1.5-7.5H1.5z" fill="#FFB067"/></svg>'
    };
    function quantite(x) {
      var jour = new Date(x.datetime).toDateString(), t = { neige: 0, pluie: 0, mele: 0 }, cm = 0, verglas = false, k, m, q, sorte, o;
      var moities = prev.twice_daily.filter(function (m2) { return new Date(m2.datetime).toDateString() === jour; });
      if (!moities.length) { moities = [x]; }
      for (k = 0; k < moities.length; k++) {
        m = moities[k]; q = typeof m.precipitation === 'number' ? m.precipitation : 0;
        if (q <= 0) { continue; }
        sorte = /^snowy$/.test(m.condition || '') ? 'neige' : (/snowy-rainy/.test(m.condition || '') ? 'mele' : 'pluie');
        t[sorte] += q;
        if (sorte === 'neige') { cm += q * (m.temperature >= -0.5 ? 5 : (m.temperature >= -8 ? 10 : 15)) / 10; }
        if (sorte === 'pluie' && q >= 0.5 && typeof m.temperature === 'number' && m.temperature <= 0) { verglas = true; }
      }
      sorte = t.neige >= t.pluie && t.neige >= t.mele ? 'neige' : (t.mele >= t.pluie ? 'mele' : 'pluie');
      q = Math.round(sorte === 'neige' ? cm : t[sorte]);
      // A small icon tells the type, without words: drop (rain), flake (snow), flake and drop (mix), icicles (possible freezing rain).
      // The ≈ sign marks everything that is an estimate: snow in cm, mix and freezing rain.
      if (verglas && sorte === 'pluie') { sorte = 'verglas'; }
      o = q >= 1 ? (sorte === 'pluie' ? '' : '≈ ') + q + (sorte === 'neige' ? ' cm' : ' mm') + PETITS[sorte] : '';
      return '<span class="pq ' + sorte + '">' + o + '</span>';
    }
    if (c) {
      for (i = 0; i < prev.hourly.length && n < 10; i++) {
        f = prev.hourly[i]; d = new Date(f.datetime);
        if (d.getTime() < Date.now() - 1800000 || typeof f.temperature !== 'number') { continue; }
        h += '<div class="pc"><span class="ph">' + d.getHours() + ' h</span>' + ic(f.condition, nuit(d.getTime())) + '<b>' + deg(f.temperature) + '</b>' + pluie(f) + '</div>'; n++;
      }
      if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
    }
    c = el('pv-jours'); h = '';
    if (c) {
      // Seven days ahead: today is already shown at the top and in By hour, so start with tomorrow.
      for (i = 0, n = 0; i < prev.daily.length && n < 7; i++) {
        f = prev.daily[i]; d = new Date(f.datetime);
        if (typeof f.temperature !== 'number' || d.toDateString() === auj) { continue; }
        n++;
        h += '<div class="pc' + (apercuJour === i ? ' apercu' : '') + '" data-j="' + i + '"><span class="ph">' + (K.JOURS[d.getDay()].substring(0, 3) + '. ' + d.getDate()) + '</span>' + ic(f.condition, false) + '<b>' + deg(f.temperature) + (typeof f.templow === 'number' ? '<i>' + deg(f.templow) + '</i>' : '') + '</b>' + pluie(f) + quantite(f) + '</div>';
      }
      if (c.getAttribute('data-h') !== h) { c.setAttribute('data-h', h); c.innerHTML = h; }
    }
  }

  function ouvrir(nom, numero) {
    if (!DEF[nom]) { return false; }
    ouverte = nom; onglet = Math.max(0, Math.min(DEF[nom].onglets.length - 1, numero || 0));
    document.body.classList.add('en-page'); marquer();
    construire(); rester();
    return true;
  }
  function fermer() {
    window.clearTimeout(retour); window.clearInterval(minuterieListe); window.clearInterval(minuterieRadar); window.clearInterval(minuteriePrev);
    fermerPop();
    ouverte = null; doigt = null; aConfirmer = null; marquer();
    if (window.Plan) { Plan.demonter(); }
    el('page').className = 'abs verre cache';
    el('page').innerHTML = '';
    document.body.classList.remove('en-page'); document.body.classList.remove('en-ciel');
  }

  function taper(u) {
    var id = cible(u), e = HA.etat(id), p;
    if (u[0] === 'i') { HA.appeler('homeassistant', 'toggle', id); }
    else if (u[0] === 'pop') { ouvrirPop(u[2]); }
    else if (u[0] === 'b') { p = u[2].split(':')[0].split('.'); HA.appeler(p[0], p[1], id || null, u[3] || {}); }
    else if (u[0] === 'v' && e) {
      // Locking takes one tap. Unlocking asks for a second tap within 5 seconds.
      window.clearTimeout(minuterieConfirmer);
      if (e.state !== 'locked') { aConfirmer = null; HA.appeler('lock', 'lock', id); }
      else if (aConfirmer === id) { aConfirmer = null; HA.appeler('lock', 'unlock', id); }
      else { aConfirmer = id; minuterieConfirmer = window.setTimeout(function () { aConfirmer = null; maj(); }, 5000); }
      maj();
    }
  }

  // A checked task waits 5 seconds before going to Home Assistant: a second tap during that time cancels it.
  var enCours = {};
  function cocher(o, item, envoyer) {
    if (enCours[item]) { window.clearTimeout(enCours[item]); delete enCours[item]; o.classList.remove('fait'); return; }
    o.classList.add('fait');
    enCours[item] = window.setTimeout(function () { delete enCours[item]; envoyer(item); }, 5000);
  }
  function brancher() {
    var page = el('page');
    if (window.Plan) { Plan.brancher(page); }
    if (window.PlanChauffage) { PlanChauffage.brancher(page); }
    page.addEventListener('pointerdown', function (ev) {
      var t = ev.target.closest('button.tu'), u;
      rester();
      if (!t || !ouverte) { return; }
      u = DEF[ouverte].onglets[onglet].tuiles[+t.getAttribute('data-i')];
      if (u[0] === 'c' || u[0] === 'p' || t.classList.contains('absent')) { return; }
      doigt = { u: u, y: ev.clientY, id: ev.pointerId };
    });
    page.addEventListener('pointerup', function (ev) {
      if (!doigt || ev.pointerId !== doigt.id) { return; }
      if (Math.abs(ev.clientY - doigt.y) < 20) {
        taper(doigt.u);
        // A one-tap action responds right away: the tile turns green for a second and a half.
        if (doigt.u[0] === 'b') { doigt.u.envoi = Date.now() + 1500; maj(); window.setTimeout(maj, 1600); }
      }
      doigt = null;
    });
    page.addEventListener('pointercancel', function () { doigt = null; });
    page.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-onglet]'), o, t, u, id, e, c, n;
      rester();
      if (pop) {
        // The popup: a tap outside or on Close closes it; the rest acts right away, except starting, which takes two taps.
        t = POP[pop];
        if (ev.target.closest('[data-ppf]') || ev.target.id === 'p-pop') { fermerPop(); return; }
        o = ev.target.closest('[data-ppp]');
        if (o) { u = t.blocs[+o.getAttribute('data-ppp')]; c = u[4].split('.'); HA.appeler(c[0], c[1], null, { piece: o.getAttribute('data-v') }); popVise = false; return; }
        o = ev.target.closest('[data-ppi]');
        if (o) { HA.appeler('homeassistant', 'toggle', t.blocs[+o.getAttribute('data-ppi')][2]); return; }
        o = ev.target.closest('[data-ppd]');
        if (o) { HA.appeler('input_boolean', o.getAttribute('data-v') === 'on' ? 'turn_on' : 'turn_off', t.blocs[+o.getAttribute('data-ppd')][3]); return; }
        o = ev.target.closest('[data-pps]');
        if (o) { u = t.blocs[+o.getAttribute('data-pps')]; HA.appeler(u[2].split('.')[0], 'select_option', u[2], { option: o.getAttribute('data-v') }); return; }
        o = ev.target.closest('[data-ppg]');
        if (o) {
          u = t.blocs[+o.getAttribute('data-ppg')]; window.clearTimeout(minuteriePop);
          if (popVise) { HA.appeler('script', 'turn_on', u[2]); fermerPop(); }
          else { popVise = true; minuteriePop = window.setTimeout(function () { popVise = false; majPop(); }, 5000); majPop(); }
        }
        return;
      }
      if (ev.target.closest('#p-fermer')) { fermer(); return; }
      t = ouverte ? DEF[ouverte].onglets[onglet] : null;
      if (t && t.special === 'glycemie') {
        o = ev.target.closest('[data-glh]');
        if (o) { gly.heures = +o.getAttribute('data-glh'); dessinerGlycemie(t, true); return; }
        o = ev.target.closest('[data-glp]');
        if (o) { gly.periode = o.getAttribute('data-glp'); dessinerGlycemie(t, true); return; }
      }
      if (t && t.special === 'agenda') {
        o = ev.target.closest('[data-agf]');
        if (o) { agenda.filtre = o.getAttribute('data-agf'); if (el('ag-tl')) { el('ag-tl').scrollTop = 0; } dessinerAgenda(t); return; }
        o = ev.target.closest('[data-agt]');
        if (o) {
          id = o.getAttribute('data-agl');
          cocher(o, o.getAttribute('data-agt'), function (item) {
            HA.appeler('todo', 'update_item', id, { item: item, status: 'completed' });
            window.setTimeout(function () { chargerTaches(t, id); }, 1200);
          });
        }
        return;
      }
      if (t && t.special === 'media') {
        u = t.appareils[vedette]; e = HA.etat(u[2]);
        o = ev.target.closest('[data-mlp]');
        if (o) { HA.appeler('media_player', 'media_play_pause', t.appareils[+o.getAttribute('data-mlp')][2]); return; }
        o = ev.target.closest('[data-ml]');
        if (o) { vedette = +o.getAttribute('data-ml'); vedetteChoisie = true; majMedia(t); return; }
        o = ev.target.closest('[data-mta]');
        if (o) { o = o.getAttribute('data-mta').split(':'); u = t.appareils[+o[0]]; HA.appeler('remote', 'turn_on', u[3].telecommande, { activity: u[3].applis[+o[1]][1] }); return; }
        o = ev.target.closest('[data-ma]');
        if (o) { HA.appeler('remote', 'turn_on', u[3].telecommande, { activity: u[3].applis[+o.getAttribute('data-ma')][1] }); return; }
        o = ev.target.closest('[data-me]');
        if (o) { HA.appeler('media_player', 'select_source', u[2], { source: u[3].entrees[+o.getAttribute('data-me')][1] }); return; }
        o = ev.target.closest('[data-ms]');
        if (o) { HA.appeler('media_player', 'select_source', u[2], { source: o.getAttribute('data-ms') }); return; }
        o = ev.target.closest('[data-mv]');
        if (o) {
          c = o.getAttribute('data-mv'); id = e && e.attributes && typeof e.attributes.volume_level === 'number' ? Math.round(e.attributes.volume_level * 100) : null;
          if (voulu && voulu.id === u[2] && Date.now() < voulu.fin) { id = voulu.pct; }
          if (c === 'prec') { HA.appeler('media_player', 'media_previous_track', u[2]); }
          else if (c === 'suiv') { HA.appeler('media_player', 'media_next_track', u[2]); }
          else if (c === 'jouer') { HA.appeler('media_player', 'media_play_pause', u[2]); }
          else if (c === 'marche') {
            // Turning off takes two taps (5 seconds to confirm); turning on takes one tap.
            if (e && e.state !== 'off' && e.state !== 'standby' && !o.classList.contains('confirme')) {
              o.classList.add('confirme'); window.setTimeout(function () { o.classList.remove('confirme'); }, 5000); return;
            }
            o.classList.remove('confirme'); HA.appeler('media_player', 'toggle', u[2]);
          }
          else if (c === 'moins' || c === 'plus') { id = K.volumeApres(id, c === 'plus' ? 3 : -3); if (id !== null) { volumeMedia(t, id); } }
          else if (c === 'glisse') { b = o.getBoundingClientRect(); volumeMedia(t, (ev.clientX - b.left) / b.width * 100); }
        }
        return;
      }
      // Bottom bar: a mode takes two taps (the first targets, the second confirms, within 5 seconds); a switch toggles in one tap.
      o = ev.target.closest('[data-bm]');
      if (o) {
        u = DEF[ouverte].onglets[onglet].barre.filter(function (x) { return x[0] === 'mode'; })[0]; e = HA.etat(u[2]); t = o.getAttribute('data-bm');
        window.clearTimeout(minuterieMode); biVise = null; window.clearTimeout(minuterieBi);
        if (modeVise === t) { HA.appeler('input_select', 'select_option', u[2], { option: t }); modeVise = null; }
        else if (e && e.state === t) { modeVise = null; }
        else { modeVise = t; minuterieMode = window.setTimeout(function () { modeVise = null; maj(); }, 5000); }
        maj(); return;
      }
      if (modeVise) { modeVise = null; window.clearTimeout(minuterieMode); maj(); }
      o = ev.target.closest('[data-bi]');
      if (o) {
        n = +o.getAttribute('data-bi'); u = DEF[ouverte].onglets[onglet].barre[n]; window.clearTimeout(minuterieBi);
        if (u[3] === 'confirmer' && biVise !== n) { biVise = n; minuterieBi = window.setTimeout(function () { biVise = null; maj(); }, 5000); maj(); return; }
        biVise = null; HA.appeler('input_boolean', 'toggle', u[2]); maj(); return;
      }
      if (biVise !== null) { biVise = null; window.clearTimeout(minuterieBi); maj(); }
      if (b) { onglet = +b.getAttribute('data-onglet'); construire(); return; }
      // Weather page radar: a tap opens it large, another closes it.
      o = ev.target.closest('.tu.radar');
      if (o) { radarPlein = !radarPlein; maj(); return; }
      o = ev.target.closest('.jours .pc[data-j]');
      if (o) { apercuDuJour(+o.getAttribute('data-j')); return; }
      o = ev.target.closest('[data-vise]');
      if (o) {
        t = o.closest('.tu'); u = DEF[ouverte].onglets[onglet].tuiles[+t.getAttribute('data-i')];
        attente[u[2]] = o.getAttribute('data-vise'); maj();
        return;
      }
      o = ev.target.closest('[data-ok]');
      if (o) {
        t = o.closest('.tu'); u = DEF[ouverte].onglets[onglet].tuiles[+t.getAttribute('data-i')];
        if (attente[u[2]]) { HA.appeler(u[2].split('.')[0], 'select_option', u[2], { option: attente[u[2]] }); }
        return;
      }
      o = ev.target.closest('[data-opt]');
      if (o) {
        t = o.closest('.tu'); u = DEF[ouverte].onglets[onglet].tuiles[+t.getAttribute('data-i')]; c = o.getAttribute('data-opt');
        if (u[3] === 'alarme') {
          // Arming takes two taps (5 seconds to confirm). Disarming takes one tap.
          e = HA.etat(u[2]); window.clearTimeout(minuterieAlarme);
          if (e && e.state === c) { alarmeVise = null; maj(); return; }
          if (c !== 'Disarmed' && alarmeVise !== c) { alarmeVise = c; minuterieAlarme = window.setTimeout(function () { alarmeVise = null; maj(); }, 5000); maj(); return; }
          alarmeVise = null;
        }
        HA.appeler(u[2].split('.')[0], 'select_option', u[2], { option: c });
        if (u[3] === 'alarme') { maj(); }
        return;
      }
      o = ev.target.closest('[data-tache]');
      if (o) {
        u = DEF[ouverte].onglets[onglet];
        cocher(o, o.getAttribute('data-tache'), function (item) {
          HA.appeler('todo', 'update_item', u.todo, { item: item, status: 'completed' });
          window.setTimeout(function () { liste(u); }, 1200);
        });
      }
    });
  }

  return { popup: ouvrirPop, entites: entites, ouvrir: ouvrir, fermer: fermer, maj: maj, brancher: brancher, icone: iconeMeteo, ouverte: function () { return ouverte; } };
})();


// ===== home.js =====
// Tablet home screen: time, weather, house numbers, alerts, calendar, alarm, media player and lights.
(function () {
  'use strict';
  var C = window.TABLETTE, HA = window.HA, Scene = window.Scene, K = window.Commun, Pages = window.Pages;
  var el = K.el, texte = K.texte, fr = K.fr;
  var RAIL = [
    ['Lumières', 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z'],
    ['Chauffage', 'M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z'],
    ['Sécurité', 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z'],
    ['Média', 'M8 5v14l11-7-11-7z'],
    ['Ménage', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
    ['Météo', 'M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.3A4.5 4.5 0 0 1 17.5 18H7z'],
    ['Agenda', 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4']
  ];
  var PAUSE = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#0A1740"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>';
  var JOUE = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#0A1740"><path d="M8 5v14l11-7z"/></svg>';
  var MODES = { Disarmed: 'Désarmée', Home: 'Maison', Away: 'Absent', Night: 'Nuit' };
  var previsions = [], evenements = null, lecteur = null, prevu = false, minuterieAvis = null, signale = false, rebranchements = 0;
  var aConfirmer = null, minuterieMode = null;
  var appui = null, voulu = null, dernierEnvoi = 0;
  var horsLigne = false, HORS = 'Home Assistant ne répond pas. Nouvel essai aux 10 secondes.';

  // Signal readable from outside: Fully Kiosk reports the page URL to Home Assistant.
  // The URL becomes ./?r=<signal> without reloading the page (history.replaceState).
  function signal(mot) {
    if (window.location.hash) { return; }
    try { window.history.replaceState(null, '', './?r=' + encodeURIComponent(mot)); } catch (e) { /* nothing */ }
  }

  function avis(message, grave, reste) {
    var a = el('avis');
    a.textContent = message;
    a.className = 'abs' + (grave ? ' grave' : '');
    window.clearTimeout(minuterieAvis);
    // A short notice fades by itself. If Home Assistant is disconnected, the outage notice comes back in its place.
    if (!reste) { minuterieAvis = window.setTimeout(function () { if (horsLigne) { avis(HORS, true, true); } else { a.className = 'abs cache'; } }, 4000); }
  }

  function rail() {
    var h = '', i;
    for (i = 0; i < RAIL.length; i++) {
      h += '<button type="button" class="ri" data-page="' + RAIL[i][0] + '"><span class="ic c' + i + '"><svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="#0A1338" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + RAIL[i][1] + '"/></svg></span>' + RAIL[i][0] + '</button>';
    }
    el('rail').innerHTML = h;
  }

  function carre(id, absent) { el(id).className = 'carre verre' + (absent ? ' absent' : ''); }

  function chiffres() {
    var e = C.entites, v, w, lu, age, vieux;
    v = HA.nombre(e.maison); texte('maison', v === null ? '?' : fr(v, 1) + '°'); carre('k-maison', v === null);
    v = HA.nombre(e.humidite); texte('humidite', v === null ? 'indisponible' : fr(v, 0) + ' %');
    v = HA.nombre(e.puissance); carre('k-puissance', v === null);
    texte('puissance', v === null ? '?' : (v >= 1000 ? fr(v / 1000, 1) + ' kW' : fr(v, 0) + ' W'));
    // The hint, if it exists: the usual power at this hour, computed by Home Assistant.
    w = HA.nombre(e.puissanceHabitude);
    texte('puissance-d', v === null ? 'indisponible' : (w === null ? 'en ce moment' : "d'habitude " + (w >= 1000 ? fr(w / 1000, 1) + ' kW' : fr(w, 0) + ' W')));
    v = HA.nombre(e.cout); texte('cout', v === null ? '?' : fr(v, 2) + ' $'); carre('k-jour', v === null);
    // The hint, if it exists: yesterday's cost at the same hour, computed by Home Assistant. Otherwise, today's kWh.
    v = HA.nombre(e.kwh); w = HA.nombre(e.coutHier);
    texte('kwh', w !== null ? 'hier ' + fr(w, 2) + ' $' : (v === null ? 'indisponible' : fr(v, 1) + ' kWh'));
    v = HA.nombre(e.frigo); texte('frigo', v === null ? '?' : fr(v, 1) + '°'); carre('k-frigo', v === null);
    v = HA.nombre(e.congelateur1); w = HA.nombre(e.congelateur2);
    texte('congelateurs', (v === null ? '?' : fr(v, 0) + '°') + ' / ' + (w === null ? '?' : fr(w, 0) + '°'));
    v = HA.nombre(e.glycemie); texte('glycemie', v === null ? '?' : fr(v, 1)); carre('k-glycemie', v === null);
    // A reading older than 15 minutes is no longer live (same rule as the screensaver): dashed frame,
    // no colour, no arrow, and its age instead of the unit. Test: #essai=vieux
    lu = HA.valeur(e.glycemieLecture); lu = lu ? new Date(lu).getTime() : NaN;
    age = isNaN(lu) ? null : Math.round((Date.now() - lu) / 60000);
    if (/essai=vieux/.test(window.location.hash)) { age = 47; }
    vieux = v !== null && age !== null && age > 15;
    texte('gly-u', vieux ? 'il y a ' + (age < 90 ? age + ' min' : Math.round(age / 60) + ' h') : 'mmol/L');
    if (vieux) { el('k-glycemie').className += ' vieux'; }
    // Same thresholds as the screensaver: amber out of range, red when very low or very high.
    if (v !== null && !vieux) { el('k-glycemie').className += (v < C.seuils.tresBas || v >= C.seuils.tresHaut) ? ' urgent' : ((v < C.seuils.bas || v >= C.seuils.haut) ? ' attention' : ''); }
    // Trend arrow, as on the screensaver: flat, diagonal or straight, and two arrows when it moves fast.
    (function () {
      var f = v === null || vieux ? '' : K.fleche(HA.valeur(e.glycemieTendance)), g = el('gly-fl');
      if (g.getAttribute('data-f') !== f) { g.setAttribute('data-f', f); g.innerHTML = f; }
      g.setAttribute('class', f ? '' : 'cache');
    })();
  }

  // Animated weather icons, one per state Home Assistant gives for each hour.
  function icone(etat, nuit) {
    var J = '#FFC65C', N = '#DCE6FA', o;
    var soleil = '<g class="i-tourne"><circle cx="16" cy="16" r="5.5" fill="' + J + '"/><path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5l2.1 2.1M22.4 22.4l2.1 2.1M24.5 7.5l-2.1 2.1M9.6 22.4l-2.1 2.1" stroke="' + J + '" stroke-width="2" stroke-linecap="round"/></g>';
    var lune = '<path class="i-respire" d="M20.5 5.5a10 10 0 1 0 6 16.5A9 9 0 0 1 20.5 5.5z" fill="#F3E9C4"/>';
    var astre = nuit ? '<path class="i-respire" d="M22 3.5a6.5 6.5 0 1 0 5.5 9.5A6 6 0 0 1 22 3.5z" fill="#F3E9C4"/>'
      : '<g class="i-tourne"><circle cx="22" cy="10" r="4" fill="' + J + '"/><path d="M22 2.5v2M22 15.5v2M14.5 10h2M27.5 10h2M16.7 4.7l1.4 1.4M25.9 13.9l1.4 1.4M27.3 4.7l-1.4 1.4M18.1 13.9l-1.4 1.4" stroke="' + J + '" stroke-width="1.6" stroke-linecap="round"/></g>';
    var bas = '<path class="i-flotte" d="M9 25a5 5 0 0 1-.6-10 7 7 0 0 1 13.4-1.6A5.8 5.8 0 0 1 22.5 25H9z" fill="' + N + '"/>';
    var haut = '<path class="i-flotte" d="M9 20a5 5 0 0 1-.6-10 7 7 0 0 1 13.4-1.6A5.8 5.8 0 0 1 22.5 20H9z" fill="' + N + '"/>';
    function goutte(x, d, vite) { return '<path class="i-tombe d' + d + (vite ? ' vite' : '') + '" d="M' + x + ' 22v4" stroke="#7FB6FF" stroke-width="2.2" stroke-linecap="round"/>'; }
    function flocon(x, d) { return '<circle class="i-tombe lent d' + d + '" cx="' + x + '" cy="23.5" r="1.8" fill="#fff"/>'; }
    function grele(x, d) { return '<circle class="i-tombe vite d' + d + '" cx="' + x + '" cy="23.5" r="1.8" fill="#BFE0FF"/>'; }
    var eclair = '<path class="i-clignote" d="M17 18l-4.5 6.5h3.2l-1.2 5.5 5.5-7.5h-3.2l2.2-4.5z" fill="#FFD25B"/>';
    switch (etat) {
      case 'sunny': o = soleil; break;
      case 'clear-night': o = lune; break;
      case 'partlycloudy': o = astre + bas; break;
      case 'fog': o = '<path class="i-flotte" d="M6 11h20M9 16.5h17M6 22h18" stroke="' + N + '" stroke-width="2.4" stroke-linecap="round" fill="none"/>'; break;
      case 'rainy': o = haut + goutte(11, 1) + goutte(16, 2) + goutte(21, 3); break;
      case 'pouring': o = haut + goutte(10, 1, true) + goutte(14, 2, true) + goutte(18, 3, true) + goutte(22, 1, true); break;
      case 'snowy': o = haut + flocon(11, 1) + flocon(16, 2) + flocon(21, 3); break;
      case 'snowy-rainy': o = haut + goutte(11, 1) + flocon(16, 2) + goutte(21, 3); break;
      case 'hail': o = haut + grele(11, 1) + grele(16, 2) + grele(21, 3); break;
      case 'lightning': o = haut + eclair; break;
      case 'lightning-rainy': o = haut + eclair + goutte(9, 1) + goutte(23, 3); break;
      case 'windy': case 'windy-variant': o = '<path class="i-flotte" d="M5 12h13a3 3 0 1 0-3-3M5 18h19a3 3 0 1 1-3 3M5 24h9" stroke="' + N + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>'; break;
      default: o = bas;
    }
    return '<svg class="im" width="38" height="38" viewBox="0 0 32 32" aria-hidden="true">' + o + '</svg>';
  }

  // Is it night at that time? From the next sunrise and sunset.
  function nuitA(t) {
    var s = HA.etat(C.entites.soleil), a = s && s.attributes, lever, coucher, h;
    if (!a || !a.next_rising || !a.next_setting) { h = new Date(t).getHours(); return h < 7 || h >= 17; }
    lever = Date.parse(a.next_rising); coucher = Date.parse(a.next_setting);
    if (s.state === 'below_horizon') { return !(t >= lever && t < (coucher > lever ? coucher : lever + 9 * 3600000)); }
    return t >= coucher && t < (lever > coucher ? lever : coucher + 15 * 3600000);
  }

  // The Weather page draws its forecasts with the same small icons.
  window.TABLETTE_ICONE = icone; window.TABLETTE_NUIT = nuitA;

  function heures() {
    var h = '', i, d, maintenant = Date.now(), n = 0;
    // What is coming (0.79.0): a sentence prepared by Home Assistant, such as "Neige vers 19 h", ahead of the hours.
    var b = String(HA.valeur(C.entites.bientot) || '').split('|')[3] || '';
    if (b) { h = '<span class="bientot">' + K.propre(b) + '</span>'; }
    for (i = 0; i < previsions.length && n < (b ? 5 : 6); i++) {
      d = new Date(previsions[i].datetime);
      if (d.getTime() < maintenant || typeof previsions[i].temperature !== 'number') { continue; }
      h += '<span>' + icone(previsions[i].condition, nuitA(d.getTime())) + d.getHours() + ' h <b>' + fr(previsions[i].temperature, 0) + '°</b></span>';
      n++;
    }
    if (el('heures').getAttribute('data-h') !== h) { el('heures').setAttribute('data-h', h); el('heures').innerHTML = h; }
  }

  function panneauAlertes() {
    var h = '', i, k, v, lignes, carte;
    var propre = K.propre;
    for (i = 0; i < C.cartes.length; i++) {
      carte = C.cartes[i]; lignes = [];
      for (k = 0; k < carte.ids.length; k++) {
        v = HA.valeur(carte.ids[k]);
        if (v !== null && v !== 'off' && v !== 'Désactivé') { lignes = lignes.concat(String(v).split('\n').filter(function (l) { return l.trim() !== ''; })); }
      }
      if (!lignes.length) { continue; }
      // A card keeps at most 4 lines: beyond that, the first 3 and the count of the others (the stack no longer pushes everything else).
      if (lignes.length > 4) { lignes = lignes.slice(0, 3).concat(['et ' + (lignes.length - 3) + ' autres']); }
      h += '<div class="verre p carte ' + carte.sorte + '"><div class="t">' + propre(carte.titre) + '</div>' + lignes.map(function (l) { return '<div class="cl">' + propre(l.replace(/<[^>]+>/g, '')) + '</div>'; }).join('') + '</div>';
    }
    if (el('cartes').getAttribute('data-h') !== h) { el('cartes').setAttribute('data-h', h); el('cartes').innerHTML = h; }
  }

  function canadiens() {
    var e = C.entites, actif = HA.valeur(e.canadiensActif) === 'On';
    el('p-canadiens').className = 'verre p' + (actif ? '' : ' cache');
    K.defile(el('canadiens-score'), HA.valeur(e.canadiensTitre) || '');
    K.defile(el('canadiens-detail'), HA.valeur(e.canadiensDetail) || '');
  }

  // Away and Night ask for a second tap within 5 seconds: the button turns into "Confirmer?".
  function alarme() {
    var v = HA.valeur(C.entites.alarme), b = el('modes').children, i, m;
    for (i = 0; i < b.length; i++) {
      m = b[i].getAttribute('data-mode');
      b[i].className = 'm' + (m === aConfirmer ? ' confirme' : (m === v ? ' on' : ''));
      texte(b[i].id, m === aConfirmer ? 'Confirmer?' : MODES[m]);
    }
  }

  function musique() {
    var i, e, a;
    lecteur = null;
    for (i = 0; i < C.lecteurs.length; i++) { if (HA.valeur(C.lecteurs[i].id) === 'playing') { lecteur = C.lecteurs[i]; break; } }
    if (!lecteur) { for (i = 0; i < C.lecteurs.length; i++) { if (HA.valeur(C.lecteurs[i].id) === 'paused') { lecteur = C.lecteurs[i]; break; } } }
    el('lecteur').className = 'verre' + (lecteur ? '' : ' cache');
    if (!lecteur) { return; }
    e = HA.etat(lecteur.id); a = e.attributes || {};
    K.defile(el('lecteur-ou'), lecteur.nom + (a.media_artist ? ', ' + a.media_artist : ''));
    K.defile(el('lecteur-titre'), a.media_title || 'Lecture en cours');
    a = e.state === 'playing' ? PAUSE : JOUE;
    if (el('lecteur-jeu').innerHTML !== a) { el('lecteur-jeu').innerHTML = a; }
  }

  // Calendar: the next 7 days (4 lines at most), in order.
  function debut(t) { return t.length === 10 ? new Date(t + 'T00:00:00') : new Date(t); }
  function minuit(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function agenda() {
    var boite = el('venir'), i, ev, d, jours, quand, heure, ligne, b, s, auj = minuit(new Date()), vus = {}, n = 0, avant = '', jourAvant = null;
    if (evenements === null) { return; }
    boite.textContent = '';
    for (i = 0; i < evenements.length && n < 4; i++) {
      ev = evenements[i];
      if (K.cache(ev.cal)) { continue; }
      // A timed event that has already ended is no longer shown (without an end time: one hour after its start).
      if (ev.start.length > 10 && (ev.end ? debut(ev.end).getTime() : debut(ev.start).getTime() + 3600000) <= Date.now()) { continue; }
      d = debut(ev.start);
      jours = Math.max(0, Math.round((minuit(d) - auj) / 86400000));
      quand = jours === 0 ? "Aujourd'hui" : (jours === 1 ? 'Demain' : K.JOURS[d.getDay()]);
      heure = '';
      if (ev.start.length > 10 && d.getTime() > Date.now() - 3600000) {
        heure = d.getHours() + ' h' + (d.getMinutes() ? ' ' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes() : '');
        quand = (jours === 0 ? '' : (jours === 1 ? 'Demain ' : K.JOURS[d.getDay()].substring(0, 3) + '. ')) + heure;
      }
      if (vus[quand + ev.summary]) { continue; }
      vus[quand + ev.summary] = true;
      ligne = document.createElement('div'); ligne.className = 'ev';
      // The same day is written only once: following lines of that day keep only the time (or nothing, for an all day event).
      b = document.createElement('b'); b.textContent = quand === avant ? '' : (jours === jourAvant ? heure : quand); if (jours === 0) { b.className = 'auj'; }
      avant = quand; jourAvant = jours;
      s = document.createElement('span'); s.textContent = ev.summary;
      ligne.appendChild(b); ligne.appendChild(s); boite.appendChild(ligne);
      n++;
    }
    if (!n) { ligne = document.createElement('div'); ligne.className = 'ev'; ligne.textContent = "Rien à l'agenda d'ici 7 jours."; boite.appendChild(ligne); }
  }
  function chercherAgenda() {
    var a = new Date(), b = new Date(a.getTime() + 7 * 86400000);
    a = new Date(minuit(a));
    HA.appeler('calendar', 'get_events', C.calendriers, { start_date_time: a.toISOString(), end_date_time: b.toISOString() }, function (r) {
      var t = [], id, i, propre;
      if (!r) { return; }
      for (id in r) {
        if (C.calendriersCollectes.indexOf(id) >= 0) { continue; }
        for (i = 0; r[id].events && i < r[id].events.length; i++) {
          // Decorative symbols at the start and end of a title are removed.
          propre = String(r[id].events[i].summary || '').replace(/^[^0-9A-Za-zÀ-ÿ(]+|[^0-9A-Za-zÀ-ÿ).!?]+$/g, '');
          if (propre) { t.push({ start: r[id].events[i].start, end: r[id].events[i].end, summary: propre, cal: id }); }
        }
      }
      t.sort(function (x, y) { return debut(x.start) - debut(y.start); });
      evenements = t;
      agenda();
    });
  }

  // Lights: a tap turns on or off. Sliding the finger up or down sets the brightness, if the light allows it.
  // What gets controlled: the group if the lamp has one (the driveway), otherwise the light itself.
  function cible(i) { return C.lumieres[i].groupe || C.lumieres[i].id; }
  function variable(i) { return K.variable(cible(i)); }
  function pourcent(i) { return K.pourcent(cible(i)); }
  // Keeps the requested brightness on screen while the light catches up.
  function montrer() {
    // A tap waits for Home Assistant's confirmation: as soon as the light has followed, the real state takes over.
    if (voulu && voulu.tap && (pourcent(voulu.i) > 0) === voulu.on) { voulu = null; return; }
    if (voulu && (appui || Date.now() < voulu.fin)) {
      // A lamp in a group: all lamps of the group follow the finger, with a single percentage.
      C.lumieres.forEach(function (l, k) {
        if (k === voulu.i || (l.groupe && l.groupe === C.lumieres[voulu.i].groupe)) { Scene.lumiere(k, voulu.pct > 0, voulu.tap ? null : voulu.pct / 100); }
      });
      if (C.lumieres[voulu.i].groupe && !voulu.tap) { Scene.pourcentGroupe(C.lumieres.findIndex(function (l) { return l.groupe === C.lumieres[voulu.i].groupe; }), voulu.pct); }
    } else { voulu = null; }
  }
  // The bubble above the finger: the finger hides the window while adjusting.
  function bulle(ev, i, p) {
    var b = el('bulle'), r = el('s').getBoundingClientRect(), k = r.width / 1778;
    b.textContent = C.lumieres[i].nom + ' : ' + (p === 0 ? 'éteinte' : p + ' %');
    b.className = 'abs';
    b.style.left = Math.max(140, Math.min(1400, (ev.clientX - r.left) / k - 130)) + 'px';
    b.style.top = Math.max(20, (ev.clientY - r.top) / k - 170) + 'px';
  }
  function envoyer(i, p) {
    if (p <= 0) { HA.appeler('light', 'turn_off', cible(i)); } else { HA.appeler('light', 'turn_on', cible(i), { brightness_pct: p }); }
  }

  var congeVu = null, dernierDecor = 0, decorAFaire = true, repos = false, enAttente = false;
  // Scenery entities (sky, weather, house lights): the scenery is only recomputed if one of them changes,
  // and at least once a minute (the sun moves).
  var DECOR = {};
  Object.keys(C.entites).forEach(function (k) { DECOR[C.entites[k]] = 1; });
  C.lumieres.forEach(function (l) { DECOR[l.id] = 1; if (l.groupe) { DECOR[l.groupe] = 1; } });
  (C.arrosage || []).forEach(function (id) { DECOR[id] = 1; });
  function dessiner() {
    var ch, id;
    prevu = false;
    if (repos) { enAttente = true; return; }
    ch = HA.changees();
    if (!decorAFaire) { for (id in ch) { if (id === '*' || DECOR[id]) { decorAFaire = true; break; } } }
    if (decorAFaire || Date.now() - dernierDecor > 60000) { decorAFaire = false; dernierDecor = Date.now(); K.decor(); K.meteo(); }
    chiffres(); panneauAlertes(); canadiens(); alarme(); musique(); montrer();
    // An error in the open page must never block the rest of the home screen.
    try { Pages.maj(); } catch (erreur) { if (window.console) { window.console.error(erreur); } }
    // The day off switch changes: "Upcoming" is redrawn right away, with or without work.
    if (HA.valeur(C.entites.conge) !== congeVu) { congeVu = HA.valeur(C.entites.conge); agenda(); }
    var mot = HA.valeur(C.entites.mot);
    // The large animated weather icon, next to the house: the same as on the Weather page.
    var gros = el('gros-icone'), sorte;
    if (gros) {
      if (!gros.firstChild) { gros.innerHTML = Pages.icone(); }
      sorte = 'mi w-' + String(HA.valeur(C.entites.meteo) || 'cloudy').replace(/[^a-z-]/g, '') + (HA.valeur(C.entites.soleil) === 'below_horizon' ? ' de-nuit' : ' de-jour');
      if (gros.className !== sorte) { gros.className = sorte; }
    }
    texte('mot', mot ? mot.replace(/^[^0-9A-Za-zÀ-ÿ]+|[^0-9A-Za-zÀ-ÿ.!?]+$/g, '') : '');
    if (!signale && HA.compte() > 0) {
      signale = true;
      signal('ok-' + window.innerWidth + 'x' + window.innerHeight + '-e' + HA.compte());
      // For screenshot checks: #page=Lumières:2 opens the page on its third tab.
      // Smoothness measurement: #mesure (home) or #mesure=Météo:0 (a page). After 6 idle seconds, the page counts
      // its frames for 12 seconds, then puts the result in its URL (without reloading), which Fully Kiosk reports to Home Assistant:
      // ?r=fps-58-pire-41-fully-oui (average, worst second, Fully JavaScript interface present or not).
      if (window.location.hash.indexOf('#mesure') === 0) {
        if (window.location.hash.indexOf('=') > 0) { Pages.ouvrir(decodeURIComponent(window.location.hash.split('=')[1]).split(':')[0], +(window.location.hash.split(':')[1] || 0)); }
        window.setTimeout(function () {
          var n = 0, t0 = 0, sec = 0, nsec = 0, pire = 999;
          function tic(t) {
            if (!t0) { t0 = t; sec = t; }
            n++; nsec++;
            if (t - sec >= 1000) { pire = Math.min(pire, nsec); nsec = 0; sec = t; }
            if (t - t0 < 12000) { window.requestAnimationFrame(tic); return; }
            try { window.history.replaceState(null, '', './?r=' + encodeURIComponent('fps-' + Math.round(n / ((t - t0) / 1000)) + '-pire-' + pire + '-fully-' + (window.fully ? 'oui' : 'non'))); } catch (e) { /* nothing */ }
          }
          window.requestAnimationFrame(tic);
        }, 6000);
      }
      adresse();
    }
    // The numbers are in: the home screen fades in (before, "?" showed during loading).
    if (HA.compte() > 0) { pret(); }
  }
  function pret() { document.body.classList.remove('charge'); }
  // #page=Lumières:1 opens a page on a tab; it also works when only this part of the URL changes.
  function adresse() {
    var h = window.location.hash;
    if (h.indexOf('#page=') !== 0) { return; }
    Pages.ouvrir(decodeURIComponent(h.substring(6)).split(':')[0], +(h.split(':')[1] || 0));
    if (/:pop-/.test(h)) { Pages.popup(h.split(':pop-')[1]); }
  }
  window.addEventListener('hashchange', function () {
    if (!signale) { return; }
    adresse();
    // For screenshot checks: #essai=debranche shows the home screen as if Home Assistant no longer answered,
    // #essai=vieux shows the glucose as a 47 minute old reading. A URL without a test puts everything back.
    if (/essai=debranche/.test(window.location.hash)) { etat('debranche'); }
    else if (horsLigne && document.body.hasAttribute('data-essai')) { horsLigne = false; document.body.classList.remove('debranche'); el('avis').className = 'abs cache'; }
    document.body.toggleAttribute('data-essai', /essai=/.test(window.location.hash));
    chiffres();
  });
  function changement() { if (!prevu) { prevu = true; window.requestAnimationFrame(dessiner); } }
  // After a gesture on a light: the house is redrawn from Home Assistant, even if nothing changed there.
  function rafraichir() { decorAFaire = true; changement(); }
  // During the Fully screensaver, the home screen stays loaded behind it: it is put to rest (animations frozen, nothing
  // redraws). On return, everything is redrawn at once. Same thing if the page is hidden.
  function reposer(oui) {
    oui = !!oui;
    if (repos === oui) { return; }
    repos = oui;
    document.body.classList.toggle('repos', oui);
    if (window.Vivant && window.Vivant.pause) { window.Vivant.pause(oui); }
    if (!oui) { decorAFaire = true; enAttente = false; changement(); K.horloge(); }
  }
  window.TABLETTE_REPOS = reposer;
  if (window.fully && typeof window.fully.bind === 'function') {
    ['onScreensaverStart', 'screensaverStart'].forEach(function (n) { try { window.fully.bind(n, 'TABLETTE_REPOS(true);'); } catch (e) { /* nothing */ } });
    ['onScreensaverStop', 'screensaverStop'].forEach(function (n) { try { window.fully.bind(n, 'TABLETTE_REPOS(false);'); } catch (e) { /* nothing */ } });
  }
  document.addEventListener('visibilitychange', function () { reposer(document.hidden); });

  function etat(e) {
    var r = el('reglage');
    if (e === 'ok') {
      r.className = 'abs verre cache'; el('avis').className = 'abs cache';
      horsLigne = false; document.body.classList.remove('debranche');
      // Reconnected after an outage: tell Home Assistant again (through Fully), otherwise the URL would stay at "erreur-connexion".
      // The first connection is reported when the numbers arrive (ok-<size>-e<count>).
      if (signale) { rebranchements++; signal('ok-' + window.innerWidth + 'x' + window.innerHeight + '-rebranche-' + rebranchements); }
      HA.abonner({ type: 'weather/subscribe_forecast', entity_id: C.entites.meteo, forecast_type: 'hourly' }, function (ev) { previsions = ev.forecast || []; heures(); });
      chercherAgenda();
    } else if (e === 'jeton-manquant' || e === 'erreur-jeton') {
      r.className = 'abs verre'; pret();
      texte('message', e === 'erreur-jeton' ? 'Home Assistant refuse ce jeton. En entrer un nouveau.' : '');
      signal(e);
    } else if (e === 'debranche' || e === 'erreur-connexion' || e === 'erreur-adresse') {
      // What came from Home Assistant turns dashed: it is no longer read as live. Test: #essai=debranche
      horsLigne = true; document.body.classList.add('debranche');
      avis(HORS, true, true);
      if (e !== 'debranche') { signal(e); }
    }
  }

  // Touch input
  function lacher() { appui = null; el('bulle').className = 'abs cache'; }
  el('scene').addEventListener('pointerdown', function (ev) {
    var i = ev.target.getAttribute && ev.target.getAttribute('data-lumiere');
    if (i === null || i === undefined) { return; }
    // Two fingers or more (a hand wiping the screen): nothing turns on.
    if (appui) { appui.annule = true; return; }
    appui = { i: +i, x: ev.clientX, y: ev.clientY, t0: Date.now(), depart: pourcent(+i), glisse: false, doigt: ev.pointerId };
    try { el('scene').setPointerCapture(ev.pointerId); } catch (e) { /* nothing */ }
  });
  el('scene').addEventListener('pointermove', function (ev) {
    var p;
    if (!appui || ev.pointerId !== appui.doigt) { return; }
    if (!appui.glisse) {
      // A finger sliding sideways (leaning, wiping) cancels the press. A lamp without brightness does not slide: cancelled too.
      if (Math.abs(ev.clientX - appui.x) > 24) { appui.annule = true; return; }
      if (Math.abs(ev.clientY - appui.y) < 14) { return; }
      if (!variable(appui.i) || appui.annule) { appui.annule = true; return; }
      appui.glisse = true;
    }
    // About 260 screen pixels to go from 0 to 100 %: up raises it, down lowers it.
    p = Math.max(0, Math.min(100, Math.round(appui.depart + (appui.y - ev.clientY) / 2.6)));
    voulu = { i: appui.i, pct: p, fin: 0 };
    montrer(); bulle(ev, appui.i, p);
    if (Date.now() - dernierEnvoi > 350) { dernierEnvoi = Date.now(); envoyer(appui.i, p); }
  });
  el('scene').addEventListener('pointerup', function (ev) {
    var avant;
    if (!appui || ev.pointerId !== appui.doigt) { return; }
    if (appui.glisse && voulu) {
      envoyer(voulu.i, voulu.pct); voulu.fin = Date.now() + 2000;
      window.setTimeout(rafraichir, 2100);
    } else if (!appui.annule && Date.now() - appui.t0 < 700) {
      // A real tap: short and without sliding. A long press (leaning on the wall) does nothing.
      // The window responds to the finger right away, then Home Assistant confirms (without an answer in 2 seconds, it goes back as before).
      avant = HA.etat(cible(appui.i));
      if (!avant || avant.state === 'unavailable') { avis(C.lumieres[appui.i].nom + ' : indisponible.', true); }
      else {
        voulu = { i: appui.i, pct: pourcent(appui.i) > 0 ? 0 : 100, fin: Date.now() + 2000, tap: true, on: !(pourcent(appui.i) > 0) };
        montrer(); window.setTimeout(rafraichir, 2100);
        HA.appeler('light', 'toggle', cible(appui.i));
      }
    }
    lacher();
  });
  el('scene').addEventListener('pointercancel', lacher);
  el('scene').addEventListener('contextmenu', function (ev) { ev.preventDefault(); });

  el('modes').addEventListener('click', function (ev) {
    var m = ev.target.getAttribute('data-mode');
    if (!m || m === HA.valeur(C.entites.alarme)) { return; }
    window.clearTimeout(minuterieMode);
    if (m !== 'Disarmed' && aConfirmer !== m) {
      aConfirmer = m;
      minuterieMode = window.setTimeout(function () { aConfirmer = null; alarme(); }, 5000);
    } else {
      aConfirmer = null;
      HA.appeler('input_select', 'select_option', C.entites.alarme, { option: m });
    }
    alarme();
  });
  el('lecteur').addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-lecteur]') : null;
    if (b && lecteur) { HA.appeler('media_player', b.getAttribute('data-lecteur'), lecteur.id); }
  });
  // Touching the home weather (temperature, hourly forecast, word of the day) opens the Weather page.
  ['meteo', 'heures', 'mot', 'gros-temps'].forEach(function (id) {
    el(id).addEventListener('click', function () { Pages.ouvrir('Météo', 0); });
  });
  // Touching the weather alert banner (top) or the Weather card opens the full alert.
  el('s').addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('.v-avis')) { K.popupAvis(); } });
  el('cartes').addEventListener('click', function (ev) { if (ev.target.closest('.carte.alerte-meteo')) { K.popupAvis(); } });
  // Touching "Upcoming" opens the Calendar page (7 days and tasks).
  el('p-venir').addEventListener('click', function () { Pages.ouvrir('Agenda', 0); });
  // The Glucose square opens the Glucose page, which has no button in the left column.
  el('k-glycemie').addEventListener('click', function () { Pages.ouvrir('Glycémie', 0); });

  el('rail').addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('[data-page]') : null;
    if (!b) { return; }
    if (Pages.ouverte() === b.getAttribute('data-page')) { Pages.fermer(); return; }
    if (!Pages.ouvrir(b.getAttribute('data-page'))) { Pages.fermer(); avis('La page ' + b.getAttribute('data-page') + " s'en vient."); }
  });
  el('connexion-ha').addEventListener('click', function () { HA.connecter(); });
  el('reglage').addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (HA.nouveauJeton(el('jeton').value.trim())) { el('jeton').value = ''; } else { texte('message', 'Ce jeton est trop court ou le navigateur refuse de le garder.'); }
  });
  window.onerror = function (message, source, ligne) { signal('erreur-js-' + String(source || '').split('/').pop() + '-' + ligne); };

  rail();
  Pages.brancher();
  Scene.construire(el('scene'), C.lumieres);
  K.echelle();
  window.addEventListener('resize', K.echelle);
  K.chaqueMinute(function () { K.horloge(); heures(); });
  // Every minute, Upcoming removes what just ended, and the age of the glucose reading is refreshed
  // (without news from Home Assistant, nothing else redraws the numbers).
  window.setInterval(function () { agenda(); if (!repos) { chiffres(); } }, 60000);
  window.setInterval(function () { chercherAgenda(); }, 900000);
  // If Home Assistant is slow, the home screen still appears after 15 seconds.
  window.setTimeout(pret, 15000);
  // A command refused by Home Assistant, or not sent because the link is down: a short notice.
  function refus(texteAvis) { avis(texteAvis, true); }
  HA.demarrer({ entites: K.identifiants(), surEtat: etat, surChangement: changement, surRefus: refus });
})();


// ===== voice.js =====
// Voice assistant: microphone button in the left column, wake word, and the conversation window.
// The tablet only sends sound: Home Assistant does everything else through its Assist pipeline (wake word with
// openWakeWord, speech to text, the conversation agent, text to speech). The pipeline id comes from local.js (C.voix).
// Needs a secure page (HTTPS) for the microphone, and Fully Kiosk's "Enable Microphone Access".
// States: 'repos' (nothing), 'eveil' (sound streams to the wake word stage), 'ecoute' (a sentence is being heard),
// 'reflexion' (Home Assistant is answering), 'parle' (the answer plays), 'attente' (the window is open and the tablet waits
// for a voice before sending anything: speech to text invents words out of silence, so silence is never sent),
// 'enreg' (hidden recording mode, wake word paused).
window.Voix = (function () {
  'use strict';
  var C = window.TABLETTE, HA = window.HA, K = window.Commun;
  var MICRO = 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6';
  var etat = 'repos', tour = 0, gestion = null, lienRun = 0, conversation = null, suite = false, reponduTour = 0;
  var micro = null, ctx = null, noeud = null, demarrage = null, son = null, fermeture = null, lignes = [];
  var bouton = null, fenetre = null;
  // Voice detection on the tablet (only to know when to start sending): noise floor and level, in 16-bit units.
  var bruit = 60, fort = 0, avant = [], phrase = [], local = false, rejouer = null, finAttente = null, relances = 0, rates = 0, lent = null, enCours = null, dit = '', finVoix = null, finGuet = null;
  var SEUIL_MIN = (C.voix && C.voix.seuil) || 140;
  // The page decides when the sentence is over (Home Assistant's own detector cut sentences after the first word):
  // it ends after FIN_CALME ms of quiet once a voice was heard, or when no voice came, or after MAX_PHRASE ms.
  var FIN_CALME = (C.voix && C.voix.calme) || 1600, SANS_VOIX = 6000, MAX_PHRASE = 15000;
  var attenteDepuis = 0, ecouteDepuis = 0, voixVue = false, calme = 0, dernierRms = 0, presque = 0;
  var journal = [];
  var pretLien = 0, pretDemande = 0;

  function actif() { return !!(C.voix && C.voix.pipeline); }
  function veutEveil() { return actif() && HA.valeur(C.entites.ecouteEveil) === 'on'; }
  function base() { return String(C.ha).replace(/^ws/, 'http').replace(/\/api\/websocket$/, ''); }

  // ===== Microphone =====
  function ouvrirMicro() {
    if (noeud) { return Promise.resolve(); }
    if (demarrage) { return demarrage; }
    if (!navigator.mediaDevices || !window.AudioWorkletNode) { return Promise.reject(new Error('micro-absent')); }
    demarrage = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: true, channelCount: 1 } })
      .then(function (flux) {
        micro = flux;
        ctx = ctx || new window.AudioContext();
        return ctx.audioWorklet.addModule('voice-worklet.js?v=' + C.version).then(function () {
          var src = ctx.createMediaStreamSource(flux);
          noeud = new window.AudioWorkletNode(ctx, 'micro-pcm', { processorOptions: { gain: Number(C.voix.gain) || 4 } });
          noeud.port.onmessage = function (m) { morceau(m.data); };
          src.connect(noeud);
          return ctx.resume();
        });
      })
      .then(function () { demarrage = null; }, function (e) { demarrage = null; fermerMicro(); throw e; });
    return demarrage;
  }
  function fermerMicro() {
    if (noeud) { try { noeud.port.onmessage = null; noeud.disconnect(); } catch (e) { /* nothing */ } noeud = null; }
    if (micro) { micro.getTracks().forEach(function (t) { t.stop(); }); micro = null; }
  }
  // One 80 ms chunk of 16 kHz PCM: prefixed with the handler id Home Assistant gave for this run.
  function morceau(pcm) {
    var parle = niveau(pcm);
    if (etat === 'enreg') { morceauEnreg(pcm); return; }
    if (etat === 'attente') {
      // The chime of bip() is still in the room for a moment: it is not a voice.
      if (Date.now() - attenteDepuis < 700) { avant = []; fort = 0; return; }
      avant.push(pcm); if (avant.length > 12) { avant.shift(); }
      if (parle) { window.clearTimeout(finAttente); lancer('stt'); }
      return;
    }
    // A sentence run is starting: keep the sound until Home Assistant gives its handler id, then send it all.
    if (etat === 'ecoute' && gestion === null) { avant.push(pcm); if (avant.length > 40) { avant.shift(); } return; }
    if (gestion === null || (etat !== 'eveil' && etat !== 'ecoute')) { return; }
    if (avant.length) { avant.forEach(envoyerSon); avant = []; }
    envoyerSon(pcm);
    if (etat === 'ecoute') { surveiller(parle); }
  }
  function debutEcoute() { phrase = []; ecouteDepuis = Date.now(); voixVue = false; calme = 0; presque = 0; journal = [Math.round(bruit)]; }
  // Within a sentence: a voice, then a pause long enough, means it is over. The first 400 ms are ignored after the
  // wake word (its end is still in the sound).
  function surveiller(parle) {
    var t = Date.now() - ecouteDepuis;
    if (!ecouteDepuis || t < 400) { return; }
    // Lower thresholds than the start of a sentence: a far voice is only a little above the room noise.
    presque = dernierRms > Math.max(bruit * 2.2, 90) ? presque + 1 : 0;
    if (parle || presque >= 2) { voixVue = true; calme = 0; } else if (dernierRms < Math.max(bruit * 1.8, 80)) { calme += 80; }
    if (journal.length < 400) { journal.push(Math.round(dernierRms)); }
    if ((voixVue && calme >= FIN_CALME) || (!voixVue && t >= SANS_VOIX) || t >= MAX_PHRASE) {
      journal.push(voixVue ? 'fin-calme' : (t >= MAX_PHRASE ? 'fin-max' : 'fin-sans-voix'), t); ecouteDepuis = 0; finSon(); etat = 'reflexion'; statut('Je réfléchis…'); patience(tour); dessiner();
    }
  }
  function envoyerSon(pcm) {
    var t = new Uint8Array(pcm.byteLength + 1);
    t[0] = gestion; t.set(new Uint8Array(pcm), 1);
    HA.binaire(t.buffer);
    // Keep the sentence: if the local recognizer does not know it, the same sound goes to Google.
    if (etat === 'ecoute' && phrase.length < 400) { phrase.push(pcm); }
  }
  // Level of a chunk against the noise floor of the room. True after two loud chunks in a row (160 ms).
  function niveau(pcm) {
    var a = new Int16Array(pcm), s = 0, i, n = 0, rms;
    for (i = 0; i < a.length; i += 4) { s += a[i] * a[i]; n++; }
    rms = Math.sqrt(s / n); dernierRms = rms;
    if (rms < bruit * 2.5) { bruit = bruit * 0.97 + rms * 0.03; } else { bruit *= 1.0005; }
    fort = rms > Math.max(bruit * 4, SEUIL_MIN) ? fort + 1 : 0;
    return fort >= 2;
  }
  // The window is open: wait for a voice (up to ms), then hear the sentence. Nothing heard: the conversation ends.
  function attendreVoix(ms) {
    tour++; finSon(); etat = 'attente'; avant = []; fort = 0; attenteDepuis = Date.now();
    statut("Je t'écoute…"); dessiner();
    window.clearTimeout(finAttente);
    finAttente = window.setTimeout(function () {
      if (etat !== 'attente') { return; }
      etat = 'repos'; conversation = null;
      statut(lignes.length ? '' : "Je n'ai rien entendu.");
      fermerPlusTard(3000);
      dessiner();
    }, ms);
  }
  // A lone handler byte tells Home Assistant the sound is over.
  function finSon() {
    if (gestion === null) { return; }
    HA.binaire(new Uint8Array([gestion]).buffer);
    gestion = null;
  }

  // A soft three-note chime (0.71.2): the tablet heard the wake word (or the button) and is listening.
  // Each note is a sine with a quiet octave above it (a small bell), a quick attack and a soft decay; all is quiet
  // after about 0.65 s.
  function bip() {
    if (!ctx) { return; }
    var t = ctx.currentTime;
    [[784, 0], [988, 0.09], [1175, 0.18]].forEach(function (n) {
      [[n[0], 0.16], [n[0] * 2, 0.035]].forEach(function (p) {
        var o = ctx.createOscillator(), g = ctx.createGain(), d = t + n[1];
        o.type = 'sine'; o.frequency.value = p[0]; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.0001, d);
        g.gain.exponentialRampToValueAtTime(p[1], d + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, d + 0.45);
        o.start(d); o.stop(d + 0.47);
      });
    });
  }

  // Greeting at the wake word (0.77.0): instead of the chime, Lexie says a sentence (voix.salut in
  // local.js), made once by the text to speech engine of Home Assistant, which keeps it in its cache. The wake word run
  // is dropped (its events are ignored) and the tablet starts hearing the sentence only once the greeting is over, so it
  // does not hear itself. If the sentence cannot be had or played within 4 seconds, the chime plays as before.
  // Since 0.77.2 the sentence run starts right away (as before 0.77.0): waiting for a voice louder than the room missed
  // the voice when music played near the tablet.
  // A greeting that starts then freezes is dropped after 4 seconds without progress (0.78.0).
  function saluer() {
    var s = C.voix.salut, n, fait = false, id, garde;
    tour++; n = tour; finSon(); gestion = null;
    etat = 'salut'; ouvrirFenetre(); statut(''); dessiner();
    function ecouter(chime) {
      if (fait || n !== tour) { return; }
      fait = true; window.clearTimeout(garde); arreterSon();
      if (chime) { bip(); }
      statut("J'écoute…");
      lancer('stt');
    }
    if (!s || !s.texte) { ecouter(true); return; }
    garde = window.setTimeout(function () { ecouter(true); }, 4000);
    id = 'media-source://tts/' + s.tts + '?message=' + encodeURIComponent(s.texte) + '&language=' + encodeURIComponent(s.langue) +
      (s.voix ? '&voice=' + encodeURIComponent(s.voix) : '');
    if (!HA.demander({ type: 'media_source/resolve_media', media_content_id: id }, function (r) {
      var m = r && r.url && /\/api\/tts_proxy\/([A-Za-z0-9_-]+\.(?:mp3|wav|flac|ogg))(?:\?|$)/.exec(r.url);
      if (fait || n !== tour) { return; }
      if (!m) { ecouter(true); return; }
      son = new window.Audio('/tts?f=' + encodeURIComponent(m[1]));
      // Quieter than the answers (0.77.1): at full volume the sentence made the tablet speaker crackle.
      son.volume = s.volume > 0 && s.volume <= 1 ? s.volume : 0.6;
      son.onplaying = function () { window.clearTimeout(garde); };
      finGuet = K.surveillerSon(son, 6, 4, function () { ecouter(false); });
      son.onended = function () { ecouter(false); };
      son.onerror = function () { ecouter(true); };
      son.play().catch(function () { if (son) { son.onended = son.onerror = null; son = null; } ecouter(true); });
    })) { ecouter(true); }
  }

  // ===== Assist pipeline =====
  // stage: 'wake_word' (waits for the wake word, then hears the sentence) or 'stt' (hears a sentence right away).
  function lancer(stage) {
    var n = ++tour, o;
    finSon();
    gestion = null; lienRun = HA.lien(); reponduTour = 0;
    // The wake word stage stops after input.timeout seconds (3 by default): one hour here, then it starts again.
    // The run stops after the answer text: the pipeline's own audio is a stream that Android's player cannot read,
    // so the page asks Home Assistant for a plain audio file of the answer (parler) and Fully plays it.
    // Speech-to-Phrase (local, instant) first when local.js names its pipeline; Google only if it does not know the sentence.
    local = !!C.voix.pipelineLocal;
    o = { type: 'assist_pipeline/run', start_stage: stage, end_stage: 'intent', pipeline: C.voix.pipelineLocal || C.voix.pipeline,
      input: { sample_rate: 16000, timeout: 3600, no_vad: true }, timeout: stage === 'wake_word' ? 3700 : 60 };
    if (stage === 'wake_word') { avant = []; }
    if (stage !== 'wake_word' && conversation) { o.conversation_id = conversation; }
    etat = stage === 'wake_word' ? 'eveil' : 'ecoute';
    if (etat === 'ecoute') { debutEcoute(); }
    if (!HA.executer(o, function (r, msg) { if (n === tour && msg && !msg.success) { erreur(n, 'refus'); } }, function (ev) { evenement(n, ev); })) {
      etat = 'repos'; tour++;
      if (stage !== 'wake_word') { statut('Home Assistant ne répond pas.'); fermerPlusTard(4000); }
    }
    dessiner();
  }

  function evenement(n, ev) {
    if (n !== tour || !ev) { return; }
    var d = ev.data || {}, r, t;
    switch (ev.type) {
      case 'run-start':
        gestion = d.runner_data ? d.runner_data.stt_binary_handler_id : null;
        if (etat === 'ecoute') { statut("J'écoute…"); }
        if (rejouer && gestion !== null) { r = rejouer; rejouer = null; r.forEach(envoyerSon); finSon(); }
        aParler = []; finTexte = false; ditJusqua = 0; joue = false;
        break;
      case 'wake_word-end':
        if (!d.wake_word_output || !d.wake_word_output.wake_word_id) { break; }
        if (window.fully && window.fully.stopScreensaver) { try { window.fully.stopScreensaver(); } catch (e) { /* nothing */ } }
        conversation = null; lignes = []; relances = 0;
        saluer();
        break;
      case 'stt-vad-end':
        finSon(); etat = 'reflexion'; statut('Je réfléchis…'); patience(n);
        break;
      case 'stt-end':
        finSon(); etat = 'reflexion';
        t = d.stt_output && d.stt_output.text ? String(d.stt_output.text).trim() : '';
        if (t) { ligne('moi', t); statut('Je réfléchis…'); dernier = t; occupe = 0; }
        patience(n);
        break;
      case 'intent-progress':
        // The answer arrives in pieces: show it as it comes.
        t = d.chat_log_delta && d.chat_log_delta.content;
        if (t) {
          if (!enCours) { enCours = ['elle', '']; lignes.push(enCours); ouvrirFenetre(); }
          enCours[1] += t; redessinerLignes();
          // Complete sentences go to the voice right away (20 letters at least, so a short « Oui. » waits).
          t = /^[\s\S]*[.!?\u2026](?=\s)/.exec(enCours[1].slice(ditJusqua));
          if (t && t[0].trim().length >= 20) { ditJusqua += t[0].length; direMorceau(t[0], n); }
        }
        break;
      case 'intent-end':
        r = d.intent_output || {};
        if (r.conversation_id) { conversation = r.conversation_id; }
        suite = !!r.continue_conversation;
        t = r.response && r.response.speech && r.response.speech.plain ? r.response.speech.plain.speech : '';
        // Google's model is sometimes overloaded (error 503): the agent then answers with Google's raw English
        // error. Hide it and ask again with the same sentence (twice at most), then say it plainly in French.
        if (r.response && r.response.response_type === 'error' && SURCHARGE.test(t)) {
          if (enCours) { lignes.splice(lignes.indexOf(enCours), 1); enCours = null; redessinerLignes(); }
          window.clearTimeout(lent);
          if (dernier && occupe < 2) { occupe++; reessayer(dernier, occupe); break; }
          t = 'Google est débordé en ce moment. Réessaie dans une minute.';
        }
        if (enCours) { if (t) { enCours[1] = t; } redessinerLignes(); } else if (t) { ligne('elle', t); }
        if (t || enCours) { reponduTour = n; }
        dit = t || (enCours ? enCours[1] : '');
        enCours = null; window.clearTimeout(lent);
        statut('');
        finTexte = true;
        if (dit.length > ditJusqua && dit.slice(ditJusqua).trim()) { direMorceau(dit.slice(ditJusqua), n); }
        else if (ditJusqua && !joue && !aParler.length) { finTour(n); }
        break;
      case 'error':
        erreur(n, d.code || '', d.message || '');
        break;
      case 'run-end':
        if (etat === 'eveil') { etat = 'repos'; window.setTimeout(verifier, 500); }
        else if (etat !== 'parle') { finTour(n); }
        break;
    }
    dessiner();
  }

  // The local recognizer only knows the commands of the house: anything else (a question, a name it does not know)
  // comes back without text. Send the same recorded sentence to the Google pipeline, in the same conversation.
  function versGoogle() {
    var n = ++tour, o = { type: 'assist_pipeline/run', start_stage: 'stt', end_stage: 'intent', pipeline: C.voix.pipeline,
      input: { sample_rate: 16000, no_vad: true }, timeout: 60 };
    local = false; rejouer = phrase; phrase = []; gestion = null;
    if (conversation) { o.conversation_id = conversation; }
    etat = 'reflexion'; statut('Je réfléchis…'); patience(n);
    if (!HA.executer(o, function (r, msg) { if (n === tour && msg && !msg.success) { erreur(n, 'refus'); } }, function (ev) { evenement(n, ev); })) {
      rejouer = null; erreur(n, 'refus');
    }
    dessiner();
  }

  // Same sentence again, after a short pause, in the same conversation (Google overloaded).
  var SURCHARGE = /\b503\b|UNAVAILABLE|high demand|overloaded|problem getting a response/i, dernier = '', occupe = 0;
  function reessayer(texte, essai) {
    var n = ++tour;
    etat = 'reflexion'; statut((C.voix.nom || 'Lexie') + ' est occupée, je réessaie…');
    window.setTimeout(function () {
      if (n !== tour) { return; }
      var o = { type: 'assist_pipeline/run', start_stage: 'intent', end_stage: 'intent', pipeline: C.voix.pipeline, input: { text: texte } };
      if (conversation) { o.conversation_id = conversation; }
      patience(n);
      if (!HA.executer(o, function (r, msg) { if (n === tour && msg && !msg.success) { erreur(n, 'refus'); } }, function (ev) { evenement(n, ev); })) {
        erreur(n, 'refus');
      }
    }, 1500 * essai);
    dessiner();
  }

  // A slow answer: say so instead of leaving "Je réfléchis…" alone on screen.
  function patience(n) {
    window.clearTimeout(lent);
    lent = window.setTimeout(function () {
      if (n !== tour || etat !== 'reflexion') { return; }
      statut('Ça prend plus de temps que d\'habitude…');
      // Gemini sometimes hangs for minutes when it is overloaded: give up after 20 s in all.
      lent = window.setTimeout(function () { if (n === tour && etat === 'reflexion') { erreur(n, 'trop-lent'); } }, 12000);
    }, 8000);
  }

  function erreur(n, code) {
    if (n !== tour) { return; }
    window.clearTimeout(lent); enCours = null;
    finSon();
    if (etat === 'eveil') { etat = 'repos'; window.setTimeout(verifier, code === 'wake-word-timeout' ? 200 : 3000); dessiner(); return; }
    if (code === 'stt-no-text-recognized' && local && phrase.length > 3) { versGoogle(); return; }
    // Google sometimes gives back no text for a real sentence: while the window is open, ask once more
    // (twice in a row at most) instead of ending the conversation.
    if ((code === 'stt-no-text-recognized' || code === 'stt-stream-failed') && fenetre && rates < 2) {
      rates++; relances++; suite = false;
      bip(); attendreVoix(8000);
      statut("Je n'ai pas bien compris. Peux-tu répéter?");
      return;
    }
    rates = 0;
    // Nothing heard during a conversation: it ends quietly.
    if (code === 'stt-no-text-recognized' || code === 'stt-stream-failed' || code === 'wake-word-timeout') {
      statut(lignes.length ? '' : "Je n'ai rien entendu.");
    } else if (code === 'trop-lent') {
      statut('Google ne répond pas en ce moment. Réessaie dans une minute.');
    } else if (code === 'timeout') {
      statut('Home Assistant a mis trop de temps à répondre. Réessaie.');
    } else {
      statut("Oups, l'assistant n'a pas pu répondre.");
    }
    tour++; etat = 'repos'; suite = false; conversation = null;
    fermerPlusTard(lignes.length ? 8000 : 4000);
    dessiner();
  }

  // A plain audio file of the answer, from the text to speech engine of local.js (voix.tts, voix.langue, voix.voix).
  // Piper reads symbols badly: say times, degrees and signs the way people say them. The window keeps the written text.
  function aDire(t) {
    return String(t)
      .replace(/(\d{1,2})\s*(?:h|:)\s*00\b/g, '$1 heures')
      .replace(/(\d{1,2})\s*(?:h|:)\s*(\d{2})\b/g, '$1 heures $2')
      .replace(/\b(\d{1,2})\s*h\b/g, '$1 heures')
      .replace(/(^|[\s(])[-\u2212](\d)/g, '$1moins $2')
      .replace(/\s*°\s*C\b/g, ' degrés').replace(/\s*°/g, ' degrés')
      .replace(/\s*%/g, ' pour cent')
      .replace(/\bkm\/h\b/g, 'kilomètres à l\'heure').replace(/\bmm\b/g, 'millimètres').replace(/\bcm\b/g, 'centimètres')
      .replace(/(\d),(\d)/g, '$1 virgule $2').replace(/\b0(\d) heure/g, '$1 heure')
      .replace(/\b1 heures\b/g, '1 heure').replace(/\b1 degrés\b/g, '1 degré');
  }
  // The answer is spoken in pieces (0.74.0): each complete sentence is turned into sound as soon as it arrives, and
  // the pieces play one after the other. The next piece is prepared while the current one plays.
  var aParler = [], finTexte = false, ditJusqua = 0, joue = false;
  function direMorceau(texte, n) {
    var v = C.voix, m = { url: null, pret: false }, id = 'media-source://tts/' + (v.tts || 'tts.google_ai_tts') + '?message=' +
      encodeURIComponent(aDire(texte.trim())) + '&language=' + encodeURIComponent(v.langue || 'fr-FR') +
      (v.voix ? '&voice=' + encodeURIComponent(v.voix) : '');
    m.longueur = texte.length;
    aParler.push(m); etat = 'parle';
    // No address from Home Assistant after 15 seconds: this piece is skipped (its text stays on screen).
    window.setTimeout(function () { if (!m.pret) { m.pret = true; if (n === tour && !joue) { morceauSuivant(n); } } }, 15000);
    if (!HA.demander({ type: 'media_source/resolve_media', media_content_id: id }, function (r) {
      if (m.pret) { return; }
      m.pret = true;
      if (r && r.url) { m.url = /^https?:/.test(r.url) ? r.url : base() + r.url; }
      if (n === tour && !joue) { morceauSuivant(n); }
    })) { m.pret = true; if (!joue) { morceauSuivant(n); } }
  }
  function morceauSuivant(n) {
    if (n !== tour) { return; }
    if (!aParler.length) { joue = false; if (finTexte) { finTour(n); } return; }
    if (!aParler[0].pret) { joue = false; return; }
    var m = aParler.shift();
    if (!m.url) { morceauSuivant(n); return; }
    joue = true; etat = 'parle'; finMorceau = m.longueur;
    jouer(m.url, n);
  }
  var finMorceau = 0;

  // The answer comes from Home Assistant in plain http, in pieces without a length: the HTTPS page cannot play it
  // (mixed content) and the Android player of Fully Kiosk does not read it. The tablet server relays the whole file
  // (/tts, same origin, with its length), so the page plays it itself and knows when it ends. If the relay fails,
  // Fully Kiosk tries the original address, with the length estimated from the text. A sound that freezes on the way
  // must not hold the conversation (0.78.0): started, the next piece plays; never started, Fully Kiosk tries.
  function jouer(url, n) {
    var m = /\/api\/tts_proxy\/([A-Za-z0-9_-]+\.(?:mp3|wav|flac|ogg))(?:\?|$)/.exec(url);
    etat = 'parle';
    arreterSon();
    if (!m) { jouerFully(url, n); return; }
    son = new window.Audio('/tts?f=' + encodeURIComponent(m[1]));
    son.onended = function () { arreterSon(); if (n === tour) { morceauSuivant(n); } };
    son.onerror = function () { arreterSon(); if (n === tour) { jouerFully(url, n); } };
    son.play().catch(function () { if (son && n === tour) { arreterSon(); jouerFully(url, n); } });
    if (son) {
      finGuet = K.surveillerSon(son, 15, 5, function (parti) {
        arreterSon();
        if (n !== tour) { return; }
        if (parti) { morceauSuivant(n); } else { jouerFully(url, n); }
      });
    }
  }
  function jouerFully(url, n) {
    if (window.fully && typeof window.fully.playSound === 'function') {
      try {
        window.fully.playSound(url, false);
        finVoix = window.setTimeout(function () { finVoix = null; if (n === tour) { morceauSuivant(n); } }, 1500 + Math.max(1500, finMorceau * 85));
        return;
      } catch (e) { /* nothing more to try */ }
    }
    morceauSuivant(n);
  }
  function arreterSon() {
    if (finGuet) { finGuet(); finGuet = null; }
    if (finVoix) { window.clearTimeout(finVoix); finVoix = null; try { window.fully.stopSound(); } catch (e) { /* nothing */ } }
    if (son) { son.onended = son.onerror = null; try { son.pause(); } catch (e) { /* nothing */ } son = null; } }

  // After the answer, the conversation goes on without the wake word: once the spoken answer is over (and a short
  // pause, so the end of the voice in the room is not heard as a new sentence), the tablet listens again for 8 seconds,
  // with no limit on the number of turns (0.76.1).
  // No voice: the window closes and listening for the wake word starts again.
  function finTour(n) {
    if (n !== tour) { return; }
    window.clearTimeout(lent); enCours = null;
    if (reponduTour !== n) { statut("Pas de réponse cette fois. Réessaie."); }
    if (fenetre && reponduTour === n) {
      suite = false; relances++; rates = 0; statut('');
      window.setTimeout(function () { if (n === tour && fenetre) { bip(); attendreVoix(8000); } }, 500);
      return;
    }
    tour++; etat = 'repos'; suite = false;
    fermerPlusTard(10000);
    dessiner();
    window.setTimeout(verifier, 300);
  }

  // Ends everything now (Close button, or the switch turned off).
  function arreter() {
    window.clearTimeout(finAttente); window.clearTimeout(lent); enCours = null;
    tour++; finSon(); arreterSon(); etat = 'repos'; suite = false; conversation = null;
    fermerFenetre(); dessiner();
  }

  // Home Assistant holds its own start-up until a running wake word run ends (five minutes at most). So the wake word
  // only starts once Home Assistant says it is fully started: asked once per link, then every 2 seconds until it is.
  function haPret(l) {
    if (pretLien === l) { return true; }
    if (Date.now() - pretDemande < 1900) { return false; }
    pretDemande = Date.now();
    HA.demander({ type: 'get_config' }, function (r) { if (r && r.state === 'RUNNING' && HA.lien() === l) { pretLien = l; } });
    return false;
  }

  // Every 2 seconds: start or stop listening for the wake word, follow a lost link.
  function verifier() {
    var l = HA.lien();
    if (etat === 'enreg') { return; }
    if (etat !== 'repos' && lienRun && l !== lienRun) { tour++; gestion = null; etat = 'repos'; if (fenetre) { statut('Home Assistant ne répond pas.'); fermerPlusTard(4000); } }
    if (!actif()) { return; }
    if (etat === 'eveil' && !veutEveil()) { tour++; finSon(); etat = 'repos'; }
    if (etat === 'repos' && !fenetre && !veutEveil() && micro) { fermerMicro(); }
    if (etat === 'repos' && !fenetre && veutEveil() && l && haPret(l)) {
      ouvrirMicro().then(function () { if (etat === 'repos' && !fenetre && veutEveil()) { lancer('wake_word'); } }, function () { /* tried again in 2 seconds */ });
    }
    dessiner();
  }

  // ===== The conversation window =====
  // Fully Kiosk's screensaver covers the page and cuts the conversation: it is held off while the window is open
  // (timeToScreensaverV2 at 0), then the usual delay comes back. The usual delay is kept in localStorage, so a reload
  // in the middle of a conversation still puts it back.
  function veille(garder) {
    var f = window.fully, avant;
    if (!f || typeof f.getStringSetting !== 'function') { return; }
    try {
      avant = window.localStorage.getItem('voix-veille');
      if (garder) {
        if (avant === null) { avant = String(f.getStringSetting('timeToScreensaverV2') || ''); if (avant === '0' || avant === '') { return; } window.localStorage.setItem('voix-veille', avant); }
        f.setStringSetting('timeToScreensaverV2', '0');
      } else if (avant !== null) {
        f.setStringSetting('timeToScreensaverV2', avant); window.localStorage.removeItem('voix-veille');
      }
    } catch (e) { /* nothing */ }
  }
  function ouvrirFenetre() {
    window.clearTimeout(fermeture);
    if (fenetre) { return; }
    veille(true);
    fenetre = document.createElement('div'); fenetre.id = 'p-voix';
    fenetre.innerHTML = '<div class="vx"><div class="pp-h">' + (C.voix.image ? '<img class="vx-av" alt="">' : '') +
      '<h3 class="gt">' + K.propre(C.voix.nom || 'Assistant') + '</h3>' +
      '<button type="button" class="pp-f" data-vxf="1">Fermer</button></div><div class="vx-c"></div><div class="vx-s"></div></div>';
    fenetre.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (ev.target === fenetre || ev.target.closest('[data-vxf]')) { arreter(); }
    });
    K.el('s').appendChild(fenetre);
    portrait();
    redessinerLignes();
  }
  function fermerFenetre() {
    window.clearTimeout(fermeture);
    if (fenetre && fenetre.parentNode) { fenetre.parentNode.removeChild(fenetre); }
    fenetre = null; lignes = [];
    veille(false);
    window.setTimeout(verifier, 300);
  }
  function fermerPlusTard(ms) {
    window.clearTimeout(fermeture);
    fermeture = window.setTimeout(function () { if (etat === 'repos') { conversation = null; fermerFenetre(); } }, ms);
  }
  function ligne(qui, texte) {
    lignes.push([qui, texte]);
    if (lignes.length > 30) { lignes.shift(); }
    ouvrirFenetre(); redessinerLignes();
  }
  function redessinerLignes() {
    if (!fenetre) { return; }
    var c = fenetre.querySelector('.vx-c');
    c.innerHTML = lignes.map(function (l) { return '<div class="vx-l vx-' + l[0] + '">' + K.propre(l[1]) + '</div>'; }).join('');
    c.scrollTop = c.scrollHeight;
  }
  function statut(t) {
    if (!fenetre) { return; }
    var s = fenetre.querySelector('.vx-s');
    s.textContent = t; s.className = 'vx-s' + (t ? '' : ' vide') + (etat === 'ecoute' || etat === 'attente' ? ' ecoute' : '');
  }

  // The assistant's picture (local.js: voix.image, and voix.imageParle while she speaks, with a soft glow).
  // A picture that does not load is hidden, the window stays as it was.
  function portrait() {
    var im = fenetre && fenetre.querySelector('.vx-av'), v = C.voix, src;
    if (!im) { return; }
    src = etat === 'parle' && v.imageParle ? v.imageParle : v.image;
    if (im.getAttribute('src') !== src) { im.style.visibility = ''; im.onerror = function () { im.style.visibility = 'hidden'; }; im.setAttribute('src', src); }
    im.className = 'vx-av' + (etat === 'parle' ? ' parle' : '');
  }

  // ===== Hidden recording mode: real voices to train the wake word =====
  // A long press (2 s) on the Parler button opens it. Each press of the red button records what openWakeWord would
  // hear (same 16 kHz sound, same gain) and sends it to the tablet server (/enreg), which keeps it out of the public
  // repo. Words: a bip, then 2.4 s. House noise: up to one minute, to teach the model what is NOT the wake word.
  // Wake word listening is paused while the mode is open.
  var rec = null;
  // The assistant's name comes from local.js (voix.nom): the recorded phrases are "Hey <name>" and "OK <name>".
  var NOM = K.propre(C.voix.nom || 'Lexie');
  var SORTES = { hey: 'Hey ' + NOM, ok: 'OK ' + NOM, bruit: 'Bruit de la maison' };
  var MOT_MS = 2400, BRUIT_MS = 60000;
  function ouvrirEnreg() {
    var v = '1';
    if (rec) { return; }
    arreter(); tour++; finSon(); etat = 'enreg';
    veille(true);
    try { v = window.localStorage.getItem('voix-enreg') || '1'; } catch (e) { /* nothing */ }
    rec = { voix: v, sorte: 'hey', actif: false, morceaux: [], fin: 0, minuterie: null, dernier: null, compte: null, envoi: false, el: document.createElement('div') };
    rec.el.id = 'p-voix';
    rec.el.innerHTML = '<div class="vx en"><div class="pp-h"><h3 class="gt">Enregistrer pour ' + NOM + '</h3>' +
      '<button type="button" class="pp-f" data-ef="1">Fermer</button></div><div class="vx-c en-c"></div><div class="vx-s"></div></div>';
    rec.el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      ev.stopPropagation();
      if (!b || !rec) { return; }
      if (b.hasAttribute('data-ef')) { fermerEnreg(); return; }
      if (rec.actif) { if (b.hasAttribute('data-go')) { finEnreg(true); } return; }
      if (b.getAttribute('data-voix')) { rec.voix = b.getAttribute('data-voix'); try { window.localStorage.setItem('voix-enreg', rec.voix); } catch (e) { /* nothing */ } }
      if (b.getAttribute('data-sorte')) { rec.sorte = b.getAttribute('data-sorte'); }
      if (b.hasAttribute('data-go')) { debutEnreg(); return; }
      if (b.hasAttribute('data-eff')) { effacerDernier(); return; }
      dessinerEnreg();
    });
    K.el('s').appendChild(rec.el);
    dessinerEnreg(); compterEnreg();
    statutEnreg('Un instant…');
    ouvrirMicro().then(function () { statutEnreg(''); }, function () { statutEnreg("Le micro n'est pas disponible."); });
  }
  function fermerEnreg() {
    if (!rec) { return; }
    window.clearInterval(rec.minuterie);
    if (rec.el.parentNode) { rec.el.parentNode.removeChild(rec.el); }
    rec = null; etat = 'repos';
    veille(false);
    window.setTimeout(verifier, 300);
  }
  function statutEnreg(t) { var s = rec && rec.el.querySelector('.vx-s'); if (s) { s.textContent = t; s.className = 'vx-s' + (t ? '' : ' vide') + (rec.actif ? ' ecoute' : ''); } }
  function dessinerEnreg() {
    var c = rec && rec.el.querySelector('.en-c'), h = '', i, k, n = rec && rec.compte, moi;
    if (!c) { return; }
    h += '<div class="en-r"><span class="en-t">Qui parle?</span>';
    for (i = 1; i <= 6; i++) { h += '<button type="button" class="pp-f' + (rec.voix === String(i) ? ' choisi' : '') + '" data-voix="' + i + '">Voix ' + i + '</button>'; }
    h += '</div><div class="en-r"><span class="en-t">Quoi?</span>';
    for (k in SORTES) { if (SORTES.hasOwnProperty(k)) { h += '<button type="button" class="pp-f' + (rec.sorte === k ? ' choisi' : '') + '" data-sorte="' + k + '">' + SORTES[k] + (k === 'bruit' ? ' (1 min)' : '') + '</button>'; } }
    h += '</div><p class="en-a">' + (rec.sorte === 'bruit' ?
      'Appuie, puis laisse la vie normale continuer : télé, jasette, vaisselle. Personne ne dit « ' + NOM + ' ».' :
      'Appuie, attends le bip, puis dis « ' + SORTES[rec.sorte] + ' » une seule fois. Change de place et de ton d\'une fois à l\'autre.') + '</p>';
    h += '<div class="en-r en-centre"><button type="button" class="en-go' + (rec.actif ? ' actif' : '') + '" data-go="1">' + (rec.actif ? (rec.sorte === 'bruit' ? 'Arrêter' : 'J\'écoute…') : '● Enregistrer') + '</button>' +
      (rec.dernier && !rec.actif ? '<button type="button" class="pp-f" data-eff="1">Effacer le dernier</button>' : '') + '</div>';
    if (n) {
      moi = (n.par_voix && n.par_voix['voix ' + rec.voix]) || {};
      h += '<p class="en-n">Voix ' + rec.voix + ' : ' + (moi.hey || 0) + ' ' + SORTES.hey + ', ' + (moi.ok || 0) + ' ' + SORTES.ok + '.<br>En tout : ' + n.hey + ' ' + SORTES.hey + ', ' + n.ok + ' ' + SORTES.ok + ', ' +
        Math.round(n.secondes_bruit / 60) + ' min de bruit.</p>';
    }
    c.innerHTML = h;
  }
  function compterEnreg() {
    window.fetch('/enreg?compte', { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (d) { if (rec) { rec.compte = d; dessinerEnreg(); } }, function () { /* the count waits for the next recording */ });
  }
  function debutEnreg() {
    if (!noeud) { statutEnreg("Le micro n'est pas disponible."); return; }
    if (rec.envoi) { return; }
    rec.morceaux = []; rec.actif = true; rec.dernierFort = 0; rec.fortMax = 0;
    if (rec.sorte !== 'bruit') {
      bip();
      // The chime is still in the room for a moment: the recording starts once it is over.
      rec.fin = 0; window.setTimeout(function () { if (rec && rec.actif) { rec.fin = Date.now() + MOT_MS; statutEnreg('Parle maintenant!'); } }, 700);
    } else {
      rec.fin = Date.now() + BRUIT_MS;
      rec.minuterie = window.setInterval(function () { if (rec && rec.actif) { statutEnreg('Enregistrement du bruit… ' + Math.max(0, Math.ceil((rec.fin - Date.now()) / 1000)) + ' s'); } }, 1000);
      statutEnreg('Enregistrement du bruit… 60 s');
    }
    dessinerEnreg();
  }
  // One 80 ms chunk while the mode is open (called from morceau()).
  function morceauEnreg(pcm) {
    if (!rec || !rec.actif || !rec.fin) { return; }
    rec.morceaux.push(pcm);
    // The first two chunks can still hold the end of the bip: kept in the sound, not counted as a voice.
    if (rec.morceaux.length <= 2) { return; }
    rec.dernierFort = dernierRms > Math.max(bruit * 4, SEUIL_MIN) ? rec.dernierFort + 1 : 0;
    rec.fortMax = Math.max(rec.fortMax, rec.dernierFort);
    if (Date.now() >= rec.fin) { finEnreg(false); }
  }
  function finEnreg(arret) {
    var mot = rec.sorte !== 'bruit', duree = rec.morceaux.length * 80;
    window.clearInterval(rec.minuterie);
    rec.actif = false;
    if (arret && mot) { rec.morceaux = []; statutEnreg(''); dessinerEnreg(); return; }
    // Checked on the tablet before sending: a word must be heard, and not cut at the end.
    if (mot && rec.fortMax < 2) { statutEnreg("Je n'ai rien entendu. Recommence, un peu plus fort ou plus près."); dessinerEnreg(); return; }
    if (mot && rec.dernierFort >= 2) { statutEnreg('Coupé à la fin. Recommence, en parlant tout de suite après le bip.'); dessinerEnreg(); return; }
    if (!mot && duree < 5000) { statutEnreg('Trop court pour être gardé.'); dessinerEnreg(); return; }
    envoyerEnreg(new window.Blob(rec.morceaux, { type: 'application/octet-stream' }));
    rec.morceaux = [];
  }
  function envoyerEnreg(corps) {
    rec.envoi = true; statutEnreg('Envoi…'); dessinerEnreg();
    window.fetch('/enreg?sorte=' + rec.sorte + '&voix=' + rec.voix, { method: 'POST', body: corps, headers: { 'Content-Type': 'application/octet-stream' } })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok) { throw new Error(d.erreur || 'envoi'); } return d; }); })
      .then(function (d) { if (!rec) { return; } rec.envoi = false; rec.dernier = d.nom; rec.compte = d.compte; statutEnreg('Gardé. Merci!'); dessinerEnreg(); },
        function () { if (!rec) { return; } rec.envoi = false; statutEnreg("L'envoi n'a pas marché. Recommence."); dessinerEnreg(); });
  }
  function effacerDernier() {
    var nom = rec.dernier;
    if (!nom) { return; }
    window.fetch('/enreg?effacer=' + encodeURIComponent(nom), { method: 'POST' }).then(function (r) { return r.json(); })
      .then(function (d) { if (!rec) { return; } rec.dernier = null; if (d.compte) { rec.compte = d.compte; } statutEnreg('Effacé.'); dessinerEnreg(); },
        function () { statutEnreg("Pas pu l'effacer."); });
  }

  // ===== The button in the left column =====
  function dessiner() {
    portrait();
    if (!bouton) { return; }
    bouton.className = 'ri vx-b' + (etat === 'ecoute' || etat === 'reflexion' || etat === 'parle' || etat === 'attente' || etat === 'salut' ? ' ici' : '') + (etat === 'eveil' ? ' eveil' : '') + (etat === 'ecoute' || etat === 'attente' ? ' vx-ecoute' : '');
    if (fenetre) { statut(fenetre.querySelector('.vx-s').textContent); }
  }
  function toucher() {
    if (etat === 'ecoute' || etat === 'reflexion' || etat === 'parle' || etat === 'attente' || etat === 'salut' || fenetre) { arreter(); return; }
    if (!HA.lien()) { statut('Home Assistant ne répond pas.'); return; }
    tour++; finSon();
    conversation = null; lignes = []; relances = 0;
    ouvrirFenetre(); statut('Un instant…');
    ouvrirMicro().then(function () { if (fenetre) { bip(); attendreVoix(8000); } },
      function () { statut("Le micro n'est pas disponible."); fermerPlusTard(5000); });
  }

  function brancher() {
    if (!actif()) { return; }
    var rail = K.el('rail');
    bouton = document.createElement('button');
    bouton.type = 'button'; bouton.className = 'ri vx-b'; bouton.setAttribute('aria-label', 'Parler à ' + (C.voix.nom || "l'assistant"));
    bouton.innerHTML = '<span class="ic c7"><svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="#0A1338" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + MICRO + '"/></svg><i class="vx-point"></i></span>Parler';
    // A long press (2 s) opens the hidden recording mode; the click that ends it does nothing more.
    var appui = null, long = false;
    bouton.addEventListener('pointerdown', function () { long = false; window.clearTimeout(appui); appui = window.setTimeout(function () { long = true; ouvrirEnreg(); }, 2000); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { bouton.addEventListener(t, function () { window.clearTimeout(appui); }); });
    bouton.addEventListener('click', function (ev) { ev.stopPropagation(); if (long) { long = false; return; } toucher(); });
    rail.appendChild(bouton);
    window.setInterval(verifier, 2000);
  }

  veille(false);
  brancher();
  // A typed sentence through the same path (intent, then the spoken answer): used to test without speaking.
  function ecrire(texte) {
    var n;
    arreter(); n = ++tour; lienRun = HA.lien(); reponduTour = 0; conversation = null; lignes = [];
    dernier = texte; occupe = 0;
    ouvrirFenetre(); ligne('moi', texte); etat = 'reflexion'; statut('Je réfléchis…'); patience(n);
    HA.executer({ type: 'assist_pipeline/run', start_stage: 'intent', end_stage: 'intent', pipeline: C.voix.pipeline, input: { text: texte } },
      function (r, msg) { if (n === tour && msg && !msg.success) { erreur(n, 'refus'); } }, function (ev) { evenement(n, ev); });
    dessiner();
  }

  return { etat: function () { return etat; }, ecrire: ecrire, toucher: toucher, arreter: arreter, enregistrer: ouvrirEnreg, bruit: function () { return Math.round(bruit); }, journal: function () { return journal; } };
})();

