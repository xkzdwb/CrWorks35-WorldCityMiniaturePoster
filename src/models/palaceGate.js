/* 光化门 — 首尔。参考：https://en.wikipedia.org/wiki/Gwanghwamun ; https://english.visitkorea.or.kr/svc/main/index.do */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.palaceGate = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const stone = '#cfc6b0', stone2 = '#bdb29c', stone3 = '#d9d1bd';
    const wood = p.body || '#B45A45', red = '#9b4638';
    const roof = '#4f4e48', roof2 = '#5c5a52', trim = p.accent || '#3F6B5A', gold = '#b99a55';
    // K.arch 的挤出点列有重复点，此版 THREE 会产生 NaN，改用无重复点的拱形
    function archMesh(o) {
      const r = o.w / 2, pts = [[-r, 0], [r, 0], [r, o.h - r]];
      for (let i = 1; i < 12; i++) { const a = i * Math.PI / 12; pts.push([Math.cos(a) * r, o.h - r + Math.sin(a) * r]); }
      pts.push([-r, o.h - r]);
      return K.extrude(g, Object.assign({}, o, { pts, depth: o.d }));
    }

    // 石基、压面与三座拱门
    K.box(g, { w: 236, h: 86, d: 54, y: 43, color: stone });
    K.box(g, { w: 248, h: 9, d: 64, y: 88, color: stone2 });
    K.box(g, { w: 244, h: 6, d: 60, y: 4, color: stone2 });
    K.box(g, { w: 238, h: 3, d: 56, y: 22, color: stone3 });
    K.box(g, { w: 238, h: 3, d: 56, y: 44, color: stone3 });
    K.box(g, { w: 238, h: 3, d: 56, y: 66, color: stone3 });
    [[0, 52, 50], [-63, 34, 38], [63, 34, 38]].forEach(function (a) {
      archMesh({ w: a[1] + 10, h: a[2] + 6, d: 5, x: a[0], y: 2, z: 27.4, color: stone2 });
      archMesh({ w: a[1], h: a[2], d: 4, x: a[0], y: 2, z: 30.2, color: '#2c2823' });
      archMesh({ w: a[1] + 10, h: a[2] + 6, d: 5, x: a[0], y: 2, z: -27.4, ry: Math.PI, color: stone2 });
      archMesh({ w: a[1], h: a[2], d: 4, x: a[0], y: 2, z: -30.2, ry: Math.PI, color: '#2c2823' });
      // 朱红门扇与门钉
      const dw = a[1] * 0.82, dh = a[2] * 0.72;
      K.box(g, { w: dw, h: dh, d: 2, x: a[0], y: 2 + dh / 2, z: 31.2, color: '#7e3a2c' });
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          K.sphere(g, { r: 1.1, x: a[0] - dw / 3 + c * dw / 3, y: 8 + r * dh / 3.2, z: 32.4, color: '#c9a24f', seg: 6, seg2: 4 });
        }
      }
      K.box(g, { w: 2, h: dh, d: 1.4, x: a[0], y: 2 + dh / 2, z: 32.6, color: '#3f2119' });
      K.box(g, { w: 9, h: 10, d: 5, x: a[0], y: a[2] + 6, z: 27.6, color: '#d3cad6' });
    });
    // 台基压阑石与踏跺
    K.box(g, { w: 214, h: 3, d: 1.4, y: 60, z: 27.2, color: '#b7ab95' });
    for (let i = 0; i < 4; i++) {
      K.box(g, { w: 96 - i * 6, h: 5, d: 8, y: 2.5 + i * 4.5, z: 32 - i * 7, color: '#c6bca6' });
    }
    [-52, 52].forEach(function (x) {
      K.box(g, { w: 5, h: 18, d: 24, x, y: 9, z: 28, color: '#b3a891' });
    });

    // 下层柱廊
    const y0 = 93;
    for (let i = 0; i < 8; i++) {
      const x = -77 + i * 22;
      K.box(g, { w: 9, h: 3, d: 9, x, y: y0 + 1.5, z: 18, color: '#a99d86' });
      K.cyl(g, { r: 3.4, h: 42, x, y: y0 + 23, z: 18, color: red, seg: 10 });
      K.cyl(g, { r: 3.4, h: 42, x, y: y0 + 23, z: -18, color: red, seg: 10 });
    }
    [-88, 88].forEach(function (x) {
      [-10, 2].forEach(function (z) { K.cyl(g, { r: 3, h: 42, x, y: y0 + 23, z, color: red, seg: 9 }); });
    });
    K.box(g, { w: 158, h: 38, d: 38, y: y0 + 19, z: -2, color: '#7d3d31' });
    K.box(g, { w: 158, h: 7, d: 42, y: y0 + 38, z: -2, color: trim });
    for (let i = 0; i < 5; i++) {
      K.box(g, { w: 16, h: 22, d: 1.6, x: -44 + i * 22, y: y0 + 15, z: 18.5, color: '#332a25' });
      K.box(g, { w: 1.4, h: 21, d: 1.8, x: -44 + i * 22, y: y0 + 14, z: 19.4, color: '#6b5138' });
      K.box(g, { w: 14, h: 1.4, d: 1.8, x: -44 + i * 22, y: y0 + 24, z: 19.4, color: '#6b5138' });
    }
    bracketRow(g, K, 168, 20, y0 + 40, '#6d604a', 11);
    bracketRow(g, K, 168, -20, y0 + 40, '#6d604a', 11);

    // 下层屋檐
    eaveSkirt(g, K, 212, 84, 22, y0 + 42, roof, roof2);

    // 上层楼身
    const y1 = y0 + 64;
    K.box(g, { w: 128, h: 34, d: 36, y: y1 + 17, color: wood });
    for (let i = 0; i < 6; i++) {
      K.cyl(g, { r: 2.8, h: 34, x: -55 + i * 22, y: y1 + 17, z: 19, color: red, seg: 8 });
      K.cyl(g, { r: 2.8, h: 34, x: -55 + i * 22, y: y1 + 17, z: -19, color: red, seg: 8 });
    }
    for (let i = 0; i < 5; i++) {
      K.box(g, { w: 13, h: 18, d: 1.4, x: -44 + i * 22, y: y1 + 16, z: 19.6, color: '#3b3028' });
      K.box(g, { w: 1.2, h: 17, d: 1.6, x: -44 + i * 22, y: y1 + 15, z: 20.4, color: '#7d5c3f' });
      K.box(g, { w: 11, h: 1.2, d: 1.6, x: -44 + i * 22, y: y1 + 23, z: 20.4, color: '#7d5c3f' });
    }
    K.box(g, { w: 132, h: 6, d: 40, y: y1 + 34, color: trim });
    K.textPlane(g, { text: '光化門', x: 0, y: y1 + 21, z: 21.2, w: 44, h: 12, fontSize: 64, color: gold, weight: '600' });
    bracketRow(g, K, 136, 21, y1 + 32, '#6d604a', 9);
    bracketRow(g, K, 136, -21, y1 + 32, '#6d604a', 9);

    // 上层歇山顶、瓦垄与脊兽
    roofBlock(g, K, 188, 76, 44, y1 + 36, roof, roof2);

    // 台明、石狮、灯与松树
    for (let i = 0; i < 3; i++) K.box(g, { w: 84 - i * 10, h: 4, d: 14, y: 2 + i * 4, z: 34 - i * 4, color: stone2 });
    [-112, 112].forEach(function (x) {
      K.box(g, { w: 18, h: 9, d: 22, x, y: 4.5, z: 40, color: '#c2b7a1' });
      K.box(g, { w: 12, h: 14, d: 16, x, y: 16, z: 42, color: '#b6ab95' });
      K.sphere(g, { r: 6, x, y: 28, z: 46, color: '#b6ab95', seg: 9, seg2: 7 });
    });
    [-136, 136].forEach(function (x) {
      K.box(g, { w: 3, h: 34, d: 3, x, y: 17, z: 58, color: '#5e574a' });
      K.box(g, { w: 11, h: 8, d: 11, x, y: 38, z: 58, color: '#c9bfa7' });
      K.pyramid(g, { w: 14, h: 5, x, y: 44, z: 58, color: '#8f8877' });
      K.tree(g, { x: x < 0 ? x - 24 : x + 24, z: 66, h: 58, r: 18, color: '#657a5d' });
    });
    return g;
  };

  function bracketRow(g, K, w, z, y, color, n) {
    K.box(g, { w: w, h: 3, d: 4, y: y, z: z, color: color });
    for (let i = 0; i < n; i++) {
      K.box(g, { w: 4.5, h: 6, d: 5, x: -w / 2 + 4 + i * (w - 8) / (n - 1), y: y + 3.5, z: z, color: color });
    }
  }
  // 四坡屋顶
  function roofBlock(g, K, w, d, h, y, color, edge) {
    K.box(g, { w: w, h: 8, d: d, y: y, color: edge });
    K.pyramid(g, { w: w * 1.38, d: d * 1.38, h: h, y: y + 4, color: color });
    const yy = y + 4 + h * 0.55;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (s) {
      K.beam(g, { a: [s[0] * w * 0.47, y + 4, s[1] * d * 0.47], b: [s[0] * w * 0.58, yy, s[1] * d * 0.58], r: 1.8, color: edge, seg: 5 });
    });
    for (let i = -2; i <= 2; i++) {
      const fx = i / 3;
      K.beam(g, { a: [fx * w * 0.62, y + 6, d * 0.62], b: [fx * w * 0.18, y + 4 + h * 0.88, d * 0.18], r: 1.2, color: edge, seg: 4 });
      K.beam(g, { a: [fx * w * 0.62, y + 6, -d * 0.62], b: [fx * w * 0.18, y + 4 + h * 0.88, -d * 0.18], r: 1.2, color: edge, seg: 4 });
    }
    K.box(g, { w: w * 0.28, h: 7, d: 8, y: y + h, color: '#3f3e39' });
    [-1, 1].forEach(function (s) {
      K.cone(g, { r: 4, h: 9, x: s * w * 0.28, y: y + h + 3, color: '#3f3e39', seg: 4 });
    });
  }
  // 腰檐：围在上层楼身周围的短坡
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
