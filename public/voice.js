// Voice assistant: microphone button in the left column, wake word, and the conversation window.
// The tablet only sends sound: Home Assistant does everything else through its Assist pipeline (wake word with
// openWakeWord, speech to text, the conversation agent, text to speech). The pipeline id comes from local.js (C.voix).
// Needs a secure page (HTTPS) for the microphone, and Fully Kiosk's "Enable Microphone Access".
// States: 'repos' (nothing), 'eveil' (sound streams to the wake word stage), 'ecoute' (a sentence is being heard),
// 'reflexion' (Home Assistant is answering), 'parle' (the answer plays), 'attente' (the window is open and the tablet waits
// for a voice before sending anything: speech to text invents words out of silence, so silence is never sent),
// 'enreg' (hidden recording mode, wake word paused).
window.Voix = (function () {
  'use strict';
  var C = window.TABLETTE, HA = window.HA, K = window.Commun;
  var MICRO = 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3M9 21h6';
  var etat = 'repos', tour = 0, gestion = null, lienRun = 0, conversation = null, suite = false, reponduTour = 0;
  var micro = null, ctx = null, noeud = null, demarrage = null, son = null, fermeture = null, lignes = [];
  var bouton = null, fenetre = null;
  // Voice detection on the tablet (only to know when to start sending): noise floor and level, in 16-bit units.
  var bruit = 60, fort = 0, avant = [], phrase = [], local = false, rejouer = null, finAttente = null, relances = 0, rates = 0, lent = null, enCours = null, dit = '', finVoix = null, finGuet = null;
  var SEUIL_MIN = (C.voix && C.voix.seuil) || 140;
  // The page decides when the sentence is over (Home Assistant's own detector cut sentences after the first word):
  // it ends after FIN_CALME ms of quiet once a voice was heard, or when no voice came, or after MAX_PHRASE ms.
  var FIN_CALME = (C.voix && C.voix.calme) || 1600, SANS_VOIX = 6000, MAX_PHRASE = 15000;
  var attenteDepuis = 0, ecouteDepuis = 0, voixVue = false, calme = 0, dernierRms = 0, presque = 0;
  var journal = [];
  var pretLien = 0, pretDemande = 0;

  function actif() { return !!(C.voix && C.voix.pipeline); }
  function veutEveil() { return actif() && HA.valeur(C.entites.ecouteEveil) === 'on'; }
  function base() { return String(C.ha).replace(/^ws/, 'http').replace(/\/api\/websocket$/, ''); }

  // ===== Microphone =====
  function ouvrirMicro() {
    if (noeud) { return Promise.resolve(); }
    if (demarrage) { return demarrage; }
    if (!navigator.mediaDevices || !window.AudioWorkletNode) { return Promise.reject(new Error('micro-absent')); }
    demarrage = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: true, channelCount: 1 } })
      .then(function (flux) {
        micro = flux;
        ctx = ctx || new window.AudioContext();
        return ctx.audioWorklet.addModule('voice-worklet.js?v=' + C.version).then(function () {
          var src = ctx.createMediaStreamSource(flux);
          noeud = new window.AudioWorkletNode(ctx, 'micro-pcm', { processorOptions: { gain: Number(C.voix.gain) || 4 } });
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
    var parle = niveau(pcm);
    if (etat === 'enreg') { morceauEnreg(pcm); return; }
    if (etat === 'attente') {
      // The chime of bip() is still in the room for a moment: it is not a voice.
      if (Date.now() - attenteDepuis < 700) { avant = []; fort = 0; return; }
      avant.push(pcm); if (avant.length > 12) { avant.shift(); }
      if (parle) { window.clearTimeout(finAttente); lancer('stt'); }
      return;
    }
    // A sentence run is starting: keep the sound until Home Assistant gives its handler id, then send it all.
    if (etat === 'ecoute' && gestion === null) { avant.push(pcm); if (avant.length > 40) { avant.shift(); } return; }
    if (gestion === null || (etat !== 'eveil' && etat !== 'ecoute')) { return; }
    if (avant.length) { avant.forEach(envoyerSon); avant = []; }
    envoyerSon(pcm);
    if (etat === 'ecoute') { surveiller(parle); }
  }
  function debutEcoute() { phrase = []; ecouteDepuis = Date.now(); voixVue = false; calme = 0; presque = 0; journal = [Math.round(bruit)]; }
  // Within a sentence: a voice, then a pause long enough, means it is over. The first 400 ms are ignored after the
  // wake word (its end is still in the sound).
  function surveiller(parle) {
    var t = Date.now() - ecouteDepuis;
    if (!ecouteDepuis || t < 400) { return; }
    // Lower thresholds than the start of a sentence: a far voice is only a little above the room noise.
    presque = dernierRms > Math.max(bruit * 2.2, 90) ? presque + 1 : 0;
    if (parle || presque >= 2) { voixVue = true; calme = 0; } else if (dernierRms < Math.max(bruit * 1.8, 80)) { calme += 80; }
    if (journal.length < 400) { journal.push(Math.round(dernierRms)); }
    if ((voixVue && calme >= FIN_CALME) || (!voixVue && t >= SANS_VOIX) || t >= MAX_PHRASE) {
      journal.push(voixVue ? 'fin-calme' : (t >= MAX_PHRASE ? 'fin-max' : 'fin-sans-voix'), t); ecouteDepuis = 0; finSon(); etat = 'reflexion'; statut('Je réfléchis…'); patience(tour); dessiner();
    }
  }
  function envoyerSon(pcm) {
    var t = new Uint8Array(pcm.byteLength + 1);
    t[0] = gestion; t.set(new Uint8Array(pcm), 1);
    HA.binaire(t.buffer);
    // Keep the sentence: if the local recognizer does not know it, the same sound goes to Google.
    if (etat === 'ecoute' && phrase.length < 400) { phrase.push(pcm); }
  }
  // Level of a chunk against the noise floor of the room. True after two loud chunks in a row (160 ms).
  function niveau(pcm) {
    var a = new Int16Array(pcm), s = 0, i, n = 0, rms;
    for (i = 0; i < a.length; i += 4) { s += a[i] * a[i]; n++; }
    rms = Math.sqrt(s / n); dernierRms = rms;
    if (rms < bruit * 2.5) { bruit = bruit * 0.97 + rms * 0.03; } else { bruit *= 1.0005; }
    fort = rms > Math.max(bruit * 4, SEUIL_MIN) ? fort + 1 : 0;
    return fort >= 2;
  }
  // The window is open: wait for a voice (up to ms), then hear the sentence. Nothing heard: the conversation ends.
  function attendreVoix(ms) {
    tour++; finSon(); etat = 'attente'; avant = []; fort = 0; attenteDepuis = Date.now();
    statut("Je t'écoute…"); dessiner();
    window.clearTimeout(finAttente);
    finAttente = window.setTimeout(function () {
      if (etat !== 'attente') { return; }
      etat = 'repos'; conversation = null;
      statut(lignes.length ? '' : "Je n'ai rien entendu.");
      fermerPlusTard(3000);
      dessiner();
    }, ms);
  }
  // A lone handler byte tells Home Assistant the sound is over.
  function finSon() {
    if (gestion === null) { return; }
    HA.binaire(new Uint8Array([gestion]).buffer);
    gestion = null;
  }

  // A soft three-note chime (0.71.2): the tablet heard the wake word (or the button) and is listening.
  // Each note is a sine with a quiet octave above it (a small bell), a quick attack and a soft decay; all is quiet
  // after about 0.65 s.
  function bip() {
    if (!ctx) { return; }
    var t = ctx.currentTime;
    [[784, 0], [988, 0.09], [1175, 0.18]].forEach(function (n) {
      [[n[0], 0.16], [n[0] * 2, 0.035]].forEach(function (p) {
        var o = ctx.createOscillator(), g = ctx.createGain(), d = t + n[1];
        o.type = 'sine'; o.frequency.value = p[0]; o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.0001, d);
        g.gain.exponentialRampToValueAtTime(p[1], d + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, d + 0.45);
        o.start(d); o.stop(d + 0.47);
      });
    });
  }

  // Greeting at the wake word (0.77.0): instead of the chime, Lexie says a sentence (voix.salut in
  // local.js), made once by the text to speech engine of Home Assistant, which keeps it in its cache. The wake word run
  // is dropped (its events are ignored) and the tablet starts hearing the sentence only once the greeting is over, so it
  // does not hear itself. If the sentence cannot be had or played within 4 seconds, the chime plays as before.
  // Since 0.77.2 the sentence run starts right away (as before 0.77.0): waiting for a voice louder than the room missed
  // the voice when music played near the tablet.
  // A greeting that starts then freezes is dropped after 4 seconds without progress (0.78.0).
  function saluer() {
    var s = C.voix.salut, n, fait = false, id, garde;
    tour++; n = tour; finSon(); gestion = null;
    etat = 'salut'; ouvrirFenetre(); statut(''); dessiner();
    function ecouter(chime) {
      if (fait || n !== tour) { return; }
      fait = true; window.clearTimeout(garde); arreterSon();
      if (chime) { bip(); }
      statut("J'écoute…");
      lancer('stt');
    }
    if (!s || !s.texte) { ecouter(true); return; }
    garde = window.setTimeout(function () { ecouter(true); }, 4000);
    id = 'media-source://tts/' + s.tts + '?message=' + encodeURIComponent(s.texte) + '&language=' + encodeURIComponent(s.langue) +
      (s.voix ? '&voice=' + encodeURIComponent(s.voix) : '');
    if (!HA.demander({ type: 'media_source/resolve_media', media_content_id: id }, function (r) {
      var m = r && r.url && /\/api\/tts_proxy\/([A-Za-z0-9_-]+\.(?:mp3|wav|flac|ogg))(?:\?|$)/.exec(r.url);
      if (fait || n !== tour) { return; }
      if (!m) { ecouter(true); return; }
      son = new window.Audio('/tts?f=' + encodeURIComponent(m[1]));
      // Quieter than the answers (0.77.1): at full volume the sentence made the tablet speaker crackle.
      son.volume = s.volume > 0 && s.volume <= 1 ? s.volume : 0.6;
      son.onplaying = function () { window.clearTimeout(garde); };
      finGuet = K.surveillerSon(son, 6, 4, function () { ecouter(false); });
      son.onended = function () { ecouter(false); };
      son.onerror = function () { ecouter(true); };
      son.play().catch(function () { if (son) { son.onended = son.onerror = null; son = null; } ecouter(true); });
    })) { ecouter(true); }
  }

  // ===== Assist pipeline =====
  // stage: 'wake_word' (waits for the wake word, then hears the sentence) or 'stt' (hears a sentence right away).
  function lancer(stage) {
    var n = ++tour, o;
    finSon();
    gestion = null; lienRun = HA.lien(); reponduTour = 0;
    // The wake word stage stops after input.timeout seconds (3 by default): one hour here, then it starts again.
    // The run stops after the answer text: the pipeline's own audio is a stream that Android's player cannot read,
    // so the page asks Home Assistant for a plain audio file of the answer (parler) and Fully plays it.
    // Speech-to-Phrase (local, instant) first when local.js names its pipeline; Google only if it does not know the sentence.
    local = !!C.voix.pipelineLocal;
    o = { type: 'assist_pipeline/run', start_stage: stage, end_stage: 'intent', pipeline: C.voix.pipelineLocal || C.voix.pipeline,
      input: { sample_rate: 16000, timeout: 3600, no_vad: true }, timeout: stage === 'wake_word' ? 3700 : 60 };
    if (stage === 'wake_word') { avant = []; }
    if (stage !== 'wake_word' && conversation) { o.conversation_id = conversation; }
    etat = stage === 'wake_word' ? 'eveil' : 'ecoute';
    if (etat === 'ecoute') { debutEcoute(); }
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
        if (rejouer && gestion !== null) { r = rejouer; rejouer = null; r.forEach(envoyerSon); finSon(); }
        aParler = []; finTexte = false; ditJusqua = 0; joue = false;
        break;
      case 'wake_word-end':
        if (!d.wake_word_output || !d.wake_word_output.wake_word_id) { break; }
        if (window.fully && window.fully.stopScreensaver) { try { window.fully.stopScreensaver(); } catch (e) { /* nothing */ } }
        conversation = null; lignes = []; relances = 0;
        saluer();
        break;
      case 'stt-vad-end':
        finSon(); etat = 'reflexion'; statut('Je réfléchis…'); patience(n);
        break;
      case 'stt-end':
        finSon(); etat = 'reflexion';
        t = d.stt_output && d.stt_output.text ? String(d.stt_output.text).trim() : '';
        if (t) { ligne('moi', t); statut('Je réfléchis…'); dernier = t; occupe = 0; }
        patience(n);
        break;
      case 'intent-progress':
        // The answer arrives in pieces: show it as it comes.
        t = d.chat_log_delta && d.chat_log_delta.content;
        if (t) {
          if (!enCours) { enCours = ['elle', '']; lignes.push(enCours); ouvrirFenetre(); }
          enCours[1] += t; redessinerLignes();
          // Complete sentences go to the voice right away (20 letters at least, so a short « Oui. » waits).
          t = /^[\s\S]*[.!?\u2026](?=\s)/.exec(enCours[1].slice(ditJusqua));
          if (t && t[0].trim().length >= 20) { ditJusqua += t[0].length; direMorceau(t[0], n); }
        }
        break;
      case 'intent-end':
        r = d.intent_output || {};
        if (r.conversation_id) { conversation = r.conversation_id; }
        suite = !!r.continue_conversation;
        t = r.response && r.response.speech && r.response.speech.plain ? r.response.speech.plain.speech : '';
        // Google's model is sometimes overloaded (error 503): the agent then answers with Google's raw English
        // error. Hide it and ask again with the same sentence (twice at most), then say it plainly in French.
        if (r.response && r.response.response_type === 'error' && SURCHARGE.test(t)) {
          if (enCours) { lignes.splice(lignes.indexOf(enCours), 1); enCours = null; redessinerLignes(); }
          window.clearTimeout(lent);
          if (dernier && occupe < 2) { occupe++; reessayer(dernier, occupe); break; }
          t = 'Google est débordé en ce moment. Réessaie dans une minute.';
        }
        if (enCours) { if (t) { enCours[1] = t; } redessinerLignes(); } else if (t) { ligne('elle', t); }
        if (t || enCours) { reponduTour = n; }
        dit = t || (enCours ? enCours[1] : '');
        enCours = null; window.clearTimeout(lent);
        statut('');
        finTexte = true;
        if (dit.length > ditJusqua && dit.slice(ditJusqua).trim()) { direMorceau(dit.slice(ditJusqua), n); }
        else if (ditJusqua && !joue && !aParler.length) { finTour(n); }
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

  // The local recognizer only knows the commands of the house: anything else (a question, a name it does not know)
  // comes back without text. Send the same recorded sentence to the Google pipeline, in the same conversation.
  function versGoogle() {
    var n = ++tour, o = { type: 'assist_pipeline/run', start_stage: 'stt', end_stage: 'intent', pipeline: C.voix.pipeline,
      input: { sample_rate: 16000, no_vad: true }, timeout: 60 };
    local = false; rejouer = phrase; phrase = []; gestion = null;
    if (conversation) { o.conversation_id = conversation; }
    etat = 'reflexion'; statut('Je réfléchis…'); patience(n);
    if (!HA.executer(o, function (r, msg) { if (n === tour && msg && !msg.success) { erreur(n, 'refus'); } }, function (ev) { evenement(n, ev); })) {
      rejouer = null; erreur(n, 'refus');
    }
    dessiner();
  }

  // Same sentence again, after a short pause, in the same conversation (Google overloaded).
  var SURCHARGE = /\b503\b|UNAVAILABLE|high demand|overloaded|problem getting a response/i, dernier = '', occupe = 0;
  function reessayer(texte, essai) {
    var n = ++tour;
    etat = 'reflexion'; statut((C.voix.nom || 'Lexie') + ' est occupée, je réessaie…');
    window.setTimeout(function () {
      if (n !== tour) { return; }
      var o = { type: 'assist_pipeline/run', start_stage: 'intent', end_stage: 'intent', pipeline: C.voix.pipeline, input: { text: texte } };
      if (conversation) { o.conversation_id = conversation; }
      patience(n);
      if (!HA.executer(o, function (r, msg) { if (n === tour && msg && !msg.success) { erreur(n, 'refus'); } }, function (ev) { evenement(n, ev); })) {
        erreur(n, 'refus');
      }
    }, 1500 * essai);
    dessiner();
  }

  // A slow answer: say so instead of leaving "Je réfléchis…" alone on screen.
  function patience(n) {
    window.clearTimeout(lent);
    lent = window.setTimeout(function () {
      if (n !== tour || etat !== 'reflexion') { return; }
      statut('Ça prend plus de temps que d\'habitude…');
      // Gemini sometimes hangs for minutes when it is overloaded: give up after 20 s in all.
      lent = window.setTimeout(function () { if (n === tour && etat === 'reflexion') { erreur(n, 'trop-lent'); } }, 12000);
    }, 8000);
  }

  function erreur(n, code) {
    if (n !== tour) { return; }
    window.clearTimeout(lent); enCours = null;
    finSon();
    if (etat === 'eveil') { etat = 'repos'; window.setTimeout(verifier, code === 'wake-word-timeout' ? 200 : 3000); dessiner(); return; }
    if (code === 'stt-no-text-recognized' && local && phrase.length > 3) { versGoogle(); return; }
    // Google sometimes gives back no text for a real sentence: while the window is open, ask once more
    // (twice in a row at most) instead of ending the conversation.
    if ((code === 'stt-no-text-recognized' || code === 'stt-stream-failed') && fenetre && rates < 2) {
      rates++; relances++; suite = false;
      bip(); attendreVoix(8000);
      statut("Je n'ai pas bien compris. Peux-tu répéter?");
      return;
    }
    rates = 0;
    // Nothing heard during a conversation: it ends quietly.
    if (code === 'stt-no-text-recognized' || code === 'stt-stream-failed' || code === 'wake-word-timeout') {
      statut(lignes.length ? '' : "Je n'ai rien entendu.");
    } else if (code === 'trop-lent') {
      statut('Google ne répond pas en ce moment. Réessaie dans une minute.');
    } else if (code === 'timeout') {
      statut('Home Assistant a mis trop de temps à répondre. Réessaie.');
    } else {
      statut("Oups, l'assistant n'a pas pu répondre.");
    }
    tour++; etat = 'repos'; suite = false; conversation = null;
    fermerPlusTard(lignes.length ? 8000 : 4000);
    dessiner();
  }

  // A plain audio file of the answer, from the text to speech engine of local.js (voix.tts, voix.langue, voix.voix).
  // Piper reads symbols badly: say times, degrees and signs the way people say them. The window keeps the written text.
  function aDire(t) {
    return String(t)
      .replace(/(\d{1,2})\s*(?:h|:)\s*00\b/g, '$1 heures')
      .replace(/(\d{1,2})\s*(?:h|:)\s*(\d{2})\b/g, '$1 heures $2')
      .replace(/\b(\d{1,2})\s*h\b/g, '$1 heures')
      .replace(/(^|[\s(])[-\u2212](\d)/g, '$1moins $2')
      .replace(/\s*°\s*C\b/g, ' degrés').replace(/\s*°/g, ' degrés')
      .replace(/\s*%/g, ' pour cent')
      .replace(/\bkm\/h\b/g, 'kilomètres à l\'heure').replace(/\bmm\b/g, 'millimètres').replace(/\bcm\b/g, 'centimètres')
      .replace(/(\d),(\d)/g, '$1 virgule $2').replace(/\b0(\d) heure/g, '$1 heure')
      .replace(/\b1 heures\b/g, '1 heure').replace(/\b1 degrés\b/g, '1 degré');
  }
  // The answer is spoken in pieces (0.74.0): each complete sentence is turned into sound as soon as it arrives, and
  // the pieces play one after the other. The next piece is prepared while the current one plays.
  var aParler = [], finTexte = false, ditJusqua = 0, joue = false;
  function direMorceau(texte, n) {
    var v = C.voix, m = { url: null, pret: false }, id = 'media-source://tts/' + (v.tts || 'tts.google_ai_tts') + '?message=' +
      encodeURIComponent(aDire(texte.trim())) + '&language=' + encodeURIComponent(v.langue || 'fr-FR') +
      (v.voix ? '&voice=' + encodeURIComponent(v.voix) : '');
    m.longueur = texte.length;
    aParler.push(m); etat = 'parle';
    // No address from Home Assistant after 15 seconds: this piece is skipped (its text stays on screen).
    window.setTimeout(function () { if (!m.pret) { m.pret = true; if (n === tour && !joue) { morceauSuivant(n); } } }, 15000);
    if (!HA.demander({ type: 'media_source/resolve_media', media_content_id: id }, function (r) {
      if (m.pret) { return; }
      m.pret = true;
      if (r && r.url) { m.url = /^https?:/.test(r.url) ? r.url : base() + r.url; }
      if (n === tour && !joue) { morceauSuivant(n); }
    })) { m.pret = true; if (!joue) { morceauSuivant(n); } }
  }
  function morceauSuivant(n) {
    if (n !== tour) { return; }
    if (!aParler.length) { joue = false; if (finTexte) { finTour(n); } return; }
    if (!aParler[0].pret) { joue = false; return; }
    var m = aParler.shift();
    if (!m.url) { morceauSuivant(n); return; }
    joue = true; etat = 'parle'; finMorceau = m.longueur;
    jouer(m.url, n);
  }
  var finMorceau = 0;

  // The answer comes from Home Assistant in plain http, in pieces without a length: the HTTPS page cannot play it
  // (mixed content) and the Android player of Fully Kiosk does not read it. The tablet server relays the whole file
  // (/tts, same origin, with its length), so the page plays it itself and knows when it ends. If the relay fails,
  // Fully Kiosk tries the original address, with the length estimated from the text. A sound that freezes on the way
  // must not hold the conversation (0.78.0): started, the next piece plays; never started, Fully Kiosk tries.
  function jouer(url, n) {
    var m = /\/api\/tts_proxy\/([A-Za-z0-9_-]+\.(?:mp3|wav|flac|ogg))(?:\?|$)/.exec(url);
    etat = 'parle';
    arreterSon();
    if (!m) { jouerFully(url, n); return; }
    son = new window.Audio('/tts?f=' + encodeURIComponent(m[1]));
    son.onended = function () { arreterSon(); if (n === tour) { morceauSuivant(n); } };
    son.onerror = function () { arreterSon(); if (n === tour) { jouerFully(url, n); } };
    son.play().catch(function () { if (son && n === tour) { arreterSon(); jouerFully(url, n); } });
    if (son) {
      finGuet = K.surveillerSon(son, 15, 5, function (parti) {
        arreterSon();
        if (n !== tour) { return; }
        if (parti) { morceauSuivant(n); } else { jouerFully(url, n); }
      });
    }
  }
  function jouerFully(url, n) {
    if (window.fully && typeof window.fully.playSound === 'function') {
      try {
        window.fully.playSound(url, false);
        finVoix = window.setTimeout(function () { finVoix = null; if (n === tour) { morceauSuivant(n); } }, 1500 + Math.max(1500, finMorceau * 85));
        return;
      } catch (e) { /* nothing more to try */ }
    }
    morceauSuivant(n);
  }
  function arreterSon() {
    if (finGuet) { finGuet(); finGuet = null; }
    if (finVoix) { window.clearTimeout(finVoix); finVoix = null; try { window.fully.stopSound(); } catch (e) { /* nothing */ } }
    if (son) { son.onended = son.onerror = null; try { son.pause(); } catch (e) { /* nothing */ } son = null; } }

  // After the answer, the conversation goes on without the wake word: once the spoken answer is over (and a short
  // pause, so the end of the voice in the room is not heard as a new sentence), the tablet listens again for 8 seconds,
  // with no limit on the number of turns (0.76.1).
  // No voice: the window closes and listening for the wake word starts again.
  function finTour(n) {
    if (n !== tour) { return; }
    window.clearTimeout(lent); enCours = null;
    if (reponduTour !== n) { statut("Pas de réponse cette fois. Réessaie."); }
    if (fenetre && reponduTour === n) {
      suite = false; relances++; rates = 0; statut('');
      window.setTimeout(function () { if (n === tour && fenetre) { bip(); attendreVoix(8000); } }, 500);
      return;
    }
    tour++; etat = 'repos'; suite = false;
    fermerPlusTard(10000);
    dessiner();
    window.setTimeout(verifier, 300);
  }

  // Ends everything now (Close button, or the switch turned off).
  function arreter() {
    window.clearTimeout(finAttente); window.clearTimeout(lent); enCours = null;
    tour++; finSon(); arreterSon(); etat = 'repos'; suite = false; conversation = null;
    fermerFenetre(); dessiner();
  }

  // Home Assistant holds its own start-up until a running wake word run ends (five minutes at most). So the wake word
  // only starts once Home Assistant says it is fully started: asked once per link, then every 2 seconds until it is.
  function haPret(l) {
    if (pretLien === l) { return true; }
    if (Date.now() - pretDemande < 1900) { return false; }
    pretDemande = Date.now();
    HA.demander({ type: 'get_config' }, function (r) { if (r && r.state === 'RUNNING' && HA.lien() === l) { pretLien = l; } });
    return false;
  }

  // Every 2 seconds: start or stop listening for the wake word, follow a lost link.
  function verifier() {
    var l = HA.lien();
    if (etat === 'enreg') { return; }
    if (etat !== 'repos' && lienRun && l !== lienRun) { tour++; gestion = null; etat = 'repos'; if (fenetre) { statut('Home Assistant ne répond pas.'); fermerPlusTard(4000); } }
    if (!actif()) { return; }
    if (etat === 'eveil' && !veutEveil()) { tour++; finSon(); etat = 'repos'; }
    if (etat === 'repos' && !fenetre && !veutEveil() && micro) { fermerMicro(); }
    if (etat === 'repos' && !fenetre && veutEveil() && l && haPret(l)) {
      ouvrirMicro().then(function () { if (etat === 'repos' && !fenetre && veutEveil()) { lancer('wake_word'); } }, function () { /* tried again in 2 seconds */ });
    }
    dessiner();
  }

  // ===== The conversation window =====
  // Fully Kiosk's screensaver covers the page and cuts the conversation: it is held off while the window is open
  // (timeToScreensaverV2 at 0), then the usual delay comes back. The usual delay is kept in localStorage, so a reload
  // in the middle of a conversation still puts it back.
  function veille(garder) {
    var f = window.fully, avant;
    if (!f || typeof f.getStringSetting !== 'function') { return; }
    try {
      avant = window.localStorage.getItem('voix-veille');
      if (garder) {
        if (avant === null) { avant = String(f.getStringSetting('timeToScreensaverV2') || ''); if (avant === '0' || avant === '') { return; } window.localStorage.setItem('voix-veille', avant); }
        f.setStringSetting('timeToScreensaverV2', '0');
      } else if (avant !== null) {
        f.setStringSetting('timeToScreensaverV2', avant); window.localStorage.removeItem('voix-veille');
      }
    } catch (e) { /* nothing */ }
  }
  function ouvrirFenetre() {
    window.clearTimeout(fermeture);
    if (fenetre) { return; }
    veille(true);
    fenetre = document.createElement('div'); fenetre.id = 'p-voix';
    fenetre.innerHTML = '<div class="vx"><div class="pp-h">' + (C.voix.image ? '<img class="vx-av" alt="">' : '') +
      '<h3 class="gt">' + K.propre(C.voix.nom || 'Assistant') + '</h3>' +
      '<button type="button" class="pp-f" data-vxf="1">Fermer</button></div><div class="vx-c"></div><div class="vx-s"></div></div>';
    fenetre.addEventListener('click', function (ev) {
      ev.stopPropagation();
      if (ev.target === fenetre || ev.target.closest('[data-vxf]')) { arreter(); }
    });
    K.el('s').appendChild(fenetre);
    portrait();
    redessinerLignes();
  }
  function fermerFenetre() {
    window.clearTimeout(fermeture);
    if (fenetre && fenetre.parentNode) { fenetre.parentNode.removeChild(fenetre); }
    fenetre = null; lignes = [];
    veille(false);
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
    s.textContent = t; s.className = 'vx-s' + (t ? '' : ' vide') + (etat === 'ecoute' || etat === 'attente' ? ' ecoute' : '');
  }

  // The assistant's picture (local.js: voix.image, and voix.imageParle while she speaks, with a soft glow).
  // A picture that does not load is hidden, the window stays as it was.
  function portrait() {
    var im = fenetre && fenetre.querySelector('.vx-av'), v = C.voix, src;
    if (!im) { return; }
    src = etat === 'parle' && v.imageParle ? v.imageParle : v.image;
    if (im.getAttribute('src') !== src) { im.style.visibility = ''; im.onerror = function () { im.style.visibility = 'hidden'; }; im.setAttribute('src', src); }
    im.className = 'vx-av' + (etat === 'parle' ? ' parle' : '');
  }

  // ===== Hidden recording mode: real voices to train the wake word =====
  // A long press (2 s) on the Parler button opens it. Each press of the red button records what openWakeWord would
  // hear (same 16 kHz sound, same gain) and sends it to the tablet server (/enreg), which keeps it out of the public
  // repo. Words: a bip, then 2.4 s. House noise: up to one minute, to teach the model what is NOT the wake word.
  // Wake word listening is paused while the mode is open.
  var rec = null;
  // The assistant's name comes from local.js (voix.nom): the recorded phrases are "Hey <name>" and "OK <name>".
  var NOM = K.propre(C.voix.nom || 'Lexie');
  var SORTES = { hey: 'Hey ' + NOM, ok: 'OK ' + NOM, bruit: 'Bruit de la maison' };
  var MOT_MS = 2400, BRUIT_MS = 60000;
  function ouvrirEnreg() {
    var v = '1';
    if (rec) { return; }
    arreter(); tour++; finSon(); etat = 'enreg';
    veille(true);
    try { v = window.localStorage.getItem('voix-enreg') || '1'; } catch (e) { /* nothing */ }
    rec = { voix: v, sorte: 'hey', actif: false, morceaux: [], fin: 0, minuterie: null, dernier: null, compte: null, envoi: false, el: document.createElement('div') };
    rec.el.id = 'p-voix';
    rec.el.innerHTML = '<div class="vx en"><div class="pp-h"><h3 class="gt">Enregistrer pour ' + NOM + '</h3>' +
      '<button type="button" class="pp-f" data-ef="1">Fermer</button></div><div class="vx-c en-c"></div><div class="vx-s"></div></div>';
    rec.el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      ev.stopPropagation();
      if (!b || !rec) { return; }
      if (b.hasAttribute('data-ef')) { fermerEnreg(); return; }
      if (rec.actif) { if (b.hasAttribute('data-go')) { finEnreg(true); } return; }
      if (b.getAttribute('data-voix')) { rec.voix = b.getAttribute('data-voix'); try { window.localStorage.setItem('voix-enreg', rec.voix); } catch (e) { /* nothing */ } }
      if (b.getAttribute('data-sorte')) { rec.sorte = b.getAttribute('data-sorte'); }
      if (b.hasAttribute('data-go')) { debutEnreg(); return; }
      if (b.hasAttribute('data-eff')) { effacerDernier(); return; }
      dessinerEnreg();
    });
    K.el('s').appendChild(rec.el);
    dessinerEnreg(); compterEnreg();
    statutEnreg('Un instant…');
    ouvrirMicro().then(function () { statutEnreg(''); }, function () { statutEnreg("Le micro n'est pas disponible."); });
  }
  function fermerEnreg() {
    if (!rec) { return; }
    window.clearInterval(rec.minuterie);
    if (rec.el.parentNode) { rec.el.parentNode.removeChild(rec.el); }
    rec = null; etat = 'repos';
    veille(false);
    window.setTimeout(verifier, 300);
  }
  function statutEnreg(t) { var s = rec && rec.el.querySelector('.vx-s'); if (s) { s.textContent = t; s.className = 'vx-s' + (t ? '' : ' vide') + (rec.actif ? ' ecoute' : ''); } }
  function dessinerEnreg() {
    var c = rec && rec.el.querySelector('.en-c'), h = '', i, k, n = rec && rec.compte, moi;
    if (!c) { return; }
    h += '<div class="en-r"><span class="en-t">Qui parle?</span>';
    for (i = 1; i <= 6; i++) { h += '<button type="button" class="pp-f' + (rec.voix === String(i) ? ' choisi' : '') + '" data-voix="' + i + '">Voix ' + i + '</button>'; }
    h += '</div><div class="en-r"><span class="en-t">Quoi?</span>';
    for (k in SORTES) { if (SORTES.hasOwnProperty(k)) { h += '<button type="button" class="pp-f' + (rec.sorte === k ? ' choisi' : '') + '" data-sorte="' + k + '">' + SORTES[k] + (k === 'bruit' ? ' (1 min)' : '') + '</button>'; } }
    h += '</div><p class="en-a">' + (rec.sorte === 'bruit' ?
      'Appuie, puis laisse la vie normale continuer : télé, jasette, vaisselle. Personne ne dit « ' + NOM + ' ».' :
      'Appuie, attends le bip, puis dis « ' + SORTES[rec.sorte] + ' » une seule fois. Change de place et de ton d\'une fois à l\'autre.') + '</p>';
    h += '<div class="en-r en-centre"><button type="button" class="en-go' + (rec.actif ? ' actif' : '') + '" data-go="1">' + (rec.actif ? (rec.sorte === 'bruit' ? 'Arrêter' : 'J\'écoute…') : '● Enregistrer') + '</button>' +
      (rec.dernier && !rec.actif ? '<button type="button" class="pp-f" data-eff="1">Effacer le dernier</button>' : '') + '</div>';
    if (n) {
      moi = (n.par_voix && n.par_voix['voix ' + rec.voix]) || {};
      h += '<p class="en-n">Voix ' + rec.voix + ' : ' + (moi.hey || 0) + ' ' + SORTES.hey + ', ' + (moi.ok || 0) + ' ' + SORTES.ok + '.<br>En tout : ' + n.hey + ' ' + SORTES.hey + ', ' + n.ok + ' ' + SORTES.ok + ', ' +
        Math.round(n.secondes_bruit / 60) + ' min de bruit.</p>';
    }
    c.innerHTML = h;
  }
  function compterEnreg() {
    window.fetch('/enreg?compte', { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (d) { if (rec) { rec.compte = d; dessinerEnreg(); } }, function () { /* the count waits for the next recording */ });
  }
  function debutEnreg() {
    if (!noeud) { statutEnreg("Le micro n'est pas disponible."); return; }
    if (rec.envoi) { return; }
    rec.morceaux = []; rec.actif = true; rec.dernierFort = 0; rec.fortMax = 0;
    if (rec.sorte !== 'bruit') {
      bip();
      // The chime is still in the room for a moment: the recording starts once it is over.
      rec.fin = 0; window.setTimeout(function () { if (rec && rec.actif) { rec.fin = Date.now() + MOT_MS; statutEnreg('Parle maintenant!'); } }, 700);
    } else {
      rec.fin = Date.now() + BRUIT_MS;
      rec.minuterie = window.setInterval(function () { if (rec && rec.actif) { statutEnreg('Enregistrement du bruit… ' + Math.max(0, Math.ceil((rec.fin - Date.now()) / 1000)) + ' s'); } }, 1000);
      statutEnreg('Enregistrement du bruit… 60 s');
    }
    dessinerEnreg();
  }
  // One 80 ms chunk while the mode is open (called from morceau()).
  function morceauEnreg(pcm) {
    if (!rec || !rec.actif || !rec.fin) { return; }
    rec.morceaux.push(pcm);
    // The first two chunks can still hold the end of the bip: kept in the sound, not counted as a voice.
    if (rec.morceaux.length <= 2) { return; }
    rec.dernierFort = dernierRms > Math.max(bruit * 4, SEUIL_MIN) ? rec.dernierFort + 1 : 0;
    rec.fortMax = Math.max(rec.fortMax, rec.dernierFort);
    if (Date.now() >= rec.fin) { finEnreg(false); }
  }
  function finEnreg(arret) {
    var mot = rec.sorte !== 'bruit', duree = rec.morceaux.length * 80;
    window.clearInterval(rec.minuterie);
    rec.actif = false;
    if (arret && mot) { rec.morceaux = []; statutEnreg(''); dessinerEnreg(); return; }
    // Checked on the tablet before sending: a word must be heard, and not cut at the end.
    if (mot && rec.fortMax < 2) { statutEnreg("Je n'ai rien entendu. Recommence, un peu plus fort ou plus près."); dessinerEnreg(); return; }
    if (mot && rec.dernierFort >= 2) { statutEnreg('Coupé à la fin. Recommence, en parlant tout de suite après le bip.'); dessinerEnreg(); return; }
    if (!mot && duree < 5000) { statutEnreg('Trop court pour être gardé.'); dessinerEnreg(); return; }
    envoyerEnreg(new window.Blob(rec.morceaux, { type: 'application/octet-stream' }));
    rec.morceaux = [];
  }
  function envoyerEnreg(corps) {
    rec.envoi = true; statutEnreg('Envoi…'); dessinerEnreg();
    window.fetch('/enreg?sorte=' + rec.sorte + '&voix=' + rec.voix, { method: 'POST', body: corps, headers: { 'Content-Type': 'application/octet-stream' } })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok) { throw new Error(d.erreur || 'envoi'); } return d; }); })
      .then(function (d) { if (!rec) { return; } rec.envoi = false; rec.dernier = d.nom; rec.compte = d.compte; statutEnreg('Gardé. Merci!'); dessinerEnreg(); },
        function () { if (!rec) { return; } rec.envoi = false; statutEnreg("L'envoi n'a pas marché. Recommence."); dessinerEnreg(); });
  }
  function effacerDernier() {
    var nom = rec.dernier;
    if (!nom) { return; }
    window.fetch('/enreg?effacer=' + encodeURIComponent(nom), { method: 'POST' }).then(function (r) { return r.json(); })
      .then(function (d) { if (!rec) { return; } rec.dernier = null; if (d.compte) { rec.compte = d.compte; } statutEnreg('Effacé.'); dessinerEnreg(); },
        function () { statutEnreg("Pas pu l'effacer."); });
  }

  // ===== The button in the left column =====
  function dessiner() {
    portrait();
    if (!bouton) { return; }
    bouton.className = 'ri vx-b' + (etat === 'ecoute' || etat === 'reflexion' || etat === 'parle' || etat === 'attente' || etat === 'salut' ? ' ici' : '') + (etat === 'eveil' ? ' eveil' : '') + (etat === 'ecoute' || etat === 'attente' ? ' vx-ecoute' : '');
    if (fenetre) { statut(fenetre.querySelector('.vx-s').textContent); }
  }
  function toucher() {
    if (etat === 'ecoute' || etat === 'reflexion' || etat === 'parle' || etat === 'attente' || etat === 'salut' || fenetre) { arreter(); return; }
    if (!HA.lien()) { statut('Home Assistant ne répond pas.'); return; }
    tour++; finSon();
    conversation = null; lignes = []; relances = 0;
    ouvrirFenetre(); statut('Un instant…');
    ouvrirMicro().then(function () { if (fenetre) { bip(); attendreVoix(8000); } },
      function () { statut("Le micro n'est pas disponible."); fermerPlusTard(5000); });
  }

  function brancher() {
    if (!actif()) { return; }
    var rail = K.el('rail');
    bouton = document.createElement('button');
    bouton.type = 'button'; bouton.className = 'ri vx-b'; bouton.setAttribute('aria-label', 'Parler à ' + (C.voix.nom || "l'assistant"));
    bouton.innerHTML = '<span class="ic c7"><svg width="31" height="31" viewBox="0 0 24 24" fill="none" stroke="#0A1338" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + MICRO + '"/></svg><i class="vx-point"></i></span>Parler';
    // A long press (2 s) opens the hidden recording mode; the click that ends it does nothing more.
    var appui = null, long = false;
    bouton.addEventListener('pointerdown', function () { long = false; window.clearTimeout(appui); appui = window.setTimeout(function () { long = true; ouvrirEnreg(); }, 2000); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { bouton.addEventListener(t, function () { window.clearTimeout(appui); }); });
    bouton.addEventListener('click', function (ev) { ev.stopPropagation(); if (long) { long = false; return; } toucher(); });
    rail.appendChild(bouton);
    window.setInterval(verifier, 2000);
  }

  veille(false);
  brancher();
  // A typed sentence through the same path (intent, then the spoken answer): used to test without speaking.
  function ecrire(texte) {
    var n;
    arreter(); n = ++tour; lienRun = HA.lien(); reponduTour = 0; conversation = null; lignes = [];
    dernier = texte; occupe = 0;
    ouvrirFenetre(); ligne('moi', texte); etat = 'reflexion'; statut('Je réfléchis…'); patience(n);
    HA.executer({ type: 'assist_pipeline/run', start_stage: 'intent', end_stage: 'intent', pipeline: C.voix.pipeline, input: { text: texte } },
      function (r, msg) { if (n === tour && msg && !msg.success) { erreur(n, 'refus'); } }, function (ev) { evenement(n, ev); });
    dessiner();
  }

  return { etat: function () { return etat; }, ecrire: ecrire, toucher: toucher, arreter: arreter, enregistrer: ouvrirEnreg, bruit: function () { return Math.round(bruit); }, journal: function () { return journal; } };
})();
