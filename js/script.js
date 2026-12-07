/* ===== Ubah data kamu di sini ===== */
var CFG = {
  name: 'M FAJRI AL FAJAR', email: 'mhmdfajri456@gmail.com',
  soc: { ig: { u: 'https://instagram.com/Jryyy4learn', h: '@Jryyy4learn' }, tt: { u: 'https://tiktok.com/@Redmelow', h: '@Redmelow' }, gm: { u: 'mailto:mhmdfajri456@gmail.com', h: 'mhmdfajri456@gmail.com' } },
  photoNormal: 'images/foto-normal.webp',
  photoHover: 'images/foto-hover.webp',
  certs: [
    { title: 'GenBI Contest (Infographic Design Competition)', role: 'Peserta, tema “Transformasi Keuangan: Era Baru Transaksi Digital”', org: 'GenBI Komisariat Universitas Negeri Makassar', date: '01–13 November 2024', img: 'images/sertifikat-1-genbi.webp' },
    { title: 'ICE SKILL-UP: UI/UX Design dan Front End Web Development', role: 'Panitia kegiatan ICE SKILL-UP', org: 'HIMATIK FT-UNM bersama GDGoC UNM, AI Connect Makassar', date: '2–3 Mei 2026', img: 'images/sertifikat-2-ice-skillup.webp' },
    { title: 'Praktik Industri di Dinas Pekerjaan Umum Kota Makassar', role: 'Mahasiswa Universitas Negeri Makassar, menyelesaikan Praktik Industri', org: 'Dinas Pekerjaan Umum Kota Makassar', date: '08 Juni – 07 Agustus 2026', img: 'images/sertifikat-3-praktik-industri.webp' }
    /* tambah sertifikat lain dengan format yang sama */
  ],
  edu: [
    /* isi period (mis. '2016 - 2019') dan note kalau ingin ditampilkan */
    { school: 'SMP Negeri 14 Kendari', level: 'Sekolah Menengah Pertama', period: '', note: '' },
    { school: 'SMKN 4 Kendari', level: 'Sekolah Menengah Kejuruan', period: '', note: '' },
    { school: 'Universitas Negeri Makassar', level: 'Perguruan Tinggi', period: '', note: '' }
  ],
  spotify: { u: 'https://open.spotify.com/playlist/2wHLYZU6fNQGDepS6vlFtT', name: 'Me?', owner: 'Taa?', count: 13 }
};
/* =================================== */
var $ = function (s, r) { return (r || document).querySelector(s) };
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* suara: musik latar sintetis + efek kecil (mati secara bawaan) */
var SND = (function () {
  var ctx = null, master = null, on = false, timer = null, ci = 0, btn = $('#snd'), nz = null, sq = 0, nt = 0;
  var ch = [[110, 164.81, 220, 261.63], [87.31, 130.81, 174.61, 261.63], [65.41, 130.81, 196, 261.63], [98, 146.83, 196, 246.94]];
  function init() {
    if (ctx) return; var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0; var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 9000; var cp = ctx.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 4; master.connect(lp); lp.connect(cp); cp.connect(ctx.destination); var nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nb.getChannelData(0); for (var q = 0; q < nd.length; q++)nd[q] = Math.random() * 2 - 1; nz = nb
  }
  function pad() {
    var f = ch[ci++ % ch.length], t = ctx.currentTime;
    f.forEach(function (fr, i) {
      var o = ctx.createOscillator(), g = ctx.createGain(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = fr; o.detune.value = (Math.random() - .5) * 12;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.035, t + 3); g.gain.linearRampToValueAtTime(0, t + 9); o.connect(g); g.connect(master); o.start(t); o.stop(t + 9.2)
    })
  }
  /* musik tema laba-laba (komposisi orisinal, E minor, 100 BPM): drum, bass, petikan arpeggio, melodi brass */
  var SPD = .15, BASS = [40, 36, 43, 38], ARP = [[52, 55, 59, 64], [48, 52, 55, 60], [55, 59, 62, 67], [50, 54, 57, 62]], APAT = [0, 1, 2, 3, 2, 1, 2, 3, 0, 1, 2, 3, 2, 1, 3, 2],
    BP = [[0, 0, 2], [3, 0, 1], [6, 12, 1], [8, 0, 2], [10, 0, 1], [14, 7, 1]],
    LEAD = [[[0, 64, 3], [3, 62, 1], [4, 59, 4], [8, 64, 2], [10, 67, 2], [12, 64, 4]], [[0, 60, 3], [3, 59, 1], [4, 55, 4], [8, 60, 2], [10, 64, 2], [12, 60, 4]], [[0, 62, 3], [3, 59, 1], [4, 55, 4], [8, 59, 2], [10, 62, 2], [12, 67, 4]], [[0, 66, 3], [3, 62, 1], [4, 57, 4], [8, 62, 2], [10, 66, 2], [12, 69, 2], [14, 66, 2]]];
  function mf(m) { return 440 * Math.pow(2, (m - 69) / 12) }
  function nsrc(t, d, type, fr, q) { var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nz; s.loop = true; f.type = type; f.frequency.value = fr; f.Q.value = q || 1; s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + d); return g }
  function kick(t) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g); g.connect(master); o.start(t); o.stop(t + .32) }
  function snare(t) {
    var g = nsrc(t, .2, 'bandpass', 1900, .7); g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + .17);
    var o = ctx.createOscillator(), h = ctx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + .1); h.gain.setValueAtTime(.16, t); h.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(h); h.connect(master); o.start(t); o.stop(t + .14)
  }
  function hat(t, v, d) { var g = nsrc(t, d + .02, 'highpass', 7500, .7); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d) }
  function bass(t, m, d) { var o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = mf(m); f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(220, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + d + .02) }
  function pluck(t, m, v) { var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = mf(m); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g); g.connect(master); o.start(t); o.stop(t + .22) }
  function lead(t, m, d) {
    var f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = 'lowpass'; f.Q.value = 2; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(2600, t + .08); f.frequency.exponentialRampToValueAtTime(1000, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .03); g.gain.setValueAtTime(.07, t + d - .04); g.gain.linearRampToValueAtTime(0, t + d);
    f.connect(g); g.connect(master);[-7, 7].forEach(function (c) { var o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mf(m); o.detune.value = c; o.connect(f); o.start(t); o.stop(t + d + .02) })
  }
  /* efek THWIP: desis jaring (noise yang menyapu naik) */
  function thwip(long) { if (!on || !ctx) return; var t = ctx.currentTime, d = long ? .4 : .16, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nz; s.loop = true; f.type = 'bandpass'; f.Q.value = 3; f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(5200, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.14, t + d * .3); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(t); s.stop(t + d + .02) }
  function play(s, t) {
    var bar = Math.floor(s / 16) % 4, st = s % 16, lo = Math.floor(s / 64);
    if (st === 0 || st === 6 || st === 10) kick(t);
    if (st === 4 || st === 12) snare(t);
    if (st % 2 === 0) hat(t, st % 4 === 2 ? .1 : .06, .04); else if (lo % 2) hat(t, .03, .03);
    if (bar === 3 && st === 15) hat(t, .09, .25);
    BP.forEach(function (b) { if (b[0] === st) bass(t, BASS[bar] + b[1], b[2] * SPD * .9) });
    pluck(t, ARP[bar][APAT[st]] + 12, st % 4 === 0 ? .07 : .04);
    if (lo % 2) LEAD[bar].forEach(function (n) { if (n[0] === st) lead(t, n[1], n[2] * SPD) })
  }
  function sched() { if (!ctx) return; if (nt < ctx.currentTime) nt = ctx.currentTime + .05; while (nt < ctx.currentTime + .25) { play(sq % 64, nt); nt += SPD; sq++ } }
  function seqStart() { clearInterval(timer); nt = ctx.currentTime + .08; sq = 0; timer = setInterval(sched, 60) }
  function set(v) {
    if (v) { init(); if (!ctx) return; ctx.resume(); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.5); seqStart() }
    else if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.linearRampToValueAtTime(0, ctx.currentTime + .6); clearInterval(timer) }
    on = v; btn.setAttribute('aria-pressed', v ? 'true' : 'false'); btn.setAttribute('aria-label', v ? 'Matikan suara' : 'Nyalakan suara'); btn.querySelector('use').setAttribute('href', v ? '#vol' : '#mute')
  }
  function tick(f, d, v) {
    if (!on || !ctx) return; var t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.6, t + d);
    g.gain.setValueAtTime(v || .08, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + d + .02)
  }
  btn.addEventListener('click', function () { set(!on); if (on) setTimeout(function () { tick(660, .12, .08) }, 50) });
  document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { tick(660, .08, .05) }) });
  return { tick: tick, thwip: thwip }
})();

/* layar pembuka */
(function () {
  var i = $('#intro'); if (!i) return;
  var w = i.querySelector('.iweb'), d = '', a, b, j, k, r, N = 12;
  for (j = 0; j < N; j++) { a = j * 2 * Math.PI / N; d += 'M0 0L' + (Math.cos(a) * 195).toFixed(1) + ' ' + (Math.sin(a) * 195).toFixed(1) }
  [40, 80, 120, 160, 195].forEach(function (r) {
    for (j = 0; j < N; j++) {
      a = j * 2 * Math.PI / N; b = (j + 1) * 2 * Math.PI / N;
      d += 'M' + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1) + 'Q' + (Math.cos((a + b) / 2) * r * .88).toFixed(1) + ' ' + (Math.sin((a + b) / 2) * r * .88).toFixed(1) + ' ' + (Math.cos(b) * r).toFixed(1) + ' ' + (Math.sin(b) * r).toFixed(1)
    }
  });
  w.innerHTML = '<path pathLength="1" d="' + d + '"/>';
  var bar = $('#ibar'), pc = $('#ipct'), ms = $('#imsg'), M = ['Merajut jaring…', 'Mengaktifkan spider-sense…', 'Memuat kostum…', 'Siap beraksi!'], t0 = performance.now(), done = false;
  function fin() { if (done) return; done = true; i.classList.add('out') }
  function f(now) {
    var p = Math.min(1, (now - t0) / 2300), e = 1 - Math.pow(1 - p, 2.2);
    bar.style.transform = 'scaleX(' + e + ')'; pc.textContent = Math.round(e * 100) + '%'; ms.textContent = M[Math.min(3, Math.floor(e * 4))];
    if (p < 1) requestAnimationFrame(f); else setTimeout(fin, 350)
  }
  requestAnimationFrame(f); setTimeout(fin, 4000)
})();

