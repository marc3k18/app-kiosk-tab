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
