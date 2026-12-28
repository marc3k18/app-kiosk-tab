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
