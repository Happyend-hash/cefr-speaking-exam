/*
 * The holiday homework race, drawn on a canvas (2026-12-26). Jamshid: "create a race like animated short video
 * everyday to make them do their homework … animal character for each student … each homework part should be
 * counted differently. but there should be overal progress as well. we make the illustrative image everyday".
 *
 * HubRace.draw(canvas, race, t)  — one frame (t in seconds; t = null: the finished picture).
 * HubRace.play(canvas, race)     — the animation (11 s), then the picture stays.
 * HubRace.png(race)              — Promise<Blob> of the picture, HD (2160 wide); image(race, { type, quality, scale }).
 * HubRace.video(race)            — Promise<{ blob, ext }>: the 11 s video with music, recorded in the browser.
 * HubRace.auto(root, get)        — plays every canvas[data-hub-race] that appears under root (get(key) → race).
 *
 * `race` comes from the server (services/HolidayRace.js): parts, racers (name, animal, parts, done, total, pct,
 * today, place, me), champs, date, dayNo, daysLeft.
 */
(function () {
  const W = 1080;
  const SECONDS = 11;
  const NAVY = '#14318f', GOLD = '#f5c542', SOFT = '#dfe7ff', MUTED = '#b9c8f5';
  const FONT = '"Sora","Inter","Manrope",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  const EMOJI = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji","Segoe UI Symbol",sans-serif';
  const img = {};
  const load = src => img[src] || (img[src] = new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }));
  const ready = () => Promise.all([load('/race/logo.webp'), load('/race/owl.webp'), document.fonts?.ready]).then(([logo, owl]) => ({ logo, owl }));

  const cl = u => Math.max(0, Math.min(1, u));
  const ease = u => 1 - Math.pow(1 - u, 3);

  function layout(race) {
    const n = Math.max(1, race.racers.length);
    const laneH = n <= 8 ? 98 : n <= 14 ? 86 : 76;
    const trackTop = 214;
    const trackH = 32 + n * laneH;
    const champRows = Math.ceil(race.champs.length / 2);
    const champTop = trackTop + trackH + 16;
    const sayTop = champTop + 40 + champRows * 72 + 8;
    const H = Math.max(1350, sayTop + 56 + 34);
    return { n, laneH, trackTop, trackH, champTop, sayTop, H: H + (H % 2), k: laneH / 98 };
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function text(ctx, s, x, y, { size = 20, weight = 700, color = '#fff', align = 'left', base = 'alphabetic', font = FONT, max = 0 } = {}) {
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
    let str = String(s);
    if (max && ctx.measureText(str).width > max) { while (str.length > 1 && ctx.measureText(str + '…').width > max) str = str.slice(0, -1); str += '…'; }
    ctx.fillText(str, x, y);
    return ctx.measureText(str).width;
  }
  const emoji = (ctx, e, x, y, size, align = 'center') => text(ctx, e, x, y, { size, weight: 400, font: EMOJI, align, base: 'middle' });

  /** Everything for time t (null = the finished picture). */
  function draw(canvas, race, t, assets = {}, scale = 1) {
    const L = layout(race);
    const cw = Math.round(W * scale), chh = Math.round(L.H * scale);
    if (canvas.width !== cw || canvas.height !== chh) { canvas.width = cw; canvas.height = chh; }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    const T = t === null || t === undefined ? 99 : t;
    // Background.
    const g = ctx.createRadialGradient(W / 2, -140, 40, W / 2, -140, 1300);
    g.addColorStop(0, '#2a52d6'); g.addColorStop(0.45, NAVY); g.addColorStop(1, '#0b1f5c');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, L.H);
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    for (let y = 23; y < L.H; y += 46) for (let x = 23; x < W; x += 46) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 7); ctx.fill(); }

    // Header (drops in).
    ctx.save();
    ctx.translate(0, (1 - ease(cl(T / 0.7))) * -200);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(101, 92, 61, 0, 7); ctx.fill(); ctx.restore();
    if (assets.logo) { ctx.save(); ctx.beginPath(); ctx.arc(101, 92, 55, 0, 7); ctx.clip(); ctx.drawImage(assets.logo, 46, 37, 110, 110 * assets.logo.height / assets.logo.width); ctx.restore(); }
    ctx.font = `900 66px ${FONT}`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.fillStyle = '#9a6a00'; ctx.fillText('TATIL POYGASI', 188, 104);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; ctx.fillStyle = GOLD; ctx.fillText('TATIL POYGASI', 188, 100); ctx.restore();
    text(ctx, `Uy vazifasi musobaqasi · ${race.date} · ${race.dayNo}-kun`, 190, 142, { size: 27, weight: 600, color: SOFT, max: 640 });
    // Days left.
    ctx.save(); ctx.shadowColor = '#9a6a00'; ctx.shadowOffsetY = 6;
    const bg = ctx.createLinearGradient(0, 30, 0, 152); bg.addColorStop(0, '#f7d167'); bg.addColorStop(1, '#e0a81f');
    ctx.fillStyle = bg; rr(ctx, 860, 30, 180, 122, 24); ctx.fill(); ctx.restore();
    const left = race.over ? ['✓', 'tugadi'] : race.daysLeft === 0 ? ['!', 'oxirgi kun'] : [String(race.daysLeft), 'kun qoldi'];
    text(ctx, left[0], 950, 100, { size: 58, weight: 900, color: '#3a2600', align: 'center' });
    text(ctx, left[1], 950, 132, { size: 21, weight: 700, color: '#3a2600', align: 'center' });
    ctx.restore();

    // Legend.
    ctx.globalAlpha = cl((T - 0.4) / 0.5);
    ctx.font = `700 18px ${FONT}`;
    const items = race.parts.map(p => ({ p, w: 22 + 6 + 16 + 8 + ctx.measureText(p.name).width }));
    const gap = 30;
    let lx = (W - (items.reduce((a, b) => a + b.w, 0) + gap * (items.length - 1))) / 2;
    for (const { p, w } of items) {
      emoji(ctx, p.icon, lx + 11, 186, 18);
      ctx.fillStyle = p.color; rr(ctx, lx + 28, 178, 16, 16, 5); ctx.fill();
      text(ctx, p.name, lx + 52, 192, { size: 18, weight: 700, color: SOFT });
      lx += w + gap;
    }
    ctx.globalAlpha = 1;

    // Track.
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#0e2775'; rr(ctx, 30, L.trackTop, W - 60, L.trackH, 30); ctx.fill(); ctx.restore();
    ctx.strokeStyle = 'rgba(245,197,66,.33)'; ctx.lineWidth = 3; rr(ctx, 30, L.trackTop, W - 60, L.trackH, 30); ctx.stroke();
    if (!race.racers.length) text(ctx, 'Hali poygachilar yoʻq', W / 2, L.trackTop + L.trackH / 2 + 8, { size: 26, color: MUTED, align: 'center' });

    const x0 = 250, x1 = 1030, roadW = x1 - x0;
    race.racers.forEach((r, i) => {
      const top = L.trackTop + 16 + i * L.laneH;
      const k = L.k;
      if (i) { ctx.strokeStyle = 'rgba(255,255,255,.13)'; ctx.setLineDash([6, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(50, top); ctx.lineTo(W - 50, top); ctx.stroke(); ctx.setLineDash([]); }
      if (r.me) { ctx.fillStyle = 'rgba(245,197,66,.14)'; rr(ctx, 40, top + 3, W - 80, L.laneH - 6, 18); ctx.fill(); }
      const st = 0.9 + Math.min(i, 12) * 0.12;
      const raw = cl((T - st) / 4.2), u = ease(raw), running = T > st && raw < 1;
      // Who.
      const rs = ctx.createLinearGradient(0, top + 22, 0, top + 66);
      const medal = [['#ffe27a', '#d9a514', '#3a2600'], ['#f3f6ff', '#aeb9d4', '#22304f'], ['#f0b37a', '#b46a2c', '#3a1d00']][r.place - 1];
      rs.addColorStop(0, medal ? medal[0] : '#2b4aa8'); rs.addColorStop(1, medal ? medal[1] : '#2b4aa8');
      const pop = ease(cl((T - st - 4) / 0.5));
      ctx.save(); ctx.translate(72, top + L.laneH / 2 - 4); ctx.scale(pop, pop);
      ctx.fillStyle = rs; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill();
      text(ctx, r.place, 0, 1, { size: 22, weight: 900, color: medal ? medal[2] : '#fff', align: 'center', base: 'middle' });
      ctx.restore();
      text(ctx, r.name, 106, top + L.laneH / 2 - 6, { size: 26 * Math.max(0.85, k), weight: 800, color: r.me ? GOLD : '#fff', max: 140 });
      text(ctx, `${r.done}/${r.total} vazifa`, 106, top + L.laneH / 2 + 20, { size: 19 * Math.max(0.85, k), weight: 600, color: MUTED });
      // Road.
      const ry = top + 8, rh = Math.round(50 * k);
      ctx.save(); rr(ctx, x0, ry, roadW, rh, rh / 2); ctx.clip();
      const road = ctx.createLinearGradient(0, ry, 0, ry + rh); road.addColorStop(0, '#3d8a3a'); road.addColorStop(1, '#2f6f2d');
      ctx.fillStyle = road; ctx.fillRect(x0, ry, roadW, rh);
      ctx.fillStyle = '#5fae55'; ctx.fillRect(x0, ry, roadW, 3); ctx.fillStyle = '#24561f'; ctx.fillRect(x0, ry + rh - 5, roadW, 5);
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      for (let x = x0 + 24; x < x1 - 70; x += 40) ctx.fillRect(x, ry + rh / 2 - 2, 22, 4);
      const pos = 0.04 + (r.pct / 100) * 0.86;
      const ax = x0 + roadW * pos * u;
      const fill = ctx.createLinearGradient(x0, 0, ax, 0); fill.addColorStop(0, 'rgba(245,197,66,0)'); fill.addColorStop(1, 'rgba(245,197,66,.42)');
      ctx.fillStyle = fill; ctx.fillRect(x0, ry, ax - x0, rh);
      const sq = rh / 3;
      for (let a = 0; a < 3; a += 1) for (let b = 0; b < 3; b += 1) { ctx.fillStyle = (a + b) % 2 ? '#111' : '#fff'; ctx.fillRect(x1 - rh + a * sq, ry + b * sq, sq + 0.5, sq + 0.5); }
      ctx.restore();
      // Animal.
      const bob = running ? -Math.abs(Math.sin((T - st) * 14)) * 10 : 0;
      ctx.save(); ctx.translate(ax, ry + rh / 2 + bob - 4);
      ctx.rotate(((running ? -10 + Math.sin((T - st) * 14) * 6 : -6) * Math.PI) / 180);
      ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 6;
      emoji(ctx, r.animal, 0, 0, Math.round(62 * k));
      ctx.restore();
      // % pill.
      const show = cl((T - st - 3.6) / 0.6);
      if (show > 0) {
        ctx.globalAlpha = show;
        const pct = `${Math.round(r.pct * u)}%`, plus = r.today ? `+${r.today} bugun` : '';
        ctx.font = `900 20px ${FONT}`; const w1 = ctx.measureText(pct).width;
        ctx.font = `800 20px ${FONT}`; const w2 = plus ? ctx.measureText(plus).width + 8 : 0;
        const pw = w1 + w2 + 22, ph = 32;
        const px = pos > 0.66 ? ax - 40 - pw : ax + 34, py = ry - 4;
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = '#fff'; rr(ctx, px, py, pw, ph, 14); ctx.fill(); ctx.restore();
        text(ctx, pct, px + 11, py + ph / 2 + 1, { size: 20, weight: 900, color: NAVY, base: 'middle' });
        if (plus) text(ctx, plus, px + 11 + w1 + 8, py + ph / 2 + 1, { size: 20, weight: 800, color: '#1f9d55', base: 'middle' });
        ctx.globalAlpha = 1;
      }
      // Parts.
      const py0 = ry + rh + 16 * Math.max(0.8, k);
      const pg = 10, pw = (roadW - pg * (race.parts.length - 1)) / race.parts.length;
      race.parts.forEach((p, j) => {
        const px = x0 + j * (pw + pg);
        emoji(ctx, p.icon, px + 10, py0, 17);
        const label = `${r.parts[j]}/${p.total}`;
        ctx.font = `800 16px ${FONT}`; const lw = Math.max(30, ctx.measureText(label).width);
        const bx = px + 24, bw = pw - 24 - lw - 8;
        text(ctx, label, px + pw, py0 + 1, { size: 16, weight: 800, color: SOFT, align: 'right', base: 'middle' });
        const doneNow = Math.round(r.parts[j] * u * 1000) / 1000;
        if (p.total <= 8) {
          const sw = (bw - 3 * (p.total - 1)) / p.total;
          for (let s = 0; s < p.total; s += 1) {
            ctx.fillStyle = s + 1 <= doneNow + 0.001 ? p.color : 'rgba(255,255,255,.14)';
            rr(ctx, bx + s * (sw + 3), py0 - 5, Math.max(2, sw), 10, 5); ctx.fill();
          }
        } else {
          ctx.fillStyle = 'rgba(255,255,255,.14)'; rr(ctx, bx, py0 - 5, bw, 10, 5); ctx.fill();
          const fw = (bw * doneNow) / p.total;
          if (fw > 1) { ctx.fillStyle = p.color; rr(ctx, bx, py0 - 5, Math.max(10, fw), 10, 5); ctx.fill(); }
        }
      });
    });

    // Part champions.
    const ch = cl((T - 6.2) / 0.8);
    ctx.save(); ctx.globalAlpha = ch; ctx.translate(0, (1 - ease(ch)) * 40);
    text(ctx, 'Boʻlim chempionlari', 40, L.champTop + 24, { size: 22, weight: 800, color: GOLD });
    race.champs.forEach((c, j) => {
      const cx = 40 + (j % 2) * 390, cy = L.champTop + 40 + Math.floor(j / 2) * 72;
      ctx.fillStyle = 'rgba(255,255,255,.08)'; rr(ctx, cx, cy, 380, 62, 16); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 2; rr(ctx, cx, cy, 380, 62, 16); ctx.stroke();
      const icons = c.animals.length ? c.animals.join('') : c.icon;
      ctx.font = `400 28px ${EMOJI}`; const iw = Math.min(110, ctx.measureText(icons).width);
      text(ctx, icons, cx + 14, cy + 32, { size: 28, weight: 400, font: EMOJI, base: 'middle' });
      const tx = cx + 26 + iw;
      text(ctx, c.name, tx, cy + 26, { size: 19, weight: 700, color: '#fff', max: 380 - (tx - cx) - 12 });
      const who = c.best ? `${c.names.join(', ')}${c.more ? ` +${c.more}` : ''} · ${c.best}/${c.total}` : 'Hali hech kim';
      text(ctx, who, tx, cy + 49, { size: 16, weight: 600, color: MUTED, max: 380 - (tx - cx) - 12 });
    });
    ctx.restore();

    // The owl and its line.
    const sy = cl((T - 7) / 0.6);
    ctx.globalAlpha = sy;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#fff'; rr(ctx, 40, L.sayTop, 790, 56, 22); ctx.fill();
    ctx.beginPath(); ctx.moveTo(830, L.sayTop + 18); ctx.lineTo(850, L.sayTop + 28); ctx.lineTo(830, L.sayTop + 38); ctx.fill();
    ctx.restore();
    const line = race.finished && race.finished === race.racers.length ? 'Barakalla! Hamma marraga yetib keldi 🎉'
      : race.over ? 'Muddat tugadi. Qolgan vazifalarni ham bajaring!'
        : 'Har bir vazifa sizni marraga yaqinlashtiradi. Kim birinchi yetib keladi?';
    text(ctx, line, 435, L.sayTop + 29, { size: 20, weight: 800, color: NAVY, align: 'center', base: 'middle', max: 760 });
    ctx.globalAlpha = 1;
    if (assets.owl) {
      const ow = 222, oh = ow * assets.owl.height / assets.owl.width;
      const bounce = T > 7.3 && T < 50 ? -Math.abs(Math.sin((T - 7.3) * 5)) * 14 : 0;
      const oy = L.H - oh + 4 + (1 - ease(cl((T - 6.6) / 0.7))) * 340 + bounce;
      ctx.drawImage(assets.owl, W - ow - 6, oy, ow, oh);
    }
  }

  /** Sharp on every screen (2160 wide by default: HD on phones and big screens alike). */
  const SHARP = () => Math.max(2, Math.min(3, Math.ceil(window.devicePixelRatio || 1)));
  async function drawReady(canvas, race, t, scale = SHARP()) { const a = await ready(); draw(canvas, race, t, a, scale); return a; }

  /** The animation, then the picture. Stops when the canvas leaves the page. */
  async function play(canvas, race, scale = SHARP()) {
    const a = await ready();
    canvas.dataset.playing = '1';
    const start = performance.now();
    const tick = now => {
      if (!canvas.isConnected && canvas.dataset.offscreen !== '1') return;
      const t = (now - start) / 1000;
      draw(canvas, race, Math.min(t, SECONDS), a, scale);
      if (t < SECONDS) requestAnimationFrame(tick); else canvas.dataset.playing = '';
    };
    requestAnimationFrame(tick);
  }

  async function image(race, { type = 'image/png', quality, scale = 2 } = {}) {
    const c = document.createElement('canvas');
    await drawReady(c, race, null, scale);
    return new Promise(res => c.toBlob(res, type, quality));
  }
  const png = race => image(race);
  const height = race => layout(race).H;

  /** Original music made in code: a bright arpeggio over a soft pad (C G Am F, 112 BPM). */
  function music(ac, dest, seconds) {
    const beat = 60 / 112, bar = beat * 4;
    const chords = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]];
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const master = ac.createGain(); master.gain.value = 0.55; master.connect(dest);
    master.gain.setValueAtTime(0.55, ac.currentTime + seconds - 1.3); master.gain.linearRampToValueAtTime(0.0001, ac.currentTime + seconds);
    const note = (f, at, dur, type, vol) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = f; o.connect(g); g.connect(master);
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + (type === 'sine' ? 0.4 : 0.01));
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.start(at); o.stop(at + dur + 0.05);
    };
    const t0 = ac.currentTime + 0.05;
    for (let b = 0; b * bar < seconds; b += 1) {
      const ch = chords[b % 4], at = t0 + b * bar;
      ch.forEach(m => note(hz(m - 12), at, bar + 0.2, 'sine', 0.05));
      note(hz(ch[0] - 24), at, bar, 'sine', 0.06);
      [0, 1, 2, 1, 0, 2, 1, 2].forEach((p, k) => { const tt = at + (k * beat) / 2; if (tt < t0 + seconds - 0.3) note(hz(ch[p] + 12), tt, 0.5, 'triangle', 0.07); });
    }
  }

  /** The 11 s video with its music, recorded live (MP4 where the browser can, else WebM). */
  async function video(race, { onProgress } = {}) {
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) throw new Error('Bu brauzer video yozolmaydi — Chrome’da oching.');
    const a = await ready();
    const c = document.createElement('canvas');
    c.dataset.offscreen = '1';
    draw(c, race, 0, a);
    // Some browsers only paint a canvas stream while the canvas is in the page: keep it there, out of sight.
    c.style.cssText = 'position:fixed;left:-99999px;top:0;width:10px;height:10px;opacity:0;pointer-events:none';
    document.body.appendChild(c);
    const stream = c.captureStream(30);
    const AC = window.AudioContext || window.webkitAudioContext;
    let ac = null;
    if (AC) {
      ac = new AC();
      await ac.resume().catch(() => {});
      const dest = ac.createMediaStreamDestination();
      music(ac, dest, SECONDS + 0.5);
      dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr));
    }
    const types = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    const type = types.find(x => MediaRecorder.isTypeSupported(x)) || '';
    const rec = new MediaRecorder(stream, { mimeType: type || undefined, videoBitsPerSecond: 6_000_000 });
    const chunks = [];
    rec.ondataavailable = e => { if (e.data?.size) chunks.push(e.data); };
    const done = new Promise(res => { rec.onstop = res; });
    rec.start(250);
    const start = performance.now();
    await new Promise(res => {
      const tick = () => {
        const t = (performance.now() - start) / 1000;
        draw(c, race, Math.min(t, SECONDS), a);
        onProgress?.(Math.min(1, t / (SECONDS + 0.5)));
        if (t < SECONDS + 0.5) setTimeout(tick, 1000 / 30); else res();
      };
      tick();
    });
    rec.stop();
    await done;
    stream.getTracks().forEach(tr => tr.stop());
    ac?.close().catch(() => {});
    c.remove();
    const mime = rec.mimeType || type || 'video/webm';
    return { blob: new Blob(chunks, { type: mime.split(';')[0] }), ext: mime.includes('mp4') ? 'mp4' : 'webm' };
  }

  /** Every canvas[data-hub-race="key"] that shows up under root plays once (a redraw that keeps it doesn't restart it). */
  function auto(root, get) {
    const scan = () => root.querySelectorAll('canvas[data-hub-race]:not([data-started])').forEach(cv => {
      const race = get(cv.dataset.hubRace);
      if (!race) return;
      cv.dataset.started = '1';
      if (cv.dataset.still === '1') drawReady(cv, race, null); else play(cv, race);
    });
    new MutationObserver(scan).observe(root, { childList: true, subtree: true });
    scan();
  }

  window.HubRace = { draw, drawReady, play, png, image, height, video, auto, SECONDS };
})();
