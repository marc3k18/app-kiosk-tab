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

  // Outdoors of the plan, the same for Lights and Heating: number of cars (Frigate) and Christmas lights in the fir hedges (main entity only).
  var AUTOS = 'sensor.entree_auto_car_count';
  var HAIES = ['light.gv_led_haie_01_2', 'light.gv_led_haie_02'];

  window.TABLETTE.pages = {
    'Lumières': { onglets: [
      // The house seen from above, at night (plan-lights.js): each bulb is drawn in place, a tap controls the group.
      // A tap turns on a light that is off and opens its settings at the bottom; one more tap turns it off.
      // [drawing key, room, name, entity, 'simple' for on and off only]. The count comes from Home Assistant.
      { nom: 'Maison', sorte: 'plan', compte: 'sensor.tp_dash_nb_lumieres_maison',
        // Ceiling fixture bulbs: display only (each dot takes the colour and brightness of its bulb).
        // One list per fixture, in drawing order: 01 on the left (horizontal rails) or at the top (vertical rails), round plate: 01 at the top then clockwise.
        // Number of cars in the driveway (Frigate): 0, 1 or 2 cars drawn on the plan.
        autos: AUTOS,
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
      { nom: 'Thermostats', sorte: 'plan', autos: AUTOS, haies: HAIES,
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
    // Notices only appear if there are any; the radar is small, a tap opens it large.
    'Météo': { onglets: [
      { nom: 'Maintenant', mise: 'meteo', ciel: true, tuiles: [
        ['g', 'Avis', '', 'v'],
        ['x', 'Température', 'sensor.tp_meteo_alerte_temperature', 'alerte-meteo'], ['x', 'Avis', 'sensor.tp_meteo_alerte_avis', 'alerte-meteo'], ['x', 'Vent', 'sensor.tp_meteo_alerte_vent', 'alerte-meteo'],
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