/* cahaya kursor */
(function () {
  if (matchMedia('(pointer:coarse)').matches) return;
  var g = $('#glow'), r = $('#ring'), x = -300, y = -300, gx = x, gy = y, rx = x, ry = y, run = false;
  function loop() {
    gx += (x - gx) * .08; gy += (y - gy) * .08; rx += (x - rx) * .28; ry += (y - ry) * .28;
    g.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)'; r.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
    if (Math.abs(x - gx) + Math.abs(y - gy) + Math.abs(x - rx) + Math.abs(y - ry) > .5) requestAnimationFrame(loop); else run = false
  }
  addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return; x = e.clientX; y = e.clientY; if (reduce) { gx = rx = x; gy = ry = y }
    g.classList.add('on'); r.classList.add('on'); var t = e.target; r.classList.toggle('big', !!(t.closest && t.closest('a,button,.idcard,.face,input,textarea,label')));
    if (!run) { run = true; requestAnimationFrame(loop) }
  });
  document.documentElement.addEventListener('mouseleave', function () { g.classList.remove('on'); r.classList.remove('on') });
})();

/* latar bertema laba-laba: jaring interaktif, kota malam, bintik komik */
(function () {
  var c = $('#web'), x = c.getContext('2d'), W = 0, H = 0, D = 1, mx = -999, my = -999, pm = .5, last = 0, webs = [], lay = [], blinks = [], ants = [], dust = [], half = null;
  function rnd(a, b) { return a + Math.random() * (b - a) }
  function mkWeb(cx, cy, R, a0, a1, ns, nr) {
    var w = { cx: cx, cy: cy, ns: ns, nr: nr, n: [], px: new Array(ns * (nr + 1)), py: new Array(ns * (nr + 1)) };
    for (var k = 0; k < ns; k++) {
      var a = a0 + (a1 - a0) * k / (ns - 1);
      for (var j = 1; j <= nr; j++) {
        var r = R * Math.pow(j / nr, 1.2);
        w.n.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, ox: 0, oy: 0, vx: 0, vy: 0, j: j, k: k, s: rnd(0, 6.28), d: Math.random() < .13 && j > 2 })
      }
    }
    return w
  }
  function upd(w, t) {
    var nr = w.nr;
    for (var k = 0; k < w.ns; k++) {
      w.px[k * (nr + 1)] = w.cx; w.py[k * (nr + 1)] = w.cy;
      for (var j = 1; j <= nr; j++) {
        var n = w.n[k * nr + j - 1], i = k * (nr + 1) + j, tx = n.x + Math.sin(t * .9 + n.s) * (.6 + j * .35), ty = n.y + Math.cos(t * .7 + n.s) * (.3 + j * .18),
          X = tx + n.ox, Y = ty + n.oy, dx = mx - X, dy = my - Y, d = Math.hypot(dx, dy) || 1;
        if (d < 170) { var f = (1 - d / 170) * .9; n.vx += dx / d * f; n.vy += dy / d * f }
        n.vx -= n.ox * .06; n.vy -= n.oy * .06; n.vx *= .9; n.vy *= .9; n.ox += n.vx; n.oy += n.vy;
        w.px[i] = tx + n.ox; w.py[i] = ty + n.oy
      }
    }
  }
  function near(a, b) { return Math.hypot(a - mx, b - my) < 150 }
  function drawWeb(w, t) {
    var nr = w.nr, ns = w.ns, px = w.px, py = w.py, hl = [], j, k;
    for (j = 0; j <= nr; j++) {
      x.beginPath();
      for (k = 0; k < ns; k++) {
        var i = k * (nr + 1) + j;
        if (j < nr) {
          x.moveTo(px[i], py[i]); x.lineTo(px[i + 1], py[i + 1]);
          if (near((px[i] + px[i + 1]) / 2, (py[i] + py[i + 1]) / 2)) hl.push([px[i], py[i], px[i + 1], py[i + 1]])
        }
        if (j > 0 && k < ns - 1) {
          var i3 = (k + 1) * (nr + 1) + j, a = (px[i] + px[i3]) / 2, b = (py[i] + py[i3]) / 2, qx = a + (w.cx - a) * .16, qy = b + (w.cy - b) * .16;
          x.moveTo(px[i], py[i]); x.quadraticCurveTo(qx, qy, px[i3], py[i3]);
          if (near(a, b)) hl.push([px[i], py[i], px[i3], py[i3], qx, qy])
        }
      }
      x.strokeStyle = 'rgba(215,228,255,' + (.34 - .2 * j / nr) + ')'; x.lineWidth = j === 0 ? 1 : .8; x.stroke()
    }
    if (hl.length) {
      x.beginPath();
      hl.forEach(function (s) { x.moveTo(s[0], s[1]); if (s.length > 4) x.quadraticCurveTo(s[4], s[5], s[2], s[3]); else x.lineTo(s[2], s[3]) });
      x.strokeStyle = 'rgba(255,70,90,.8)'; x.lineWidth = 1.5; x.shadowColor = 'rgba(255,40,70,.9)'; x.shadowBlur = 9; x.stroke(); x.shadowBlur = 0
    }
    w.n.forEach(function (n) {
      if (!n.d) return;
      var i = n.k * (nr + 1) + n.j, a = .55 + .45 * Math.sin(t * 1.6 + n.s);
      x.fillStyle = 'rgba(170,210,255,' + a * .2 + ')'; x.beginPath(); x.arc(px[i], py[i], 5, 0, 6.283); x.fill();
      x.fillStyle = 'rgba(235,245,255,' + a + ')'; x.beginPath(); x.arc(px[i], py[i], 1.6, 0, 6.283); x.fill()
    })
  }
  function mkCity() {
    lay = []; blinks = []; ants = [];
    [{ h: .30, w: [44, 96], c: '#0b1233', wa: .55, par: 6, rim: 'rgba(90,140,255,.30)' },
    { h: .21, w: [36, 78], c: '#070b24', wa: .7, par: 14, rim: 'rgba(150,120,255,.26)' },
    { h: .13, w: [30, 64], c: '#03050f', wa: .85, par: 26, rim: 'rgba(255,60,80,.38)' }].forEach(function (S, li) {
      var pw = W + 80, cv = document.createElement('canvas'), g = cv.getContext('2d'), xx = -10;
      cv.width = pw * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0);
      while (xx < pw) {
        var bw = rnd(S.w[0], S.w[1]), bh = H * S.h * rnd(.4, 1), by = H - bh, q = Math.random(), ah = rnd(10, 24);
        g.fillStyle = S.c; g.fillRect(xx, by, bw, bh + 2);
        g.fillStyle = S.rim; g.fillRect(xx, by, bw, 1.3);
        g.fillStyle = S.c;
        if (q < .3) { g.fillRect(xx + bw * .5 - 1, by - ah, 2, ah + 2); if (li === 0 && Math.random() < .7) ants.push({ x: xx + bw * .5, y: by - ah, s: rnd(0, 6) }) }
        else if (q < .42) { var tx = xx + bw * .25; g.fillRect(tx, by - 9, 13, 9); g.beginPath(); g.moveTo(tx - 1, by - 9); g.lineTo(tx + 6.5, by - 15); g.lineTo(tx + 14, by - 9); g.fill() }
        for (var wy = by + 8; wy < H - 4; wy += 10)for (var wx = xx + 5; wx < xx + bw - 7; wx += 9)if (Math.random() < .3) {
          var warm = Math.random() < .78;
          g.fillStyle = warm ? 'rgba(255,212,130,' + S.wa * rnd(.3, .85) + ')' : 'rgba(140,190,255,' + S.wa * .7 + ')'; g.fillRect(wx, wy, 3.5, 5);
          if (Math.random() < .05) blinks.push({ li: li, x: wx, y: wy, s: rnd(0, 6), w: warm })
        }
        xx += bw + rnd(0, 5)
      }
      lay.push({ cv: cv, par: S.par, pw: pw })
    })
  }
  function mkHalf() {
    var cv = document.createElement('canvas'), g = cv.getContext('2d'), s = 14, r0 = H * .3;
    cv.width = W * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = '#ff3c55';
    for (var yy = H, row = 0; yy > r0; yy -= s * .87, row++)for (var xx = (row & 1) ? s / 2 : 0; xx < W; xx += s) {
      var r = (yy - r0) / (H - r0) * 3.4; if (r < .4) continue; g.beginPath(); g.arc(xx, yy, r, 0, 6.283); g.fill()
    }
    half = cv
  }
  function spider(t) {
    var ax = Math.max(28, W * .035), sx = ax + Math.sin(t * .6) * 10, sy = 170 + Math.sin(t * .45) * 70;
    x.strokeStyle = 'rgba(225,235,255,.32)'; x.lineWidth = .8; x.beginPath(); x.moveTo(ax, 0); x.lineTo(sx, sy); x.stroke();
    x.save(); x.translate(sx, sy); x.rotate(Math.sin(t * .6) * .12);
    x.strokeStyle = 'rgba(170,195,255,.85)'; x.lineWidth = 1.1; x.lineJoin = 'round';
    for (var s = -1; s <= 1; s += 2)for (var i = 0; i < 4; i++) {
      var wg = Math.sin(t * 3 + i * 1.1 + (s > 0 ? 1.6 : 0)) * 1.2;
      x.beginPath(); x.moveTo(0, 2); x.lineTo(s * 8, -6 + i * 4.5 + wg); x.lineTo(s * 13, -2 + i * 6 + wg); x.stroke()
    }
    x.fillStyle = '#141a3d'; x.beginPath(); x.ellipse(0, 6, 5, 6.5, 0, 0, 6.283); x.fill(); x.stroke();
    x.beginPath(); x.arc(0, -2, 3.2, 0, 6.283); x.fill(); x.stroke();
    x.fillStyle = 'rgba(255,60,80,.95)'; x.beginPath(); x.ellipse(0, 6.5, 1.5, 2.4, 0, 0, 6.283); x.fill();
    x.restore()
  }
  function size() {
    D = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D; x.setTransform(D, 0, 0, D, 0, 0);
    var m = Math.min(W, H);
    webs = [mkWeb(W + 8, -8, m * 1.0, 1.62, 3.08, 9, 11), mkWeb(-8, -8, m * .55, .08, 1.5, 6, 8)];
    mkCity(); mkHalf();
    dust = []; for (var i = 0; i < 40; i++)dust.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(.6, 1.8), v: rnd(6, 22), p: rnd(0, 6.28), c: Math.random() < .5 ? '255,80,100' : '110,170,255' });
    if (reduce) draw(0)
  }
  function draw(t) {
    t *= .001; var dt = Math.min(.05, Math.max(0, t - last)); last = t;
    pm += ((mx < 0 ? .5 : mx / W) - pm) * .05;
    x.clearRect(0, 0, W, H);
    var g = x.createLinearGradient(0, H * .4, 0, H); g.addColorStop(0, 'rgba(224,30,60,0)'); g.addColorStop(1, 'rgba(224,30,60,.28)');
    x.fillStyle = g; x.fillRect(0, H * .4, W, H * .6);
    g = x.createRadialGradient(W * .15, H, 0, W * .15, H, W * .55); g.addColorStop(0, 'rgba(47,107,255,.26)'); g.addColorStop(1, 'rgba(47,107,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.globalAlpha = .1; x.drawImage(half, 0, 0, W, H); x.globalAlpha = 1;
    dust.forEach(function (p) {
      p.y -= p.v * dt; if (p.y < -5) { p.y = H + 5; p.x = rnd(0, W) }
      x.fillStyle = 'rgba(' + p.c + ',' + (.2 + .3 * Math.sin(t * 1.2 + p.p)) + ')'; x.beginPath(); x.arc(p.x + Math.sin(t * .5 + p.p) * 12, p.y, p.r, 0, 6.283); x.fill()
    });
    webs.forEach(function (w) { upd(w, t); drawWeb(w, t) });
    spider(t);
    lay.forEach(function (L, li) {
      var off = -40 - (pm - .5) * L.par * 2;
      x.drawImage(L.cv, off, 0, L.pw, H);
      blinks.forEach(function (b) {
        if (b.li !== li) return;
        var a = Math.max(0, Math.sin(t * 1.3 + b.s)) * .9;
        x.fillStyle = b.w ? 'rgba(255,222,150,' + a + ')' : 'rgba(160,200,255,' + a + ')'; x.fillRect(b.x + off, b.y, 3.5, 5)
      });
      if (li === 0) ants.forEach(function (a) {
        var on = Math.sin(t * 2.4 + a.s) > .2; x.fillStyle = 'rgba(255,50,70,' + (on ? 1 : .15) + ')';
        if (on) { x.shadowColor = 'rgba(255,40,70,.95)'; x.shadowBlur = 10 }
        x.beginPath(); x.arc(a.x + off, a.y, 1.8, 0, 6.283); x.fill(); x.shadowBlur = 0
      })
    })
  }
  addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { mx = my = -999 });
  addEventListener('resize', size); size();
  if (!reduce) (function loop(t) { requestAnimationFrame(loop); if (!document.hidden) draw(t) })(0)
})();

