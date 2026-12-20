/* 罗马斗兽场 — 罗马。参考：https://en.wikipedia.org/wiki/Colosseum ，https://www.britannica.com/topic/Colosseum
 * 弗拉维圆形竞技场：三层拱券外加顶层实墙，椭圆形平面 189×156m、高约48m。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.colosseum = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const stone = p.body || '#E9C9A0';
    const shade = p.body2 || '#D98E5F';
    const warm = p.accent || '#B5532F';
    const dark = '#4d3d31';
    const RX = 193, RZ = 145;

    // 竞技场地面与内圈 podium（建筑本体，不做海报底座）
    const arena = K.cyl(g, { r: 138, h: 5, y: 2.5, seg: 48, color: '#cbb08a' });
    arena.scale.z = 0.75;
    const podium = K.cyl(g, { r: 146, h: 34, y: 17, seg: 48, color: shade, open: true });
    podium.scale.z = 0.75;
    // 看台三级台阶与环廊开口
    [118, 128, 136].forEach(function (r, i) {
      const ring = K.cyl(g, { r: r, h: 9 + i * 4, y: 4 + i * 5, seg: 48, color: i % 2 ? '#d4b78f' : '#c3a67f', open: true });
      ring.scale.z = 0.75;
    });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      K.box(g, { w: 10, h: 13, d: 3, x: Math.cos(a) * 139, y: 12, z: Math.sin(a) * 104, ry: Math.PI / 2 - a, color: '#6b5743' });
    }

    // 三层拱廊：连续椭圆墙 + 深色拱形开口
    const tiers = [
      { y: 0, h: 48, n: 26 },
      { y: 48, h: 44, n: 24 },
      { y: 92, h: 40, n: 22 }
    ];
    tiers.forEach(function (t, ti) {
      const wall = K.cyl(g, { r: RX - ti * 1.5, h: t.h, y: t.y + t.h / 2, seg: 64, color: stone, open: true });
      wall.scale.z = (RZ - ti * 1.2) / (RX - ti * 1.5);
      for (let i = 0; i < t.n; i++) {
        const a = (i / t.n) * Math.PI * 2 + Math.PI / t.n;
        K.arch(g, {
          w: t.h * 0.62, h: t.h * 0.72, depth: 3.5,
          x: Math.cos(a) * (RX - ti * 1.5 + 2), y: t.y + t.h * 0.12, z: Math.sin(a) * (RZ - ti * 1.2 + 1.6),
          ry: Math.PI / 2 - a, color: dark
        });
      }
      const cor = K.torus(g, { R: RX - ti * 1.5 + 1, r: 3.4, y: t.y + t.h, rx: Math.PI / 2, seg: 6, seg2: 72, color: '#d9bb92' });
      cor.scale.y = (RZ - ti * 1.2) / (RX - ti * 1.5);
      // 壁柱 + 柱础柱头（多立克/爱奥尼/科林斯分层示意）
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        K.box(g, { w: 7, h: t.h * 0.86, d: 5, x: Math.cos(a) * (RX - ti * 1.5 + 3), y: t.y + t.h * 0.47, z: Math.sin(a) * (RZ - ti * 1.2 + 2.2), ry: Math.PI / 2 - a, color: shade });
      }
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 12;
        const px = Math.cos(a) * (RX - ti * 1.5 + 4), pz = Math.sin(a) * (RZ - ti * 1.2 + 3);
        K.box(g, { w: 9.5, h: 3, d: 7, x: px, y: t.y + 3, z: pz, ry: Math.PI / 2 - a, color: '#e2c69d' });
        K.box(g, { w: 9.5, h: 3.4, d: 7, x: px, y: t.y + t.h - 5, z: pz, ry: Math.PI / 2 - a, color: '#e2c69d' });
        K.box(g, { w: 10.5, h: 1.8, d: 7.5, x: px, y: t.y + t.h - 2, z: pz, ry: Math.PI / 2 - a, color: '#c9a87e' });
      }
      // 拱券间的拱心石
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        K.box(g, { w: 5, h: 8, d: 2.5, x: Math.cos(a) * (RX - ti * 1.5 + 3.4), y: t.y + t.h * 0.72, z: Math.sin(a) * (RZ - ti * 1.2 + 2.6), ry: Math.PI / 2 - a, color: '#b9926a' });
      }
    });

    // 顶层 attic：实墙 + 壁柱 + 方形小窗
    const atticH = 38, atticY = 132;
    const attic = K.cyl(g, { r: RX - 4, h: atticH, y: atticY + atticH / 2, seg: 64, color: warm, open: true });
    attic.scale.z = (RZ - 3) / (RX - 4);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 + Math.PI / 20;
      K.box(g, { w: 9, h: 13, d: 3, x: Math.cos(a) * (RX - 2), y: atticY + 19, z: Math.sin(a) * (RZ - 1.5), ry: Math.PI / 2 - a, color: dark });
    }
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      K.box(g, { w: 6, h: 30, d: 4, x: Math.cos(a) * (RX - 1), y: atticY + 16, z: Math.sin(a) * (RZ - 0.5), ry: Math.PI / 2 - a, color: '#cf9b6b' });
    }
    const rim = K.torus(g, { R: RX - 2, r: 3, y: atticY + atticH, rx: Math.PI / 2, seg: 6, seg2: 72, color: '#c9a87e' });
    rim.scale.y = (RZ - 1) / (RX - 2);

    // 残缺的外环缺口：右上角一排断裂墩与参差残墙
    for (let i = 0; i < 5; i++) {
      const a = -0.55 + i * 0.11;
      K.box(g, { w: 16, h: 24 + (i % 2) * 14, d: 9, x: Math.cos(a) * (RX + 4), y: (24 + (i % 2) * 14) / 2 + 38, z: Math.sin(a) * (RZ + 3), ry: Math.PI / 2 - a, color: shade });
    }
    for (let i = 0; i < 8; i++) {
      const a = 0.28 + i * 0.12;
      const hh = 8 + (i % 3) * 9;
      K.box(g, { w: 13, h: hh, d: 8, x: Math.cos(a) * (RX + 2), y: atticY + atticH + hh / 2, z: Math.sin(a) * (RZ + 2), ry: Math.PI / 2 - a, color: i % 2 ? shade : stone });
    }
    return g;
  };
})();
