/* Palacio de Bellas Artes — Mexico City。参考：https://en.wikipedia.org/wiki/Palacio_de_Bellas_Artes ; https://www.bellasartes.gob.mx/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.bellasArtes = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const marble = '#EFE7D6';
    const marble2 = '#D8CBB4';
    const orange = '#D9832F';
    const orange2 = '#B9652A';
    const dark = '#4A4038';
    const glass = p.glass || '#82688B';

    // 台基、正面大台阶与两侧花坛
    K.box(g, { w: 272, h: 10, d: 102, y: 5, color: marble2 });
    K.box(g, { w: 250, h: 4, d: 94, y: 11, color: '#E6DCC8' });
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 118 - i * 8, h: 3, d: 9, y: 1.5 + i * 1.6, z: 57 + i * 6, color: marble });
    }
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 26, h: 6, d: 14, x: s * 96, y: 3, z: 58, color: marble2 });
      K.box(g, { w: 22, h: 5, d: 10, x: s * 96, y: 8, z: 58, color: '#6E7F5A' });
    });

    K.box(g, { w: 192, h: 86, d: 86, y: 58, color: marble });
    K.box(g, { w: 54, h: 72, d: 78, x: -112, y: 51, color: marble });
    K.box(g, { w: 54, h: 72, d: 78, x: 112, y: 51, color: marble });
    [32, 50, 68, 86].forEach(function (y) {
      K.box(g, { w: 194, h: 2, d: 88, y: y, color: marble2 });
    });

    // 中央柱廊
    K.box(g, { w: 152, h: 5, d: 24, y: 13, z: 48, color: marble2 });
    K.columns(g, { count: 6, w: 132, h: 68, y: 15, z: 50, r: 5.4, color: marble, capital: marble2, seg: 12 });
    K.box(g, { w: 148, h: 12, d: 22, y: 88, z: 50, color: marble });
    K.cornice(g, { w: 152, d: 26, y: 96, z: 50, color: marble2, trim: '#F2EBDD' });
    // 柱廊后的三扇拱门
    [[-44, 26, 38], [0, 28, 42], [44, 26, 38]].forEach(function (a) {
      K.arch(g, { w: a[1] + 8, h: a[2] + 5, depth: 2.5, x: a[0], y: 14, z: 44, color: marble2 });
      K.arch(g, { w: a[1], h: a[2], depth: 3, x: a[0], y: 14, z: 45.8, color: dark });
      K.box(g, { w: 4, h: 7, d: 2, x: a[0], y: 14 + a[2] + 1, z: 47, color: orange2 });
    });

    // 上层窗带（带窗框）与檐口
    K.box(g, { w: 172, h: 28, d: 72, y: 116, color: marble });
    K.windowFrames(g, { w: 150, h: 18, cols: 6, rows: 1, x: 0, y: 116, z: 36.4, frame: '#C9BCA4', glass: '#5E5A52', frameW: 1.6 });
    K.cornice(g, { w: 186, d: 80, y: 131, color: marble2, trim: '#F2EBDD' });
    // 两翼窗框与壁柱
    [-112, 112].forEach(function (x) {
      K.windowFrames(g, { w: 40, h: 42, cols: 2, rows: 2, x: x, y: 51, z: 39.4, frame: '#CDBFAA', glass: '#5E5A52', frameW: 1.6 });
      [-22, 0, 22].forEach(function (dx) {
        K.box(g, { w: 5, h: 60, d: 3, x: x + dx, y: 50, z: 39.8, color: marble2 });
        K.box(g, { w: 7, h: 3, d: 4, x: x + dx, y: 81, z: 40, color: '#E7DEC9' });
      });
    });

    // 橙色主穹顶 + 肋条 + 基座环廊
    K.cyl(g, { r: 42, h: 16, y: 137, seg: 24, color: marble2 });
    K.torus(g, { R: 41, r: 2.4, y: 145, rx: Math.PI / 2, seg: 6, seg2: 40, color: '#E7DEC9' });
    K.dome(g, { r: 42, h: 50, y: 145, seg: 24, seg2: 14, color: orange });
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      K.beam(g, {
        a: [Math.cos(a) * 40, 148, Math.sin(a) * 40],
        b: [Math.cos(a) * 5, 192, Math.sin(a) * 5],
        r: 1.6, color: orange2, seg: 5
      });
    }
    K.cyl(g, { r: 7, h: 14, y: 199, seg: 12, color: marble });
    K.dome(g, { r: 7, h: 7, y: 206, seg: 12, seg2: 6, color: orange2 });
    K.cyl(g, { r: 1.4, h: 8, y: 215, seg: 6, color: '#C9A24A' });

    // 玻璃钢拱顶（主穹顶后方）
    K.cyl(g, { r: 34, h: 66, y: 113, z: -20, rx: Math.PI / 2, seg: 18, color: glass, opacity: 0.65, rough: 0.35, metal: 0.25, flat: false });
    K.box(g, { w: 4, h: 40, d: 64, x: 0, y: 123, z: -20, color: '#9A8F7C' });
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 1.6, h: 30, d: 1.4, x: -28 + i * 11, y: 118, z: 13.2, color: '#9A8F7C' });
    }

    // 两翼角亭与小穹顶
    [-112, 112].forEach(function (x) {
      K.box(g, { w: 30, h: 6, d: 30, x: x, y: 90, color: marble2 });
      K.box(g, { w: 28, h: 10, d: 28, x: x, y: 96, color: marble });
      K.dome(g, { r: 13, h: 16, x: x, y: 101, seg: 16, seg2: 8, color: orange });
      K.cyl(g, { r: 2, h: 6, x: x, y: 119, seg: 8, color: '#C9A24A' });
    });

    // 顶部栏杆与雕塑群
    K.railing(g, { w: 176, h: 8, y: 134, z: 36, color: '#E4DAC5', rail: '#EFE6D2', posts: 12, postW: 1.4 });
    [-58, 0, 58].forEach(function (x) {
      K.box(g, { w: 12, h: 5, d: 12, x: x, y: 136, z: 30, color: marble2 });
      K.cyl(g, { rt: 2, rb: 4.5, h: 15, x: x, y: 146, z: 30, seg: 7, color: marble2 });
      K.sphere(g, { r: 3, x: x, y: 155, z: 30, seg: 8, seg2: 6, color: marble2 });
    });
    // 角部石瓮
    [[-92, 40], [92, 40], [-92, -40], [92, -40]].forEach(function (c) {
      K.box(g, { w: 9, h: 3, d: 9, x: c[0], y: 133, z: c[1], color: marble2 });
      K.cyl(g, { rt: 2, rb: 5, h: 9, x: c[0], y: 139, z: c[1], seg: 8, color: marble });
      K.sphere(g, { r: 3.2, x: c[0], y: 145, z: c[1], seg: 8, seg2: 6, color: marble });
    });

    // 广场树与灯柱
    [[-150, 46], [-132, 62], [150, 46], [132, 62]].forEach(function (t, i) {
      K.tree(g, { kind: 'round', x: t[0], y: 0, z: t[1], h: 24 + i * 3, r: 8, color: '#67795A', trunkColor: '#6B5842' });
    });
    [-160, -120, 120, 160].forEach(function (x) {
      K.cyl(g, { r: 1.3, h: 18, x: x, y: 9, z: 70, color: '#8E887C', seg: 6 });
      K.sphere(g, { r: 3, x: x, y: 20, z: 70, color: '#F2DCA8', emissive: '#F2DCA8', emissiveIntensity: 0.5, seg: 8, seg2: 6 });
    });

    return g;
  };
})();