/* bintang jatuh */
(function () {
  if (reduce) return;
  var c = $('#shoot'), x = c.getContext('2d'), S = [], next = 1200, last = 0;
  function size() { c.width = innerWidth; c.height = innerHeight } size(); addEventListener('resize', size);
  function spawn() { var a = (24 + Math.random() * 16) * Math.PI / 180; S.push({ x: Math.random() * c.width * .7, y: Math.random() * c.height * .45, dx: Math.cos(a), dy: Math.sin(a), l: 0, max: 44 + Math.random() * 20, len: 110 + Math.random() * 130 }) }
  function frame(t) {
    requestAnimationFrame(frame); if (document.hidden) return;
    if (t - last > next) { last = t; next = 1500 + Math.random() * 2800; spawn() }
    x.clearRect(0, 0, c.width, c.height);
    for (var i = S.length - 1; i >= 0; i--) {
      var s = S[i]; s.x += s.dx * 15; s.y += s.dy * 15; s.l++;
      var a = Math.sin(Math.PI * Math.min(1, s.l / s.max)), tx = s.x - s.dx * s.len, ty = s.y - s.dy * s.len, g = x.createLinearGradient(tx, ty, s.x, s.y);
      g.addColorStop(0, 'rgba(120,170,255,0)'); g.addColorStop(1, 'rgba(200,225,255,' + (a * .9) + ')');
      x.strokeStyle = g; x.lineWidth = 2.2; x.lineCap = 'round'; x.beginPath(); x.moveTo(tx, ty); x.lineTo(s.x, s.y); x.stroke(); x.fillStyle = 'rgba(225,238,255,' + a + ')'; x.beginPath(); x.arc(s.x, s.y, 2.4, 0, 6.2832); x.fill();
      if (s.l > s.max) S.splice(i, 1)
    }
  }
  requestAnimationFrame(frame);
})();

/* sosial */
document.querySelectorAll('[data-soc]').forEach(function (a) { var s = CFG.soc[a.dataset.soc]; a.href = s.u; if (/^http/.test(s.u)) { a.target = '_blank'; a.rel = 'noopener' } });
document.querySelectorAll('[data-h]').forEach(function (e) { e.textContent = CFG.soc[e.dataset.h].h });

/* latar bintang bergerak + rasi bintang yang mengikuti kursor */
(function () {
  var c = $('#stars'), x = c.getContext('2d'), W = 0, H = 0, stars = [], mx = 0, my = 0, tx = 0, ty = 0, px = -999, py = -999, sy = 0;
  var LAY = [{ n: 90, r: [.3, .8], s: .05, p: 6, a: [.2, .55] }, { n: 55, r: [.6, 1.2], s: .1, p: 14, a: [.35, .8] }, { n: 22, r: [1.1, 1.9], s: .18, p: 28, a: [.6, 1] }];
  function rnd(a, b) { return a + Math.random() * (b - a) }
  function build() {
    var D = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D; x.setTransform(D, 0, 0, D, 0, 0);
    var k = Math.max(.6, Math.min(1.5, W * H / (1280 * 720))); stars = [];
    LAY.forEach(function (L, li) { for (var i = 0; i < Math.round(L.n * k); i++)stars.push({ l: li, x: Math.random() * W, y: Math.random() * H, r: rnd(L.r[0], L.r[1]), a: rnd(L.a[0], L.a[1]), t: Math.random() * 6.28, ts: rnd(.8, 2.6), s: L.s, p: L.p, c: i % 5 === 0 ? '#9fc2ff' : '#dbe6ff' }) });
    if (reduce) draw(0)
  }
  addEventListener('resize', build);
  addEventListener('pointermove', function (e) { tx = e.clientX / W - .5; ty = e.clientY / H - .5; px = e.clientX; py = e.clientY }, { passive: true });
  addEventListener('scroll', function () { sy = scrollY }, { passive: true });
  function draw(t) {
    x.clearRect(0, 0, W, H); mx += (tx - mx) * .05; my += (ty - my) * .05;
    var P = [], i, j;
    for (i = 0; i < stars.length; i++) {
      var s = stars[i];
      if (!reduce) { s.x -= s.s * 3.2; s.y -= s.s * 1.6; if (s.x < -5) s.x = W + 5; if (s.y < -5) s.y = H + 5 }
      var X = s.x - mx * s.p * 2, Y = (((s.y - my * s.p * 2 - sy * s.p * .02) % H) + H) % H;
      var al = s.a * (.65 + .35 * Math.sin(t * .001 * s.ts + s.t)), d = Math.hypot(X - px, Y - py), r = s.r;
      if (d < 130) { var k = 1 - d / 130; al = Math.min(1, al + k * .5); r *= 1 + k * .9 }
      x.globalAlpha = al; x.fillStyle = s.c; x.beginPath(); x.arc(X, Y, r, 0, 6.2832); x.fill();
      if (s.l === 2) { x.globalAlpha = al * .14; x.beginPath(); x.arc(X, Y, r * 3.2, 0, 6.2832); x.fill() }
      if (s.l > 0) P.push(X, Y)
    }
    x.lineWidth = .7;
    for (i = 0; i < P.length; i += 2) {
      for (j = i + 2; j < P.length; j += 2) {
        var dx = P[i] - P[j], dy = P[i + 1] - P[j + 1], dd = dx * dx + dy * dy;
        if (dd < 8100) { x.globalAlpha = (1 - Math.sqrt(dd) / 90) * .16; x.strokeStyle = '#7fa8ff'; x.beginPath(); x.moveTo(P[i], P[i + 1]); x.lineTo(P[j], P[j + 1]); x.stroke() }
      }
      var ex = P[i] - px, ey = P[i + 1] - py, ed = ex * ex + ey * ey;
      if (ed < 19600) { x.globalAlpha = (1 - Math.sqrt(ed) / 140) * .4; x.strokeStyle = '#9fc2ff'; x.beginPath(); x.moveTo(P[i], P[i + 1]); x.lineTo(px, py); x.stroke() }
    }
    x.globalAlpha = 1
  }
  function loop(t) { requestAnimationFrame(loop); if (!document.hidden) draw(t) }
  build(); if (!reduce) requestAnimationFrame(loop)
})();

/* nav aktif */
(function () { var links = document.querySelectorAll('.nav a'); var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { links.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id) }) } }) }, { threshold: .5 }); document.querySelectorAll('section').forEach(function (s) { io.observe(s) }) })();

