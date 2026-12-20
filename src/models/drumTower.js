/* 北京鼓楼 — 北京。参考：https://zh.wikipedia.org/wiki/%E5%8C%97%E4%BA%AC%E9%BC%93%E6%A5%BC ; https://commons.wikimedia.org/wiki/Special:FilePath/Beijing_Drum_Tower.jpg */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.drumTower = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const brick = p.body2 || '#8B8B83', brick2 = '#7c7c74';
    const red = p.accent || '#9A4B3C', red2 = '#7d3c30';
    const roof = '#5a5851', roof2 = '#67645b', stone = '#c9c1af', stone2 = '#b5ac99';
    function archMesh(o) {
      const r = o.w / 2, pts = [[-r, 0], [r, 0], [r, o.h - r]];
      for (let i = 1; i < 12; i++) { const a = i * Math.PI / 12; pts.push([Math.cos(a) * r, o.h - r + Math.sin(a) * r]); }
      pts.push([-r, o.h - r]);
      return K.extrude(g, Object.assign({}, o, { pts, depth: o.d }));
    }

    // 石台基、前后踏跺与垂带
    K.box(g, { w: 240, h: 12, d: 118, y: 6, color: stone });
    K.box(g, { w: 230, h: 6, d: 110, y: 15, color: '#d6cebb' });
    [1, -1].forEach(function (s) {
      for (let i = 0; i < 3; i++) {
        K.box(g, { w: 88 - i * 5, h: 5, d: 7, y: 2.5 + i * 5, z: s * (62 + i * 7), color: stone2 });
      }
      [-46, 46].forEach(function (x) {
        K.box(g, { w: 5, h: 16, d: 30, x, y: 8, z: s * 76, color: '#cfc7b4' });
      });
    });

    // 砖砌墩台与竖向勾缝
    const yb = 18;
    K.box(g, { w: 212, h: 104, d: 92, y: yb + 52, color: brick });
    K.box(g, { w: 222, h: 9, d: 102, y: yb + 108, color: '#9b9a90' });
    K.box(g, { w: 222, h: 6, d: 102, y: yb + 4, color: brick2 });
    for (let i = 1; i < 5; i++) K.box(g, { w: 214, h: 2.2, d: 94, y: yb + i * 20, color: brick2 });
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 1.8, h: 96, d: 1.2, x: -90 + i * 36, y: yb + 52, z: 46.2, color: '#9d9c92' });
    }
    [[-104, -45], [104, -45], [-104, 45], [104, 45]].forEach(function (c) {
      K.box(g, { w: 8, h: 100, d: 8, x: c[0], y: yb + 52, z: c[1], color: '#b6b3a6' });
    });

    // 中央拱洞、拱心石与门钉木门
    archMesh({ w: 64, h: 70, d: 4, y: yb, z: 47, color: stone });
    archMesh({ w: 52, h: 62, d: 6, y: yb + 2, z: 47.5, color: '#2b2823' });
    archMesh({ w: 64, h: 70, d: 4, y: yb, z: -47, ry: Math.PI, color: stone });
    archMesh({ w: 52, h: 62, d: 6, y: yb + 2, z: -47.5, ry: Math.PI, color: '#2b2823' });
    [1, -1].forEach(function (s) {
      K.box(g, { w: 9, h: 12, d: 5, y: yb + 66, z: s * 47.6, color: '#d3cad6' });
      K.box(g, { w: 40, h: 36, d: 2, y: yb + 20, z: s * 48.4, color: '#5e2f24' });
      for (let i = 0; i < 3; i++) K.box(g, { w: 1.4, h: 34, d: 1.6, x: -12 + i * 12, y: yb + 20, z: s * 49.2, color: '#3f2119' });
    });

    // 下层殿身柱廊
    const y0 = yb + 113;
    for (let i = 0; i < 7; i++) {
      const x = -72 + i * 24;
      K.box(g, { w: 9, h: 4, d: 9, x, y: y0 + 2, z: 32, color: '#8f8778' });
      K.cyl(g, { r: 3.6, h: 44, x, y: y0 + 24, z: 32, color: red, seg: 10 });
      K.cyl(g, { r: 2.8, h: 48, x, y: y0 + 24, z: -30, color: red, seg: 9 });
    }
    [-80, 80].forEach(function (x) {
      [-18, 0, 18].forEach(function (z) { K.cyl(g, { r: 3, h: 44, x, y: y0 + 24, z, color: red, seg: 9 }); });
    });
    K.box(g, { w: 166, h: 40, d: 54, y: y0 + 20, z: -4, color: red2 });
    for (let i = 0; i < 5; i++) {
      K.box(g, { w: 17, h: 24, d: 1.6, x: -54 + i * 27, y: y0 + 18, z: 24.5, color: '#33291f' });
      K.box(g, { w: 1.4, h: 22, d: 1.8, x: -54 + i * 27, y: y0 + 17, z: 25.4, color: '#6b5138' });
      K.box(g, { w: 15, h: 1.4, d: 1.8, x: -54 + i * 27, y: y0 + 27, z: 25.4, color: '#6b5138' });
    }
    K.box(g, { w: 172, h: 8, d: 60, y: y0 + 42, color: '#4f3c2c' });
    K.box(g, { w: 176, h: 6, d: 62, y: y0 + 38, color: '#4d6b58' });
    bracketRow(g, K, 176, 30, y0 + 44, '#7d6a4f', 11);
    bracketRow(g, K, 176, -30, y0 + 44, '#7d6a4f', 11);

    // 下层腰檐
    eaveSkirt(g, K, 222, 106, 24, y0 + 46, roof, roof2);
    tileRidges(g, K, 222, 106, y0 + 49, roof2);

    // 上层：敞开的鼓楼，中央大鼓
    const y1 = y0 + 70;
    K.box(g, { w: 150, h: 6, d: 62, y: y1 + 3, color: '#9b8d76' });
    for (let i = 0; i < 7; i++) {
      const x = -66 + i * 22;
      K.cyl(g, { r: 3.2, h: 48, x, y: y1 + 27, z: 26, color: red, seg: 10 });
      K.cyl(g, { r: 3.2, h: 48, x, y: y1 + 27, z: -26, color: red, seg: 10 });
      K.box(g, { w: 9, h: 3.5, d: 9, x, y: y1 + 2, z: 26, color: '#8f8778' });
    }
    K.box(g, { w: 144, h: 48, d: 8, y: y1 + 27, z: -28, color: red2 });
    K.box(g, { w: 152, h: 4, d: 4, y: y1 + 28, z: 31, color: '#6f5a43' });
    for (let i = 0; i < 9; i++) K.box(g, { w: 2.2, h: 22, d: 2.2, x: -68 + i * 17, y: y1 + 40, z: 31, color: '#6f5a43' });
    // 上层回廊栏杆（前、左、右）
    railRun(g, K, { w: 148, x: 0, y: y1 + 6, z: 32, posts: 9, color: '#7a5a40' });
    railRun(g, K, { w: 56, x: -74, y: y1 + 6, z: 2, ry: Math.PI / 2, posts: 4, color: '#7a5a40' });
    railRun(g, K, { w: 56, x: 74, y: y1 + 6, z: 2, ry: Math.PI / 2, posts: 4, color: '#7a5a40' });
    bracketRow(g, K, 150, 30, y1 + 46, '#7d6a4f', 9);
    bracketRow(g, K, 150, -30, y1 + 46, '#7d6a4f', 9);
    // 大鼓
    K.cyl(g, { r: 21, h: 30, y: y1 + 30, z: 0, rx: Math.PI / 2, color: '#8a3b2c', seg: 22 });
    K.cyl(g, { r: 20, h: 2.4, y: y1 + 30, z: 15.8, rx: Math.PI / 2, color: '#e8d9b8', seg: 22 });
    K.cyl(g, { r: 20, h: 2.4, y: y1 + 30, z: -15.8, rx: Math.PI / 2, color: '#e8d9b8', seg: 22 });
    K.torus(g, { R: 21, r: 1.4, y: y1 + 30, z: 16.8, color: '#c9a24f', seg: 6, seg2: 22 });
    K.torus(g, { R: 21, r: 1.4, y: y1 + 30, z: -16.8, color: '#c9a24f', seg: 6, seg2: 22 });
    K.box(g, { w: 4, h: 40, d: 4, y: y1 + 26, z: 20, color: '#5a4632' });

    // 上层重檐歇山、瓦垄与脊兽
    roofBlock(g, K, 206, 96, 40, y1 + 50, roof, roof2);

    // 周边：石狮、树木、灯笼
    [-100, 100].forEach(function (x) {
      K.box(g, { w: 20, h: 8, d: 24, x, y: 4, z: 82, color: '#c7beaa' });
      K.box(g, { w: 13, h: 15, d: 18, x, y: 15, z: 84, color: '#b9ae98' });
      K.sphere(g, { r: 6.5, x, y: 28, z: 88, color: '#b9ae98', seg: 9, seg2: 7 });
    });
    [[-146, -34], [146, -34], [-138, 34], [138, 34]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 54, r: 16, kind: 'round', color: '#6f7f60' });
    });
    [-58, 58].forEach(function (x) {
      K.sphere(g, { r: 5.5, x, y: y0 + 36, z: 33, color: '#a84032', emissive: '#d4553c', emissiveIntensity: 0.8, seg: 10, seg2: 8 });
      K.cyl(g, { r: 1, h: 7, x, y: y0 + 44, z: 33, color: '#3d3025', seg: 5 });
    });
    return g;
  };

  function bracketRow(g, K, w, z, y, color, n) {
    K.box(g, { w: w, h: 3, d: 4, y: y, z: z, color: color });
    for (let i = 0; i < n; i++) {
      K.box(g, { w: 4.5, h: 6, d: 5, x: -w / 2 + 4 + i * (w - 8) / (n - 1), y: y + 3.5, z: z, color: color });
      K.box(g, { w: 7, h: 2, d: 6, x: -w / 2 + 4 + i * (w - 8) / (n - 1), y: y + 7, z: z, color: color });
    }
  }
  function railRun(g, K, o) {
    const grp = new K.THREE.Group();
    grp.position.set(o.x || 0, o.y || 0, o.z || 0);
    grp.rotation.y = o.ry || 0;
    g.add(grp);
    K.railing(grp, { w: o.w, h: o.h || 9, z: 0, color: o.color, posts: o.posts, gap: o.gap });
  }
  function tileRidges(g, K, w, d, y, color) {
    for (let i = -2; i <= 2; i++) {
      const fx = i / 3;
      K.beam(g, { a: [fx * w * 0.46, y, d * 0.46], b: [fx * w * 0.18, y + 11, d * 0.17], r: 1.1, color: color, seg: 4 });
      K.beam(g, { a: [fx * w * 0.46, y, -d * 0.46], b: [fx * w * 0.18, y + 11, -d * 0.17], r: 1.1, color: color, seg: 4 });
    }
  }
  function roofBlock(g, K, w, d, h, y, color, edge) {
    K.box(g, { w: w, h: 8, d: d, y: y, color: edge });
    K.pyramid(g, { w: w * 1.38, d: d * 1.38, h: h, y: y + 4, color: color });
    const yy = y + 4 + h * 0.55;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.47, y + 4, s[1] * d * 0.47], b: [s[0] * w * 0.58, yy, s[1] * d * 0.58], r: 1.8, color: edge, seg: 5 });
    });
    for (let i = -2; i <= 2; i++) {
      const fx = i / 3;
      K.beam(g, { a: [fx * w * 0.62, y + 6, d * 0.62], b: [fx * w * 0.16, y + 4 + h * 0.88, d * 0.16], r: 1.2, color: edge, seg: 4 });
      K.beam(g, { a: [fx * w * 0.62, y + 6, -d * 0.62], b: [fx * w * 0.16, y + 4 + h * 0.88, -d * 0.16], r: 1.2, color: edge, seg: 4 });
    }
    K.box(g, { w: w * 0.3, h: 7, d: 8, y: y + h, color: '#3f3e39' });
    [-1, 1].forEach(function (s) {
      K.cone(g, { r: 4, h: 9, x: s * w * 0.3, y: y + h + 3, color: '#3f3e39', seg: 4 });
    });
  }
  function eaveSkirt(g, K, w, d, h, y, color, edge) {
    K.box(g, { w: w, h: 7, d: d, y: y, color: edge });
    const m = K.cyl(g, { rt: w * 0.31, rb: w * 0.707, h: h, y: y + 3 + h / 2, seg: 4, ry: Math.PI / 4, color: color });
    m.scale.z = d / w;
    const yy = y + 3 + h * 0.7;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.44, y + 3, s[1] * d * 0.44], b: [s[0] * w * 0.54, yy, s[1] * d * 0.54], r: 1.7, color: edge, seg: 5 });
    });
  }
})();
