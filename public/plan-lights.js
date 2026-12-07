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
  var haies = [], cleAutos = '', sol = null, cleSol = '', cleTombe = '', voile = null, barreEl = null, noelEl = null, cleVoile = null, cleNoel = null, cleBarre = '', pieces = [], appui = null, appuiFait = false;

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
  // Cars in the driveway (0.62.0): the number Home Assistant gives (Frigate car count sensor).
  // 0 or unavailable: none; 1: under the "Stationnement" label; 2 and more: one above and one below.
  // Plan cars: exactly the home screen car (Scene.auto), nose towards the house (the driveway window).
  // Car drawing: 94 x 60, centre (87, 125). One above the "Stationnement" label, one below.
  function autosPlan() {
    var a = window.Scene && window.Scene.auto ? window.Scene.auto().replace(/class="hiver"/g, 'class="pl-sur-neige"') : '';
    return a ? '<g id="pl-auto-haut" class="pl-auto" transform="translate(162 385) scale(-1 1)">' + a + '</g><g id="pl-auto-bas" class="pl-auto" transform="translate(162 518) scale(-1 1)">' + a + '</g>' : '';
  }
  function majAutos() {
    var e = onglet && onglet.autos ? HA.etat(onglet.autos) : null, n = e ? parseInt(e.state, 10) : 0, k;
    n = isNaN(n) || n < 0 ? 0 : Math.min(n, 2); k = 'pl-autos-' + n;
    if (k === cleAutos || !boite) { return; }
    if (cleAutos) { boite.classList.remove(cleAutos); }
    boite.classList.add(k); cleAutos = k;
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
    majAutos();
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
    boite = conteneur; onglet = tab; choisie = null; voulu = {}; glisse = null; cleVoile = null; cleNoel = null; cleSol = ''; cleTombe = ''; cleAutos = ''; cleBarre = ''; appui = null; appuiFait = false;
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
