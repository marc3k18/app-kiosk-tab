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
