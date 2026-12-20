/* 栈桥回澜阁 — 青岛。参考：https://zh.wikipedia.org/wiki/%E6%A0%88%E6%A1%A5 ; https://wapbaike.baidu.com/item/%E6%A0%88%E6%A1%A5 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.pierPavilion = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const red = '#98452f', red2 = '#7c3525', wall = '#eadfc8', stone = '#cfc6b2';
    const yellow = '#d6ad55', yellow2 = '#bd9040', gold = '#b98a3c';

    // 八角石台、压面与登台踏跺
    K.cyl(g, { r: 78, h: 12, y: 6, seg: 8, color: stone });
    K.cyl(g, { r: 70, h: 5, y: 15, seg: 8, color: '#ded5c1' });
    K.cyl(g, { r: 80, h: 2, y: 12, seg: 8, color: '#b8ae9b' });
    for (let i = 0; i < 3; i++) K.box(g, { w: 40 - i * 7, h: 5, d: 14, y: 2.5 + i * 5, z: 70 - i * 5, color: '#c4baa6' });
    [-22, 22].forEach(function (x) { K.box(g, { w: 5, h: 14, d: 18, x, y: 7, z: 72, color: '#bab09c' }); });
    octRail(g, K, 72, 16, '#c8bea9', 8, 12);

    // 一层：八柱环廊
    const y0 = 20;
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.box(g, { w: 8, h: 3, d: 8, x: Math.cos(a) * 50, y: y0 + 1.5, z: Math.sin(a) * 50, color: '#a99d86' });
      K.cyl(g, { r: 3, h: 46, x: Math.cos(a) * 50, y: y0 + 23, z: Math.sin(a) * 50, color: red, seg: 9 });
    }
    K.cyl(g, { r: 43, h: 44, y: y0 + 22, seg: 8, color: wall });
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2;
      K.box(g, { w: 16, h: 26, d: 1.8, x: Math.cos(a) * 44.5, y: y0 + 18, z: Math.sin(a) * 44.5, ry: -a, color: '#59412f' });
      for (let k = 0; k < 3; k++) {
        K.box(g, { w: 1.2, h: 25, d: 2, x: Math.cos(a) * 45.4 + Math.cos(a + 1.57) * (-8 + k * 8), y: y0 + 18, z: Math.sin(a) * 45.4 + Math.sin(a + 1.57) * (-8 + k * 8), ry: -a, color: '#7d5c3f' });
      }
    }
    K.cyl(g, { r: 52, h: 4, y: y0 + 47, seg: 8, color: red2 });
    bracketOct(g, K, 52, y0 + 44, '#7d6045');
    // 一层檐
    octEave(g, K, 150, 20, y0 + 50, yellow, yellow2);
    tileRidgesOct(g, K, 75, y0 + 53, yellow2);
    // 一层栏杆
    octRail(g, K, 60, y0 + 50, '#8a4a35', 8, 11);

    // 二层
    const y1 = y0 + 70;
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.cyl(g, { r: 2.6, h: 38, x: Math.cos(a) * 36, y: y1 + 19, z: Math.sin(a) * 36, color: red, seg: 8 });
    }
    K.cyl(g, { r: 32, h: 36, y: y1 + 18, seg: 8, color: wall });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.box(g, { w: 9, h: 16, d: 1.4, x: Math.cos(a) * 33, y: y1 + 20, z: Math.sin(a) * 33, ry: -a, color: '#59412f' });
      K.box(g, { w: 1, h: 15, d: 1.6, x: Math.cos(a) * 33.6, y: y1 + 20, z: Math.sin(a) * 33.6, ry: -a, color: '#7d5c3f' });
      K.box(g, { w: 7, h: 1, d: 1.6, x: Math.cos(a) * 33.6, y: y1 + 25, z: Math.sin(a) * 33.6, ry: -a, color: '#7d5c3f' });
    }
    K.cyl(g, { r: 40, h: 4, y: y1 + 38, seg: 8, color: red2 });
    K.textPlane(g, { text: '回瀾閣', x: 0, y: y1 + 28, z: 34.5, w: 36, h: 9, fontSize: 48, color: gold, weight: '600' });
    bracketOct(g, K, 40, y1 + 35, '#7d6045');

    // 双层飞檐的黄琉璃攒尖顶
    octEave(g, K, 118, 18, y1 + 40, yellow, yellow2);
    tileRidgesOct(g, K, 59, y1 + 43, yellow2);
    K.cyl(g, { r: 46, h: 7, y: y1 + 62, seg: 8, color: yellow2 });
    K.cone(g, { r: 48, h: 48, y: y1 + 66 + 24, seg: 8, color: yellow });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.beam(g, { a: [Math.cos(a) * 42, y1 + 62, Math.sin(a) * 42], b: [Math.cos(a) * 54, y1 + 86, Math.sin(a) * 54], r: 2, color: yellow2, seg: 5 });
      K.sphere(g, { r: 2.2, x: Math.cos(a) * 54, y: y1 + 86, z: Math.sin(a) * 54, color: yellow2, seg: 6, seg2: 4 });
    }
    K.cyl(g, { r: 3.5, h: 16, y: y1 + 122, color: gold, seg: 8 });
    K.sphere(g, { r: 5.5, y: y1 + 133, color: gold, metal: 0.5, rough: 0.3, seg: 12, seg2: 8 });

    // 栈桥木甲板、桥桩、缆桩与灯柱
    for (let i = 0; i < 7; i++) {
      K.box(g, { w: 96, h: 2.4, d: 9, y: 1.2, z: 88 + i * 9, color: i % 2 ? '#8a7358' : '#947d60' });
    }
    [-44, 44].forEach(function (x) {
      for (let i = 0; i < 4; i++) {
        K.cyl(g, { r: 2.6, h: 16, x, y: 2, z: 92 + i * 18, color: '#5e4b38', seg: 6 });
        K.cyl(g, { r: 2.2, h: 6, x, y: 5, z: 92 + i * 18, color: '#6e5a44', seg: 6 });
      }
    });
    [-30, 30].forEach(function (x) {
      K.cyl(g, { r: 3.6, h: 14, x, y: 7, z: 142, color: '#4e4336', seg: 7 });
      K.torus(g, { R: 4.6, r: 1, x, y: 12, z: 142, rx: Math.PI / 2, color: '#3b3228' });
    });
    [-52, 52].forEach(function (x) {
      K.cyl(g, { r: 1.6, h: 22, x, y: 11, z: 110, color: '#4e4336', seg: 6 });
      K.box(g, { w: 8, h: 2, d: 8, x, y: 23, z: 110, color: '#4e4336' });
      K.sphere(g, { r: 3, x, y: 26, z: 110, color: '#f2d8a0', emissive: '#e8c070', emissiveIntensity: 0.6, seg: 8, seg2: 6 });
    });
    return g;
  };

  function octRail(g, K, r, y, color, posts, h) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      const grp = new K.THREE.Group();
      grp.position.set(Math.cos(a) * r * 0.924, y, Math.sin(a) * r * 0.924);
      grp.rotation.y = -a + Math.PI / 2;
      g.add(grp);
      K.railing(grp, { w: r * 0.765, h: h || 10, color: color, posts: 3, gap: 12 });
    }
  }
  function bracketOct(g, K, r, y, color) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.box(g, { w: 7, h: 4, d: 7, x: Math.cos(a) * r, y: y, z: Math.sin(a) * r, color: color });
      K.box(g, { w: 9, h: 2, d: 9, x: Math.cos(a) * r, y: y + 3, z: Math.sin(a) * r, color: color });
    }
  }
  function tileRidgesOct(g, K, r, y, color) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.beam(g, { a: [Math.cos(a) * r * 0.92, y, Math.sin(a) * r * 0.92], b: [Math.cos(a) * r * 0.42, y + 10, Math.sin(a) * r * 0.42], r: 1.1, color: color, seg: 4 });
    }
  }
  function octEave(g, K, w, h, y, color, edge) {
    K.cyl(g, { r: w / 2, h: 7, y, seg: 8, color: edge });
    K.cyl(g, { rt: w * 0.3, rb: w * 0.52, h, y: y + 3 + h / 2, seg: 8, color });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.beam(g, { a: [Math.cos(a) * w * 0.44, y + 3, Math.sin(a) * w * 0.44], b: [Math.cos(a) * w * 0.55, y + 3 + h * 0.75, Math.sin(a) * w * 0.55], r: 1.8, color: edge, seg: 5 });
    }
  }
})();
