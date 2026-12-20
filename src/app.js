/* Miniature City — gallery, detail viewer and PNG export. */
(function () {
  const CITIES = window.CITY_DATA || [];
  const REGION_ORDER = ['中国', '亚洲', '欧洲', '北美洲', '南美洲', '非洲', '大洋洲'];
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeRegion = '全部';
  let visibleCities = CITIES.slice();
  let current = null;
  let currentFit = null;
  let detailRenderer = null;
  let detailScene = null;
  let detailCamera = null;
  let detailHolder = null;
  let detailPivot = null;
  let detailRaf = 0;
  let drag = null;
  let baseRotY = -0.35;
  let userRotY = 0;
  let lastFocus = null;
  let renderingQueue = false;
  const thumbCache = new Map();
  const pending = [];

  const thumbRenderer = makeRenderer();
  const thumbScene = makeScene();
  const thumbCamera = orthoCamera();
  const thumbHolder = new THREE.Group();
  thumbScene.add(thumbHolder);

  // ---------------------------------------------------------------- renderer
  function makeRenderer() {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    r.setPixelRatio(1);
    r.setClearColor(0x000000, 0);
    if ('outputEncoding' in r && THREE.sRGBEncoding) r.outputEncoding = THREE.sRGBEncoding;
    else if ('outputColorSpace' in r && THREE.SRGBColorSpace) r.outputColorSpace = THREE.SRGBColorSpace;
    if (THREE.ACESFilmicToneMapping) { r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; }
    return r;
  }

  function makeScene() {
    const s = new THREE.Scene();
    s.add(new THREE.HemisphereLight(0xfff8ea, 0x8c9894, 1.55));
    const key = new THREE.DirectionalLight(0xffefd2, 2.25);
    key.position.set(-320, 620, 520);
    s.add(key);
    const fill = new THREE.DirectionalLight(0xa9c3d8, 0.85);
    fill.position.set(460, 180, 300);
    s.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.55);
    rim.position.set(0, 160, -500);
    s.add(rim);
    return s;
  }

  function orthoCamera() {
    const c = new THREE.OrthographicCamera(-543, 543, 724, -724, 1, 5000);
    c.position.set(0, 0, 1200);
    return c;
  }

  // ---------------------------------------------------------------- models
  function buildPivot(city) {
    const fn = window.MODEL_LIB && window.MODEL_LIB[city.model.type];
    const raw = fn ? fn(window.MK, city) : fallbackModel(window.MK, city);
    const rawBox = new THREE.Box3().setFromObject(raw);
    const rawSize = rawBox.getSize(new THREE.Vector3());
    const pivot = new THREE.Group();
    const model = new THREE.Group();
    model.add(raw);
    model.rotation.y = city.model.opts && city.model.opts.rotY != null ? city.model.opts.rotY : -0.35;
    model.updateMatrixWorld(true);
    let box = new THREE.Box3().setFromObject(model);
    let size = box.getSize(new THREE.Vector3());
    const scale = Math.min(510 / Math.max(size.x, 90), 500 / Math.max(size.y, 90));
    model.scale.multiplyScalar(scale);
    model.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(model);
    size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    model.position.x -= center.x;
    model.position.y -= center.y;
    model.position.z -= center.z;
    pivot.add(model);
    pivot.position.set(0, -310, 0);
    return { pivot, model, width: size.x, height: size.y, rawWidth: rawSize.x, rawHeight: rawSize.y, rawDepth: rawSize.z, rawMinY: rawBox.min.y };
  }

  function fallbackModel(K, city) {
    const g = new THREE.Group();
    K.box(g, { w: 210, h: 34, d: 210, y: 17, color: '#d6cdbb' });
    K.box(g, { w: 120, h: 180, d: 120, y: 130, color: '#b9a58c' });
    K.textPlane(g, { text: city.landmark.name, x: 0, y: 175, z: 62, w: 180, h: 52, fontSize: 38, color: '#4b4a46' });
    return g;
  }

  function disposePivot(pivot) {
    if (!pivot) return;
    pivot.traverse(function (o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material && o.material.dispose && !o.material.__kitShared) o.material.dispose();
    });
    if (pivot.parent) pivot.parent.remove(pivot);
  }

  function shadowOpts(fit) {
    return {
      shadowW: Math.max(0.18, Math.min(0.48, fit.width * 1.10 / 1086)),
      shadowY: 0.7140 + fit.height / 2896
    };
  }

  // ---------------------------------------------------------------- poster thumbs
  function renderThumb(city, width, height) {
    const W = width || 543, H = height || 724;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const fit = buildPivot(city);
    thumbHolder.clear();
    thumbHolder.add(fit.pivot);
    const so = shadowOpts(fit);
    Poster.draw(city, cv, { width: W, height: H, shadowW: so.shadowW, shadowY: so.shadowY });
    thumbRenderer.setSize(W, H, false);
    thumbRenderer.render(thumbScene, thumbCamera);
    const ctx = cv.getContext('2d');
    ctx.drawImage(thumbRenderer.domElement, 0, 0, W, H);
    disposePivot(fit.pivot);
    return cv;
  }

  function enqueue(card) {
    if (card.__queued) return;
    card.__queued = true;
    pending.push(card);
    pump();
  }

  function pump() {
    if (renderingQueue || !pending.length) return;
    if (current) { setTimeout(pump, 400); return; }
    renderingQueue = true;
    const card = pending.shift();
    const city = card.__city;
    setTimeout(function () {
      try {
        const url = thumbCache.get(city.slug) || renderThumb(city).toDataURL('image/jpeg', 0.87);
        thumbCache.set(city.slug, url);
        const img = $('img', card);
        img.onload = function () { card.classList.add('is-loaded'); };
        img.src = url;
      } catch (err) {
        card.classList.add('is-error');
        console.error('thumbnail failed:', city.slug, err);
      }
      renderingQueue = false;
      if (pending.length) setTimeout(pump, 24);
    }, 8);
  }

  // ---------------------------------------------------------------- gallery DOM
  function buildGallery() {
    const grid = $('#grid');
    const frag = document.createDocumentFragment();
    CITIES.forEach(function (city, i) {
      const card = document.createElement('button');
      card.className = 'card';
      card.type = 'button';
      card.dataset.slug = city.slug;
      card.dataset.region = city.region;
      card.__city = city;
      card.setAttribute('aria-label', city.cn + ' · ' + city.landmark.name + '，查看海报');
      const p = city.palette;
      card.innerHTML =
        '<div class="poster-frame" style="--ph1:' + p.sky1 + ';--ph2:' + p.sky3 + ';--pha:' + p.accent + '">' +
          '<div class="placeholder"><span class="ph-index">' + String(city.index).padStart(2, '0') + '</span><span class="ph-cn">' + city.cn + '</span><span class="ph-en">' + city.en + '</span></div>' +
          '<img alt="' + city.cn + '微缩海报" decoding="async">' +
          '<span class="open-mark">查看海报 <i>↗</i></span>' +
        '</div>' +
        '<div class="card-meta"><span class="card-index">' + String(city.index).padStart(2, '0') + '</span><span class="card-cn">' + city.cn + '</span><span class="card-en">' + city.en + '</span></div>';
      card.addEventListener('click', function () { openCity(city); });
      frag.appendChild(card);
      card.__io = null;
    });
    grid.appendChild(frag);

    const cards = $$('.card').map(function (c) { return c; });
    cards.forEach(function (card) { card.__city = CITIES.find(function (x) { return x.slug === card.dataset.slug; }); });

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { io.unobserve(en.target); enqueue(en.target); }
        });
      }, { rootMargin: '700px 0px' });
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(enqueue);
    }
  }

  function buildFilters() {
    const nav = $('#filters');
    const total = CITIES.length;
    const counts = { '全部': total };
    CITIES.forEach(function (c) { counts[c.region] = (counts[c.region] || 0) + 1; });
    const order = ['全部'].concat(REGION_ORDER.filter(function (r) { return counts[r]; }));
    order.forEach(function (region) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter' + (region === '全部' ? ' is-active' : '');
      b.dataset.region = region;
      b.innerHTML = '<span>' + region + '</span><em>' + counts[region] + '</em>';
      b.addEventListener('click', function () { setFilter(region); });
      nav.appendChild(b);
    });
  }

  function setFilter(region) {
    activeRegion = region;
    $$('.filter').forEach(function (b) { b.classList.toggle('is-active', b.dataset.region === region); });
    visibleCities = CITIES.filter(function (c) { return region === '全部' || c.region === region; });
    $$('.card').forEach(function (card) {
      const show = region === '全部' || card.dataset.region === region;
      card.style.display = show ? '' : 'none';
      if (show && !thumbCache.has(card.__city.slug)) enqueue(card);
    });
    $('#shownCount').textContent = visibleCities.length;
    if (current) closeCity();
  }

  // ---------------------------------------------------------------- viewer
  function openCity(city) {
    if (!city) return;
    lastFocus = document.activeElement;
    current = city;
    const idx = CITIES.indexOf(city);
    $('#vIndex').textContent = 'NO. ' + String(city.index).padStart(2, '0');
    $('#vCn').textContent = city.cn;
    $('#vEn').textContent = city.en;
    $('#vLandmark').textContent = city.landmark.name;
    $('#vNote').textContent = city.landmark.note || '';
    $('#vPos').textContent = (idx + 1) + ' / ' + CITIES.length;
    $('#vFacts').innerHTML = [
      ['地区', city.region],
      ['国家', city.country || city.region],
      ['海报', '1086 × 1448 px']
    ].map(function (x) { return '<span><b>' + x[0] + '</b>' + x[1] + '</span>'; }).join('');
    $('#viewer').hidden = false;
    document.body.classList.add('is-viewing');
    history.replaceState(null, '', '#city=' + city.slug);

    if (!detailRenderer) setupDetail();

    detailHolder.clear();
    const fit = buildPivot(city);
    currentFit = fit;
    detailHolder.add(fit.pivot);
    detailPivot = fit.model;
    baseRotY = city.model.opts && city.model.opts.rotY != null ? city.model.opts.rotY : -0.35;
    userRotY = 0;
    if (detailPivot) detailPivot.rotation.y = baseRotY;
    const so = shadowOpts(fit);
    Poster.draw(city, $('#bgCanvas'), { width: 1086, height: 1448, shadowW: so.shadowW, shadowY: so.shadowY });
    if (!detailRenderer.domElement.parentNode) $('#stage').insertBefore(detailRenderer.domElement, $('#stage').lastChild);
    detailRenderer.domElement.className = 'gl-layer';
    detailRenderer.setSize(1086, 1448, false);
    requestAnimationFrame(function () { $('#vClose').focus(); });
    startDetailLoop();
  }

  function closeCity() {
    if (!current) return;
    stopDetailLoop();
    $('#viewer').hidden = true;
    document.body.classList.remove('is-viewing');
    history.replaceState(null, '', location.pathname + location.search);
    disposePivot(detailHolder.children[0]);
    current = null; currentFit = null; detailPivot = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function setupDetail() {
    detailRenderer = makeRenderer();
    detailRenderer.domElement.id = 'glCanvas';
    detailScene = makeScene();
    detailCamera = orthoCamera();
    detailHolder = new THREE.Group();
    detailScene.add(detailHolder);
    bindDrag();
  }

  function startDetailLoop() {
    stopDetailLoop();
    let t0 = performance.now();
    function loop(t) {
      if (!current) return;
      if (detailPivot) {
        const idle = reduceMotion ? 0 : Math.sin((t - t0) / 2600) * 0.018;
        detailPivot.rotation.y = baseRotY + userRotY + idle;
      }
      detailRenderer.render(detailScene, detailCamera);
      detailRaf = requestAnimationFrame(loop);
    }
    detailRaf = requestAnimationFrame(loop);
  }

  function stopDetailLoop() {
    if (detailRaf) cancelAnimationFrame(detailRaf);
    detailRaf = 0;
  }

  function bindDrag() {
    const el = $('#stage');
    el.addEventListener('pointerdown', function (e) {
      if (!current) return;
      drag = { x: e.clientX, rot: userRotY };
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag) return;
      const dx = (e.clientX - drag.x) / Math.max(320, el.clientWidth);
      userRotY = Math.max(-0.55, Math.min(0.55, drag.rot + dx * 1.3));
    });
    el.addEventListener('pointerup', function () { drag = null; el.classList.remove('is-dragging'); });
    el.addEventListener('pointercancel', function () { drag = null; el.classList.remove('is-dragging'); });
    el.addEventListener('dblclick', function () { userRotY = 0; });
  }

  function go(delta) {
    if (!current) return;
    const i = CITIES.indexOf(current);
    const city = CITIES[(i + delta + CITIES.length) % CITIES.length];
    openCity(city);
  }

  // ---------------------------------------------------------------- export
  function posterDataURL(city, width, height, format, quality) {
    const fit = buildPivot(city);
    thumbHolder.clear();
    thumbHolder.add(fit.pivot);
    const cv = document.createElement('canvas');
    cv.width = width; cv.height = height;
    const so = shadowOpts(fit);
    Poster.draw(city, cv, { width: width, height: height, shadowW: so.shadowW, shadowY: so.shadowY });
    thumbRenderer.setSize(width, height, false);
    thumbRenderer.render(thumbScene, thumbCamera);
    cv.getContext('2d').drawImage(thumbRenderer.domElement, 0, 0);
    const url = cv.toDataURL(format || 'image/png', quality);
    disposePivot(fit.pivot);
    thumbHolder.clear();
    thumbRenderer.setSize(543, 724, false);
    return url;
  }

  function exportCity(city) {
    const c = city || current;
    const a = document.createElement('a');
    a.download = c.cn + '-' + c.landmark.name + '-微缩海报.png';
    a.href = posterDataURL(c, 1086, 1448);
    a.click();
  }

  // ---------------------------------------------------------------- init
  function init() {
    buildFilters();
    buildGallery();
    $('#shownCount').textContent = CITIES.length;
    $('#vClose').addEventListener('click', closeCity);
    $('#vPrev').addEventListener('click', function () { go(-1); });
    $('#vNext').addEventListener('click', function () { go(1); });
    $('#vExport').addEventListener('click', function () { if (current) exportCity(current); });
    $('#viewer').addEventListener('click', function (e) { if (e.target === $('#viewer')) closeCity(); });
    document.addEventListener('keydown', function (e) {
      if (!current) return;
      if (e.key === 'Escape') closeCity();
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });
    const hash = /city=([\w-]+)/.exec(location.hash);
    if (hash) {
      const city = CITIES.find(function (c) { return c.slug === hash[1]; });
      if (city) setTimeout(function () { openCity(city); }, 30);
    }
    window.__APP = {
      cities: CITIES,
      open: function (slug) { const c = CITIES.find(function (x) { return x.slug === slug; }); if (c) openCity(c); },
      close: closeCity,
      renderAll: function () {
        $$('.card').forEach(function (card) { if (!thumbCache.has(card.__city.slug)) enqueue(card); });
        return true;
      },
      renderOne: function (slug) {
        const c = CITIES.find(function (x) { return x.slug === slug; });
        return c ? renderThumb(c, 543, 724).toDataURL('image/jpeg', 0.9) : null;
      },
      renderPoster: function (slug) {
        const c = CITIES.find(function (x) { return x.slug === slug; });
        return c ? posterDataURL(c, 1086, 1448, 'image/jpeg', 0.92) : null;
      },
      modelStats: function (slug) {
        const c = CITIES.find(function (x) { return x.slug === slug; });
        if (!c) return null;
        const fit = buildPivot(c);
        let meshes = 0;
        fit.pivot.traverse(function (o) { if (o.isMesh) meshes++; });
        const out = { slug: slug, type: c.model.type, meshes: meshes, width: +fit.rawWidth.toFixed(1), height: +fit.rawHeight.toFixed(1), depth: +fit.rawDepth.toFixed(1), minY: +fit.rawMinY.toFixed(1) };
        disposePivot(fit.pivot);
        return out;
      },
      exportOne: function (slug) { const c = CITIES.find(function (x) { return x.slug === slug; }); if (c) exportCity(c); },
      stats: function () { return { cities: CITIES.length, thumbs: thumbCache.size, models: Object.keys(window.MODEL_LIB || {}) }; }
    };
    window.__READY__ = true;
    // render the first viewport immediately in test environments
    if (location.search.indexOf('renderAll=1') >= 0) window.__APP.renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
