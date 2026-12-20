/* 中银大厦 — 香港。参考：https://en.wikipedia.org/wiki/Bank_of_China_Tower , https://en.wikipedia.org/wiki/Pottinger_Street */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.bankOfChina = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const opts = city.model.opts || {};
    const glass = opts.color || '#A9BDC6';
    const white = '#E9E7DE';
    const granite = '#B9B2A2';
    const dark = '#6E6A60';

    // 三层花岗岩裙楼，层层退台，顶部一道连续檐口
    K.box(g, { w: 196, h: 6, d: 176, y: 3, color: '#A39C8D', rough: 0.95 });
    K.box(g, { w: 184, h: 14, d: 164, y: 13, color: granite, rough: 0.9 });
    K.box(g, { w: 168, h: 12, d: 148, y: 26, color: '#ADA698', rough: 0.88 });
    K.cornice(g, { w: 172, d: 152, y: 33, color: '#C5BEAF', trim: white });
    // 入口大台阶与柱廊
    K.stairs(g, { steps: 4, w: 64, rise: 2.2, run: 6, z: 92, color: '#CFC7B6' });
    K.box(g, { w: 82, h: 3, d: 18, y: 40, z: 84, color: white });
    K.columns(g, { count: 6, w: 64, h: 26, y: 9, z: 86, r: 2.2, color: '#D7D0C1', capital: white });
    K.box(g, { w: 44, h: 24, d: 3, y: 13, z: 74.5, color: dark });
    // 裙楼正面的竖向窗框，给近景一层幕墙
    K.windowFrames(g, { cols: 4, rows: 2, w: 124, h: 15, y: 25, z: 74.9, frame: white, glass: '#6F7B80', frameW: 1.6 });
    // 裙楼屋顶栏杆，四面围合
    [[0, 74, 0], [0, -74, 0], [82, 0, Math.PI / 2], [-82, 0, Math.PI / 2]].forEach(function (r) {
      const sub = new THREE.Group();
      sub.position.set(r[0], 0, r[1]);
      sub.rotation.y = r[2];
      g.add(sub);
      K.railing(sub, { w: 132, y: 37, h: 8, color: '#8E8A7E', rail: '#C8C1B2', gap: 20 });
    });

    // 四个三角棱柱体量，高度错落，形成刀锋状塔冠
    const shafts = [
      { x: -30, z: 28, h: 300, r: 50, ry: 0 },
      { x: 30, z: 26, h: 252, r: 48, ry: Math.PI },
      { x: 32, z: -28, h: 222, r: 46, ry: 0.4 },
      { x: -32, z: -30, h: 190, r: 44, ry: -0.3 }
    ];
    shafts.forEach(function (s) {
      K.cyl(g, { rt: s.r * 0.62, rb: s.r, h: s.h, x: s.x, y: 42 + s.h / 2, z: s.z, seg: 3, ry: s.ry, color: glass, metal: 0.3, rough: 0.45, flat: true });
      // 斜切塔冠
      K.cyl(g, { rt: 4, rb: s.r * 0.62, h: 20, x: s.x, y: 42 + s.h + 10, z: s.z, seg: 3, ry: s.ry, color: white, metal: 0.3, rough: 0.5, flat: true });
      // 三条棱线
      for (let e = 0; e < 3; e++) {
        const a = (e / 3) * Math.PI * 2 + (s.ry || 0) + Math.PI / 2;
        K.cyl(g, { r: 1.6, h: s.h, x: s.x + Math.cos(a) * s.r * 0.94, y: 42 + s.h / 2, z: s.z + Math.sin(a) * s.r * 0.94, color: white, seg: 4 });
      }
      // 每面两条通高幕墙竖梃
      for (let e = 0; e < 3; e++) {
        const a = (e / 3) * Math.PI * 2 + (s.ry || 0) + Math.PI / 2;
        [-0.32, 0.32].forEach(function (off) {
          K.box(g, { w: 1.3, h: s.h - 6, d: 1.8, x: s.x + Math.cos(a) * s.r * 0.52 + Math.cos(a + Math.PI / 2) * s.r * off, y: 42 + s.h / 2, z: s.z + Math.sin(a) * s.r * 0.52 + Math.sin(a + Math.PI / 2) * s.r * off, ry: -(a) + s.ry, color: white });
        });
      }
      // 三道三角形楼层腰线，随塔身收分
      [0.24, 0.5, 0.76].forEach(function (f) {
        const yy = 42 + s.h * f;
        const rr = s.r * (1 - 0.38 * f) * 0.56;
        for (let e = 0; e < 3; e++) {
          const a1 = (e / 3) * Math.PI * 2 + (s.ry || 0) + Math.PI / 2;
          const a2 = ((e + 1) / 3) * Math.PI * 2 + (s.ry || 0) + Math.PI / 2;
          K.beam(g, { a: [s.x + Math.cos(a1) * rr, yy, s.z + Math.sin(a1) * rr], b: [s.x + Math.cos(a2) * rr, yy, s.z + Math.sin(a2) * rr], r: 1.1, color: white, seg: 4 });
        }
      });
      // 正面白色斜撑，两个方向各两道，形成连续 X 形
      for (let b = 0; b < 3; b++) {
        const y0 = 70 + b * 64;
        K.beam(g, { a: [s.x - 24, y0, s.z + s.r * 0.5], b: [s.x + 24, y0 + 46, s.z + s.r * 0.5], r: 1.4, color: white, seg: 4 });
        K.beam(g, { a: [s.x + 24, y0, s.z + s.r * 0.5], b: [s.x - 24, y0 + 46, s.z + s.r * 0.5], r: 1.4, color: white, seg: 4 });
      }
      // 塔冠顶部的检修平台与红色航空灯
      K.box(g, { w: 8, h: 2, d: 8, x: s.x, y: 42 + s.h + 21, z: s.z, color: white });
      K.sphere(g, { r: 1.3, x: s.x, y: 42 + s.h + 24, z: s.z, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });

    // 顶部双天线，基座加一圈检修栏杆
    K.box(g, { w: 34, h: 4, d: 24, x: -30, y: 350, z: -28, color: white });
    K.box(g, { w: 30, h: 2, d: 1.4, x: -30, y: 353, z: -16, color: '#C25A4A' });
    [-38, -22].forEach(function (x) {
      K.cyl(g, { r: 2.4, h: 5, x: x, y: 352, z: -28, color: '#AEB4B1', seg: 8 });
      K.cyl(g, { r: 1.5, h: 58, x: x, y: 383, z: -28, color: white, seg: 5 });
      K.cyl(g, { r: 0.9, h: 2, x: x, y: 413, z: -28, color: '#8A8F8C', seg: 6 });
      K.sphere(g, { r: 2, x: x, y: 415, z: -28, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.7, seg: 6, seg2: 4 });
    });

    // 周边低楼、行道树与路灯，把人视尺度压出来
    [[-130, -60, 70, 40], [120, -80, 62, 44], [150, 40, 54, 36], [-140, 70, 48, 32]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: 34, x: b[0], y: b[2] / 2, z: b[1], color: i % 2 ? '#C6BFAF' : '#B0AA9C', rough: 0.9 });
      K.box(g, { w: b[3] + 3, h: 2, d: 37, x: b[0], y: b[2] + 1, z: b[1], color: '#8E8A7E' });
    });
    [[-108, 96, 11], [-58, 108, 9], [12, 112, 10], [72, 104, 12], [118, 88, 9], [-146, -14, 10]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: t[2] * 2.2, r: t[2] * 0.5, color: '#6E7F62', kind: 'round' });
    });
    [[-92, 88], [-26, 104], [44, 104], [104, 78], [-150, 32], [136, -12]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 15, x: l[0], y: 7.5, z: l[1], color: '#6B675E', seg: 5 });
      K.sphere(g, { r: 1.7, x: l[0], y: 16, z: l[1], color: '#F4DCA8', emissive: '#F4DCA8', emissiveIntensity: 0.8, seg: 6, seg2: 4 });
    });
    return g;
  };
})();
