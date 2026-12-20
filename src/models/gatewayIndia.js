/* 印度门 — 孟买。参考：https://en.wikipedia.org/wiki/Gateway_of_India ; https://www.maharashtratourism.gov.in/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.gatewayIndia = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const basalt = p.body || '#D8C7AE', basalt2 = '#c3ae8d', dark = '#3a332b', gold = p.accent || '#C2743E';
    function archMesh(o) {
      const r = o.w / 2, pts = [[-r, 0], [r, 0], [r, o.h - r]];
      for (let i = 1; i < 12; i++) { const a = i * Math.PI / 12; pts.push([Math.cos(a) * r, o.h - r + Math.sin(a) * r]); }
      pts.push([-r, o.h - r]);
      return K.extrude(g, Object.assign({}, o, { pts, depth: o.d }));
    }

    // 台基与石阶
    K.box(g, { w: 224, h: 14, d: 116, y: 7, color: basalt2 });
    K.box(g, { w: 208, h: 5, d: 104, y: 16, color: '#dfcfb4' });
    for (let i = 0; i < 5; i++) K.box(g, { w: 112 - i * 10, h: 4, d: 14, y: 2 + i * 4, z: 64 - i * 4, color: i % 2 ? basalt2 : '#d4c3a6' });
    // 台基边缘栏杆与系船柱
    K.railing(g, { w: 200, h: 8, y: 16, z: 50, color: '#bda887', rail: '#d2bf9f', posts: 14, postW: 1.5 });
    [-96, -72, -48, 48, 72, 96].forEach(function (x) {
      K.cyl(g, { r: 3, h: 8, x: x, y: 4, z: 60, color: '#9c8b70', seg: 8 });
      K.sphere(g, { r: 3.4, x: x, y: 9, z: 60, color: '#8f7e64', seg: 8, seg2: 6 });
    });

    // 主体玄武岩门楼
    K.box(g, { w: 202, h: 112, d: 66, y: 19 + 56, color: basalt });
    // 中央大拱与两侧小拱
    [[0, 66, 88, 33.2], [-72, 34, 50, 33.2], [72, 34, 50, 33.2]].forEach(function (a) {
      archMesh({ w: a[1] + 12, h: a[2] + 7, d: 5, x: a[0], y: 19, z: a[3], color: '#b7a17f' });
      archMesh({ w: a[1], h: a[2], d: 4, x: a[0], y: 19, z: a[3] + 2.5, color: dark });
      archMesh({ w: a[1] + 12, h: a[2] + 7, d: 5, x: a[0], y: 19, z: -a[3], ry: Math.PI, color: '#b7a17f' });
      archMesh({ w: a[1], h: a[2], d: 4, x: a[0], y: 19, z: -a[3] - 2.5, ry: Math.PI, color: dark });
    });
    // 拱心石与雕饰
    [[0, 105], [-72, 67], [72, 67]].forEach(function (c) {
      K.box(g, { w: 8, h: 10, d: 3, x: c[0], y: c[1], z: 35.5, color: gold });
    });
    // 立面壁柱：柱础 + 柱身 + 柱头
    [-102, -88, -56, -40, 40, 56, 88, 102].forEach(function (x) {
      K.box(g, { w: 6, h: 8, d: 7, x: x, y: 92, z: 35, color: basalt2 });
      K.box(g, { w: 4.6, h: 38, d: 5, x: x, y: 115, z: 35, color: '#cbb693' });
      K.box(g, { w: 7, h: 3.4, d: 7, x: x, y: 135, z: 35, color: basalt2 });
    });
    // 两翼镂空石窗
    [-1, 1].forEach(function (s) {
      K.windowFrames(g, { w: 26, h: 26, cols: 2, rows: 2, x: s * 100, y: 76, z: 35.2, frame: '#c9b492', glass: '#4a3f33', frameW: 1.5 });
    });
    // 檐口与女儿墙
    K.box(g, { w: 214, h: 8, d: 76, y: 138, color: '#cbb693' });
    K.cornice(g, { w: 210, d: 74, y: 142, color: '#d6c3a1', trim: '#e1cfae' });
    K.box(g, { w: 202, h: 10, d: 62, y: 151, color: basalt });
    for (let i = 0; i < 7; i++) K.box(g, { w: 12, h: 12, d: 3, x: -84 + i * 28, y: 134, z: 35.5, color: basalt2 });
    // 女儿墙齿饰（前后两排）
    for (let i = 0; i < 9; i++) {
      K.box(g, { w: 7, h: 7, d: 7, x: -92 + i * 23, y: 159, z: 30, color: basalt2 });
      K.box(g, { w: 7, h: 7, d: 7, x: -92 + i * 23, y: 159, z: -30, color: basalt2 });
    }

    // 中央穹顶（位于门楼之后）
    K.cyl(g, { r: 34, h: 6, y: 157, z: -6, color: basalt2, seg: 20 });
    K.cyl(g, { r: 29, h: 16, y: 168, z: -6, color: basalt, seg: 20 });
    K.dome(g, { r: 30, h: 34, y: 176, z: -6, color: '#cfbc9c', seg: 24, seg2: 12 });
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      K.beam(g, { a: [Math.cos(a) * 27, 180, -6 + Math.sin(a) * 27], b: [Math.cos(a) * 4, 208, -6 + Math.sin(a) * 4], r: 1.2, color: '#b9a482', seg: 5 });
    }
    K.cyl(g, { r: 3, h: 12, y: 213, z: -6, color: gold, seg: 8 });
    K.sphere(g, { r: 4, y: 221, z: -6, color: gold, metal: 0.5, rough: 0.35, seg: 10, seg2: 8 });

    // 四座八角小塔
    [[-90, 30], [90, 30], [-90, -30], [90, -30]].forEach(function (c) {
      K.cyl(g, { r: 12, h: 8, x: c[0], y: 145, z: c[1], seg: 8, color: basalt2 });
      K.cyl(g, { r: 9, h: 34, x: c[0], y: 166, z: c[1], seg: 8, color: basalt });
      K.box(g, { w: 16, h: 3, d: 16, x: c[0], y: 185, z: c[1], color: '#cbb693' });
      K.cyl(g, { r: 12, h: 5, x: c[0], y: 189, z: c[1], seg: 8, color: '#cbb693' });
      K.onion(g, { r: 10, h: 18, x: c[0], y: 191, z: c[1], color: '#d6c3a3', seg: 12 });
      K.cyl(g, { r: 1.8, h: 9, x: c[0], y: 214, z: c[1], color: gold, seg: 6 });
      // 小塔阳台栏杆
      K.railing(g, { w: 22, h: 4, y: 187, z: c[1] + 9, color: '#c2ad8c', rail: '#d6c3a3', posts: 4, postW: 1 });
    });

    // 正门两侧灯柱与广场灯
    [-58, 58].forEach(function (x) {
      K.cyl(g, { r: 2.2, h: 20, x, y: 30, z: 62, color: '#a99473', seg: 6 });
      K.sphere(g, { r: 3.4, x, y: 42, z: 62, color: '#f2d9a2', emissive: '#f2d9a2', emissiveIntensity: 0.5, seg: 8, seg2: 6 });
    });
    [-120, -100, 100, 120].forEach(function (x) {
      K.cyl(g, { r: 1.2, h: 16, x: x, y: 24, z: 58, color: '#a99473', seg: 6 });
      K.box(g, { w: 5, h: 5, d: 5, x: x, y: 34, z: 58, color: '#f2d9a2', emissive: '#f2d9a2', emissiveIntensity: 0.4 });
    });

    // 广场棕榈
    [[-150, 42, 54], [150, 42, 58], [-132, 20, 46], [132, 20, 48]].forEach(function (t) {
      K.cyl(g, { r: 2.6, h: t[2], x: t[0], y: t[2] / 2, z: t[1], color: '#8a7352', seg: 6 });
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        K.box(g, { w: 26, h: 2, d: 7, x: t[0] + Math.cos(a) * 12, y: t[2] - 2, z: t[1] + Math.sin(a) * 12, ry: -a, rz: 0.3, color: i % 2 ? '#5F7C4E' : '#557247' });
      }
    });
    return g;
  };
})();