/* teks mengetik */
(function () {
  var el = $('#role'), w = ['Junior Developer', 'Web Developer', '3D Enthusiast'], i = 0, j = 0, del = false; if (reduce) return;
  function t() { var s = w[i]; j += del ? -1 : 1; el.textContent = s.slice(0, j); var n = del ? 45 : 90; if (!del && j === s.length) { del = true; n = 1600 } else if (del && j === 0) { del = false; i = (i + 1) % w.length; n = 300 } setTimeout(t, n) } t()
})();

/* ilustrasi contoh (ganti dengan foto asli lewat CFG) */
function portrait(mask) {
  var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 385"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16224d"/><stop offset="1" stop-color="#070b20"/></linearGradient></defs><rect width="300" height="385" fill="url(#g)"/>' +
    '<path d="M20 385c0-70 50-110 130-110s130 40 130 110z" fill="#1b2142"/><path d="M118 275l32 40 32-40z" fill="#e9ecff"/><rect x="132" y="225" width="36" height="55" rx="14" fill="#c9966f"/>' +
    '<ellipse cx="150" cy="170" rx="62" ry="76" fill="#d9a67d"/><path d="M86 160c-6-60 28-92 66-90 40 2 70 32 62 92-10-30-30-46-64-46s-52 16-64 44z" fill="#14121b"/>';
  if (mask) { s += '<path d="M92 150c4-34 28-56 58-56s54 22 58 56c4 40-20 82-58 82s-62-42-58-82z" fill="#d1243a"/><path d="M108 150c14-8 30-4 38 10-12 14-30 14-42 4zM192 150c-14-8-30-4-38 10 12 14 30 14 42 4z" fill="#fff"/><path d="M150 100v130M122 112l56 110M178 112l-56 110" stroke="#7a0f1f" stroke-width="2" opacity=".6"/>' }
  else { s += '<circle cx="126" cy="168" r="5" fill="#2b1c14"/><circle cx="174" cy="168" r="5" fill="#2b1c14"/><path d="M130 205q20 14 40 0" stroke="#7a4b35" stroke-width="4" fill="none" stroke-linecap="round"/>' }
  return 'url("data:image/svg+xml,' + encodeURIComponent(s + '</svg>') + '")'
}
var imgA = CFG.photoNormal ? 'url("' + CFG.photoNormal + '")' : portrait(false);
var imgB = CFG.photoHover ? 'url("' + CFG.photoHover + '")' : (CFG.photoNormal ? imgA : portrait(true));
$('#cardPhoto').style.backgroundImage = imgA + ',linear-gradient(160deg,#1a3a8a,#0b1130)';
$('#face .a').style.backgroundImage = imgA;
$('#face .b').style.backgroundImage = imgB;
if (!CFG.photoHover && CFG.photoNormal) $('#face .b').style.filter = 'grayscale(1) sepia(1) hue-rotate(185deg) saturate(3.5) contrast(1.15)';

/* foto berubah di bawah kursor */
(function () {
  var f = $('#face'), tx = 50, ty = 50, x = 50, y = 50, r = 0, tr = 0, run = false;
  function loop() {
    x += (tx - x) * .18; y += (ty - y) * .18; r += (tr - r) * .14; f.style.setProperty('--x', x + 'px'); f.style.setProperty('--y', y + 'px'); f.style.setProperty('--r', Math.max(r, .5) + 'px');
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > .3) { requestAnimationFrame(loop) } else { run = false }
  }
  function go() { if (!run) { run = true; requestAnimationFrame(loop) } }
  function pos(e) { var b = f.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; tr = Math.max(70, b.width * .34); if (r < 1) { x = tx; y = ty } go() }
  f.addEventListener('pointerenter', function (e) { SND.tick(880, .15, .05); pos(e) }); f.addEventListener('pointermove', pos); f.addEventListener('pointerdown', pos);
  f.addEventListener('pointerleave', function () { tr = 0; go() }); f.addEventListener('pointerup', function (e) { if (e.pointerType === 'touch') { tr = 0; go() } })
})();

/* kartu ID yang bisa ditarik */
(function () {
  var st = $('#lanyard'), cv = $('canvas', st), cx = cv.getContext('2d'), card = $('#idcard');
  /* tema laba-laba untuk kartu: jaring sudut + siluet laba-laba */
  function web(R, ns, nr, sag, col, rot) {
    var d = '', k, j, a, r;
    for (k = 0; k < ns; k++) { a = Math.PI / 2 + Math.PI / 2 * k / (ns - 1); d += 'M' + R + ' 0L' + (R + Math.cos(a) * R).toFixed(1) + ' ' + (Math.sin(a) * R).toFixed(1) }
    for (j = 1; j <= nr; j++) {
      r = R * j / nr; for (k = 0; k < ns - 1; k++) {
        var a1 = Math.PI / 2 + Math.PI / 2 * k / (ns - 1), a2 = Math.PI / 2 + Math.PI / 2 * (k + 1) / (ns - 1),
          x1 = R + Math.cos(a1) * r, y1 = Math.sin(a1) * r, x2 = R + Math.cos(a2) * r, y2 = Math.sin(a2) * r,
          qx = (x1 + x2) / 2 + (R - (x1 + x2) / 2) * sag, qy = ((y1 + y2) / 2) * (1 - sag);
        d += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1)
      }
    }
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + R + ' ' + R + '"><g' + (rot ? ' transform="rotate(180 ' + R / 2 + ' ' + R / 2 + ')"' : '') + '><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="1"/></g></svg>') + '")'
  }
  function spd() {
    var l = '', s, i;
    for (s = -1; s <= 1; s += 2)for (i = 0; i < 4; i++)l += 'M20 19L' + (20 + s * 9) + ' ' + (11 + i * 4.2) + 'L' + (20 + s * 15) + ' ' + (15 + i * 5.4);
    return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="' + l + '" fill="none" stroke="#ff5a70" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="20" cy="25" rx="5.5" ry="7" fill="#d9182f"/><circle cx="20" cy="16" r="3.4" fill="#d9182f"/></svg>') + '")'
  }
  card.style.setProperty('--w1', web(118, 5, 5, .13, 'rgba(190,215,255,.5)', 0));
  card.style.setProperty('--w2', web(92, 5, 4, .13, 'rgba(255,110,130,.45)', 1));
  card.style.setProperty('--sp', spd());
  document.documentElement.style.setProperty('--sp', spd());
  document.documentElement.style.setProperty('--wm1', web(210, 6, 6, .13, 'rgba(190,215,255,.32)', 0));
  document.documentElement.style.setProperty('--wm2', web(160, 5, 5, .13, 'rgba(255,110,130,.3)', 1));
  var N = 7, L = 40, W = 0, H = 0, P = [], drag = false, off = { x: 0, y: 0 }, ptr = { x: 0, y: 0 }, vis = true;
  function init() {
    var r = st.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height;
    cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
    L = Math.max(22, (H - card.offsetHeight - 24) / (N - 1));
    P = []; for (var i = 0; i < N; i++) { var y = -6 + i * L; P.push({ x: W / 2, y: y, px: W / 2 + (i === N - 1 ? -14 : 0), py: y }) }
  }
  function solve() {
    for (var k = 0; k < 14; k++) {
      P[0].x = W / 2; P[0].y = -6;
      for (var i = 0; i < N - 1; i++) {
        var a = P[i], b = P[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - L) / d, pin = (i === 0), pinB = (drag && i + 1 === N - 1);
        if (pin) { b.x -= dx * f; b.y -= dy * f } else if (pinB) { a.x += dx * f; a.y += dy * f } else { a.x += dx * f / 2; a.y += dy * f / 2; b.x -= dx * f / 2; b.y -= dy * f / 2 }
      }
    }
  }
  function step() {
    for (var i = 1; i < N; i++) {
      var p = P[i]; if (drag && i === N - 1) { p.px = p.x; p.py = p.y; p.x = ptr.x - off.x; p.y = ptr.y - off.y; continue }
      var vx = (p.x - p.px) * .985, vy = (p.y - p.py) * .985; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + (i === N - 1 ? .95 : .5)
    }
    solve();
    var e = P[N - 1], q = P[N - 2], ang = Math.atan2(-(e.x - q.x), (e.y - q.y));
    card.style.transform = 'translate(' + (e.x - card.offsetWidth / 2) + 'px,' + e.y + 'px) rotate(' + ang + 'rad)';
    cx.clearRect(0, 0, W, H); cx.lineCap = 'round'; cx.lineJoin = 'round';
    cx.beginPath(); cx.moveTo(P[0].x, P[0].y);
    for (var j = 1; j < N - 1; j++) { var m = { x: (P[j].x + P[j + 1].x) / 2, y: (P[j].y + P[j + 1].y) / 2 }; cx.quadraticCurveTo(P[j].x, P[j].y, m.x, m.y) }
    cx.lineTo(e.x, e.y); cx.strokeStyle = '#8c0f22'; cx.lineWidth = 14; cx.stroke(); cx.strokeStyle = '#d9182f'; cx.lineWidth = 10; cx.stroke(); cx.setLineDash([2, 9]); cx.strokeStyle = 'rgba(255,255,255,.28)'; cx.lineWidth = 10; cx.stroke(); cx.setLineDash([]); cx.strokeStyle = 'rgba(255,150,165,.9)'; cx.lineWidth = 1.5; cx.stroke();
  }
  function tick() { requestAnimationFrame(tick); if (vis) step() }
  function pt(e) { var r = st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } }
  card.addEventListener('pointerdown', function (e) { drag = true; SND.tick(420, .12, .1); var ch_ = $('#cardHint'); if (ch_) ch_.classList.add('gone'); card.classList.add('drag'); card.setPointerCapture(e.pointerId); ptr = pt(e); var l = P[N - 1]; off = { x: ptr.x - l.x, y: ptr.y - l.y }; e.preventDefault() });
  card.addEventListener('pointermove', function (e) { if (drag) ptr = pt(e) });
  function up() { if (drag) SND.tick(260, .18, .1); drag = false; card.classList.remove('drag') }
  card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
  new IntersectionObserver(function (es) { vis = es[0].isIntersecting }).observe(st);
  addEventListener('resize', init); init(); tick();
})();

