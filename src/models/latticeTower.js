/* 东京塔 — 东京。参考：https://en.wikipedia.org/wiki/Tokyo_Tower https://en.tokyotower.co.jp/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.latticeTower = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const o = city.model.opts || {};
    const red = o.color || '#d84b32';
    const white = '#f1ede1';
    const deck = '#c9bda6';
    const concrete = '#b9b2a4';

    // 下段四条塔腿，比埃菲尔更直
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (s) {
      const pts = [[86 * s[0], 0, 86 * s[1]], [74 * s[0], 50, 74 * s[1]], [56 * s[0], 100, 56 * s[1]], [34 * s[0], 150, 34 * s[1]]];
      for (let i = 0; i < 3; i++) K.beam(g, { a: pts[i], b: pts[i + 1], r: 3.6 - i * 0.5, color: i === 1 ? white : red, seg: 6 });
      // 混凝土塔脚
      K.box(g, { w: 18, h: 4, d: 18, x: 86 * s[0], y: 2, z: 86 * s[1], color: concrete, rough: 0.95 });
      K.box(g, { w: 13, h: 6, d: 13, x: 86 * s[0], y: 7, z: 86 * s[1], color: '#c6bfb1', rough: 0.95 });
    });
    // 红白相间的水平桁架带
    [30, 70, 110, 145].forEach(function (y, i) {
      const w = 86 - 52 * y / 150;
      K.beam(g, { a: [-w, y, w], b: [w, y, w], r: 1.6, color: i === 1 ? white : red, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [w, y, -w], r: 1.6, color: i === 1 ? white : red, seg: 5 });
      K.beam(g, { a: [w, y, -w], b: [w, y, w], r: 1.6, color: i === 1 ? white : red, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [-w, y, w], r: 1.6, color: i === 1 ? white : red, seg: 5 });
    });
    // 四面基础拱
    [0, 1, 2, 3].forEach(function (f) {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const a = Math.PI - (i / 10) * Math.PI;
        const x = Math.cos(a) * 70, y = 14 + Math.sin(a) * 70;
        pts.push(f === 0 ? [x, y, 86] : f === 1 ? [x, y, -86] : f === 2 ? [86, y, x] : [-86, y, x]);
      }
      K.tube(g, { points: pts, r: 2.1, color: red, seg: 24, radial: 5 });
    });
    // 下段四面交叉斜撑，红白相间
    [0, 1, 2, 3].forEach(function (f) {
      const sign = f < 2 ? (f ? -1 : 1) : (f === 3 ? -1 : 1);
      const rad = function (yy) { return 86 - 52 * yy / 150; };
      const p = function (xx, yy) { const rr = rad(yy); return f < 2 ? [xx, yy, sign * rr] : [sign * rr, yy, xx]; };
      K.beam(g, { a: p(-44, 8), b: p(44, 76), r: 1.1, color: white, seg: 5 });
      K.beam(g, { a: p(44, 8), b: p(-44, 76), r: 1.1, color: white, seg: 5 });
      K.beam(g, { a: p(-32, 82), b: p(32, 140), r: 1, color: red, seg: 5 });
      K.beam(g, { a: p(32, 82), b: p(-32, 140), r: 1, color: red, seg: 5 });
    });

    // 主观景台
    K.box(g, { w: 82, h: 10, d: 82, y: 150, color: deck });
    K.box(g, { w: 84, h: 3, d: 84, y: 156, color: red });
    K.box(g, { w: 84, h: 2.2, d: 2, y: 158, z: 42, color: white });
    K.box(g, { w: 84, h: 2.2, d: 2, y: 158, z: -42, color: white });
    K.box(g, { w: 2, h: 2.2, d: 84, x: 42, y: 158, color: white });
    K.box(g, { w: 2, h: 2.2, d: 84, x: -42, y: 158, color: white });
    // 主观景台玻璃带、窗棂与一周栏杆
    K.cyl(g, { r: 44, h: 8, y: 149, seg: 4, ry: Math.PI / 4, color: '#6f7f80', metal: 0.2, rough: 0.35, flat: true });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      K.box(g, { w: 2.2, h: 7, d: 2, x: Math.cos(a) * 44, y: 149, z: Math.sin(a) * 44, ry: -a, color: white });
    }
    [[0, 39, 0], [0, -39, 0], [39, 0, Math.PI / 2], [-39, 0, Math.PI / 2]].forEach(function (r) {
      const sub = new THREE.Group();
      sub.position.set(r[0], 0, r[1]);
      sub.rotation.y = r[2];
      g.add(sub);
      K.railing(sub, { w: 76, y: 156, h: 6, color: '#8d8574', rail: white, gap: 15 });
    });

    // 上段塔身
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(function (s) {
      const pts = [[34 * s[0], 152, 34 * s[1]], [24 * s[0], 202, 24 * s[1]], [15 * s[0], 252, 15 * s[1]], [10 * s[0], 300, 10 * s[1]]];
      for (let i = 0; i < 3; i++) K.beam(g, { a: pts[i], b: pts[i + 1], r: 2.4 - i * 0.4, color: i === 1 ? white : red, seg: 6 });
    });
    [190, 230, 270].forEach(function (y, i) {
      const w = 34 - 24 * (y - 152) / 148;
      K.beam(g, { a: [-w, y, w], b: [w, y, w], r: 1.2, color: i === 1 ? white : red, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [w, y, -w], r: 1.2, color: i === 1 ? white : red, seg: 5 });
      K.beam(g, { a: [w, y, -w], b: [w, y, w], r: 1.2, color: i === 1 ? white : red, seg: 5 });
      K.beam(g, { a: [-w, y, -w], b: [-w, y, w], r: 1.2, color: i === 1 ? white : red, seg: 5 });
    });
    // 上段四面的交叉斜撑
    [0, 1, 2, 3].forEach(function (f) {
      for (let lvl = 0; lvl < 2; lvl++) {
        const y0 = 164 + lvl * 52, y1 = y0 + 42;
        const r0 = 32 - (y0 - 152) * 0.15, r1 = 32 - (y1 - 152) * 0.15;
        const sign = f < 2 ? (f ? -1 : 1) : (f === 3 ? -1 : 1);
        const p = function (xx, yy, rr) { return f < 2 ? [xx, yy, sign * rr] : [sign * rr, yy, xx]; };
        K.beam(g, { a: p(-r0 * 0.6, y0, r0), b: p(r1 * 0.6, y1, r1), r: 0.9, color: white, seg: 4 });
        K.beam(g, { a: p(r0 * 0.6, y0, r0), b: p(-r1 * 0.6, y1, r1), r: 0.9, color: white, seg: 4 });
      }
    });
    // 上层观景台
    K.box(g, { w: 38, h: 8, d: 38, y: 300, color: deck });
    K.box(g, { w: 40, h: 2.4, d: 40, y: 305, color: red });
    K.box(g, { w: 40, h: 1.8, d: 1.6, y: 307, z: 20, color: white });
    K.box(g, { w: 40, h: 1.8, d: 1.6, y: 307, z: -20, color: white });
    K.box(g, { w: 1.6, h: 1.8, d: 40, x: 20, y: 307, color: white });
    K.box(g, { w: 1.6, h: 1.8, d: 40, x: -20, y: 307, color: white });
    // 上层观景台窗棂与栏杆
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.box(g, { w: 2, h: 7, d: 1.6, x: Math.cos(a) * 20, y: 300, z: Math.sin(a) * 20, ry: -a, color: white });
    }
    [[0, 18, 0], [0, -18, 0], [18, 0, Math.PI / 2], [-18, 0, Math.PI / 2]].forEach(function (r) {
      const sub = new THREE.Group();
      sub.position.set(r[0], 0, r[1]);
      sub.rotation.y = r[2];
      g.add(sub);
      K.railing(sub, { w: 34, y: 305, h: 5, color: '#8d8574', rail: white, gap: 12 });
    });

    // 天线：分节桅杆与红白环
    K.cyl(g, { r: 2.4, h: 34, y: 324, seg: 8, color: white, metal: 0.4, rough: 0.35 });
    K.cyl(g, { r: 3.2, h: 2.4, y: 340, seg: 8, color: red });
    K.cyl(g, { r: 1.4, h: 56, y: 369, seg: 8, color: red, metal: 0.4, rough: 0.35 });
    K.cyl(g, { r: 2.2, h: 2, y: 378, seg: 8, color: white });
    K.cyl(g, { r: 2.2, h: 2, y: 396, seg: 8, color: white });
    K.cyl(g, { r: 0.6, h: 14, y: 404, seg: 6, color: white, metal: 0.4, rough: 0.35 });
    K.sphere(g, { r: 1.1, y: 411, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.9, seg: 6, seg2: 4 });

    // 入口小卖部、树池与路灯
    K.box(g, { w: 40, h: 9, d: 16, y: 4.5, z: 96, color: '#c1b9a9', rough: 0.9 });
    K.box(g, { w: 46, h: 2, d: 20, y: 10, z: 96, color: '#8d8574' });
    K.stairs(g, { steps: 4, w: 30, rise: 1.6, run: 5, z: 116, color: '#cfc7b6' });
    [[-112, 64], [-66, 102], [0, 116], [66, 102], [112, 64], [-124, -8], [124, -8]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 28, r: 9, color: '#78896b', kind: 'round' });
    });
    [[-92, 92], [-34, 112], [34, 112], [92, 92], [-120, 30], [120, 30]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 16, x: l[0], y: 8, z: l[1], color: '#635d52', seg: 5 });
      K.sphere(g, { r: 1.6, x: l[0], y: 17, z: l[1], color: '#ffe0ae', emissive: '#ffe0ae', emissiveIntensity: 0.9, seg: 6, seg2: 4 });
    });
    // 塔身四角的航空灯
    [[34, 152], [-34, 152], [34, -152], [-34, -152]].forEach(function (p) {
      K.sphere(g, { r: 1.1, x: p[0], y: 156, z: p[1], color: '#ffb08a', emissive: '#ffb08a', emissiveIntensity: 0.9, seg: 6, seg2: 4 });
    });
    // 斜撑圆柱端点会略穿地，整体抬回 y=0
    const bb = new THREE.Box3().setFromObject(g);
    if (bb.min.y < 0) g.position.y = -bb.min.y;
    return g;
  };
})();
