// Unit tests of the pure functions of common.js, plan-lights.js and plan-heating.js, run by bin/test.sh with Node, without a browser or Home Assistant.
// Usage: node tests/unit.js   (ends with "N unit tests passed")
'use strict';
var fs = require('fs'), vm = require('vm'), path = require('path'), n = 0, historique = {};
global.window = global;
global.TABLETTE = { entites: { glycemie: 'sensor.g', glycemieLecture: 'sensor.l' }, seuils: { tresBas: 3, bas: 3.9, haut: 10, tresHaut: 15 }, lumieres: [], lecteurs: [], alertes: [] };
global.HA = { etats: {}, etat: function (id) { return this.etats[id] || null; }, demander: function (o, suite) { suite(historique); } };
global.Scene = {};
global.document = { fonts: null, getElementById: function () { return null; } };
global.location = { hash: '' };
vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'common.js'), 'utf8'));
var K = global.Commun;
function egal(obtenu, voulu, quoi) { n++; if (obtenu !== voulu) { console.error('FAIL ' + quoi + ': got ' + JSON.stringify(obtenu) + ', expected ' + JSON.stringify(voulu)); process.exit(1); } }

// French number format
egal(K.fr(2.2, 1), '2,2', 'fr');
egal(K.fr(-0.04, 1), '0,0', 'fr sans moins zéro');
egal(K.fr(null, 1), null, 'fr sans valeur');
// Text coming from Home Assistant
egal(K.propre('<b>"a" & b</b>'), '&lt;b&gt;&quot;a&quot; &amp; b&lt;/b&gt;', 'propre');
egal(K.heureHA('07:05'), '7 h 05', 'heureHA');
egal(K.heureHA('<i>16:45</i>'), '16 h 45', 'heureHA ne garde que les chiffres');
egal(K.heureHA(''), '', 'heureHA vide');
// Trend arrow
egal(K.fleche('inconnue'), '', 'fleche inconnue');
egal(K.fleche('steady').indexOf('rotate(0 ') > 0, true, 'fleche à plat');
egal(K.fleche('rising_quickly').split('M').length, 5, 'deux flèches quand ça monte vite');
// Time without a reading, in words
egal(K.duree(47), '47 minutes', 'duree sous une heure');
egal(K.duree(180), '3 h', 'duree heures pile');
egal(K.duree(101), '1 h 41', 'duree heures et minutes');
egal(K.duree(125), '2 h 05', 'duree minutes sur deux chiffres');
// Volume buttons: nothing is sent when the device does not give its volume
egal(K.volumeApres(null, 3), null, 'volume inconnu, bouton plus');
egal(K.volumeApres(null, -3), null, 'volume inconnu, bouton moins');
egal(K.volumeApres(0, 3), 3, 'volume à zéro, bouton plus');
egal(K.volumeApres(99, 3), 100, 'volume jamais au-dessus de 100');
egal(K.volumeApres(2, -3), 0, 'volume jamais sous 0');
// A sound that freezes: one call, after the right delay, and none once it is stopped
(function () {
  var pose = global.setInterval, ote = global.clearInterval, tic = null, appels = [], son = { currentTime: 0 }, i, fin;
  function avancer(k) { for (i = 0; i < k; i++) { if (tic) { tic(); } } }
  global.setInterval = function (f) { tic = f; return 1; }; global.clearInterval = function () { tic = null; };
  K.surveillerSon(son, 15, 5, function (parti) { appels.push(parti); });
  avancer(14); egal(appels.length, 0, 'le son a 15 s pour partir'); avancer(5); egal(appels.join(), 'false', 'son jamais parti');
  appels = []; K.surveillerSon(son, 15, 5, function (parti) { appels.push(parti); });
  for (var j = 0; j < 40; j++) { son.currentTime += 1; avancer(1); }
  egal(appels.length, 0, 'un son qui avance n\'est jamais coupé'); avancer(9); egal(appels.join(), 'true', 'son figé en chemin');
  appels = []; son.currentTime = 0; fin = K.surveillerSon(son, 15, 5, function (parti) { appels.push(parti); }); fin(); avancer(30);
  egal(appels.length, 0, 'guet arrêté');
  global.setInterval = pose; global.clearInterval = ote;
}());
// Curve scale
egal(K.glyY(2), 0, 'glyY bas');
egal(K.glyY(10), 0.55, 'glyY 10');
egal(K.glyY(22), 1, 'glyY haut');
egal(K.glyY(40), 1, 'glyY borné');
// Clock on the minute (0.73.0): the next run is just after the next minute, never more than a minute away.
(function () {
  var vrai = global.setTimeout, delai = null, appels = 0, maintenant = Date.now;
  global.setTimeout = function (f, d) { delai = d; return 0; };
  Date.now = function () { return 1700000077000; }; // 37 seconds into a minute
  K.chaqueMinute(function () { appels++; });
  Date.now = maintenant; global.setTimeout = vrai;
  egal(appels, 1, 'chaqueMinute lance tout de suite');
  egal(delai, 23250, 'chaqueMinute attend la minute suivante');
}());
// Lights
global.HA.etats['light.a'] = { state: 'on', attributes: { brightness: 128, supported_color_modes: ['brightness'] } };
global.HA.etats['light.b'] = { state: 'on', attributes: { supported_color_modes: ['onoff'] } };
global.HA.etats['light.c'] = { state: 'unavailable', attributes: {} };
egal(K.pourcent('light.a'), 50, 'pourcent');
egal(K.pourcent('light.b'), 100, 'pourcent sans réglage');
egal(K.pourcent('light.c'), 0, 'pourcent indisponible');
egal(K.pourcent('light.absente'), 0, 'pourcent sans entité');
egal(K.variable('light.a'), true, 'variable');
egal(K.variable('light.b'), false, 'variable onoff');
egal(K.variable('light.absente'), false, 'variable sans entité');
// Curve: an empty point lifts the pen
var t0 = Date.now() - 3600000, M = 60000;
var c = K.courbeGly([{ t: t0, v: 5 }, { t: t0 + 5 * M, v: 6 }, { t: t0 + 6 * M, v: null }, { t: t0 + 40 * M, v: 7 }, { t: t0 + 45 * M, v: 8 }], 3, 1000, 300, 'x');
egal((c.match(/<path d="M[^"]*" fill="none" stroke="url/) || [''])[0].split('M').length - 1, 2, 'courbe en deux morceaux');
egal(K.courbeGly([{ t: t0, v: 5 }], 3, 1000, 300, 'x'), '', 'pas de courbe avec une seule lecture');
// Readings: one per sensor update, a gap after 15 minutes without a reading, nothing invented
function iso(t) { return new Date(t).toISOString(); }
historique = {
  'sensor.l': [0, 5, 10, 15, 45, 50].map(function (m) { return { s: iso(t0 + m * M), lu: (t0 + m * M + 180000) / 1000 }; }),
  // the value does not change between 5 and 15 minutes: Home Assistant does not rewrite it, but the readings did happen
  'sensor.g': [{ s: '5.0', lu: (t0 + 180000) / 1000 }, { s: '6.5', lu: (t0 + 5 * M + 180000) / 1000 + 0.001 }, { s: '7.0', lu: (t0 + 45 * M + 180000) / 1000 + 0.001 }, { s: '7.4', lu: (t0 + 50 * M + 180000) / 1000 + 0.001 }]
};
K.lecturesGly(3, function (pts, recues) {
  egal(recues, 4, 'valeurs reçues');
  egal(pts.length, 7, 'six lectures et un trou');
  egal(pts[2].v, 6.5, 'valeur gardée pendant un plateau');
  egal(pts[3].v, 6.5, 'plateau : la lecture existe');
  egal(pts[4].v, null, 'trou de 30 minutes');
  egal(pts[5].v, 7, 'reprise après le trou');
});
historique = { 'sensor.g': [{ s: '5.0', lu: t0 / 1000 }, { s: 'unavailable', lu: t0 / 1000 + 300 }, { s: '6.0', lu: t0 / 1000 + 600 }] };
K.lecturesGly(3, function (pts) { egal(pts.length, 3, 'sans heures de lecture, les valeurs telles quelles'); egal(pts[1].v, null, 'indisponible = point vide'); });
// Lights page seen from above (plan-lights.js).
vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'plan-lights.js'), 'utf8'));
var P = global.Plan;
egal(P.chevauchements(P.zones).join(' '), '', 'aucune zone de doigt du dessus ne mord sur celle d\'une autre lumière');
egal(P.zones.every(function (z) { return z[3] >= 64 && z[4] >= 64; }), true, 'les zones de doigt du dessus font au moins 64 x 64');
var TZ = P.toutesZones();
egal(TZ.every(function (z) { return z[2] >= 0 && z[3] >= 0 && z[2] + z[4] <= 1676 && z[3] + z[5] <= 742; }), true, 'toutes les zones de doigt restent dans la carte');
[0, 1, 2, 3].forEach(function (n) { egal(P.chevauchements(TZ.filter(function (z) { return z[0] === n; }).map(function (z) { return z.slice(1); })).join(' '), '', 'LED du niveau ' + n + ' : pas de chevauchement entre deux lumières'); });
var place = P.aSaPlace(TZ);
egal(Object.keys(place).filter(function (k) { return !place[k]; }).join(' '), '', 'chaque lumière garde au moins 64 x 64 à elle seule');
egal(Object.keys(place).length, 33, 'les 33 lumières ont une zone de doigt (avec l arbre de Noël)');
egal(TZ.map(function (z) { return z[0]; }).join(',') === TZ.map(function (z) { return z[0]; }).sort().join(','), true, 'les LED sont posées sous les autres');
egal(P.zonesLed.filter(function (z) { return z[1] === 'patio'; }).length > 20, true, 'le patio a des zones sur toute sa ligne');
egal(!!P.aSaPlace([[2, 'a', 0, 0, 200, 64], [4, 'b', 60, 0, 80, 64]]).a, false, 'LED coupée en deux bouts de 60 : pas de place à elle');
egal(P.aSaPlace([[2, 'a', 0, 0, 200, 64], [4, 'b', 100, 0, 64, 64]]).a.join(','), '32,32', 'LED sous une lampe : le carré libre à gauche');
egal(P.aSaPlace([[4, 'a', 0, 0, 200, 64], [2, 'b', 0, 0, 200, 64]]).b, null, 'LED entièrement sous une lampe : pas de place');
egal(P.chevauchements([['a', 0, 0, 64, 64], ['b', 63, 0, 64, 64]]).join(' '), 'a/b', 'un chevauchement d\'un pixel est vu');
egal(P.chevauchements([['a', 0, 0, 64, 64], ['b', 64, 0, 64, 64], ['a', 0, 30, 64, 64]]).join(' '), '', 'bord à bord, ou deux zones de la même lumière : permis');
egal(P.forceLueur(0), 0.3, 'lueur la plus faible');
egal(P.forceLueur(50), 0.45, 'lueur à 50 %');
egal(P.forceLueur(100), 0.6, 'lueur à 100 %');
egal(P.decoupe(100, 100, 200, 200, null), 'none', 'lueur dehors : pas de découpe');
egal(P.decoupe(100, 100, 200, 200, [150, 120, 100, 100]), 'inset(20px 50px 80px 50px)', 'lueur coupée aux murs de sa pièce');
egal(P.decoupe(200, 200, 50, 50, [100, 100, 300, 300]), 'inset(0px 0px 0px 0px)', 'lueur au milieu de sa pièce');
egal(P.teinteChoisie('color_temp', '255,206,140', 2700), 'c0 w0', 'blanc chaud : rond 1 et Chaud ensemble');
egal(P.teinteChoisie('color_temp', '255,206,140', 2732), 'c0 w0', '2732 K (mireds arrondis) : rond 1 et Chaud');
egal(P.teinteChoisie('color_temp', '226,236,255', 6500), 'w2', 'blanc froid (6500 près de 6000)');
egal(P.teinteChoisie('color_temp', '255,236,214', 5000), 'c1', 'blanc 5000 K : rond 2');
egal(P.teinteChoisie('color_temp', '255,236,214', 4000), 'w1', 'neutre 4000 K');
egal(P.teinteChoisie('color_temp', '255,236,214', 4545), 'c1', '4545 K : plus près du rond 2');
egal(P.teinteChoisie('color_temp', '255,236,214', 3100), 'c0 w0', '3100 K : près de 2700');
egal(P.teinteChoisie('color_temp', '255,236,214', 2000), '', '2000 K : trop loin de tout');
egal(P.teinteChoisie('hs', '255,72,68', null), 'c3', 'rouge');
egal(P.teinteChoisie('hs', '110,172,250', null), 'c5', 'bleu');
egal(P.teinteChoisie('hs', '200,200,200', null), '', 'gris : aucune pastille');
egal(P.teinteChoisie('hs', null, null), '', 'sans couleur');
egal(P.taille(0), 0.6, 'trou du voile le plus petit');
egal(P.taille(1), 1, 'trou du voile à 100 %');
egal(P.ouverture(0.5), 0.7, 'trou du voile à moitié clair');
egal(P.palier(1), 0.1, 'palier minimum');
egal(P.palier(44), 0.4, 'palier de 44 %');
egal(P.palier(100), 1, 'palier de 100 %');
egal(P.motEtat('sdb-vent', false, true), 'en marche', 'ventilateur en marche');
egal(P.motEtat('ch-plafond', false, false), 'éteint', 'éteint');
egal(P.motEtat('ch-plafond', true, false), 'indisponible', 'indisponible');
// Heating page on the floor plan (plan-heating.js, 0.64.0).
vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'plan-heating.js'), 'utf8'));
var PC = global.PlanChauffage, ZB = PC.zonesBoutons();
egal(ZB.length, 14, 'deux boutons par thermostat, 7 thermostats');
egal(ZB.every(function (z) { return z[3] >= 64 && z[4] >= 64; }), true, 'chaque bouton - et + a une zone de 64 x 64 ou plus');
egal(P.chevauchements(ZB).join(' '), '', 'aucun bouton ne mord sur un autre');
var placeB = P.aSaPlace(ZB.map(function (z) { return [4].concat(z); }));
egal(Object.keys(placeB).filter(function (k) { return !placeB[k]; }).join(' '), '', 'chaque bouton garde son carré de 64 x 64 à lui seul');
egal(ZB.every(function (z) { return z[1] >= 0 && z[2] >= 0 && z[1] + z[3] <= 1676 && z[2] + z[4] <= 742; }), true, 'les boutons restent dans la carte');
// Cards do not overlap (190 x 134 at 92 %).
var CA = Object.keys(PC.GEO).map(function (k) { return [k, PC.GEO[k][1] - 87.4, PC.GEO[k][2] - 61.64, 174.8, 123.28]; });
egal(P.chevauchements(CA).join(' '), '', 'aucune carte de thermostat ne recouvre une autre');
egal(PC.couleurPiece(false, 'heating'), 'chauffe', 'il chauffe : orangé');
egal(PC.couleurPiece(false, 'idle'), 'repos', 'au repos : bleu pâle');
egal(PC.couleurPiece(false, 'cooling'), 'clim', 'il climatise : bleu');
egal(PC.couleurPiece(true, 'heating'), 'absent', 'indisponible : hachuré');
egal(PC.pas(20, 1, { target_temp_step: 0.5, min_temp: 5, max_temp: 30 }), 20.5, 'un demi-degré de plus');
egal(PC.pas(5, -1, { min_temp: 5, max_temp: 30 }), 5, 'jamais sous le minimum de Home Assistant');
egal(PC.pas(36.8, 1, { min_temp: 4.5, max_temp: 37 }), 37, 'jamais au-dessus du maximum');
egal(PC.ete({ state: 'off' }), true, 'Climate fermé : l\'été, la thermopompe');
egal(PC.ete({ state: 'on' }), false, 'Climate à on : les thermostats');
egal(PC.ete({ state: 'unavailable' }), false, 'Climate indisponible : on garde les thermostats');
egal(PC.ete(null), false, 'Climate absent : on garde les thermostats');
// Touch zones of the home screen and screensaver (scene.js, 0.65.0). 1 scenery unit = 1.25 px: 64 px = 51.2 units.
(function () {
  var avant = global.Scene, Z, U = 64 / 1.25, i, j, a, b, libre;
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'scene.js'), 'utf8'));
  Z = global.Scene.ZONES; global.Scene = avant;
  function touche(a, b) { return a[1] < b[1] + b[3] && b[1] < a[1] + a[3] && a[2] < b[2] + b[4] && b[2] < a[2] + a[4]; }
  egal(Z.map(function (z) { return z[0]; }).join(','), '0,1,2,3,4,5,6,7,8,9', 'une zone par lumière de l\'accueil, de 0 à 9');
  egal(Z.filter(function (z) { return z[3] < U || z[4] < U; }).length, 0, 'chaque zone de l\'accueil fait au moins 64 x 64 px');
  for (i = 0; i < Z.length; i++) {
    for (j = i + 1; j < Z.length; j++) {
      a = Z[i]; b = Z[j];
      // Only the kids' room (9) sits on top of the driveway (7 and 8).
      if (b[0] === 9 && (a[0] === 7 || a[0] === 8)) { continue; }
      egal(touche(a, b), false, 'les zones ' + a[0] + ' et ' + b[0] + ' de l\'accueil ne se chevauchent pas');
    }
  }
  b = Z[9];
  egal(global.Scene === avant && [622, 690].every(function (x) { return x < b[1] - 6 || x > b[1] + b[3] + 6; }), true, 'la zone des Garçons ne couvre pas les deux lanternes');
  // The driveway keeps a 64 x 64 px square outside the kids' room zone (under the gable, in front of the car).
  libre = [7, 8].some(function (k) { var z = Z[k]; return z[2] + z[4] - (b[2] + b[4]) >= U || b[1] - z[1] >= U || z[1] + z[3] - (b[1] + b[3]) >= U; });
  egal(libre, true, 'le stationnement garde son carré de 64 x 64 px');
}());
console.log(n + ' unit tests passed');
