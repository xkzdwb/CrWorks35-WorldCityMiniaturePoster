/* 新港 — 哥本哈根。参考：https://en.wikipedia.org/wiki/Nyhavn , https://www.visitcopenhagen.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.nyhavn = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;

    // 运河水面与石砌驳岸
    K.box(g, { w: 430, h: 2, d: 118, y: 1, z: 92, color: '#6F8F98', rough: 0.25, metal: 0.15 });
    K.box(g, { w: 438, h: 8, d: 7, y: 4, z: 31, color: '#B8AE98' });
    for (let i = 0; i < 9; i++) {
      K.box(g, { w: 46, h: 1.4, d: 1.2, x: -196 + i * 49, y: 7, z: 34.2, color: '#A39880' });
    }

    // 主排彩色联排屋：颜色取自新港真实屋色
    const row = [
      { x: -175, w: 50, h: 112, c: '#D9A441', r: '#5A4B3C' },
      { x: -123, w: 48, h: 128, c: '#B54A3E', r: '#4E4038' },
      { x: -72, w: 50, h: 104, c: '#E6DCC4', r: '#5D5142' },
      { x: -20, w: 46, h: 136, c: '#8FA9A2', r: '#4A443C' },
      { x: 31, w: 50, h: 116, c: '#C97A4E', r: '#5A4B3C' },
      { x: 83, w: 48, h: 124, c: '#E3C96F', r: '#55483A' },
      { x: 134, w: 50, h: 108, c: '#9C4A3C', r: '#4C4038' },
      { x: 182, w: 40, h: 120, c: '#D7CDB6', r: '#5B4E3E' }
    ];
    row.forEach(function (h, i) {
      house(g, K, h.x, h.w, h.h, h.c, h.r, 0, i);
    });

    // 对岸第二排，退后一截，暗示运河两岸
    [[-40, 44, 96, '#C98B52'], [10, 42, 110, '#E1D3B5'], [58, 44, 102, '#A95245']].forEach(function (h, i) {
      K.facade(g, { w: h[1], h: h[2], d: 30, x: h[0], y: h[2] / 2, z: -96, color: h[3], glass: '#4E5A5C', cols: 3, rows: 4, seed: 20 + i });
      K.prism(g, { w: h[1] + 2, h: 15, d: 32, x: h[0], y: h[2], z: -96, color: '#54463A' });
    });

    // 木船与桅杆
    [[-70, 58, -0.12], [52, 66, 0.08]].forEach(function (b, i) {
      K.box(g, { w: 76, h: 10, d: 22, x: b[0], y: 5, z: b[1], ry: b[2], color: i ? '#6B4A38' : '#5A3F30' });
      K.cone(g, { r: 11, h: 20, x: b[0] + 42, y: 12, z: b[1], rz: -Math.PI / 2, ry: b[2], color: i ? '#6B4A38' : '#5A3F30', seg: 4 });
      K.cyl(g, { r: 1.6, h: 88, x: b[0] - 6, y: 54, z: b[1], color: '#8A7154', seg: 6 });
      K.box(g, { w: 26, h: 2, d: 2, x: b[0] - 6, y: 82, z: b[1], ry: b[2], color: '#8A7154' });
      K.box(g, { w: 2, h: 46, d: 14, x: b[0] - 6, y: 60, z: b[1], color: '#EFE7D5' });
      // 船舱与缆绳
      K.box(g, { w: 18, h: 8, d: 12, x: b[0] - 12, y: 11, z: b[1], color: '#4E3A2C' });
      K.beam(g, { a: [b[0] + 30, 8, b[1]], b: [b[0] + 44, 5, b[1] + 22], r: 0.8, color: '#C9B99C', seg: 4 });
    });

    // 岸桩
    [-120, -60, 0, 60, 120].forEach(function (x) {
      K.cyl(g, { r: 2.6, h: 14, x: x, y: 7, z: 34, color: '#5E5343', seg: 6 });
    });
    // 岸灯
    [-150, -80, 0, 80, 150].forEach(function (x) {
      K.cyl(g, { r: 1.3, h: 24, x: x, y: 20, z: 25, color: '#3E3A34', seg: 6 });
      K.sphere(g, { r: 3.2, x: x, y: 33, z: 25, color: '#F3E6B8', emissive: '#F3E6B8', emissiveIntensity: 0.45, seg: 8, seg2: 6 });
      K.cone(g, { r: 3.8, h: 4, x: x, y: 37, z: 25, color: '#3E3A34', seg: 6 });
    });
    return g;
  };

  function house(g, K, x, w, h, color, roof, z, i) {
    K.facade(g, { w: w, h: h, d: 34, x: x, y: h / 2, z: z, color: color, glass: '#4E5C60', cols: 3, rows: Math.max(3, Math.round(h / 30)), seed: i + 3 });
    // 山墙面对街道
    K.prism(g, { w: w + 2, h: 18 + (i % 3) * 3, d: 36, x: x, y: h, z: z, color: roof });
    K.box(g, { w: w * 0.9, h: 3.5, d: 2, x: x, y: h * 0.5, z: z + 18, color: '#F2EAD8' });
    K.box(g, { w: w * 0.2, h: h * 0.26, d: 2, x: x, y: h * 0.14, z: z + 18.2, color: '#3C3730' });
    K.box(g, { w: 10, h: 7, d: 8, x: x + w * 0.22, y: h + 22, z: z + 8, color: color });
    // 底层与主层窗框（两列一行的成品框）
    K.windowFrames(g, { w: w * 0.62, h: 26, cols: 2, rows: 1, x: x, y: h * 0.58, z: z + 17.2, frame: '#F2EAD8', glass: '#4E5C60', frameW: 1.6 });
    // 门框：两侧抱框 + 门楣
    K.box(g, { w: 2, h: h * 0.24, d: 2.4, x: x - w * 0.13, y: h * 0.12, z: z + 17.6, color: '#F2EAD8' });
    K.box(g, { w: 2, h: h * 0.24, d: 2.4, x: x + w * 0.13, y: h * 0.12, z: z + 17.6, color: '#F2EAD8' });
    K.box(g, { w: w * 0.28, h: 2, d: 2.6, x: x, y: h * 0.24, z: z + 17.6, color: '#F2EAD8' });
    // 山墙圆窗
    K.cyl(g, { r: 4.2, h: 1.6, x: x, y: h + 7, z: z + 17.2, rx: Math.PI / 2, seg: 12, color: '#4E5C60' });
    K.torus(g, { R: 4.6, r: 0.8, x: x, y: h + 7, z: z + 18, seg: 5, seg2: 14, color: '#F2EAD8' });
    // 屋顶老虎窗
    K.box(g, { w: 9, h: 7, d: 6, x: x - w * 0.2, y: h + 8, z: z + 12, color: '#F2EAD8' });
    K.prism(g, { w: 11, h: 4, d: 8, x: x - w * 0.2, y: h + 11.5, z: z + 12, color: roof });
    // 窗侧百叶
    K.box(g, { w: 2, h: 14, d: 1.4, x: x - w * 0.28, y: h * 0.58, z: z + 18, color: roof });
    K.box(g, { w: 2, h: 14, d: 1.4, x: x + w * 0.28, y: h * 0.58, z: z + 18, color: roof });
  }
})();
