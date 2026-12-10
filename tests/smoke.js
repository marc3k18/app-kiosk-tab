// Smoke test in a real browser: loads the home page and the screensaver in headless Chromium, against a fake
// Home Assistant, then opens every tab of every page and every popup. Fails on any JavaScript error.
// No dependencies: Node's http module plays both the web server and the Home Assistant WebSocket, and Chromium is
// driven through --remote-debugging-pipe. Nothing personal: local.js and the entity states are made up here.
// Usage: node tests/smoke.js            (ends with "Smoke test passed: ...")
//        CHROMIUM=/path/to/chrome node tests/smoke.js
// Without Chromium on the machine, it says so and exits 0 (bin/test.sh then reports it as skipped).
'use strict';
var http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
var PUBLIC = path.join(__dirname, '..', 'public');
var TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json' };

function chromium() {
  var c = [process.env.CHROMIUM, '/usr/bin/chromium-headless-shell', '/usr/lib/chromium/chromium-headless-shell', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome'];
  for (var i = 0; i < c.length; i++) { if (c[i] && fs.existsSync(c[i])) { return c[i]; } }
  return '';
}

// ===== Fake Home Assistant: a plausible state for any entity the page asks for =====
var heure = new Date();
function etat(id) {
  var d = id.split('.')[0];
  if (id === 'sun.sun') { return { s: 'above_horizon', a: { elevation: 20, azimuth: 180, next_rising: heure.toISOString(), next_setting: heure.toISOString() } }; }
  if (d === 'weather') { return { s: 'cloudy', a: { temperature: -1, humidity: 80, wind_speed: 10, wind_bearing: 270, pressure: 1012 } }; }
  if (d === 'light') { return { s: 'on', a: { brightness: 128, supported_color_modes: ['brightness'], friendly_name: id } }; }
  if (d === 'climate') { return { s: 'heat', a: { current_temperature: 20, temperature: 21, hvac_modes: ['off', 'heat'], min_temp: 5, max_temp: 30 } }; }
  if (d === 'media_player') { return { s: 'off', a: {} }; }
  if (d === 'alarm_control_panel') { return { s: 'disarmed', a: {} }; }
  if (d === 'input_select' || d === 'select') { return { s: 'Home', a: { options: ['Home', 'Away', 'Night', 'Disarmed'] } }; }
  if (d === 'vacuum') { return { s: 'docked', a: { battery_level: 100 } }; }
  if (d === 'calendar') { return { s: 'off', a: {} }; }
  if (d === 'camera') { return { s: 'idle', a: { access_token: 'x' } }; }
  if (d === 'todo') { return { s: '0', a: {} }; }
  if (d === 'binary_sensor' || d === 'switch' || d === 'input_boolean' || d === 'lock' || d === 'cover' || d === 'fan') { return { s: 'off', a: {} }; }
  if (d === 'input_text' || d === 'text') { return { s: '', a: {} }; }
  if (d === 'sensor' && /saison|season/.test(id)) { return { s: 'winter', a: {} }; }
  return { s: '3', a: { unit_of_measurement: '' } };
}

// Minimal WebSocket (RFC 6455) on the server side: text frames only, client frames are masked.
function trame(texte) {
  var p = Buffer.from(texte), h;
  if (p.length < 126) { h = Buffer.from([0x81, p.length]); }
  else if (p.length < 65536) { h = Buffer.alloc(4); h[0] = 0x81; h[1] = 126; h.writeUInt16BE(p.length, 2); }
  else { h = Buffer.alloc(10); h[0] = 0x81; h[1] = 127; h.writeBigUInt64BE(BigInt(p.length), 2); }
  return Buffer.concat([h, p]);
}
function lien(socket) {
  var tampon = Buffer.alloc(0);
  function envoyer(o) { if (!socket.destroyed) { socket.write(trame(JSON.stringify(o))); } }
  function repondre(m) {
    if (m.type === 'auth') { envoyer({ type: 'auth_ok', ha_version: 'smoke' }); return; }
    if (m.type === 'ping') { envoyer({ id: m.id, type: 'pong' }); return; }
    if (m.type === 'subscribe_entities') {
      var a = {};
      (m.entity_ids || []).forEach(function (id) { a[id] = etat(id); });
      envoyer({ id: m.id, type: 'result', success: true, result: null });
      envoyer({ id: m.id, type: 'event', event: { a: a } });
      return;
    }
    if (m.type === 'weather/subscribe_forecast') {
      envoyer({ id: m.id, type: 'result', success: true, result: null });
      envoyer({ id: m.id, type: 'event', event: { type: 'hourly', forecast: [] } });
      return;
    }
    if (m.type === 'todo/item/list') { envoyer({ id: m.id, type: 'result', success: true, result: { items: [] } }); return; }
    if (m.type === 'call_service') { envoyer({ id: m.id, type: 'result', success: true, result: m.return_response ? { response: {} } : { context: {} } }); return; }
    if (m.type === 'assist_pipeline/run') { envoyer({ id: m.id, type: 'result', success: false, error: { code: 'smoke', message: 'no assist in the smoke test' } }); return; }
    envoyer({ id: m.id, type: 'result', success: true, result: {} });
  }
  socket.on('data', function (morceau) {
    tampon = Buffer.concat([tampon, morceau]);
    for (;;) {
      if (tampon.length < 2) { return; }
      var op = tampon[0] & 0x0f, n = tampon[1] & 0x7f, pos = 2, cle, data, i;
      if (n === 126) { if (tampon.length < 4) { return; } n = tampon.readUInt16BE(2); pos = 4; }
      else if (n === 127) { if (tampon.length < 10) { return; } n = Number(tampon.readBigUInt64BE(2)); pos = 10; }
      if (tampon.length < pos + 4 + n) { return; }
      cle = tampon.slice(pos, pos + 4); data = Buffer.from(tampon.slice(pos + 4, pos + 4 + n));
      for (i = 0; i < data.length; i++) { data[i] ^= cle[i % 4]; }
      tampon = tampon.slice(pos + 4 + n);
      if (op === 8) { socket.end(); return; }
      if (op === 1) { try { repondre(JSON.parse(data.toString())); } catch (e) { /* not JSON: ignored */ } }
    }
  });
  socket.on('error', function () { /* the browser went away */ });
  envoyer({ type: 'auth_required', ha_version: 'smoke' });
}

// ===== Web server: public/, plus a made-up local.js and jeton.js =====
function serveur() {
  var s = http.createServer(function (req, res) {
    var u = decodeURIComponent(req.url.split('?')[0]), f;
    var local = 'window.KIOSK_LOCAL = { ha: "ws://127.0.0.1:' + s.address().port + '/api/websocket", lieu: { lat: 45.5, lon: -73.6 }, calendriers: [], voix: { pipeline: "smoke", nom: "Lexie", mot: "Hey Lexie" } };';
    if (u === '/local.js') { res.writeHead(200, { 'Content-Type': 'text/javascript' }); res.end(local); return; }
    if (u === '/jeton.js') { res.writeHead(200, { 'Content-Type': 'text/javascript' }); res.end('window.TABLETTE_JETON = "smoke-test-token-not-a-real-one";'); return; }
    if (u === '/') { u = '/index.html'; }
    f = path.join(PUBLIC, path.normalize(u));
    if (f.indexOf(PUBLIC) !== 0 || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  s.on('upgrade', function (req, socket) {
    var k = crypto.createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
    socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + k + '\r\n\r\n');
    lien(socket);
  });
  return s;
}

// ===== Chromium through --remote-debugging-pipe (messages separated by a NUL byte, on fds 3 and 4) =====
function navigateur(exe) {
  var dossier = fs.mkdtempSync(path.join(require('os').tmpdir(), 'smoke-')), n = 0, attente = {}, ecoute = [], recu = '';
  var p = cp.spawn(exe, ['--headless', '--no-sandbox', '--disable-gpu', '--remote-debugging-pipe', '--user-data-dir=' + dossier,
    '--window-size=1600,900', '--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', 'about:blank'],
  { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  p.stdio[4].on('data', function (b) {
    var morceaux, i, m;
    recu += b.toString(); morceaux = recu.split('\0'); recu = morceaux.pop();
    for (i = 0; i < morceaux.length; i++) {
      m = JSON.parse(morceaux[i]);
      if (m.id && attente[m.id]) { attente[m.id](m); delete attente[m.id]; } else { ecoute.forEach(function (f) { f(m); }); }
    }
  });
  function cmd(method, params, session) {
    return new Promise(function (ok, ko) {
      var id = ++n;
      attente[id] = function (m) { if (m.error) { ko(new Error(method + ': ' + m.error.message)); } else { ok(m.result); } };
      p.stdio[3].write(JSON.stringify({ id: id, method: method, params: params || {}, sessionId: session }) + '\0');
    });
  }
  return { cmd: cmd, ecouter: function (f) { ecoute.push(f); }, fermer: function () { p.kill(); try { fs.rmSync(dossier, { recursive: true, force: true }); } catch (e) { /* nothing */ } } };
}
function dormir(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

async function main() {
  var exe = chromium(), s, port, b, erreurs = [], verifs = 0;
  if (!exe) { console.log('Smoke test skipped: no Chromium on this machine (set CHROMIUM=...)'); return; }
  s = serveur(); await new Promise(function (ok) { s.listen(0, '127.0.0.1', ok); }); port = s.address().port;
  b = navigateur(exe);
  var minuterie = setTimeout(function () { console.error('FAIL smoke test: no answer from Chromium after 90 s'); b.fermer(); process.exit(1); }, 90000);
  b.ecouter(function (m) {
    if (m.method === 'Runtime.exceptionThrown') { var d = m.params.exceptionDetails; erreurs.push((d.exception && d.exception.description || d.text).split('\n')[0] + ' (' + (d.url || '').split('/').pop() + ':' + d.lineNumber + ')'); }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') { erreurs.push('console.error: ' + m.params.args.map(function (a) { return a.value || a.description || ''; }).join(' ').split('\n')[0]); }
  });
  async function ouvrir(chemin) {
    var t = await b.cmd('Target.createTarget', { url: 'about:blank' });
    var sess = (await b.cmd('Target.attachToTarget', { targetId: t.targetId, flatten: true })).sessionId;
    await b.cmd('Runtime.enable', {}, sess);
    await b.cmd('Page.navigate', { url: 'http://127.0.0.1:' + port + chemin }, sess);
    return sess;
  }
  async function evaluer(sess, expr) {
    var r = await b.cmd('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sess);
    if (r.exceptionDetails) { throw new Error(expr.substring(0, 60) + ': ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description || r.exceptionDetails.text)); }
    return r.result.value;
  }
  function verifier(quoi) { verifs++; if (erreurs.length) { console.error('FAIL ' + quoi + ':\n  ' + erreurs.join('\n  ')); b.fermer(); process.exit(1); } }

  // Home page: connected to the fake Home Assistant, numbers in, no error.
  var accueil = await ouvrir('/');
  for (var i = 0; i < 40 && !(await evaluer(accueil, '!!(window.HA && HA.lien() && !document.body.classList.contains("charge"))')); i++) { await dormir(250); }
  if (!(await evaluer(accueil, '!!HA.lien()'))) { erreurs.push('the home page never connected to the fake Home Assistant'); }
  await dormir(1500);
  verifier('home page');
  // Every tab of every page, then every popup.
  var plan = await evaluer(accueil, 'Object.keys(TABLETTE.pages).map(function (n) { return [n, TABLETTE.pages[n].onglets.length]; })');
  for (var p = 0; p < plan.length; p++) {
    for (var o = 0; o < plan[p][1]; o++) {
      var ok = await evaluer(accueil, 'Pages.ouvrir(' + JSON.stringify(plan[p][0]) + ', ' + o + ') && document.getElementById("page").innerHTML.length > 0');
      if (!ok) { erreurs.push('page ' + plan[p][0] + ' tab ' + o + ' did not open'); }
      await dormir(150);
      verifier('page ' + plan[p][0] + ', tab ' + o);
    }
  }
  var pops = await evaluer(accueil, 'Object.keys(TABLETTE.popups || {})');
  for (var q = 0; q < pops.length; q++) { await evaluer(accueil, 'Pages.popup(' + JSON.stringify(pops[q]) + ')'); await dormir(100); verifier('popup ' + pops[q]); }
  await evaluer(accueil, 'Pages.fermer()'); await dormir(300);
  verifier('back to the home page');
  // Screensaver page.
  var veille = await ouvrir('/veille.html');
  for (var j = 0; j < 40 && !(await evaluer(veille, '!!(window.HA && HA.lien())')); j++) { await dormir(250); }
  if (!(await evaluer(veille, '!!HA.lien()'))) { erreurs.push('the screensaver never connected to the fake Home Assistant'); }
  await dormir(1500);
  verifier('screensaver');
  clearTimeout(minuterie); b.fermer(); s.close();
  console.log('Smoke test passed: home page, ' + plan.reduce(function (t, x) { return t + x[1]; }, 0) + ' page tabs, ' + pops.length + ' popups, screensaver (' + verifs + ' checks)');
  process.exit(0);
}
main().catch(function (e) { console.error('FAIL smoke test: ' + e.message); process.exit(1); });
