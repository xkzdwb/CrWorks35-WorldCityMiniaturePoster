/* 埃菲尔铁塔 — 巴黎。参考：https://en.wikipedia.org/wiki/Eiffel_Tower https://www.toureiffel.paris/en */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.eiffel = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const o = city.model.opts || {};
    const iron = o.color || '#6b5747';
    const deck = '#8a7965';
    const trim = '#b39a72';
    const stone = '#b7a98f';

    // 四条外扩塔腿，按真实铁塔的下部曲线分段内收
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (s) {
      const pts = [[72 * s[0], 0, 72 * s[1]], [60 * s[0], 34, 60 * s[1]], [49 * s[0], 68, 49 * s[1]], [42 * s[0], 100, 42 * s[1]]];
      for (let i = 0; i < 3; i++) K.beam(g, { a: pts[i], b: pts[i + 1], r: 3.4 - i * 0.5, color: iron, seg: 6 });
      // 石砌塔墩：两级方台，压住铁腿落点
      K.box(g, { w: 26, h: 5, d: 26, x: 72 * s[0], y: 2.5, z: 72 * s[1], color: stone, rough: 0.95 });
      K.box(g, { w: 21, h: 8, d: 21, x: 72 * s[0], y: 9, z: 72 * s[1], color: '#a89a82', rough: 0.95 });
    });

    // 下段水平桁架带
    [20, 50, 76, 96].forEach(function (y) {
      const w = 72 - 30 * Math.pow(y / 100, 0.7);
      K.beam(g, { a: [-w, y, w], b: [w, y, w], r: 1.5, color: iron, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [w, y, -w], r: 1.5, color: iron, seg: 5 });
      K.beam(g, { a: [w, y, -w], b: [w, y, w], r: 1.5, color: iron, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [-w, y, w], r: 1.5, color: iron, seg: 5 });
    });

    // 四面的基础拱，铁塔标志性的镂空弧线
    [0, 1, 2, 3].forEach(function (f) {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI - (i / 10) * Math.PI;
        const x = Math.cos(a) * 62, y = 18 + Math.sin(a) * 62;
        pts.push(f === 0 ? [x, y, 72] : f === 1 ? [x, y, -72] : f === 2 ? [72, y, x] : [-72, y, x]);
      }
      K.tube(g, { points: pts, r: 2.2, color: iron, seg: 24, radial: 5 });
    });
    // 四面下段交叉斜撑
    [0, 1, 2, 3].forEach(function (f) {
      const sign = f < 2 ? (f ? -1 : 1) : (f === 3 ? -1 : 1);
      const rad = function (yy) { return 72 - 24 * (yy - 12) / 58; };
      const p = function (xx, yy) { const rr = rad(yy); return f < 2 ? [xx, yy, sign * rr] : [sign * rr, yy, xx]; };
      K.beam(g, { a: p(-40, 12), b: p(40, 70), r: 1.2, color: iron, seg: 5 });
      K.beam(g, { a: p(40, 12), b: p(-40, 70), r: 1.2, color: iron, seg: 5 });
    });
    // 地面层的四道装饰拱券与拱脚墩，尺度参照真实塔下拱廊
    [0, 1, 2, 3].forEach(function (f) {
      const z = f < 2 ? (f ? -58 : 58) : 0;
      const x = f < 2 ? 0 : (f === 3 ? -58 : 58);
      K.arch(g, { w: 60, h: 50, depth: 5, x: x, y: 6, z: z, ry: f < 2 ? 0 : Math.PI / 2, color: stone });
      K.box(g, { w: 8, h: 18, d: 6, x: x - (f < 2 ? 34 : 0), y: 9, z: z + (f < 2 ? 0 : 34), color: '#a89a82' });
    });

    // 一层观景台
    K.box(g, { w: 102, h: 7, d: 102, y: 100, color: deck });
    K.box(g, { w: 102, h: 2.6, d: 2.2, y: 106, z: 51, color: trim });
    K.box(g, { w: 102, h: 2.6, d: 2.2, y: 106, z: -51, color: trim });
    K.box(g, { w: 2.2, h: 2.6, d: 102, x: 51, y: 106, color: trim });
    K.box(g, { w: 2.2, h: 2.6, d: 102, x: -51, y: 106, color: trim });
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (s) {
      K.box(g, { w: 4, h: 8, d: 4, x: 48 * s[0], y: 107, z: 48 * s[1], color: trim });
    });
    // 一层平台上的玻璃展廊与四面栏杆
    [[0, 46, 0], [0, -46, 0], [46, 0, Math.PI / 2], [-46, 0, Math.PI / 2]].forEach(function (r) {
      const sub = new THREE.Group();
      sub.position.set(r[0], 0, r[1]);
      sub.rotation.y = r[2];
      g.add(sub);
      K.railing(sub, { w: 92, y: 103.5, h: 6, color: '#7a6a55', rail: trim, gap: 15 });
    });
    K.box(g, { w: 58, h: 9, d: 9, y: 108, z: 32, color: '#6f6a5c' });
    K.box(g, { w: 58, h: 9, d: 9, y: 108, z: -32, color: '#6f6a5c' });
    K.box(g, { w: 9, h: 9, d: 58, x: 32, y: 108, color: '#6f6a5c' });
    K.box(g, { w: 9, h: 9, d: 58, x: -32, y: 108, color: '#6f6a5c' });
    // 平台下缘一周装饰托架
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 44, 98, Math.sin(a) * 44], b: [Math.cos(a) * 50, 94, Math.sin(a) * 50], r: 1, color: iron, seg: 4 });
    }

    // 中段塔身，四条棱向中心收
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (s) {
      const pts = [[42 * s[0], 104, 42 * s[1]], [30 * s[0], 150, 30 * s[1]], [18 * s[0], 200, 18 * s[1]]];
      for (let i = 0; i < 2; i++) K.beam(g, { a: pts[i], b: pts[i + 1], r: 2.6 - i * 0.5, color: iron, seg: 6 });
    });
    [136, 176].forEach(function (y) {
      const w = 42 - 24 * (y - 104) / 96;
      K.beam(g, { a: [-w, y, w], b: [w, y, w], r: 1.4, color: iron, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [w, y, -w], r: 1.4, color: iron, seg: 5 });
      K.beam(g, { a: [w, y, -w], b: [w, y, w], r: 1.4, color: iron, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [-w, y, w], r: 1.4, color: iron, seg: 5 });
    });
    // 中段四面交叉斜撑，填补平台之间的空白
    [0, 1, 2, 3].forEach(function (f) {
      const sign = f < 2 ? (f ? -1 : 1) : (f === 3 ? -1 : 1);
      for (let lvl = 0; lvl < 2; lvl++) {
        const y0 = 112 + lvl * 40, y1 = y0 + 34;
        const r0 = 40 - (y0 - 104) * 0.25, r1 = 40 - (y1 - 104) * 0.25;
        const p = function (xx, yy, rr) { return f < 2 ? [xx, yy, sign * rr] : [sign * rr, yy, xx]; };
        K.beam(g, { a: p(-r0 * 0.7, y0, r0), b: p(r1 * 0.7, y1, r1), r: 1, color: iron, seg: 4 });
        K.beam(g, { a: p(r0 * 0.7, y0, r0), b: p(-r1 * 0.7, y1, r1), r: 1, color: iron, seg: 4 });
      }
    });
    K.box(g, { w: 58, h: 6, d: 58, y: 200, color: deck });
    K.box(g, { w: 58, h: 2.2, d: 1.8, y: 205, z: 29, color: trim });
    K.box(g, { w: 58, h: 2.2, d: 1.8, y: 205, z: -29, color: trim });
    K.box(g, { w: 1.8, h: 2.2, d: 58, x: 29, y: 205, color: trim });
    K.box(g, { w: 1.8, h: 2.2, d: 58, x: -29, y: 205, color: trim });
    // 二层平台栏杆与玻璃亭
    [[0, 26, 0], [0, -26, 0], [26, 0, Math.PI / 2], [-26, 0, Math.PI / 2]].forEach(function (r) {
      const sub = new THREE.Group();
      sub.position.set(r[0], 0, r[1]);
      sub.rotation.y = r[2];
      g.add(sub);
      K.railing(sub, { w: 50, y: 203, h: 5, color: '#7a6a55', rail: trim, gap: 13 });
    });
    K.box(g, { w: 30, h: 8, d: 7, y: 207, z: 14, color: '#6f6a5c' });
    K.box(g, { w: 30, h: 8, d: 7, y: 207, z: -14, color: '#6f6a5c' });

    // 上段塔身
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (s) {
      const pts = [[18 * s[0], 203, 18 * s[1]], [12 * s[0], 255, 12 * s[1]], [7 * s[0], 306, 7 * s[1]]];
      for (let i = 0; i < 2; i++) K.beam(g, { a: pts[i], b: pts[i + 1], r: 2.1 - i * 0.4, color: iron, seg: 6 });
    });
    [238, 276].forEach(function (y) {
      const w = 18 - 11 * (y - 203) / 103;
      K.beam(g, { a: [-w, y, w], b: [w, y, w], r: 1.1, color: iron, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [w, y, -w], r: 1.1, color: iron, seg: 5 });
      K.beam(g, { a: [w, y, -w], b: [w, y, w], r: 1.1, color: iron, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [-w, y, w], r: 1.1, color: iron, seg: 5 });
    });
    // 上段四面的细交叉撑
    [0, 1, 2, 3].forEach(function (f) {
      for (let lvl = 0; lvl < 2; lvl++) {
        const y0 = 212 + lvl * 40, y1 = y0 + 34;
        const r0 = 16 - (y0 - 203) * 0.11, r1 = 16 - (y1 - 203) * 0.11;
        const sign = f < 2 ? (f ? -1 : 1) : (f === 3 ? -1 : 1);
        const p = function (xx, yy, rr) { return f < 2 ? [xx, yy, sign * rr] : [sign * rr, yy, xx]; };
        K.beam(g, { a: p(-r0 * 0.6, y0, r0), b: p(r1 * 0.6, y1, r1), r: 0.8, color: iron, seg: 4 });
        K.beam(g, { a: p(r0 * 0.6, y0, r0), b: p(-r1 * 0.6, y1, r1), r: 0.8, color: iron, seg: 4 });
      }
    });
    K.box(g, { w: 22, h: 5, d: 22, y: 308, color: deck });
    K.box(g, { w: 24, h: 2, d: 1.6, y: 312, z: 12, color: trim });
    K.box(g, { w: 24, h: 2, d: 1.6, y: 312, z: -12, color: trim });
    K.box(g, { w: 1.6, h: 2, d: 24, x: 12, y: 312, color: trim });
    K.box(g, { w: 1.6, h: 2, d: 24, x: -12, y: 312, color: trim });
    K.box(g, { w: 11, h: 14, d: 11, y: 318, color: iron });
    K.box(g, { w: 8, h: 6, d: 8, y: 328, color: deck });
    // 顶层小亭的窗框与平台栏杆
    for (let i = 0; i < 4; i++) {
      K.box(g, { w: 2.4, h: 7, d: 1, x: (i % 2 ? 3.4 : -3.4), y: 325, z: (i < 2 ? 4.4 : -4.4), color: trim });
    }
    K.torus(g, { R: 6, r: 0.6, y: 331, rx: Math.PI / 2, color: trim });

    // 塔顶天线
    K.cyl(g, { r: 2.2, h: 42, y: 352, color: trim, seg: 8 });
    K.cyl(g, { r: 1.2, h: 26, y: 385, color: trim, seg: 6 });
    K.sphere(g, { r: 2.6, y: 400, color: '#c8a45d', metal: 0.5, rough: 0.3, seg: 8, seg2: 6 });

    // 夜晚塔脚上照的暖光与平台角灯
    [[46, 103], [-46, 103], [46, -103], [-46, -103]].forEach(function (p) {
      K.sphere(g, { r: 1.6, x: p[0], y: 104, z: p[1], color: '#ffd9a0', emissive: '#ffd9a0', emissiveIntensity: 0.9, seg: 6, seg2: 4 });
    });
    [[-62, 62], [62, 62]].forEach(function (p) {
      K.box(g, { w: 7, h: 2, d: 7, x: p[0], y: 1, z: p[1], color: '#4a4038' });
      K.sphere(g, { r: 2, x: p[0], y: 3, z: p[1], color: '#ffcf8a', emissive: '#ffcf8a', emissiveIntensity: 1, seg: 6, seg2: 4 });
    });

    // 战神广场的行道树与路灯
    [[-132, 34], [-108, 86], [-60, 118], [60, 118], [108, 86], [132, 34], [-140, -36], [140, -36]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 30, r: 10, color: '#7d8d6d', kind: 'round' });
    });
    [[-120, 108], [-40, 128], [40, 128], [120, 108], [-132, 12], [132, 12]].forEach(function (l) {
      K.cyl(g, { r: 1, h: 18, x: l[0], y: 9, z: l[1], color: '#5d574d', seg: 5 });
      K.sphere(g, { r: 1.8, x: l[0], y: 19, z: l[1], color: '#ffe0ae', emissive: '#ffe0ae', emissiveIntensity: 0.9, seg: 6, seg2: 4 });
    });
    // 斜撑圆柱端点会略穿地，整体抬回 y=0
    const bb = new THREE.Box3().setFromObject(g);
    if (bb.min.y < 0) g.position.y = -bb.min.y;
    return g;
  };
})();
