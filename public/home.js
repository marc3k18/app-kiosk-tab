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
