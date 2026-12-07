// Voice assistant: microphone button in the left column, wake word, and the conversation window.
// The tablet only sends sound: Home Assistant does everything else through its Assist pipeline (wake word with
// openWakeWord, speech to text, the conversation agent, text to speech). The pipeline id comes from local.js (C.voix).
// Needs a secure page (HTTPS) for the microphone, and Fully Kiosk's "Enable Microphone Access".
// States: 'repos' (nothing), 'eveil' (sound streams to the wake word stage), 'ecoute' (a sentence is being heard),
// 'reflexion' (Home Assistant is answering), 'parle' (the answer plays).
window.Voix = (function () {
  'use strict';
  var C = window.TABLETTE, HA = window.HA, K = window.Commun;
  var MICRO = 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6';
  var etat = 'repos', tour = 0, gestion = null, lienRun = 0, conversation = null, suite = false, reponduTour = 0;
  var micro = null, ctx = null, noeud = null, demarrage = null, son = null, fermeture = null, lignes = [];
  var bouton = null, fenetre = null;

  function actif() { return !!(C.voix && C.voix.pipeline); }
  function veutEveil() { return actif() && HA.valeur(C.entites.ecouteEveil) === 'on'; }
  function base() { return String(C.ha).replace(/^ws/, 'http').replace(/\/api\/websocket$/, ''); }

  // ===== Microphone =====
  function ouvrirMicro() {
    if (noeud) { return Promise.resolve(); }
    if (demarrage) { return demarrage; }
    if (!navigator.mediaDevices || !window.AudioWorkletNode) { return Promise.reject(new Error('micro-absent')); }
    demarrage = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 } })
      .then(function (flux) {
        micro = flux;
        ctx = ctx || new window.AudioContext();
        return ctx.audioWorklet.addModule('voice-worklet.js?v=' + C.version).then(function () {
          var src = ctx.createMediaStreamSource(flux);
          noeud = new window.AudioWorkletNode(ctx, 'micro-pcm');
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
    if (gestion === null || (etat !== 'eveil' && etat !== 'ecoute')) { return; }
    var t = new Uint8Array(pcm.byteLength + 1);
    t[0] = gestion; t.set(new Uint8Array(pcm), 1);
    HA.binaire(t.buffer);
  }
  // A lone handler byte tells Home Assistant the sound is over.
  function finSon() {
    if (gestion === null) { return; }
    HA.binaire(new Uint8Array([gestion]).buffer);
    gestion = null;
  }

  // Two short notes: the tablet heard the wake word (or the button) and is listening.
  function bip() {
    if (!ctx) { return; }
    var t = ctx.currentTime;
    [[660, 0], [880, 0.11]].forEach(function (n) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = n[0]; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, t + n[1]);
      g.gain.exponentialRampToValueAtTime(0.25, t + n[1] + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.1);
      o.start(t + n[1]); o.stop(t + n[1] + 0.12);
    });
  }

  // ===== Assist pipeline =====
  // stage: 'wake_word' (waits for the wake word, then hears the sentence) or 'stt' (hears a sentence right away).
  function lancer(stage) {
    var n = ++tour, o;
    finSon();
    gestion = null; lienRun = HA.lien(); reponduTour = 0;
    o = { type: 'assist_pipeline/run', start_stage: stage, end_stage: 'tts', pipeline: C.voix.pipeline,
      input: { sample_rate: 16000 }, timeout: stage === 'wake_word' ? 3600 : 60 };
    if (stage !== 'wake_word' && conversation) { o.conversation_id = conversation; }
    etat = stage === 'wake_word' ? 'eveil' : 'ecoute';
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
        break;
      case 'wake_word-end':
        if (!d.wake_word_output || !d.wake_word_output.wake_word_id) { break; }
        if (window.fully && window.fully.stopScreensaver) { try { window.fully.stopScreensaver(); } catch (e) { /* nothing */ } }
        conversation = null; lignes = [];
        etat = 'ecoute'; bip(); ouvrirFenetre(); statut("J'écoute…");
        break;
      case 'stt-vad-end':
        finSon(); etat = 'reflexion'; statut('Je réfléchis…');
        break;
      case 'stt-end':
        finSon(); etat = 'reflexion';
        t = d.stt_output && d.stt_output.text ? String(d.stt_output.text).trim() : '';
        if (t) { ligne('moi', t); statut('Je réfléchis…'); }
        break;
      case 'intent-end':
        r = d.intent_output || {};
        if (r.conversation_id) { conversation = r.conversation_id; }
        suite = !!r.continue_conversation;
        t = r.response && r.response.speech && r.response.speech.plain ? r.response.speech.plain.speech : '';
        if (t) { ligne('elle', t); reponduTour = n; }
        statut('');
        break;
      case 'tts-end':
        t = d.tts_output && d.tts_output.url;
        if (t) { jouer(/^https?:/.test(t) ? t : base() + t, n); }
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

  function erreur(n, code) {
    if (n !== tour) { return; }
    finSon();
    if (etat === 'eveil') { etat = 'repos'; window.setTimeout(verifier, 3000); dessiner(); return; }
    // Nothing heard during a conversation: it ends quietly.
    if (code === 'stt-no-text-recognized' || code === 'stt-stream-failed' || code === 'wake-word-timeout') {
      statut(lignes.length ? '' : "Je n'ai rien entendu.");
    } else {
      statut("Oups, l'assistant n'a pas pu répondre.");
    }
    tour++; etat = 'repos'; suite = false; conversation = null;
    fermerPlusTard(lignes.length ? 8000 : 4000);
    dessiner();
  }

  function jouer(url, n) {
    etat = 'parle';
    arreterSon();
    son = new window.Audio(url);
    son.onended = son.onerror = function () { son = null; if (n === tour) { finTour(n); } };
    son.play().catch(function () { son = null; if (n === tour) { finTour(n); } });
  }
  function arreterSon() { if (son) { son.onended = son.onerror = null; try { son.pause(); } catch (e) { /* nothing */ } son = null; } }

  // After the answer: if the assistant asked something back (continue_conversation), hear the next sentence right away.
  // Otherwise the window stays a moment so the answer can be read, then listening for the wake word starts again.
  function finTour(n) {
    if (n !== tour) { return; }
    if (suite && fenetre && reponduTour === n) { suite = false; lancer('stt'); bip(); return; }
    tour++; etat = 'repos'; suite = false;
    fermerPlusTard(10000);
    dessiner();
    window.setTimeout(verifier, 300);
  }

  // Ends everything now (Close button, or the switch turned off).
  function arreter() {
    tour++; finSon(); arreterSon(); etat = 'repos'; suite = false; conversation = null;
    fermerFenetre(); dessiner();
  }

  // Every 2 seconds: start or stop listening for the wake word, follow a lost link.
  function verifier() {
    var l = HA.lien();
    if (etat !== 'repos' && lienRun && l !== lienRun) { tour++; gestion = null; etat = 'repos'; if (fenetre) { statut('Home Assistant ne répond pas.'); fermerPlusTard(4000); } }
    if (!actif()) { return; }
    if (etat === 'eveil' && !veutEveil()) { tour++; finSon(); etat = 'repos'; }
    if (etat === 'repos' && !fenetre && !veutEveil() && micro) { fermerMicro(); }
    if (etat === 'repos' && !fenetre && veutEveil() && l) {
      ouvrirMicro().then(function () { if (etat === 'repos' && !fenetre && veutEveil()) { lancer('wake_word'); } }, function () { /* tried again in 2 seconds */ });
    }
    dessiner();
  }

  // ===== The conversation window =====
  function ouvrirFenetre() {
    window.clearTimeout(fermeture);
    if (fenetre) { return; }
    fenetre = document.createElement('div'); fenetre.id = 'p-voix';
    fenetre.innerHTML = '<div class="vx"><div class="pp-h"><h3 class="gt">' + K.propre(C.voix.nom || 'Assistant') + '</h3>' +
      '<button type="button" class="pp-f" data-vxf="1">Fermer</button></div><div class="vx-c"></div><div class="vx-s"></div></div>';
    fenetre.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (ev.target === fenetre || ev.target.closest('[data-vxf]')) { arreter(); }
    });
    K.el('s').appendChild(fenetre);
    redessinerLignes();
  }
  function fermerFenetre() {
    window.clearTimeout(fermeture);
    if (fenetre && fenetre.parentNode) { fenetre.parentNode.removeChild(fenetre); }
    fenetre = null; lignes = [];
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
    s.textContent = t; s.className = 'vx-s' + (t ? '' : ' vide') + (etat === 'ecoute' ? ' ecoute' : '');
  }

  // ===== The button in the left column =====
  function dessiner() {
    if (!bouton) { return; }
    bouton.className = 'ri vx-b' + (etat === 'ecoute' || etat === 'reflexion' || etat === 'parle' ? ' ici' : '') + (etat === 'eveil' ? ' eveil' : '') + (etat === 'ecoute' ? ' vx-ecoute' : '');
    if (fenetre) { statut(fenetre.querySelector('.vx-s').textContent); }
  }
  function toucher() {
    if (etat === 'ecoute' || etat === 'reflexion' || etat === 'parle' || fenetre) { arreter(); return; }
    if (!HA.lien()) { statut('Home Assistant ne répond pas.'); return; }
    tour++; finSon();
    conversation = null; lignes = [];
    ouvrirFenetre(); statut('Un instant…');
    ouvrirMicro().then(function () { if (fenetre) { lancer('stt'); bip(); } },
      function () { statut("Le micro n'est pas disponible."); fermerPlusTard(5000); });
  }

  function brancher() {
    if (!actif()) { return; }
    var rail = K.el('rail');
    bouton = document.createElement('button');
    bouton.type = 'button'; bouton.className = 'ri vx-b'; bouton.setAttribute('aria-label', 'Parler à ' + (C.voix.nom || "l'assistant"));
    bouton.innerHTML = '<span class="ic c7"><svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="#0A1338" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + MICRO + '"/></svg><i class="vx-point"></i></span>Parler';
    bouton.addEventListener('click', function (ev) { ev.stopPropagation(); toucher(); });
    rail.appendChild(bouton);
    window.setInterval(verifier, 2000);
  }

  brancher();
  return { etat: function () { return etat; }, toucher: toucher, arreter: arreter };
})();
