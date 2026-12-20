/* 大三巴牌坊 — 澳门。参考：https://en.wikipedia.org/wiki/Ruins_of_St._Paul%27s ，https://www.macaotourism.gov.mo/
 * 圣保禄教堂遗址：仅存巴洛克式前壁，五层叠柱、三角山花，前接大石阶。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.stPauls = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#EAD9B8';
    const shade = p.body2 || '#7F9A8B';
    const trim = p.accent || '#A94F45';
    const dark = '#4d4136';

    // 大石阶（建筑本体的一部分）
    for (let i = 0; i < 4; i++) {
      K.box(g, { w: 208 - i * 12, h: 7, d: 28, y: 3.5 + i * 7, z: 66 - i * 15, color: '#cdbb9c' });
    }
    // 石阶两侧斜栏与望柱
    [-1, 1].forEach(function (s) {
      K.beam(g, { a: [s * 104, 8, 68], b: [s * 86, 32, 14], r: 3, color: '#b8a683', seg: 5 });
      for (let i = 0; i < 4; i++) {
        const t = i / 3;
        K.box(g, { w: 3, h: 16, d: 3, x: s * (104 - 18 * t), y: 9 + 24 * t, z: 68 - 54 * t, color: '#c9b895' });
      }
    });

    // 前壁主体
    K.box(g, { w: 190, h: 182, d: 18, y: 91, z: 0, color: stone });
    // 四道水平檐口
    [56, 96, 136, 172].forEach(function (y) {
      K.box(g, { w: 202, h: 6, d: 24, y: y, z: 0, color: '#d6c3a2' });
    });
    // 底部三门（多层门套与门柱）
    K.arch(g, { w: 36, h: 52, depth: 3, y: 30, z: 10, color: dark });
    K.arch(g, { w: 44, h: 60, depth: 1.6, y: 27, z: 9.6, color: '#d6c3a2' });
    [-1, 1].forEach(function (s) {
      K.cyl(g, { r: 3, h: 44, x: s * 23, y: 48, z: 11, seg: 8, color: '#efe3c9' });
    });
    [-58, 58].forEach(function (x) {
      K.arch(g, { w: 25, h: 40, depth: 3, x: x, y: 30, z: 10, color: dark });
      K.arch(g, { w: 31, h: 47, depth: 1.4, x: x, y: 27, z: 9.6, color: '#d6c3a2' });
      K.cyl(g, { r: 2.6, h: 34, x: x + (x < 0 ? 16 : -16), y: 44, z: 11, seg: 8, color: '#efe3c9' });
    });
    // 二层壁龛与雕像
    [-62, -32, 0, 32, 62].forEach(function (x, i) {
      K.arch(g, { w: 18, h: 27, depth: 2.5, x: x, y: 104, z: 10, color: '#6b5a45' });
      K.cyl(g, { r: 3.4, h: 15, x: x, y: 114, z: 9, seg: 6, color: '#efe4cb' });
      K.sphere(g, { r: 2.8, x: x, y: 124, z: 9, seg: 6, seg2: 4, color: '#efe4cb' });
      // 壁龛小柱与檐盖
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 2.2, h: 24, d: 2.2, x: x + s * 11, y: 114, z: 11, color: '#e3d3b4' });
      });
      K.box(g, { w: 26, h: 3, d: 4, x: x, y: 132, z: 11, color: '#d6c3a2' });
    });
    // 三层中央圣母龛与两侧窗
    K.arch(g, { w: 24, h: 34, depth: 3, y: 140, z: 10, color: '#6b5a45' });
    K.sphere(g, { r: 5, y: 154, z: 9, seg: 8, seg2: 6, color: '#f3e9d2' });
    // 圣母龛放射光轮
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 7, 152 + Math.sin(a) * 7, 12], b: [Math.cos(a) * 14, 152 + Math.sin(a) * 14, 12], r: 0.9, color: '#c9a227', seg: 4 });
    }
    K.torus(g, { R: 8, r: 1.3, y: 152, z: 12, seg: 6, seg2: 20, color: '#c9a227' });
    [-64, 64].forEach(function (x) {
      K.box(g, { w: 22, h: 26, d: 2, x: x, y: 146, z: 10, color: '#7b6a52' });
      K.box(g, { w: 26, h: 3, d: 3, x: x, y: 160, z: 11, color: '#d6c3a2' });
      K.box(g, { w: 3, h: 30, d: 3, x: x - 13, y: 146, z: 11, color: '#e3d3b4' });
      K.box(g, { w: 3, h: 30, d: 3, x: x + 13, y: 146, z: 11, color: '#e3d3b4' });
    });
    // 叠柱
    [-88, -70, -43, -16, 16, 43, 70, 88].forEach(function (x) {
      K.cyl(g, { r: 4.6, h: 140, x: x, y: 100, z: 12, seg: 8, color: '#efe3c9' });
      K.box(g, { w: 13, h: 5, d: 9, x: x, y: 30, z: 12, color: '#e3d3b4' });
      K.box(g, { w: 13, h: 5, d: 9, x: x, y: 168, z: 12, color: '#e3d3b4' });
    });
    // 顶部三角山花与十字
    K.prism(g, { w: 118, h: 44, d: 16, y: 177, z: 0, color: stone });
    K.torus(g, { R: 10, r: 2.6, y: 196, z: 9, seg: 6, seg2: 24, color: trim });
    K.cross(g, { s: 5.5, y: 219, color: '#d8c7a8' });
    // 山花两侧尖饰与小雕像
    [-52, -26, 26, 52].forEach(function (x) {
      K.cyl(g, { r: 2.6, h: 12, x: x, y: 184, z: 8, seg: 6, color: '#e3d3b4' });
      K.cone(g, { r: 3.6, h: 11, x: x, y: 195, z: 8, seg: 6, color: '#d6c3a2' });
    });
    [-34, 0, 34].forEach(function (x) {
      K.cyl(g, { r: 2.4, h: 9, x: x, y: 205, z: 9, seg: 6, color: '#efe4cb' });
      K.sphere(g, { r: 2.2, x: x, y: 212, z: 9, seg: 6, seg2: 4, color: '#efe4cb' });
    });
    // 两侧涡卷
    [-84, 84].forEach(function (x) {
      K.sphere(g, { r: 7, x: x, y: 176, z: 0, sx: 1.4, sy: 0.8, sz: 0.6, color: '#d6c3a2', seg: 8, seg2: 6 });
      K.torus(g, { R: 5, r: 1.4, x: x, y: 172, z: 3, seg: 5, seg2: 14, arc: Math.PI, color: '#c9b895' });
    });
    // 墙面浮雕点
    for (let i = 0; i < 8; i++) {
      K.box(g, { w: 6, h: 6, d: 1.6, x: -70 + (i % 4) * 46, y: 74 + Math.floor(i / 4) * 10, z: 9.5, color: shade });
    }
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 4, h: 8, d: 1.2, x: -75 + i * 30, y: 78, z: 10, color: '#c4b393' });
    }
    return g;
  };
})();