/* playlist: pemutar Spotify (kartu cadangan bila diblokir) */
(function () {
  var sp = CFG.spotify; document.querySelectorAll('[data-spotify]').forEach(function (a) { a.href = sp.u });
  $('#plName').textContent = sp.name; $('#plMeta').textContent = 'Playlist oleh ' + sp.owner + ', ' + sp.count + ' lagu';
  var fell = false;
  function fallback() { if (fell) return; fell = true; var e = $('#spEmbed'); if (e) e.hidden = true; $('.player').hidden = false }
  document.addEventListener('securitypolicyviolation', function (e) { if (/frame|child/.test(e.violatedDirective)) fallback() });
  var id = (sp.u.split('/playlist/')[1] || '').split('?')[0], f = document.createElement('iframe');
  f.src = 'https://open.spotify.com/embed/playlist/' + id + '?utm_source=generator&theme=0';
  f.title = 'Playlist Spotify ' + sp.name; f.loading = 'lazy';
  f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  $('#spEmbed').appendChild(f);
})();

/* sertifikat + lightbox */
(function () {
  var box = $('#certs'), lb = $('#lb'), li = $('#lbImg'), lc = $('#lbCap'), last = null;
  function open(c, btn) { last = btn; li.src = c.img; li.alt = 'Sertifikat ' + c.title; lc.textContent = c.title + ', ' + c.date; lb.hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus() }
  function close() { lb.hidden = true; document.body.style.overflow = ''; if (last) last.focus() }
  CFG.certs.forEach(function (c, ix) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cert';
    var im = document.createElement('img'); im.src = c.img; im.alt = 'Sertifikat ' + c.title; im.loading = 'lazy';
    var h = document.createElement('h3'), p = document.createElement('p'), d = document.createElement('small');
    h.textContent = c.title; p.textContent = c.role; d.textContent = c.org;
    var fr = document.createElement('div'), no = document.createElement('span'), dt = document.createElement('span'), zm = document.createElement('i');
    fr.className = 'cimg'; no.className = 'cn'; no.textContent = 'No. ' + String(ix + 1).padStart(2, '0'); dt.className = 'cd'; dt.textContent = c.date; zm.className = 'cz'; zm.textContent = 'LIHAT!';
    fr.append(im, no, dt, zm); b.append(fr, h, p, d); b.addEventListener('click', function () { open(c, b) }); box.appendChild(b)
  });
  $('#lbClose').addEventListener('click', close);
  lb.addEventListener('click', function (e) { if (e.target === lb) close() });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) close() });
})();

/* ===== efek Spider-Man: jaring klik, spider-sense, transisi komik, benang navbar, teks suara ===== */
var FX = (function () {
  var nop = { shot: function () { }, sfx: function () { }, go: function () { return false }, navT: function () { } };
  if (reduce) return nop;
  var coarse = matchMedia('(pointer:coarse)').matches, c = document.createElement('canvas'), x = c.getContext('2d'), W = 0, H = 0, D = 1, shots = [], sensed = [], cand = [], run = false, mx = -999, my = -999, jt = 0;
  c.id = 'fx'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
  function rnd(a, b) { return a + Math.random() * (b - a) }
  function size() { D = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D; x.setTransform(D, 0, 0, D, 0, 0) }
  size(); addEventListener('resize', size);
  function lbOpen() { var l = document.getElementById('lb'); return l && !l.hidden }
  function start() { if (!run) { run = true; if (!cand.length) cand = [].slice.call(document.querySelectorAll('.btn,.cert,.soc,.find a,.play,.idcard,.nav a,#top,.sndbtn')); requestAnimationFrame(frame) } }
  /* jaring ditembakkan saat klik */
  function shot(px, py) {
    var n = 8, sp = [], i;
    for (i = 0; i < n; i++)sp.push({ a: i / n * 6.2832 + rnd(-.2, .2), l: rnd(.75, 1.1) });
    shots.push({ ox: px < W / 2 ? -6 : W + 6, oy: py < H * .55 ? H + 6 : -6, x: px, y: py, t: performance.now(), R: rnd(20, 30), sp: sp, sag: rnd(-.12, .12) });
    if (shots.length > 10) shots.shift();
    SND.thwip(); start()
  }
  function drawShots(now) {
    shots = shots.filter(function (s) { return now - s.t < 2700 });
    x.lineCap = 'round'; x.lineJoin = 'round';
    shots.forEach(function (s) {
      var age = now - s.t, fly = Math.min(1, age / 150), e = 1 - Math.pow(1 - fly, 3),
        ex = s.ox + (s.x - s.ox) * e, ey = s.oy + (s.y - s.oy) * e, dx = ex - s.ox, dy = ey - s.oy,
        qx = (s.ox + ex) / 2 - dy * s.sag, qy = (s.oy + ey) / 2 + dx * s.sag,
        ft = age < 700 ? 1 : Math.max(0, 1 - (age - 700) / 700), fs = age < 1500 ? 1 : Math.max(0, 1 - (age - 1500) / 1100);
      x.shadowColor = 'rgba(111,176,255,.9)'; x.shadowBlur = 8; x.strokeStyle = 'rgba(235,243,255,.95)';
      if (ft > 0) { x.globalAlpha = ft; x.lineWidth = 1.6; x.beginPath(); x.moveTo(s.ox, s.oy); x.quadraticCurveTo(qx, qy, ex, ey); x.stroke() }
      if (fly >= 1 && fs > 0) {
        var k = Math.min(1, (age - 150) / 260), R = s.R * (.3 + .7 * (1 - Math.pow(1 - k, 3))), n = s.sp.length, i;
        x.globalAlpha = fs; x.lineWidth = 1.1; x.beginPath();
        for (i = 0; i < n; i++) { x.moveTo(s.x, s.y); x.lineTo(s.x + Math.cos(s.sp[i].a) * R * s.sp[i].l, s.y + Math.sin(s.sp[i].a) * R * s.sp[i].l) }
        [.42, .75].forEach(function (f) {
          for (var i = 0; i < n; i++) {
            var a = s.sp[i], b = s.sp[(i + 1) % n], x1 = s.x + Math.cos(a.a) * R * a.l * f, y1 = s.y + Math.sin(a.a) * R * a.l * f, x2 = s.x + Math.cos(b.a) * R * b.l * f, y2 = s.y + Math.sin(b.a) * R * b.l * f,
              cx = (x1 + x2) / 2 + (s.x - (x1 + x2) / 2) * .22, cy = (y1 + y2) / 2 + (s.y - (y1 + y2) / 2) * .22;
            x.moveTo(x1, y1); x.quadraticCurveTo(cx, cy, x2, y2)
          }
        });
        x.stroke();
        x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); x.arc(s.x, s.y, 2.4, 0, 6.2832); x.fill()
      }
    });
    x.globalAlpha = 1; x.shadowBlur = 0
  }
  /* spider-sense: garis kilatan di sekitar elemen dekat kursor */
  function build(r, k) {
    var L = [];
    function add(px, py, a) { L.push({ x: px, y: py, a: a + rnd(-.14, .14), l: (4 + 9 * k) * rnd(.6, 1.3) }) }
    [.14, .5, .86].forEach(function (u) { add(r.left + r.width * u, r.top, -1.5708) });
    add(r.left, r.top, -2.36); add(r.right, r.top, -.785);
    add(r.left, r.top + r.height / 2, 3.1416); add(r.right, r.top + r.height / 2, 0);
    add(r.left, r.bottom, 2.36); add(r.right, r.bottom, .785);
    return L
  }
  function drawL(L) {
    x.beginPath();
    L.forEach(function (p) { var co = Math.cos(p.a), si = Math.sin(p.a); x.moveTo(p.x + co * 4, p.y + si * 4); x.lineTo(p.x + co * (4 + p.l), p.y + si * (4 + p.l)) });
    x.stroke()
  }
  function frame(now) {
    x.clearRect(0, 0, W, H); jt++;
    var on = false, nw = [];
    if (shots.length) { drawShots(now); on = true }
    if (!coarse && mx > -900 && !lbOpen()) {
      cand.forEach(function (el) {
        if (el.classList.contains('drag')) return;
        var r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > H) return;
        var dx = Math.max(r.left - mx, 0, mx - r.right), dy = Math.max(r.top - my, 0, my - r.bottom), d = Math.hypot(dx, dy);
        if (d < 90) nw.push({ el: el, r: r, k: 1 - d / 90 })
      })
    }
    sensed.forEach(function (el) { if (!nw.some(function (n) { return n.el === el })) el.classList.remove('sense') });
    sensed = nw.map(function (n) { return n.el });
    if (nw.length) {
      on = true; x.lineWidth = 1.6; x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.92)'; x.shadowColor = 'rgba(255,60,80,.9)'; x.shadowBlur = 7;
      nw.forEach(function (n) { n.el.classList.add('sense'); if (jt % 4 === 0 || !n.el._sl) n.el._sl = build(n.r, n.k); x.globalAlpha = .45 + .55 * n.k; drawL(n.el._sl) });
      var kk = 0; nw.forEach(function (n) { if (n.k > kk) kk = n.k }); x.lineWidth = 1.4; x.globalAlpha = .5 + .5 * kk; x.beginPath();
      for (var q = 0; q < 8; q++) { var ang = q * .7854 + Math.sin(jt * .9 + q * 2) * .18, r0 = 13 + 5 * kk, r1 = r0 + (5 + 10 * kk) * (.6 + .4 * Math.abs(Math.sin(jt * .7 + q))); x.moveTo(mx + Math.cos(ang) * r0, my + Math.sin(ang) * r0); x.lineTo(mx + Math.cos(ang) * r1, my + Math.sin(ang) * r1) }
      x.stroke();
      x.globalAlpha = 1; x.shadowBlur = 0
    }
    if (on) requestAnimationFrame(frame); else { run = false; x.clearRect(0, 0, W, H) }
  }
  addEventListener('pointermove', function (e) { if (coarse || e.pointerType === 'touch') return; mx = e.clientX; my = e.clientY; start() }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { mx = my = -999; start() });
  /* teks efek suara komik */
  var WS = ['POW!', 'THWIP!', 'ZAP!', 'BAM!', 'WHAM!', 'THWACK!'];
  function sfx(px, py) {
    var s = document.createElement('span'); s.className = 'sfx'; s.textContent = WS[Math.floor(Math.random() * WS.length)];
    s.style.left = px + 'px'; s.style.top = py + 'px'; s.style.setProperty('--r', rnd(-14, 14) + 'deg');
    document.body.appendChild(s); setTimeout(function () { s.remove() }, 800);
    SND.tick(rnd(380, 620), .1, .07)
  }
  /* transisi panel komik antarbagian */
  var sw = null, busy = false, CL = ['#e01b34', '#1f4bd8', '#0b1130', '#ff3050', '#2f6bff', '#8c0f22', '#16224d'], WD = ['THWIP!', 'THWACK!', 'SHWOOP!', 'POW!'];
  function go(id) {
    var t = document.getElementById(id); if (!t || busy) return false;
    busy = true;
    if (!sw) {
      sw = document.createElement('div'); sw.id = 'sweep'; sw.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 7; i++) { var s = document.createElement('i'); s.style.left = (-40 + i * 20) + '%'; s.style.backgroundColor = CL[i]; sw.appendChild(s) }
      sw.appendChild(document.createElement('b')); document.body.appendChild(sw)
    }
    sw.getAnimations({ subtree: true }).forEach(function (a) { a.cancel() });
    var strips = sw.querySelectorAll('i'), txt = sw.querySelector('b');
    txt.textContent = WD[Math.floor(Math.random() * WD.length)];
    sw.classList.add('go');
    strips.forEach(function (s, i) {
      s.animate([{ transform: 'translateY(' + (i % 2 ? '110%' : '-110%') + ') skewX(-10deg)' }, { transform: 'translateY(0) skewX(-10deg)' }], { duration: 220, delay: i * 30, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })
    });
    txt.animate([{ opacity: 0, transform: 'translate(-50%,-50%) rotate(-8deg) scale(.4)' }, { opacity: 1, transform: 'translate(-50%,-50%) rotate(-8deg) scale(1)' }], { duration: 260, delay: 150, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'forwards' });
    SND.thwip(1);
    setTimeout(function () {
      scrollTo({ top: t.getBoundingClientRect().top + scrollY, behavior: 'instant' });
      try { history.replaceState(null, '', '#' + id) } catch (err) { }
    }, 400);
    setTimeout(function () {
      strips.forEach(function (s, i) {
        s.animate([{ transform: 'translateY(0) skewX(-10deg)' }, { transform: 'translateY(' + (i % 2 ? '-110%' : '110%') + ') skewX(-10deg)' }], { duration: 240, delay: i * 25, easing: 'cubic-bezier(.6,0,.8,.4)', fill: 'forwards' })
      });
      txt.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
      setTimeout(function () { sw.classList.remove('go'); busy = false }, 450)
    }, 580);
    return true
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = (a.getAttribute('href') || '').slice(1);
    if (id && go(id)) e.preventDefault()
  });
  /* navbar: benang yang ditarik dan melenting */
  var nav = $('.nav'), ns = 'http://www.w3.org/2000/svg', tp, a1, a2, bead, tx = 0, cx = 0, vx = 0, sag = 8, vs = 0, nrun = false, first = true;
  function mk(n, at) { var e = document.createElementNS(ns, n); for (var k in at) e.setAttribute(k, at[k]); return e }
  var th = mk('svg', { 'class': 'thread', 'aria-hidden': 'true' });
  tp = mk('path', { fill: 'none', stroke: '#dbe6ff', 'stroke-width': '1.3', 'stroke-linecap': 'round' });
  a1 = mk('circle', { r: '2.2', fill: '#dbe6ff' }); a2 = mk('circle', { r: '2.2', fill: '#dbe6ff' });
  bead = mk('circle', { r: '3.2', fill: '#ff3050', stroke: '#fff', 'stroke-width': '1' });
  th.append(tp, a1, a2, bead); nav.appendChild(th);
  function nloop() {
    var NW = nav.clientWidth, x0 = 24, x1 = NW - 24, cy;
    vx += (tx - cx) * .2; vx *= .76; cx += vx;
    vs += (8 - sag) * .14; vs *= .82; sag += vs; cy = 2 * sag;
    tp.setAttribute('d', 'M' + x0 + ' 0Q' + cx + ' ' + cy + ' ' + x1 + ' 0');
    var lo = 0, hi = 1, t = .5, bx, i;
    for (i = 0; i < 12; i++) { t = (lo + hi) / 2; bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1; if (bx < cx) lo = t; else hi = t }
    bead.setAttribute('cx', bx); bead.setAttribute('cy', 2 * (1 - t) * t * cy);
    a1.setAttribute('cx', x0); a1.setAttribute('cy', 0); a2.setAttribute('cx', x1); a2.setAttribute('cy', 0);
    if (Math.abs(tx - cx) > .3 || Math.abs(vx) > .05 || Math.abs(8 - sag) > .1 || Math.abs(vs) > .05) requestAnimationFrame(nloop); else nrun = false
  }
  function navT(v) {
    if (first) { cx = tx = v; first = false } else if (Math.abs(v - tx) > 2) { vs += 4 }
    tx = v; if (!nrun) { nrun = true; requestAnimationFrame(nloop) }
  }
  return { shot: shot, sfx: sfx, go: go, navT: navT }
})();

