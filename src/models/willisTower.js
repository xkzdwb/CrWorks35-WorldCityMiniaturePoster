/* 威利斯大厦 — 芝加哥。参考：https://en.wikipedia.org/wiki/Willis_Tower https://www.willistower.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.willisTower = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const dark = '#30363a';
    const glass = '#46545a';
    const edge = '#24292c';
    const steel = '#9aa0a2';

    // 9 个束筒，按真实退台高度错落
    const hs = [[280, 310, 280], [310, 360, 310], [340, 400, 340]];
    const pos = [-37, 0, 37];
    for (let ix = 0; ix < 3; ix++) {
      for (let iz = 0; iz < 3; iz++) {
        const h = hs[iz][ix];
        K.facade(g, { w: 36, h: h, d: 36, x: pos[ix], z: pos[iz], y: h / 2, color: dark, glass: glass, cols: 4, rows: Math.round(h / 16), top: '#3a4145' });
        // 筒顶檐口与下层腰线
        K.box(g, { w: 38, h: 2.6, d: 38, x: pos[ix], y: h + 1.3, z: pos[iz], color: edge });
        K.box(g, { w: 37, h: 1.4, d: 37, x: pos[ix], y: h - 6, z: pos[iz], color: '#3a4145' });
        // 正背立面竖梃
        K.box(g, { w: 1.6, h: h - 4, d: 1, x: pos[ix], y: h / 2, z: pos[iz] + 18.3, color: edge });
        K.box(g, { w: 1.6, h: h - 4, d: 1, x: pos[ix], y: h / 2, z: pos[iz] - 18.3, color: edge });
        // 两侧立面竖梃
        K.box(g, { w: 1, h: h - 4, d: 1.6, x: pos[ix] + 18.3, y: h / 2, z: pos[iz], color: edge });
        K.box(g, { w: 1, h: h - 4, d: 1.6, x: pos[ix] - 18.3, y: h / 2, z: pos[iz], color: edge });
        // 四角竖向棱线
        [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) {
          K.box(g, { w: 1.2, h: h - 8, d: 1.2, x: pos[ix] + c[0] * 17.4, y: h / 2, z: pos[iz] + c[1] * 17.4, color: steel });
        });
      }
    }
    // 整体水平腰带
    [95, 185, 275].forEach(function (y) {
      K.box(g, { w: 112, h: 1.8, d: 112, y: y, color: edge });
    });

    // 裙楼、檐口与入口柱廊
    K.box(g, { w: 124, h: 16, d: 124, y: 8, color: '#4a5154', rough: 0.8 });
    K.box(g, { w: 128, h: 2.2, d: 128, y: 17, color: edge });
    K.box(g, { w: 92, h: 9, d: 14, y: 4.5, z: 69, color: '#565e61' });
    for (let i = -2; i <= 2; i++) {
      K.box(g, { w: 6, h: 18, d: 5, x: i * 20, y: 9, z: 62, color: '#4a5154' });
      K.box(g, { w: 7.6, h: 1.8, d: 6.4, x: i * 20, y: 18.5, z: 62, color: '#6a7275' });
      K.box(g, { w: 7.2, h: 1.2, d: 6, x: i * 20, y: 0.6, z: 62, color: '#6a7275' });
    }
    K.box(g, { w: 104, h: 2, d: 10, y: 20, z: 64, color: '#6a7275' });
    K.stairs(g, { steps: 4, w: 90, rise: 1.2, run: 4, z: 74, color: '#8d9496' });

    // 顶部机房与双天线
    K.box(g, { w: 22, h: 6, d: 22, x: 0, y: 403, z: 37, color: '#3e4649' });
    K.box(g, { w: 24, h: 1.4, d: 24, x: 0, y: 406.5, z: 37, color: steel });
    [-8, 8].forEach(function (x) {
      K.cyl(g, { r: 1.7, h: 42, x: x, y: 421, z: 37, seg: 8, color: steel, metal: 0.6, rough: 0.3 });
      K.cyl(g, { r: 0.7, h: 6, x: x, y: 445, z: 37, seg: 6, color: steel, metal: 0.6, rough: 0.3 });
      K.cyl(g, { r: 2.6, h: 1.4, x: x, y: 436, z: 37, seg: 6, color: '#c8cbca' });
      K.sphere(g, { r: 0.8, x: x, y: 448.5, z: 37, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 1, seg: 6, seg2: 4 });
    });
    // 屋顶检修平台栏杆
    [[0, 48.2, 0], [0, -48.2, 0], [48.2, 0, Math.PI / 2], [-48.2, 0, Math.PI / 2]].forEach(function (r) {
      const sub = new THREE.Group();
      sub.position.set(r[0], 0, r[1]);
      sub.rotation.y = r[2];
      g.add(sub);
      K.railing(sub, { w: 96, y: 401, h: 4, color: '#6a7275', rail: steel, posts: 12 });
    });

    // 广场树池、路灯与低层配景
    [[-132, 88], [-82, 114], [-24, 126], [36, 126], [94, 108], [140, 76], [-146, 20], [146, 20]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 24, r: 7.5, color: '#77876d', kind: 'round' });
    });
    [[-108, 100], [-48, 120], [24, 128], [86, 112], [-140, 52], [142, 50]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 14, x: l[0], y: 7, z: l[1], color: '#635d52', seg: 5 });
      K.sphere(g, { r: 1.4, x: l[0], y: 15, z: l[1], color: '#ffe2b2', emissive: '#ffe2b2', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    [[-156, -64, 44, 34], [158, -68, 38, 26], [-150, 64, 30, 22], [152, 62, 34, 20]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: 28, x: b[0], y: b[2] / 2, z: b[1], color: i % 2 ? '#7d8588' : '#6f777a', rough: 0.85 });
      K.box(g, { w: b[3] + 1.4, h: 1.2, d: 29, x: b[0], y: b[2], z: b[1], color: '#596164' });
    });
    return g;
  };
})();
