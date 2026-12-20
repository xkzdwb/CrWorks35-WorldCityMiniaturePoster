/* 哈利法塔 — 迪拜。参考：https://en.wikipedia.org/wiki/Burj_Khalifa https://www.burjkhalifa.ae/en/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.burjKhalifa = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const steel = '#d3d7d4';
    const glass = '#7d969e';
    const trim = '#b9c2c0';
    const stone = '#c9c1b2';

    // 退台式基座：商场裙楼、酒店裙楼与入口雨棚
    K.box(g, { w: 214, h: 8, d: 200, y: 4, color: '#b3aa99', rough: 0.9 });
    K.box(g, { w: 184, h: 12, d: 170, y: 14, color: stone, rough: 0.85 });
    K.box(g, { w: 152, h: 10, d: 142, y: 25, color: '#d8d1c2', rough: 0.8 });
    K.cornice(g, { w: 156, d: 146, y: 31, color: trim, trim: '#e4dfd2' });
    K.stairs(g, { steps: 4, w: 58, rise: 2, run: 6, z: 92, color: '#d6cfc0' });
    K.columns(g, { count: 5, w: 70, h: 22, y: 8, z: 76, r: 2.2, color: '#dcd5c6', capital: '#eee9dc' });
    K.box(g, { w: 90, h: 2.6, d: 20, y: 31, z: 82, color: '#e6e1d4' });

    // 三片 Y 形翼楼，逐层收分
    for (let w = 0; w < 3; w++) {
      const a = Math.PI / 2 + w * Math.PI * 2 / 3;
      const ry = Math.PI / 2 - a;
      const tiers = [[0, 82, 112, 38], [82, 56, 84, 30], [138, 48, 58, 22]];
      tiers.forEach(function (t, ti) {
        const off = 10 + t[2] / 2;
        K.facade(g, {
          w: t[3], h: t[1], d: t[2], y: t[0] + t[1] / 2,
          x: Math.cos(a) * off, z: Math.sin(a) * off, ry: ry,
          color: steel, glass: glass, cols: 4, rows: 14, top: trim
        });
        // 每段翼楼外缘的竖向鳍
        K.box(g, { w: 2.2, h: t[1] * 0.9, d: 3, x: Math.cos(a) * off - Math.sin(ry) * t[3] * 0.42, y: t[0] + t[1] / 2, z: Math.sin(a) * off - Math.cos(ry) * t[3] * 0.42, ry: ry, color: trim });
        K.box(g, { w: 2.2, h: t[1] * 0.9, d: 3, x: Math.cos(a) * off + Math.sin(ry) * t[3] * 0.42, y: t[0] + t[1] / 2, z: Math.sin(a) * off + Math.cos(ry) * t[3] * 0.42, ry: ry, color: trim });
        // 内圈两道次级竖梃，幕墙分格更密
        [-0.18, 0.18].forEach(function (f) {
          K.box(g, { w: 1.4, h: t[1] * 0.92, d: 2, x: Math.cos(a) * off - Math.sin(ry) * t[3] * f, y: t[0] + t[1] / 2, z: Math.sin(a) * off - Math.cos(ry) * t[3] * f, ry: ry, color: trim });
        });
        // 每段顶部的挑出台阶与两道楼层腰线
        K.box(g, { w: t[3] + 5, h: 2, d: t[2] + 5, x: Math.cos(a) * off, y: t[0] + t[1], z: Math.sin(a) * off, ry: ry, color: trim });
        [0.35, 0.68].forEach(function (f) {
          K.box(g, { w: t[3] + 2.6, h: 1.2, d: t[2] + 2.6, x: Math.cos(a) * off, y: t[0] + t[1] * f, z: Math.sin(a) * off, ry: ry, color: '#bfc8c5' });
        });
      });
      // 翼楼上的横向阳台带
      K.box(g, { w: 42, h: 3, d: 8, x: Math.cos(a) * 62, y: 78, z: Math.sin(a) * 62, ry: ry, color: trim });
      K.box(g, { w: 34, h: 3, d: 7, x: Math.cos(a) * 48, y: 136, z: Math.sin(a) * 48, ry: ry, color: trim });
      // 翼楼顶端航空灯
      K.sphere(g, { r: 1.4, x: Math.cos(a) * 39, y: 188, z: Math.sin(a) * 39, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.8, seg: 6, seg2: 4 });
    }

    // 中央塔身，八边形逐级退台
    const core = [[0, 120, 44], [120, 60, 38], [180, 55, 32], [235, 50, 26], [285, 45, 21], [330, 40, 16], [370, 32, 11], [402, 23, 7]];
    core.forEach(function (c) {
      K.cyl(g, { r: c[2], h: c[1], y: c[0] + c[1] / 2, seg: 8, color: glass, metal: 0.35, rough: 0.35 });
      if (c[0] > 0) K.cyl(g, { r: c[2] + 2.2, h: 3, y: c[0] + 1.5, seg: 8, color: trim, metal: 0.3, rough: 0.5 });
    });
    // 塔身竖向幕墙鳍
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.box(g, { w: 1.8, h: 108, d: 7, x: Math.cos(a) * 41, y: 55, z: Math.sin(a) * 41, ry: -a, color: trim });
    }
    // 上段核心筒的窗带与竖向肋
    [150, 205, 262, 320].forEach(function (yy) {
      const rr = 40 - (yy - 120) * 0.09;
      K.cyl(g, { r: rr + 0.8, h: 3.2, y: yy, seg: 8, color: '#9fb0b2', metal: 0.3, rough: 0.4 });
    });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2 + Math.PI / 8;
      K.box(g, { w: 1.2, h: 120, d: 4, x: Math.cos(a) * 26, y: 270, z: Math.sin(a) * 26, ry: -a, color: '#d8dcda' });
    }
    // 两处观景平台：玻璃带、出挑楼板与一圈栏杆
    [300, 386].forEach(function (yy, i) {
      const rr = i ? 12 : 22;
      K.cyl(g, { r: rr, h: 4, y: yy, seg: 20, color: '#aab6b6', metal: 0.35, rough: 0.35 });
      K.torus(g, { R: rr + 1.2, r: 1.2, y: yy + 2.4, rx: Math.PI / 2, color: '#dfe3df' });
      K.cyl(g, { r: rr + 1, h: 6, y: yy - 2, seg: 20, color: '#7d969e', metal: 0.3, rough: 0.3 });
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * Math.PI * 2;
        K.box(g, { w: 1, h: 5, d: 1, x: Math.cos(a) * (rr + 1), y: yy + 1, z: Math.sin(a) * (rr + 1), ry: -a, color: '#e6e9e5' });
      }
    });

    // 顶部尖塔与基座环
    K.cyl(g, { r: 7.5, h: 5, y: 427, seg: 8, color: trim, metal: 0.5, rough: 0.35 });
    K.cyl(g, { rt: 0, rb: 6, h: 18, y: 434, seg: 8, color: trim, metal: 0.6, rough: 0.3 });
    K.cyl(g, { r: 1.6, h: 3, y: 444, seg: 6, color: '#e9e4d6', metal: 0.4, rough: 0.4 });
    K.cyl(g, { r: 0.7, h: 6, y: 446, seg: 6, color: '#e9e4d6', metal: 0.4, rough: 0.4 });
    K.sphere(g, { r: 1.2, y: 448.6, color: '#C25A4A', emissive: '#C25A4A', emissiveIntensity: 0.9, seg: 6, seg2: 4 });

    // 裙楼周边低层商业体、行道树与路灯
    [[-142, -72, 34, 46], [136, -82, 30, 40], [158, 44, 26, 36], [-156, 58, 28, 34], [-98, 100, 18, 30]].forEach(function (b, i) {
      K.box(g, { w: b[3], h: b[2], d: 30, x: b[0], y: b[2] / 2, z: b[1], color: i % 2 ? '#cbc4b4' : '#b8b09f', rough: 0.9 });
      K.box(g, { w: b[3] + 3, h: 1.8, d: 33, x: b[0], y: b[2] + 0.9, z: b[1], color: '#9b9486' });
    });
    [[-116, 96], [-52, 112], [8, 116], [74, 106], [122, 86], [-148, -6], [146, -30], [-128, 30]].forEach(function (t) {
      K.tree(g, { x: t[0], z: t[1], h: 24, r: 8, color: '#8b9a76', kind: 'round' });
    });
    [[-88, 94], [-20, 110], [46, 108], [106, 82], [-146, 24], [138, -8]].forEach(function (l) {
      K.cyl(g, { r: 0.9, h: 14, x: l[0], y: 7, z: l[1], color: '#6f6a5f', seg: 5 });
      K.sphere(g, { r: 1.6, x: l[0], y: 15, z: l[1], color: '#ffe5b0', emissive: '#ffe5b0', emissiveIntensity: 0.85, seg: 6, seg2: 4 });
    });
    return g;
  };
})();
