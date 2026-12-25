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
    version: '0.79.0',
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


// ===== screensaver.js =====
// Screensaver: glucose in very large type, its trend, its delta and the curve of the last 12 hours,
// No computation here: the delta, the 12 hour minimum, average and maximum come from Home Assistant.
// on top of the home screen scenery. Nothing to touch: Fully Kiosk brings back the home screen on the first tap.
(function () {
  'use strict';
  var C = window.TABLETTE, HA = window.HA, Scene = window.Scene, K = window.Commun;
  var el = K.el, texte = K.texte, fr = K.fr, prevu = false, pas = 0, points = [];
  // The block moves a little every minute to avoid burn-in.
  var PLACES = [[0, 0], [14, 6], [-12, 10], [8, -6], [-14, -4], [12, 12]];
  var DUREE = 12 * 3600000;

  function hm(t) { var d = new Date(t), m = d.getMinutes(); return d.getHours() + ':' + (m < 10 ? '0' + m : m); }
  function html(id, h) { var o = el(id); if (o && o.getAttribute('data-h') !== h) { o.setAttribute('data-h', h); o.innerHTML = h; } }

  function dessiner() {
    prevu = false;
    var e = C.entites, s = C.seuils, v = HA.nombre(e.glycemie), tendance = HA.valeur(e.glycemieTendance), lu = HA.valeur(e.glycemieLecture);
    var quand = lu ? new Date(lu).getTime() : NaN, age, n, etat = '', vieux, f, ecart = HA.nombre(e.glycemieEcart);
    var b = HA.etat(e.glycemieBilan), p = (b && b.attributes && b.attributes.p12h) || {}, c;
    // Weather next to the house: the large animated icon, outdoor temperature and feels-like.
    var gros = el('gros-icone'), sorte, dehors = HA.nombre(e.dehors), ressenti = HA.nombre(e.ressenti);
    if (gros) {
      if (!gros.firstChild) { gros.innerHTML = K.iconeMeteo(); }
      sorte = 'mi w-' + String(HA.valeur(e.meteo) || 'cloudy').replace(/[^a-z-]/g, '') + (HA.valeur(e.soleil) === 'below_horizon' ? ' de-nuit' : ' de-jour');
      if (gros.className !== sorte) { gros.className = sorte; }
      texte('gros-t', dehors === null ? '' : fr(dehors, 0).replace('-0', '0') + '°');
      texte('gros-r', ressenti === null ? '' : 'ressenti ' + fr(ressenti, 0).replace('-0', '0') + '°');
      sorte = String(HA.valeur(e.mot) || ''); if (/^(unknown|unavailable)$/.test(sorte)) { sorte = ''; }
      texte('gros-mot', sorte.replace(/^[^0-9A-Za-zÀ-ÿ]+|[^0-9A-Za-zÀ-ÿ.!?]+$/g, ''));
    }
    K.decor();
    // A reading that just arrived is appended to the end of the curve; without a reading, the line stops there.
    n = points.length;
    if (v !== null && !isNaN(quand) && (!n || quand > points[n - 1].t)) {
      // More than 15 minutes without a reading: the line stops and resumes, the gap stays visible.
      if (n && points[n - 1].v !== null && quand - points[n - 1].t > K.TROU) { points.push({ t: points[n - 1].t + 1, v: null }); }
      points.push({ t: quand, v: v });
    }
    else if (v === null && n && points[n - 1].v !== null) { points.push({ t: Date.now(), v: null }); }
    age = isNaN(quand) ? null : Math.round((Date.now() - quand) / 60000);
    vieux = v === null || (age !== null && age > 15);
    if (v !== null && !vieux) { etat = (v < s.tresBas || v >= s.tresHaut) ? ' urgent' : ((v < s.bas || v >= s.haut) ? ' attention' : ''); }
    el('gly').className = (vieux ? 'vieux' : '') + etat;
    el('gly-c').className = vieux ? 'cache' : etat;
    texte('gly-v', v === null ? '?' : fr(v, 1));
    texte('gly-age', v === null ? 'Glycémie indisponible' : (vieux ? 'Pas de lecture depuis ' + K.duree(age) : (age === null ? '' : 'Lecture de ' + hm(quand))));
    el('gly-age').className = vieux ? 'vieux' : '';
    f = K.fleche(tendance);
    html('fleches', f); el('fleches').setAttribute('class', f ? '' : 'cache');
    texte('gly-d', ecart === null ? '' : (ecart > 0 ? '+' : '') + fr(ecart, 1));
    texte('gly-p', HA.valeur(e.glycemiePrevision) || '');
    texte('gly-z', HA.valeur(e.glycemieDepuis) || '');
    html('s-gauche', typeof p.min === 'number' ? 'Min de 12 h<b>' + fr(p.min, 1) + '</b>' + (p.min_heure ? 'vers ' + K.heureHA(p.min_heure) : '') + (typeof p.moyenne === 'number' ? '<i></i>Moyenne<b>' + fr(p.moyenne, 1) + '</b>' : '') : '');
    html('s-droite', typeof p.max === 'number' ? 'Max<b>' + fr(p.max, 1) + '</b>' + (p.max_heure ? 'vers ' + K.heureHA(p.max_heure) : '') : '');
    points = points.filter(function (q) { return q.t >= Date.now() - DUREE; });
    c = K.courbeGly(points, 12, 1700, 195, 'seuils');
    el('trace').innerHTML = c;
  }
  function changement() { if (!prevu) { prevu = true; window.requestAnimationFrame(dessiner); } }

  function passe() {
    K.lecturesGly(12, function (pts, recues) {
      points = pts;
      changement();
      // Signal readable by Fully Kiosk: the number of readings received from history, in the URL hash, without reloading.
      try { window.history.replaceState(null, '', 'veille.html?r=ok-p' + recues + window.location.hash); } catch (e) { /* nothing */ }
    });
  }

  function bouger() {
    pas = (pas + 1) % PLACES.length;
    el('bloc').style.transform = 'translate(' + PLACES[pas][0] + 'px,' + PLACES[pas][1] + 'px)';
    changement();
  }

  Scene.construire(el('scene'), C.lumieres);
  K.echelle();
  window.addEventListener('resize', K.echelle);
  K.chaqueMinute(K.horloge);
  window.setInterval(bouger, 60000);
  // Same notice as the home screen when Home Assistant stops answering; it goes away as soon as the link is back.
  function etat(e) {
    var a = el('avis');
    if (e === 'ok') { a.className = 'abs cache'; document.body.classList.remove('debranche'); passe(); }
    else if (e === 'debranche' || e === 'erreur-connexion') {
      // What came from Home Assistant turns dashed: it is no longer read as live.
      a.textContent = 'Home Assistant ne répond pas. Nouvel essai aux 10 secondes.'; a.className = 'abs grave'; document.body.classList.add('debranche');
    }
  }
  HA.demarrer({ entites: K.identifiants(), surChangement: changement, surEtat: etat });
})();

