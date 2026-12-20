/* Miniature City — procedural travel-poster backdrops.
 * The poster is split at 50%: a photographic upper half and a white gallery
 * lower half. The WebGL model is composited on top by app.js.
 */
window.Poster = (function () {
  const W0 = 1086, H0 = 1448;
  const INK = '#70757a';

  const MOOD = {
    dawn:     { top: '#9fb3c4', mid: '#d9c9b5', low: '#f3ddc5', sun: '#f6cf9c', glow: '#f9dfbd', haze: '#e8d9c7' },
    day:      { top: '#8fb1c7', mid: '#c3d2d2', low: '#efe7d5', sun: '#f8e4b0', glow: '#f8e6bd', haze: '#dedfd3' },
    bright:   { top: '#79aecb', mid: '#bfd7d3', low: '#f5ead1', sun: '#ffe2a1', glow: '#ffe6b4', haze: '#e4e5d5' },
    dusk:     { top: '#4d5e74', mid: '#c28c86', low: '#f0b37f', sun: '#ffc07b', glow: '#ffd09a', haze: '#dba997' },
    night:    { top: '#202b3e', mid: '#3d4b61', low: '#76616a', sun: '#e8e2cf', glow: '#aab5c9', haze: '#59606c' },
    overcast: { top: '#8a969b', mid: '#b7bdb9', low: '#dedacd', sun: '#e9e5d8', glow: '#e5e1d4', haze: '#d0cfc5' },
    rain:     { top: '#6f8087', mid: '#a8b4b2', low: '#d4d6ce', sun: '#cfd4d2', glow: '#c6cecb', haze: '#c3c9c4' },
    snow:     { top: '#bccbd4', mid: '#d9dfe0', low: '#f1f1eb', sun: '#f6f1df', glow: '#f8f4e6', haze: '#e5e7e2' },
    haze:     { top: '#c7bda9', mid: '#d9cfbb', low: '#eee5d3', sun: '#f4d7a1', glow: '#f2ddb4', haze: '#e4dccb' }
  };

  const TERRAIN = {
    coast:   { water: '#8faeb2', water2: '#6f9299', far: '#b6c4c3', near: '#8ca09a' },
    lake:    { water: '#a7c0c0', water2: '#7f9fa2', far: '#b7c7c2', near: '#93a89d' },
    river:   { water: '#9db6b6', water2: '#78999c', far: '#b8c5be', near: '#8fa397' },
    canal:   { water: '#8fa9a9', water2: '#6b8d90', far: '#bcc6bd', near: '#91a395' },
    mountain:{ water: null, far: '#b9c7c8', near: '#91a59e' },
    hill:    { water: null, far: '#bec9c0', near: '#95a891' },
    plain:   { water: null, far: '#c8cdc1', near: '#a4b09a' },
    snow:    { water: null, far: '#d7dfe1', near: '#b6c4c6' },
    desert:  { water: null, far: '#d8c9aa', near: '#c4b18d' },
    savanna: { water: null, far: '#d4c9a8', near: '#b7ae8a' },
    urban:   { water: null, far: '#c5c6bd', near: '#9da298' }
  };

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  function palette(city) {
    const p = city.palette || {};
    const m = MOOD[city.poster.mood] || MOOD.day;
    return {
      sky1: punch(p.sky1 || m.top, 0.16),
      sky2: punch(p.sky2 || m.mid, 0.16),
      sky3: punch(p.sky3 || m.low, 0.12),
      sun: p.sun || m.sun,
      glow: p.glow || m.glow,
      haze: p.haze || m.haze,
      accent: p.accent || '#9a5a48',
      body: p.body || '#d8cbb7',
      body2: p.body2 || '#a8a092',
      roof: p.roof || '#6d4c3d',
      glass: p.glass || '#61757a',
      ink: p.ink || INK
    };
  }

  function draw(city, canvas, opts) {
    opts = opts || {};
    const W = canvas.width = opts.width || W0;
    const H = canvas.height = opts.height || H0;
    const S = W / W0;
    const topH = H * 0.5;
    const ctx = canvas.getContext('2d');
    const p = palette(city);
    const t = TERRAIN[city.poster.terrain] || TERRAIN.plain;
    const rnd = window.MK.rand(city.slug + '-poster');
    const skyline = city.poster.skyline || 'old';
    const mood = city.poster.mood || 'day';

    ctx.save();
    // ---------- sky ----------
    const sky = ctx.createLinearGradient(0, 0, 0, topH);
    sky.addColorStop(0, p.sky1);
    sky.addColorStop(0.58, p.sky2);
    sky.addColorStop(1, p.sky3);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, topH);

    // faint atmospheric glow near horizon
    const glowY = topH * 0.72;
    const glow = ctx.createRadialGradient(W * 0.6, glowY, 10 * S, W * 0.6, glowY, W * 0.85);
    glow.addColorStop(0, hexA(p.glow, mood === 'night' ? 0.14 : 0.34));
    glow.addColorStop(0.55, hexA(p.glow, mood === 'night' ? 0.04 : 0.10));
    glow.addColorStop(1, hexA(p.glow, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, topH);

    if (mood === 'night') stars(ctx, W, topH, rnd, S);
    const sun = sunPosition(city, rnd);
    if (mood !== 'overcast' && mood !== 'rain') sunDisc(ctx, W, topH, sun, p, mood, S);
    clouds(ctx, W, topH, rnd, p, mood, S);

    // ---------- distant landscape ----------
    if (t.water) {
      const horizon = topH * 0.64;
      water(ctx, W, topH, horizon, p, t, mood, sun, rnd, S, city.poster.terrain);
      farShore(ctx, W, topH, horizon, p, t, skyline, rnd, S);
      nearShore(ctx, W, topH, horizon, p, t, rnd, S);
    } else {
      const horizon = topH * 0.68;
      hills(ctx, W, topH, horizon, p, t, rnd, S, city.poster.terrain);
      ground(ctx, W, topH, horizon, p, t, skyline, rnd, S, city.poster.terrain);
    }

    // low skyline / tree line across the horizon
    horizonCity(ctx, W, topH, p, city, skyline, rnd, S);

    // foreground silhouettes
    foreground(ctx, W, topH, p, t, city.poster.terrain, rnd, S);

    // weather overlay
    if (mood === 'rain' || city.poster.weather === 'rain') rain(ctx, W, topH, rnd, S);
    if (city.poster.weather === 'snow') snow(ctx, W, topH, rnd, S);
    if (city.poster.weather === 'mist') mist(ctx, W, topH, p, S);
    birds(ctx, W, topH, rnd, mood, S);

    // warm light spill + a low band of atmospheric haze
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const flare = ctx.createRadialGradient(W * sun.x, topH * sun.y, 0, W * sun.x, topH * sun.y, W * 0.62);
    flare.addColorStop(0, hexA(p.glow, mood === 'night' ? 0.04 : 0.12));
    flare.addColorStop(0.5, hexA(p.glow, mood === 'night' ? 0.015 : 0.045));
    flare.addColorStop(1, hexA(p.glow, 0));
    ctx.fillStyle = flare; ctx.fillRect(0, 0, W, topH);
    ctx.restore();
    const hz = ctx.createLinearGradient(0, topH * 0.52, 0, topH * 0.86);
    hz.addColorStop(0, hexA(p.haze, 0));
    hz.addColorStop(0.45, hexA(p.haze, mood === 'night' ? 0.05 : 0.10));
    hz.addColorStop(1, hexA(p.haze, 0));
    ctx.fillStyle = hz; ctx.fillRect(0, topH * 0.52, W, topH * 0.34);

    // film grain + vignette on photo only
    grain(ctx, 0, 0, W, topH, rnd, S, 0.016);
    vignette(ctx, W, topH, S);

    // photographic grade: contrast, saturation and a touch of warmth
    const photo = document.createElement('canvas');
    photo.width = W; photo.height = topH;
    photo.getContext('2d').drawImage(canvas, 0, 0, W, topH, 0, 0, W, topH);
    ctx.save();
    ctx.clearRect(0, 0, W, topH);
    ctx.filter = 'contrast(1.16) saturate(1.32) brightness(1.00)';
    ctx.drawImage(photo, 0, 0, W, topH);
    ctx.restore();

    // ---------- gallery lower half ----------
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, topH, W, H - topH);
    paperGrain(ctx, 0, topH, W, H - topH, rnd, S);

    // soft contact shadow beneath the miniature
    const shadowW = W * (opts.shadowW || 0.40);
    const shadowY = H * (opts.shadowY || 0.893);
    const sh = ctx.createRadialGradient(W / 2, shadowY, 2 * S, W / 2, shadowY, shadowW / 2);
    sh.addColorStop(0, 'rgba(44,42,35,0.16)');
    sh.addColorStop(0.45, 'rgba(44,42,35,0.09)');
    sh.addColorStop(1, 'rgba(44,42,35,0)');
    ctx.save();
    ctx.translate(W / 2, shadowY);
    ctx.scale(1, 0.15);
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.arc(0, 0, shadowW / 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // archive header
    const micro = 10.5 * S;
    ctx.textBaseline = 'alphabetic';
    ctx.font = '400 ' + micro + 'px "Cormorant Garamond","EB Garamond","Georgia",serif';
    ctx.fillStyle = hexA(p.ink, 0.46);
    ctx.textAlign = 'left';
    ctx.fillText('NO. ' + String(city.index).padStart(2, '0') + ' / ' + String(window.CITY_DATA.length).padStart(2, '0'), W * 0.075, H * 0.527);
    ctx.textAlign = 'right';
    ctx.fillText('MINIATURE CITY ARCHIVE', W * 0.925, H * 0.527);
    ctx.strokeStyle = hexA(p.ink, 0.13);
    ctx.lineWidth = Math.max(1, 0.7 * S);
    ctx.beginPath(); ctx.moveTo(W * 0.075, H * 0.536); ctx.lineTo(W * 0.925, H * 0.536); ctx.stroke();

    // caption
    const cnSize = 36 * S;
    const enSize = 16.5 * S;
    ctx.textAlign = 'center';
    ctx.fillStyle = p.ink;
    ctx.font = '300 ' + cnSize + 'px "Songti SC","STSong","STSongti-SC-Regular","Noto Serif SC","SimSun",serif';
    ctx.fillText(city.cn, W / 2, H * 0.928);
    ctx.font = '400 ' + enSize + 'px "Cormorant Garamond","EB Garamond","Georgia",serif';
    tracked(ctx, city.en.toUpperCase(), W / 2, H * 0.956, 2.5 * S);
    ctx.font = '400 ' + (11 * S) + 'px "Songti SC","STSong","SimSun",serif';
    ctx.fillStyle = hexA(p.ink, 0.46);
    ctx.fillText(city.landmark.name + '  ·  ' + city.country, W / 2, H * 0.976);

    ctx.restore();
  }

  function sunPosition(city, rnd) {
    const mood = city.poster.mood;
    const jitter = (rnd() - 0.5) * 0.12;
    if (mood === 'dawn') return { x: 0.68 + jitter, y: 0.36, r: 0.052 };
    if (mood === 'dusk') return { x: 0.64 + jitter, y: 0.38, r: 0.075 };
    if (mood === 'night') return { x: 0.77 + jitter, y: 0.19, r: 0.031 };
    if (mood === 'bright') return { x: 0.79 + jitter, y: 0.16, r: 0.045 };
    return { x: 0.76 + jitter, y: 0.20, r: 0.038 };
  }

  function sunDisc(ctx, W, topH, s, p, mood, S) {
    const x = W * s.x, y = topH * s.y, r = W * s.r;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5.2);
    g.addColorStop(0, hexA(p.sun, mood === 'night' ? 0.55 : 0.95));
    g.addColorStop(0.14, hexA(p.sun, mood === 'night' ? 0.20 : 0.72));
    g.addColorStop(0.5, hexA(p.glow, mood === 'night' ? 0.06 : 0.20));
    g.addColorStop(1, hexA(p.glow, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r * 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hexA(p.sun, mood === 'night' ? 0.78 : 0.96);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (mood === 'night') {
      ctx.fillStyle = hexA(p.sky1, 0.95);
      ctx.beginPath(); ctx.arc(x + r * 0.48, y - r * 0.22, r * 0.9, 0, Math.PI * 2); ctx.fill();
    }
  }

  function stars(ctx, W, topH, rnd, S) {
    ctx.fillStyle = 'rgba(240,238,222,0.7)';
    for (let i = 0; i < 90; i++) {
      const x = rnd() * W, y = rnd() * topH * 0.7, r = (0.4 + rnd() * 1.2) * S;
      ctx.globalAlpha = 0.25 + rnd() * 0.65;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function clouds(ctx, W, topH, rnd, p, mood, S) {
    const wet = mood === 'overcast' || mood === 'rain';
    const n = wet ? 8 : 5;
    for (let i = 0; i < n; i++) {
      const x = rnd() * W, y = topH * (0.10 + rnd() * 0.40);
      const w = W * (0.10 + rnd() * 0.20), h = w * (0.07 + rnd() * 0.07);
      const alpha = wet ? 0.22 : 0.17;
      const shade = mix(p.haze, '#6f7a7c', wet ? 0.45 : 0.22);
      ctx.save();
      ctx.translate(x, y);
      // soft shadow under the cloud mass
      ctx.fillStyle = hexA(shade, alpha * 0.22);
      ctx.beginPath(); ctx.ellipse(0, h * 0.35, w * 0.40, h * 0.16, 0, 0, Math.PI * 2); ctx.fill();
      for (let k = 0; k < 7; k++) {
        const ox = (rnd() - 0.5) * w * 0.92, oy = (rnd() - 0.5) * h * 0.6;
        const rx = w * (0.14 + rnd() * 0.22), ry = h * (0.28 + rnd() * 0.35);
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(rx, ry));
        g.addColorStop(0, hexA('#ffffff', alpha));
        g.addColorStop(0.55, hexA('#ffffff', alpha * 0.58));
        g.addColorStop(1, hexA('#ffffff', 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.ellipse(ox, oy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    // thin high-altitude streaks
    for (let i = 0; i < 5; i++) {
      const x = rnd() * W, y = topH * (0.06 + rnd() * 0.30);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((rnd() - 0.5) * 0.08);
      ctx.fillStyle = hexA('#ffffff', wet ? 0.06 : 0.10);
      ctx.beginPath(); ctx.ellipse(0, 0, W * (0.14 + rnd() * 0.24), (2 + rnd() * 4) * S, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function hills(ctx, W, topH, horizon, p, t, rnd, S, terrain) {
    const mountain = terrain === 'mountain' || terrain === 'snow';
    const layers = [
      { y: horizon - topH * 0.035, amp: topH * (mountain ? 0.24 : 0.15), col: mix(t.far, '#ffffff', 0.18), a: 0.58 },
      { y: horizon - topH * 0.005, amp: topH * (mountain ? 0.17 : 0.10), col: t.far, a: 0.82 },
      { y: horizon + topH * 0.035, amp: topH * 0.08, col: mix(t.near, p.haze, 0.24), a: 0.92 },
      { y: horizon + topH * 0.085, amp: topH * 0.055, col: mix(t.near, '#3d4a42', 0.18), a: 0.95 }
    ];
    for (let l = 0; l < layers.length; l++) {
      const L = layers[l];
      // a ridge silhouette: sharp peaks with soft valley curves
      ctx.beginPath();
      ctx.moveTo(-W * 0.02, topH);
      const steps = 14 + Math.floor(rnd() * 5);
      let x = -W * 0.02;
      let y = L.y;
      ctx.lineTo(x, y);
      for (let i = 0; i < steps; i++) {
        const nx = W * (i + 0.5) / steps;
        const peak = L.y - L.amp * (0.25 + rnd() * 0.85);
        ctx.quadraticCurveTo(x + (nx - x) * 0.42, peak, nx, L.y - L.amp * (0.05 + rnd() * 0.35));
        x = nx;
      }
      ctx.lineTo(W * 1.02, topH);
      ctx.closePath();
      ctx.fillStyle = hexA(L.col, L.a);
      ctx.fill();
      // subtle sunlit rim on the nearer ridges
      if (l === 2) {
        ctx.strokeStyle = hexA(mix(p.glow, '#ffffff', 0.35), 0.22);
        ctx.lineWidth = Math.max(1, 1.4 * S);
        ctx.stroke();
      }
    }
    if (terrain === 'snow') {
      // snowfields: soft white patches on the near slopes
      ctx.fillStyle = 'rgba(250,250,246,0.72)';
      for (let i = 0; i < 14; i++) {
        const x = rnd() * W, y = horizon - topH * (0.01 + rnd() * 0.12);
        const w = W * (0.03 + rnd() * 0.08);
        ctx.beginPath(); ctx.ellipse(x, y, w, w * (0.10 + rnd() * 0.10), (rnd() - 0.5) * 0.2, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (mountain) {
      // bare rock striations keep Table Mountain / the Alps from reading as snow
      ctx.strokeStyle = hexA(mix(t.near, '#4f5850', 0.35), 0.20);
      ctx.lineWidth = Math.max(1, 0.8 * S);
      for (let i = 0; i < 28; i++) {
        const x = rnd() * W, y = horizon - topH * (0.02 + rnd() * 0.10);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 40 * S, y + (6 + rnd() * 18) * S); ctx.stroke();
      }
    }
    if (terrain === 'snow') snowCaps(ctx, W, topH, horizon, p, rnd, S);
  }

  function water(ctx, W, topH, horizon, p, t, mood, sun, rnd, S, terrain) {
    // distant water body
    const g = ctx.createLinearGradient(0, horizon, 0, topH);
    g.addColorStop(0, mix(t.water, p.haze, 0.42));
    g.addColorStop(0.35, punch(t.water, 0.1));
    g.addColorStop(0.78, t.water2);
    g.addColorStop(1, mix(t.water2, '#40565b', 0.22));
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, W, topH - horizon);

    // broad reflected bands from the far shore
    for (let i = 0; i < 20; i++) {
      const bx = rnd() * W;
      const bw = W * (0.006 + rnd() * 0.022);
      const ba = 0.035 + rnd() * 0.06;
      ctx.fillStyle = hexA(mix(p.haze, '#44585b', 0.45), ba);
      ctx.fillRect(bx, horizon + 2 * S, bw, (topH - horizon) * (0.25 + rnd() * 0.65));
    }

    // sun glitter
    if (mood !== 'overcast' && mood !== 'rain') {
      ctx.save();
      ctx.globalAlpha = mood === 'night' ? 0.22 : 0.45;
      const sx = W * sun.x;
      for (let i = 0; i < 34; i++) {
        const y = horizon + (topH - horizon) * Math.pow(i / 34, 1.45) * 0.96;
        const w = W * (0.015 + rnd() * 0.08) * (1 - i / 54);
        ctx.fillStyle = hexA(p.sun, 0.18 + rnd() * 0.38);
        ctx.fillRect(sx - w / 2 + (rnd() - 0.5) * W * 0.055, y, w, Math.max(1, 1.2 * S));
      }
      ctx.restore();
    }
    // horizontal ripples
    ctx.strokeStyle = hexA('#ffffff', 0.16);
    ctx.lineWidth = Math.max(1, 1 * S);
    for (let i = 0; i < 48; i++) {
      const y = horizon + (topH - horizon) * rnd();
      const x = rnd() * W, w = W * (0.015 + rnd() * 0.16);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
    }
    // a few distant boats, kept as soft silhouettes
    const boats = terrain === 'canal' ? 3 : 2;
    for (let i = 0; i < boats; i++) {
      const bx = W * (0.12 + rnd() * 0.7);
      const by = horizon + (topH - horizon) * (0.10 + rnd() * 0.30);
      const s = (2.5 + rnd() * 3.5) * S;
      ctx.fillStyle = hexA(mix(p.roof, '#31403e', 0.5), 0.42);
      ctx.beginPath(); ctx.moveTo(bx - s * 3, by); ctx.lineTo(bx + s * 3, by); ctx.lineTo(bx + s * 1.8, by + s); ctx.lineTo(bx - s * 1.8, by + s); ctx.closePath(); ctx.fill();
      ctx.fillRect(bx - s * 0.08, by - s * 3.2, Math.max(1, s * 0.16), s * 3.2);
    }
  }

  function farShore(ctx, W, topH, horizon, p, t, skyline, rnd, S) {
    // low land band + distant town
    ctx.fillStyle = hexA(mix(t.far, '#6d7c78', 0.18), 0.9);
    ctx.beginPath();
    ctx.moveTo(0, horizon + 2 * S);
    for (let i = 0; i <= 8; i++) ctx.lineTo(W * i / 8, horizon - (i % 2 ? 4 : 0) * S - rnd() * 3 * S);
    ctx.lineTo(W, horizon + 14 * S); ctx.lineTo(0, horizon + 14 * S); ctx.closePath(); ctx.fill();
    if (skyline !== 'none') {
      cityRow(ctx, W, horizon + 3 * S, p, skyline, rnd, S, 0.36, 0.72);
      cityRow(ctx, W, horizon + 8 * S, p, skyline, rnd, S, 0.72, 1);
    }
  }

  function nearShore(ctx, W, topH, horizon, p, t, rnd, S) {
    // a darker strip of land at the bottom of the photo
    const y = topH - 24 * S;
    ctx.fillStyle = hexA(t.near, 0.18);
    ctx.beginPath(); ctx.moveTo(0, y);
    for (let i = 0; i <= 10; i++) ctx.quadraticCurveTo(W * (i + 0.5) / 10, y - 20 * S * rnd(), W * (i + 1) / 10, y + 8 * S);
    ctx.lineTo(W, topH); ctx.lineTo(0, topH); ctx.closePath(); ctx.fill();
  }

  function ground(ctx, W, topH, horizon, p, t, skyline, rnd, S, terrain) {
    const g = ctx.createLinearGradient(0, horizon, 0, topH);
    g.addColorStop(0, mix(t.far, p.haze, 0.24));
    g.addColorStop(0.35, mix(t.near, p.haze, 0.08));
    g.addColorStop(1, mix(t.near, '#3f4b42', terrain === 'desert' || terrain === 'savanna' ? 0.05 : 0.36));
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, W, topH - horizon);
    if (skyline !== 'none') {
      cityRow(ctx, W, horizon + 2 * S, p, skyline, rnd, S, 0.34, 0.72);
      cityRow(ctx, W, horizon + 10 * S, p, skyline, rnd, S, 0.74, 1);
    }
    // dry grass / scrub texture on open ground
    if (terrain === 'plain' || terrain === 'savanna' || terrain === 'desert') {
      ctx.save();
      ctx.strokeStyle = hexA(mix(t.near, '#5b5540', 0.35), 0.20);
      ctx.lineWidth = Math.max(1, 0.8 * S);
      for (let i = 0; i < 90; i++) {
        const x = rnd() * W, y = horizon + (topH - horizon) * (0.10 + rnd() * 0.9);
        const h = (2 + rnd() * 5) * S;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rnd() - 0.5) * 3 * S, y - h); ctx.stroke();
      }
      ctx.restore();
    }
  }

  // One row of distant buildings. The same function is used for the far
  // shore, the mid-ground and the skyline so the city reads as one place.
  function cityRow(ctx, W, baseY, p, style, rnd, S, alpha, scale) {
    const modern = style === 'modern';
    const col = mix(p.haze, modern ? '#4e5c62' : p.roof, modern ? 0.62 : 0.55);
    ctx.save();
    ctx.fillStyle = hexA(col, alpha);
    let x = -W * 0.02;
    while (x < W * 1.03) {
      const w = W * (modern ? 0.018 + rnd() * 0.055 : 0.024 + rnd() * 0.055) * scale;
      const h = modern
        ? W * (0.025 + rnd() * 0.14) * scale
        : W * (0.012 + rnd() * 0.040) * scale;
      ctx.fillRect(x, baseY - h, w, h + 2 * S);
      if (modern) {
        // occasional antenna or stepped crown
        if (rnd() < 0.18) ctx.fillRect(x + w * 0.44, baseY - h - W * (0.018 + rnd() * 0.025) * scale, Math.max(1, 1.3 * S), W * 0.03 * scale);
        if (rnd() < 0.12) ctx.fillRect(x + w * 0.16, baseY - h - h * 0.22, w * 0.68, h * 0.22);
      } else if (rnd() < 0.42) {
        // pitched roof
        ctx.beginPath();
        ctx.moveTo(x - w * 0.06, baseY - h);
        ctx.lineTo(x + w * 0.5, baseY - h - w * (0.18 + rnd() * 0.12));
        ctx.lineTo(x + w * 1.06, baseY - h);
        ctx.closePath(); ctx.fill();
      } else if (rnd() < 0.08) {
        // small dome / spire
        ctx.beginPath(); ctx.arc(x + w * 0.5, baseY - h, w * 0.28, Math.PI, 0); ctx.fill();
        ctx.fillRect(x + w * 0.48, baseY - h - w * 0.60, Math.max(1, 1.4 * S), w * 0.30);
      }
      x += w * (0.76 + rnd() * 0.34);
    }
    // window pinpricks in the near row
    if (alpha > 0.55) {
      ctx.fillStyle = 'rgba(246,225,177,' + (modern ? 0.44 : 0.30) + ')';
      for (let i = 0; i < W * 0.010; i++) {
        const xx = rnd() * W;
        const maxH = modern ? W * 0.16 : W * 0.045;
        const yy = baseY - rnd() * maxH;
        ctx.fillRect(xx, yy, 1.1 * S, 1.1 * S);
      }
    }
    ctx.restore();
  }

  function snowCaps(ctx, W, topH, horizon, p, rnd, S) {
    ctx.save();
    ctx.fillStyle = 'rgba(250,250,246,0.80)';
    const base = horizon - topH * 0.03;
    for (let i = 0; i < 9; i++) {
      const x = W * (0.04 + i * 0.11 + rnd() * 0.035);
      const peak = base - topH * (0.04 + rnd() * 0.12);
      const w = W * (0.020 + rnd() * 0.028);
      ctx.beginPath();
      ctx.moveTo(x - w, peak + w * 1.1);
      ctx.lineTo(x, peak);
      ctx.lineTo(x + w, peak + w * 1.1);
      ctx.lineTo(x + w * 0.35, peak + w * 0.8);
      ctx.lineTo(x - w * 0.35, peak + w * 0.82);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  function horizonCity(ctx, W, topH, p, city, skyline, rnd, S) {
    // a second, slightly darker ridgeline of roofs / trees
    if (skyline === 'none') return;
    const water = city.poster.terrain === 'coast' || city.poster.terrain === 'lake';
    const y = topH * (water ? 0.665 : 0.705);
    cityRow(ctx, W, y, p, skyline, rnd, S, 0.40, 0.7);
    cityRow(ctx, W, y + 7 * S, p, skyline, rnd, S, 0.82, 1);
  }

  function foreground(ctx, W, topH, p, t, terrain, rnd, S) {
    ctx.save();
    if (terrain === 'coast' || terrain === 'lake') {
      // reeds at the very edge
      ctx.strokeStyle = hexA(mix(t.near, '#3f4d43', 0.55), 0.58);
      ctx.lineWidth = Math.max(1, 1.4 * S);
      for (let i = 0; i < 38; i++) {
        const x = rnd() * W, y = topH - rnd() * 18 * S, h = (12 + rnd() * 42) * S;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + (rnd() - 0.5) * 14 * S, y - h * 0.6, x + (rnd() - 0.5) * 22 * S, y - h); ctx.stroke();
      }
    }
    if (terrain === 'mountain' || terrain === 'hill') {
      ctx.fillStyle = hexA(mix(t.near, '#435147', 0.5), 0.30);
      ctx.beginPath(); ctx.moveTo(0, topH);
      for (let i = 0; i <= 8; i++) ctx.lineTo(W * i / 8, topH - (20 + rnd() * 50) * S);
      ctx.lineTo(W, topH); ctx.closePath(); ctx.fill();
    }
    // out-of-focus foreground corners: a cheap depth-of-field cue
    if (terrain !== 'desert' && terrain !== 'savanna') {
      const branch = mix(t.near, '#26352e', 0.55);
      ctx.fillStyle = hexA(branch, 0.26);
      ctx.beginPath();
      ctx.moveTo(-W * 0.02, topH);
      ctx.quadraticCurveTo(W * 0.08, topH - 55 * S, W * 0.20, topH - 38 * S);
      ctx.quadraticCurveTo(W * 0.08, topH - 20 * S, W * 0.04, topH);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(W * 1.02, topH);
      ctx.quadraticCurveTo(W * 0.90, topH - 48 * S, W * 0.80, topH - 30 * S);
      ctx.quadraticCurveTo(W * 0.92, topH - 14 * S, W * 0.96, topH);
      ctx.closePath(); ctx.fill();
    }
    // darken the very bottom edge of the photo
    const edge = ctx.createLinearGradient(0, topH - 30 * S, 0, topH);
    edge.addColorStop(0, 'rgba(32,36,32,0)');
    edge.addColorStop(1, 'rgba(32,36,32,0.16)');
    ctx.fillStyle = edge;
    ctx.fillRect(0, topH - 30 * S, W, 30 * S);
    ctx.restore();
  }

  function rain(ctx, W, topH, rnd, S) {
    ctx.save(); ctx.strokeStyle = 'rgba(238,244,244,0.24)'; ctx.lineWidth = Math.max(1, 1.1 * S);
    for (let i = 0; i < 140; i++) {
      const x = rnd() * W, y = rnd() * topH, len = (10 + rnd() * 24) * S;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * 0.22, y + len); ctx.stroke();
    }
    ctx.restore();
  }

  function snow(ctx, W, topH, rnd, S) {
    ctx.save(); ctx.fillStyle = 'rgba(255,255,250,0.55)';
    for (let i = 0; i < 150; i++) {
      const x = rnd() * W, y = rnd() * topH, r = (0.7 + rnd() * 2.0) * S;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function mist(ctx, W, topH, p, S) {
    const g = ctx.createLinearGradient(0, topH * 0.55, 0, topH);
    g.addColorStop(0, hexA('#ffffff', 0));
    g.addColorStop(0.55, hexA('#ffffff', 0.14));
    g.addColorStop(1, hexA('#ffffff', 0.30));
    ctx.fillStyle = g; ctx.fillRect(0, topH * 0.55, W, topH * 0.45);
  }

  function birds(ctx, W, topH, rnd, mood, S) {
    if (mood === 'night' || mood === 'rain' || mood === 'overcast') return;
    ctx.save(); ctx.strokeStyle = 'rgba(70,78,76,0.35)'; ctx.lineWidth = Math.max(1, 1.1 * S);
    for (let i = 0; i < 7; i++) {
      const x = W * (0.12 + rnd() * 0.7), y = topH * (0.14 + rnd() * 0.28), s = (4 + rnd() * 7) * S;
      ctx.beginPath(); ctx.moveTo(x - s, y); ctx.quadraticCurveTo(x - s * 0.35, y - s * 0.65, x, y); ctx.quadraticCurveTo(x + s * 0.35, y - s * 0.65, x + s, y); ctx.stroke();
    }
    ctx.restore();
  }

  function grain(ctx, x, y, w, h, rnd, S, strength) {
    ctx.save();
    const count = Math.min(14000, w * h * 0.016);
    for (let i = 0; i < count; i++) {
      const xx = x + rnd() * w, yy = y + rnd() * h;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,' + strength + ')' : 'rgba(40,40,35,' + strength + ')';
      ctx.fillRect(xx, yy, 1.2 * S, 1.2 * S);
    }
    ctx.restore();
  }

  function paperGrain(ctx, x, y, w, h, rnd, S) {
    grain(ctx, x, y, w, h, rnd, S, 0.010);
  }

  function vignette(ctx, W, topH, S) {
    const g = ctx.createRadialGradient(W / 2, topH * 0.48, W * 0.22, W / 2, topH * 0.5, W * 0.78);
    g.addColorStop(0, 'rgba(20,20,18,0)');
    g.addColorStop(0.7, 'rgba(20,20,18,0.04)');
    g.addColorStop(1, 'rgba(20,20,18,0.16)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, topH);
  }

  function tracked(ctx, text, cx, y, spacing) {
    const chars = Array.from(text);
    let total = 0;
    for (const ch of chars) total += ctx.measureText(ch).width + spacing;
    total -= spacing;
    let x = cx - total / 2;
    ctx.textAlign = 'left';
    for (const ch of chars) {
      ctx.fillText(ch, x, y);
      x += ctx.measureText(ch).width + spacing;
    }
    ctx.textAlign = 'center';
  }

  function hexA(hex, a) {
    const h = hex.replace('#', '');
    const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  function mix(a, b, t) {
    const pa = parse(a), pb = parse(b);
    return '#' + [0, 1, 2].map(i => Math.round(pa[i] + (pb[i] - pa[i]) * t).toString(16).padStart(2, '0')).join('');
  }
  function punch(hex, amount) {
    const p = parse(hex);
    const avg = (p[0] + p[1] + p[2]) / 3;
    return '#' + p.map(v => Math.max(0, Math.min(255, Math.round(v + (v - avg) * amount))).toString(16).padStart(2, '0')).join('');
  }
  function parse(hex) {
    const h = hex.replace('#', '');
    const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
  }

  return { draw, palette, W0, H0 };
})();
