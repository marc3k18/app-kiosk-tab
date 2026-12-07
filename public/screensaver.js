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
    texte('gly-age', v === null ? 'Glycémie indisponible' : (vieux ? 'Pas de lecture depuis ' + age + ' minutes' : (age === null ? '' : 'Lecture de ' + hm(quand))));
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
  K.echelle(); K.horloge();
  window.addEventListener('resize', K.echelle);
  window.setInterval(K.horloge, 10000);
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