/* timeline pendidikan: benang dengan simpul jaring */
(function () {
  var tl = $('#tl'); if (!tl) return;
  CFG.edu.forEach(function (e, i) {
    var it = document.createElement('div'), c = document.createElement('div'), lv = document.createElement('small'), h = document.createElement('h3'), nd = document.createElement('i');
    it.className = 'tli ' + (i % 2 ? 'r' : 'l'); c.className = 'tlc'; nd.className = 'nd';
    lv.textContent = e.level; h.textContent = e.school; c.append(lv, h);
    if (e.period) { var p = document.createElement('time'); p.textContent = e.period; c.appendChild(p) }
    if (e.note) { var n = document.createElement('p'); n.textContent = e.note; c.appendChild(n) }
    it.append(c, nd); tl.appendChild(it)
  });
  var nds = tl.querySelectorAll('.nd');
  function upd() {
    var r = tl.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .55 - r.top) / r.height));
    tl.style.setProperty('--p', p);
    nds.forEach(function (n) { var b = n.getBoundingClientRect(); n.classList.toggle('on', b.top + b.height / 2 < innerHeight * .55) })
  }
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd()
})();

/* micro-interaction */
(function () {
  var coarse = matchMedia('(pointer:coarse)').matches;
  /* indikator menu yang meluncur */
  var nav = $('.nav'), pill = $('#pill'), links = [].slice.call(nav.querySelectorAll('a'));
  function to(a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; FX.navT(a.offsetLeft + a.offsetWidth / 2) }
  function place() { to(nav.querySelector('a.on') || links[0]) }
  links.forEach(function (a) { a.addEventListener('mouseenter', function () { to(a) }) });
  nav.addEventListener('mouseleave', place);
  new MutationObserver(place).observe(nav, { subtree: true, attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', place); addEventListener('load', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place); place();
  /* progres gulir + tombol ke atas */
  var pr = $('#prog'), tp = $('#top');
  function sc() { var h = document.documentElement.scrollHeight - innerHeight; pr.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; tp.classList.toggle('show', scrollY > 700) }
  addEventListener('scroll', sc, { passive: true }); sc();
  tp.addEventListener('click', function () { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) });
  /* riak klik + cincin klik */
  document.addEventListener('pointerdown', function (e) {
    if (reduce) return;
    var b = e.target.closest && e.target.closest('.btn');
    if (b) {
      var r = b.getBoundingClientRect(), z = Math.max(r.width, r.height) * 2, sp = document.createElement('span'); sp.className = 'rip';
      sp.style.cssText = 'width:' + z + 'px;height:' + z + 'px;left:' + (e.clientX - r.left - z / 2) + 'px;top:' + (e.clientY - r.top - z / 2) + 'px'; b.appendChild(sp); setTimeout(function () { sp.remove() }, 650)
    }
    FX.shot(e.clientX, e.clientY); if (e.target.closest && e.target.closest('.btn,.play,.find a,#top,.sndbtn,.cert,.soc')) FX.sfx(e.clientX, e.clientY)
  });
  /* muncul saat digulir */
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { threshold: .12 });
    document.querySelectorAll('#about h2,#pendidikan h2,#pendidikan .sub,.tli,#sertifikat h2,#sertifikat .sub,#contact h2,.aboutgrid>div,.music,.certs,.cwrap').forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 80 + 'ms'; el.classList.add('rv'); io.observe(el) })
  }
  if (coarse || reduce) return;
  /* tombol magnetik + kartu sertifikat miring */
  var mc = null, tc = null;
  document.addEventListener('pointermove', function (e) {
    var t = e.target.closest ? e.target : null, m = t && t.closest('.btn,.find a,.play'), c = t && t.closest('.cert');
    if (mc && mc !== m) { mc.style.transform = ''; mc = null }
    if (m) { mc = m; var r = m.getBoundingClientRect(); m.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) / r.width * 8) + 'px,' + ((e.clientY - r.top - r.height / 2) / r.height * 8 - 2) + 'px)' }
    if (tc && tc !== c) { tc.style.transform = ''; tc = null }
    if (c) {
      tc = c; var q = c.getBoundingClientRect(), u = (e.clientX - q.left) / q.width, v = (e.clientY - q.top) / q.height;
      c.style.transform = 'perspective(800px) rotateX(' + ((.5 - v) * 8) + 'deg) rotateY(' + ((u - .5) * 10) + 'deg) translateY(-3px)'; c.style.setProperty('--gx', u * 100 + '%'); c.style.setProperty('--gy', v * 100 + '%')
    }
  });
  document.documentElement.addEventListener('mouseleave', function () { if (mc) { mc.style.transform = ''; mc = null } if (tc) { tc.style.transform = ''; tc = null } });
})();

