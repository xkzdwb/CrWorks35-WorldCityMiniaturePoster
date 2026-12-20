/* Puerta de Alcalá — Madrid。参考：https://en.wikipedia.org/wiki/Puerta_de_Alcal%C3%A1 ; https://en.wikipedia.org/wiki/Madrid */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.puertaAlcala = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E7CFA4';
    const stone2 = '#D4B989';
    const stone3 = '#C4A876';
    const dark = '#3F3A32';

    // 台基与前后踏步
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 3; i++) {
        K.box(g, { w: 304 - i * 10, h: 5, d: 14, y: 2.5 + i * 5, z: s * (24 + i * 7), color: i === 2 ? stone2 : stone3 });
      }
    });
    // 门前铺石分缝
    for (let i = 0; i < 9; i++) {
      K.box(g, { w: 1.6, h: 0.8, d: 60, x: -128 + i * 32, y: 0.4, z: 64, color: '#BFA67C' });
    }

    // 三拱门墙，一次挤出
    K.extrude(g, {
      pts: [[-140, 0], [140, 0], [140, 150], [-140, 150]],
      holes: [
        archHole(0, 88, 112),
        archHole(-92, 50, 84),
        archHole(92, 50, 84)
      ],
      depth: 44, color: stone
    });

    // 拱券楔石：沿半圆排一圈，前后两面
    [[0, 88, 112], [-92, 50, 84], [92, 50, 84]].forEach(function (a) {
      const r = a[1] / 2, cy = a[2] - r;
      for (let i = 0; i <= 8; i++) {
        const ang = (i / 8) * Math.PI;
        [-1, 1].forEach(function (s) {
          K.box(g, {
            w: 7, h: 11, d: 6,
            x: a[0] + Math.cos(ang) * r,
            y: cy + Math.sin(ang) * r,
            z: s * 22.6,
            rz: ang - Math.PI / 2,
            color: i === 4 ? stone3 : stone2
          });
        });
      }
    });
    // 拱顶石
    [-92, 0, 92].forEach(function (x) {
      K.box(g, { w: 12, h: 16, d: 5, x: x, y: x === 0 ? 112 : 84, z: 23.8, color: stone3 });
      K.box(g, { w: 12, h: 16, d: 5, x: x, y: x === 0 ? 112 : 84, z: -23.8, color: stone3 });
    });

    // 拱间壁柱（前后两面）
    [-126, -56, 56, 126].forEach(function (x) {
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 15, h: 8, d: 14, x: x, y: 4, z: s * 28, color: stone3 });
        K.cyl(g, { r: 6.2, h: 134, x: x, y: 73, z: s * 28, seg: 10, color: stone });
        K.box(g, { w: 16, h: 8, d: 15, x: x, y: 144, z: s * 28, color: stone2 });
        // 柱身凹槽
        [-2.4, 2.4].forEach(function (o) {
          K.box(g, { w: 1.4, h: 128, d: 1.2, x: x + o, y: 73, z: s * 31.4, color: stone2 });
        });
      });
    });

    // 檐部：三层线脚 + 齿饰
    K.box(g, { w: 292, h: 16, d: 54, y: 158, color: stone });
    K.box(g, { w: 300, h: 6, d: 60, y: 169, color: stone2 });
    K.box(g, { w: 288, h: 4, d: 56, y: 174, color: stone3 });
    for (let i = 0; i < 15; i++) {
      K.box(g, { w: 6, h: 4, d: 4, x: -133 + i * 19, y: 166, z: 28.5, color: stone3 });
      K.box(g, { w: 6, h: 4, d: 4, x: -133 + i * 19, y: 166, z: -28.5, color: stone3 });
    }
    // 阁楼
    K.box(g, { w: 116, h: 24, d: 42, y: 184, color: stone });
    K.box(g, { w: 74, h: 18, d: 38, x: -100, y: 181, color: stone });
    K.box(g, { w: 74, h: 18, d: 38, x: 100, y: 181, color: stone });
    // 阁楼浮雕与铭牌
    K.box(g, { w: 90, h: 10, d: 2, y: 184, z: 22.5, color: stone2 });
    K.box(g, { w: 90, h: 10, d: 2, y: 184, z: -22.5, color: stone2 });
    K.box(g, { w: 46, h: 7, d: 2.4, y: 173, z: 22.6, color: stone3 });
    K.box(g, { w: 46, h: 7, d: 2.4, y: 173, z: -22.6, color: stone3 });
    // 山花浮雕板
    [-100, 100].forEach(function (x) {
      K.box(g, { w: 54, h: 12, d: 2.2, x: x, y: 182, z: 19.4, color: stone3 });
      K.box(g, { w: 54, h: 12, d: 2.2, x: x, y: 182, z: -19.4, color: stone3 });
    });

    // 顶部雕塑与 trophy
    [-32, 0, 32].forEach(function (x) {
      K.cyl(g, { rt: 2, rb: 4.5, h: 16, x: x, y: 204, seg: 7, color: stone2 });
      K.sphere(g, { r: 3, x: x, y: 214, seg: 8, seg2: 6, color: stone2 });
      K.box(g, { w: 1.4, h: 9, d: 1.4, x: x - 4, y: 208, rz: 0.3, color: stone2 });
      K.box(g, { w: 1.4, h: 9, d: 1.4, x: x + 4, y: 208, rz: -0.3, color: stone2 });
    });
    [-100, 100].forEach(function (x) {
      K.box(g, { w: 18, h: 8, d: 18, x: x, y: 194, color: stone2 });
      K.cyl(g, { rt: 2, rb: 4, h: 13, x: x, y: 205, seg: 6, color: stone2 });
      K.box(g, { w: 8, h: 10, d: 1.6, x: x, y: 198, z: 10, color: stone3 });
    });

    // 女儿墙栏杆
    for (let i = 0; i < 10; i++) {
      K.box(g, { w: 8, h: 9, d: 8, x: -45 + i * 10, y: 175, z: 20, color: stone2 });
      K.box(g, { w: 8, h: 9, d: 8, x: -45 + i * 10, y: 175, z: -20, color: stone2 });
    }
    // 门前灯柱
    [-126, 126].forEach(function (x) {
      K.cyl(g, { r: 1.6, h: 20, x: x, y: 10, z: 44, color: '#4A4438', seg: 6 });
      K.sphere(g, { r: 3.2, x: x, y: 24, z: 44, color: '#F3E6B8', emissive: '#F3E6B8', emissiveIntensity: 0.45, seg: 8, seg2: 6 });
      K.cone(g, { r: 3.8, h: 4, x: x, y: 29, z: 44, color: '#4A4438', seg: 6 });
    });

    return g;
  };

  function archHole(cx, w, h) {
    const r = w / 2, pts = [[cx - w / 2, 0], [cx + w / 2, 0], [cx + w / 2, h - r]];
    for (let i = 1; i <= 10; i++) {
      const a = (i / 10) * Math.PI;
      pts.push([cx + Math.cos(a) * r, h - r + Math.sin(a) * r]);
    }
    pts.push([cx - w / 2, h - r]);
    return pts;
  }
})();