/* laba-laba 3D (Three.js): seret untuk memutar, klik untuk melompat */
(function () {
  var st = document.getElementById('s3'), T = window.THREE;
  if (!st) return;
  var wrap = st.parentNode;
  function off() { wrap.style.display = 'none' }
  if (!T) { off(); return }
  var cv = st.querySelector('canvas'), ren;
  try { ren = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true }) } catch (e) { off(); return }
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  var still = reduce, sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 60);
  sc.add(new T.AmbientLight(0x8fa0ff, .55));
  var l1 = new T.PointLight(0xff3050, 2.2, 30); l1.position.set(-4, 3, 4); sc.add(l1);
  var l2 = new T.PointLight(0x2f6bff, 2.4, 30); l2.position.set(4, 1.5, 3); sc.add(l2);
  var l3 = new T.PointLight(0x6fb0ff, 1.4, 30); l3.position.set(0, 3, -5); sc.add(l3);
  function gtex(c) { var cn = document.createElement('canvas'); cn.width = cn.height = 128; var g = cn.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, c); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new T.CanvasTexture(cn) }
  function aura(c, s, x, y, z) { var sp = new T.Sprite(new T.SpriteMaterial({ map: gtex(c), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.set(s, s, 1); sp.position.set(x, y, z); sc.add(sp) }
  aura('rgba(47,107,255,.55)', 11, 0, .2, -2.5); aura('rgba(255,48,80,.4)', 7.5, -1.3, .9, -2.2);
  var floor = new T.Mesh(new T.PlaneGeometry(6, 6), new T.MeshBasicMaterial({ map: gtex('rgba(255,48,80,.5)'), transparent: true, blending: T.AdditiveBlending, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -.68; sc.add(floor);
  var mDark = new T.MeshStandardMaterial({ color: 0x101a45, metalness: .55, roughness: .32, emissive: 0x0a1030 }),
    mRed = new T.MeshStandardMaterial({ color: 0xe01b34, metalness: .3, roughness: .35, emissive: 0x5a0614 }),
    mJoint = new T.MeshStandardMaterial({ color: 0xff3050, emissive: 0xaa1030, roughness: .3 }),
    mWhite = new T.MeshBasicMaterial({ color: 0xffffff });
  var spi = new T.Group(); sc.add(spi);
  function ball(r, m, x, y, z, sx, sy, sz) { var b = new T.Mesh(new T.SphereGeometry(r, 32, 24), m); b.position.set(x, y, z); b.scale.set(sx || 1, sy || 1, sz || 1); spi.add(b); return b }
  ball(.42, mRed, 0, .12, .64, 1, .85, 1);
  ball(.45, mDark, 0, .1, 0, 1, .8, 1.05);
  ball(.8, mDark, 0, .2, -1.05, 1, .92, 1.28);
  var hg = new T.Shape(); hg.moveTo(-.2, .3); hg.lineTo(.2, .3); hg.lineTo(.04, 0); hg.lineTo(.2, -.3); hg.lineTo(-.2, -.3); hg.lineTo(-.04, 0); hg.closePath();
  var hgm = new T.Mesh(new T.ShapeGeometry(hg), new T.MeshBasicMaterial({ color: 0xff2a48, side: T.DoubleSide }));
  hgm.rotation.x = -Math.PI / 2; hgm.position.set(0, .95, -1.05); spi.add(hgm);
  [[-.16, .24, .99, .1], [.16, .24, .99, .1], [-.06, .34, 1.02, .04], [.06, .34, 1.02, .04], [-.27, .3, .93, .04], [.27, .3, .93, .04]].forEach(function (e) { ball(e[3], mWhite, e[0], e[1], e[2], 1, e[3] > .05 ? .75 : 1, .6) });
  [-1, 1].forEach(function (sd) { var f = new T.Mesh(new T.ConeGeometry(.05, .22, 10), new T.MeshStandardMaterial({ color: 0xe8ecff, roughness: .3 })); f.position.set(sd * .1, -.02, 1.02); f.rotation.x = 2.36; spi.add(f) });
  var cyl = new T.CylinderGeometry(.7, 1, 1, 10), jg = new T.SphereGeometry(1, 14, 10), legs = [], i, s;
  for (i = 0; i < 8; i++) {
    var k = i % 4, L = { side: i < 4 ? 1 : -1, k: k, hz: [.62, .3, -.05, -.4][k], fz: [1.9, .95, -.65, -1.9][k], fx: [2, 2.5, 2.5, 2.1][k], m: [], j: [] };
    for (s = 0; s < 3; s++) { var m = new T.Mesh(cyl, mDark); spi.add(m); L.m.push(m) }
    for (s = 0; s < 4; s++) { var jm = new T.Mesh(jg, s === 3 ? mDark : mJoint); spi.add(jm); L.j.push(jm) }
    legs.push(L)
  }
  var UP = new T.Vector3(0, 1, 0), tmp = new T.Vector3(), H = new T.Vector3(), F = new T.Vector3(), K1 = new T.Vector3(), K2 = new T.Vector3();
  function seg(m, a, b, r) { tmp.subVectors(b, a); var d = tmp.length(); m.position.copy(a).addScaledVector(tmp, .5); m.quaternion.setFromUnitVectors(UP, tmp.normalize()); m.scale.set(r, d, r) }
  function jt(m, p, r) { m.position.copy(p); m.scale.set(r, r, r) }
  /* cincin orbit + permata */
  var rings = [];
  [[3.4, .5, .3, 0xff3050, .5], [4, -.45, -.35, 0x6fb0ff, -.35], [2.9, .95, .1, 0xffffff, .7]].forEach(function (c) {
    var tg = new T.Group(), sg = new T.Group(); tg.rotation.set(c[1], 0, c[2]);
    var rm = new T.Mesh(new T.TorusGeometry(c[0], .012, 6, 120), new T.MeshBasicMaterial({ color: c[3], transparent: true, opacity: .45 })); rm.rotation.x = Math.PI / 2; tg.add(rm);
    var g = new T.Mesh(new T.OctahedronGeometry(.14), new T.MeshBasicMaterial({ color: c[3] })); g.position.set(c[0], 0, 0); sg.add(g); tg.add(sg); sc.add(tg); rings.push({ sg: sg, sp: c[4] })
  });
  /* partikel melayang */
  var PN = 110, pg = new T.BufferGeometry(), pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 3), cl = [[1, .19, .31], [.43, .69, 1], [1, 1, 1]];
  for (i = 0; i < PN; i++) {
    var r = 2.6 + Math.random() * 2.6, th = Math.random() * 6.283, ph0 = Math.acos(2 * Math.random() - 1), c = cl[i % 3];
    pp[i * 3] = r * Math.sin(ph0) * Math.cos(th); pp[i * 3 + 1] = r * Math.cos(ph0) * .7; pp[i * 3 + 2] = r * Math.sin(ph0) * Math.sin(th); pc[i * 3] = c[0]; pc[i * 3 + 1] = c[1]; pc[i * 3 + 2] = c[2]
  }
  pg.setAttribute('position', new T.BufferAttribute(pp, 3)); pg.setAttribute('color', new T.BufferAttribute(pc, 3));
  var pts = new T.Points(pg, new T.PointsMaterial({ size: .07, vertexColors: true, transparent: true, opacity: .85, blending: T.AdditiveBlending, depthWrite: false })); sc.add(pts);
  /* ukuran */
  function size() { var w = st.clientWidth || 300, h = st.clientHeight || 300, a = w / h; ren.setSize(w, h, false); cam.aspect = a; cam.position.set(0, 1.5, 8.2 * Math.max(1, 1.25 / a)); cam.lookAt(0, .15, 0); cam.updateProjectionMatrix(); kick() }
  /* interaksi */
  var yaw = 0, pitch = 0, vy = 0, drag = false, lx = 0, ly = 0, moved = 0, jT = -1, lookX = 0, lookY = 0, vis = false, run = false, last = 0, T0 = performance.now();
  st.addEventListener('pointerdown', function (e) { drag = true; moved = 0; lx = e.clientX; ly = e.clientY; vy = 0; try { st.setPointerCapture(e.pointerId) } catch (x) { } st.style.cursor = 'grabbing'; st.classList.add('used'); kick() });
  st.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy); yaw += dx * .012; vy = dx * .012; pitch = Math.max(-.5, Math.min(.5, pitch + dy * .005)); kick() });
  function up(e) { if (!drag) return; drag = false; st.style.cursor = ''; if (moved < 6 && jT < 0) { jT = 0; if (window.FX && FX.sfx) FX.sfx(e.clientX, e.clientY) } kick() }
  st.addEventListener('pointerup', up); st.addEventListener('pointercancel', function () { drag = false; st.style.cursor = '' });
  document.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; lookX = (e.clientX / innerWidth - .5) * 2; lookY = (e.clientY / innerHeight - .5) * 2 }, { passive: true });
  function draw(t, dt) {
    if (!drag) { yaw += vy; vy *= .93 }
    var sway = still ? 0 : Math.sin(t * .45) * .35;
    spi.rotation.y += (yaw + sway + lookX * .45 - spi.rotation.y) * .15;
    spi.rotation.x += (pitch + lookY * .12 - spi.rotation.x) * .12;
    var jy = 0, tuck = 0;
    if (jT >= 0) { jT += dt / .75; if (jT >= 1) jT = -1; else { jy = Math.sin(Math.PI * jT) * 1.2; tuck = Math.sin(Math.PI * jT) } }
    spi.position.y = jy + (still ? 0 : Math.sin(t * 2.2) * .04);
    floor.scale.setScalar(1 - jy * .2); floor.material.opacity = 1 - jy * .4;
    var ph = still ? 0 : t * 2.4;
    legs.forEach(function (L) {
      var p = ph + (((L.k + (L.side > 0 ? 0 : 1)) % 2) ? Math.PI : 0), dz = Math.cos(p) * .26, lift = Math.max(0, Math.sin(p)) * .32 + tuck * .55;
      H.set(L.side * .28, .1, L.hz);
      F.set(L.side * L.fx * (1 - .22 * tuck), -.62 + lift, L.fz + dz);
      K1.set(H.x + L.side * .75, H.y + .85, H.z + (L.fz - L.hz) * .2);
      K2.lerpVectors(H, F, .72); K2.y += .78;
      seg(L.m[0], H, K1, .075); seg(L.m[1], K1, K2, .062); seg(L.m[2], K2, F, .045);
      jt(L.j[0], H, .1); jt(L.j[1], K1, .085); jt(L.j[2], K2, .07); jt(L.j[3], F, .05)
    });
    rings.forEach(function (r) { r.sg.rotation.y = t * r.sp });
    pts.rotation.y = t * .05; pts.rotation.x = Math.sin(t * .1) * .1;
    ren.render(sc, cam)
  }
  function frame(now) {
    var dt = Math.min(.05, (now - last) / 1000); last = now;
    draw((now - T0) / 1000, dt);
    if (vis && !document.hidden && !still) requestAnimationFrame(frame); else run = false
  }
  function kick() { if (!run) { run = true; last = performance.now(); requestAnimationFrame(frame) } }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) kick() }, { threshold: .05 }).observe(st); else { vis = true }
  document.addEventListener('visibilitychange', kick);
  addEventListener('resize', size); size();
})();

/* easter egg: kode Konami (↑↑↓↓←→←→ B A) atau ketuk judul 7x -> hujan laba-laba + POW! */
(function () {
  var SEQ = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'], pos = 0, busy = false;
  function spider(x, px, py, s, ph, t) {
    x.strokeStyle = '#dbe6ff'; x.lineWidth = 1.3; x.beginPath();
    for (var k = 0; k < 4; k++) [-1, 1].forEach(function (sd) {
      var w = Math.sin(t * .012 + ph + k) * s * .15;
      x.moveTo(px, py); x.lineTo(px + sd * s * (.9 + .15 * k), py + s * (-.9 + k * .55) + w); x.lineTo(px + sd * s * (1.7 + .1 * k), py + s * (-.2 + k * .9) + w * 1.5)
    });
    x.stroke();
    x.fillStyle = '#ff3050'; x.beginPath(); x.arc(px, py, s * .55, 0, 6.2832); x.fill();
    x.fillStyle = '#b3122a'; x.beginPath(); x.arc(px, py + s * .6, s * .32, 0, 6.2832); x.fill()
  }
  function fire() {
    if (busy) return; busy = true;
    var ov = document.createElement('div'), bt = document.createElement('b'), raf = 0;
    ov.id = 'egg'; ov.setAttribute('aria-hidden', 'true'); bt.textContent = 'POW!'; ov.appendChild(bt);
    if (!reduce) {
      var cv = document.createElement('canvas'), W = cv.width = innerWidth, H = cv.height = innerHeight, x = cv.getContext('2d'), n = Math.min(34, Math.round(W / 38)), S = [], t0 = performance.now(), i;
      ov.insertBefore(cv, bt);
      for (i = 0; i < n; i++)S.push({ x: Math.random() * W, len: H * (.25 + Math.random() * .65), s: 7 + Math.random() * 10, ph: Math.random() * 6.28, d: Math.random() * 700 });
      (function frame(now) {
        var t = now - t0; x.clearRect(0, 0, W, H);
        S.forEach(function (p) {
          var l = t - p.d, e, px, py; if (l < 0 || l > 3900) return;
          if (l < 1400) e = 1 - Math.pow(1 - l / 1400, 3); else if (l < 3000) e = 1 + Math.sin((l - 1400) * .006 + p.ph) * .025; else e = Math.max(0, 1 - Math.pow((l - 3000) / 900, 2));
          px = p.x + Math.sin(t * .002 + p.ph) * 4; py = -20 + (p.len + 20) * e;
          x.shadowColor = 'rgba(111,176,255,.9)'; x.shadowBlur = 6; x.strokeStyle = 'rgba(235,243,255,.75)'; x.lineWidth = 1;
          x.beginPath(); x.moveTo(px, -10); x.lineTo(px, py - p.s * .5); x.stroke(); x.shadowBlur = 0;
          spider(x, px, py, p.s, p.ph, t)
        });
        if (t < 4700) raf = requestAnimationFrame(frame)
      })(t0)
    }
    document.body.appendChild(ov); SND.thwip(1);
    setTimeout(function () { cancelAnimationFrame(raf); ov.remove(); busy = false }, 4800)
  }
  addEventListener('keydown', function (e) {
    if (/^(INPUT|TEXTAREA)$/.test((e.target && e.target.tagName) || '')) { pos = 0; return }
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (k === SEQ[pos]) pos++; else pos = (k === SEQ[0]) ? 1 : 0;
    if (pos === SEQ.length) { pos = 0; fire() }
  });
  var h = document.querySelector('h1'), tc = 0, tt = 0;
  if (h) h.addEventListener('click', function () { var n = Date.now(); tc = n - tt < 700 ? tc + 1 : 1; tt = n; if (tc >= 7) { tc = 0; fire() } });
})();

/* form pesan -> membuka aplikasi email */
$('#mailForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var n = $('#mn').value.trim(), m = $('#me').value.trim(), t = $('#mm').value.trim(), o = $('#mailMsg');
  if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) { o.textContent = 'Isi nama, email yang valid, dan pesan dulu ya.'; return }
  o.textContent = 'Membuka aplikasi email kamu…';
  location.href = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent('Pesan dari ' + n) + '&body=' + encodeURIComponent(t + '\n\n' + n + ' (' + m + ')')
});

/* komentar: bersama bila database tersedia, selain itu tersimpan di browser ini */
(function () {
  var KEY = 'portfolio-comments', local = [], shared = [], db = null, canDel = false, file = null, box = $('#clist');
  try { local = JSON.parse(localStorage.getItem(KEY) || '[]') } catch (e) { local = [] }
  function ago(t) { var s = (Date.now() - t) / 1000; if (!(s >= 0)) return ''; if (s < 60) return 'baru saja'; if (s < 3600) return Math.floor(s / 60) + ' menit lalu'; if (s < 86400) return Math.floor(s / 3600) + ' jam lalu'; return Math.floor(s / 86400) + ' hari lalu' }
  function okImg(u) { return typeof u === 'string' && u.indexOf('data:image/jpeg;base64,') === 0 && u.length < 60000 }
  function list() { return db ? shared : local.map(function (c, i) { return { id: i, n: c.n, c: c.c, img: c.img, t: c.t } }).reverse() }
  function mode() { $('#cmode').textContent = db ? 'Komentar terlihat oleh semua pengunjung halaman ini.' : 'Komentar tersimpan di browser ini saja.' }
  function render() {
    var L = list(); $('#ccount').textContent = L.length; box.textContent = '';
    if (!L.length) { var d = document.createElement('div'); d.className = 'empty'; d.textContent = 'Belum ada jaring komentar di sini. Jadilah yang pertama menempelkan satu!'; box.appendChild(d); return }
    L.forEach(function (c) {
      var r = document.createElement('div'), img = okImg(c.img); r.className = 'cm';
      var a = document.createElement(img ? 'img' : 'i'); if (img) { a.src = c.img; a.alt = '' } else { a.textContent = String(c.n || '?').charAt(0).toUpperCase() }
      var w = document.createElement('div'), tm = document.createElement('time'), b = document.createElement('b'), p = document.createElement('p');
      tm.textContent = ago(c.t); b.textContent = String(c.n || ''); p.textContent = String(c.c || ''); w.append(tm, b, p);
      if (db && canDel) { var x = document.createElement('button'); x.type = 'button'; x.className = 'del'; x.textContent = 'Hapus'; x.addEventListener('click', function () { db.collection('comments').doc(c.id).delete().catch(function () { }) }); w.appendChild(x) }
      r.append(a, w); box.appendChild(r)
    })
  }
  $('#cf').addEventListener('change', function (e) {
    var f = e.target.files[0], m = $('#cMsg'); file = null; $('#cfn').textContent = 'Pilih Foto Profil'; m.textContent = ''; if (!f) return;
    if (f.size > 5 * 1024 * 1024) { m.textContent = 'Ukuran foto melebihi 5 MB. Pilih foto lain.'; e.target.value = ''; return }
    var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () { var c = document.createElement('canvas'); c.width = c.height = 96; var s = Math.min(im.width, im.height); c.getContext('2d').drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 96, 96); file = c.toDataURL('image/jpeg', .8); $('#cfn').textContent = f.name }; im.src = fr.result }; fr.readAsDataURL(f)
  });
  function reset(m, t) { $('#cn').value = ''; $('#cc').value = ''; $('#cf').value = ''; $('#cfn').textContent = 'Pilih Foto Profil'; file = null; m.textContent = t }
  $('#cForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('#cn').value.trim(), c = $('#cc').value.trim(), m = $('#cMsg');
    if (!n || !c) { m.textContent = 'Isi nama dan komentar dulu ya.'; return }
    if (db) { db.collection('comments').add({ n: n, c: c, img: file || null, t: Date.now() }).then(function () { reset(m, 'THWIP! Komentar terkirim.') }).catch(function (err) { m.textContent = (err && err.code === 'invalid_argument') ? 'Akunmu belum punya izin menulis komentar di halaman ini.' : 'Komentar gagal terkirim. Coba lagi.' }); return }
    local.push({ n: n, c: c, img: file, t: Date.now() }); var msg = 'THWIP! Komentar terkirim.';
    try { localStorage.setItem(KEY, JSON.stringify(local)) } catch (x) { msg = 'Komentar tampil, tapi tidak bisa disimpan di browser ini.' }
    reset(m, msg); render()
  });
  render(); mode();
  if (window.claude && claude.use) {
    claude.use('db').then(function (d) {
      if (!d) return; db = d; mode();
      d.collection('comments').orderBy('t', 'desc').limit(100).onSnapshot(function (snap) { shared = snap.docs.map(function (x) { var v = x.data() || {}; return { id: x.id, n: v.n, c: v.c, img: v.img, t: v.t } }); render() }, function () { db = null; mode(); render() });
      return claude.use('user').then(function (u) { if (u && u.canEdit) return Promise.resolve(u.canEdit()).then(function (v) { canDel = !!v; render() }) })
    }).catch(function () { })
  }
})();
