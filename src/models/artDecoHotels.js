/* 迈阿密装饰艺术酒店群 — 迈阿密。参考：https://en.wikipedia.org/wiki/Ocean_Drive , https://en.wikipedia.org/wiki/Miami_Beach_Architectural_District */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.artDecoHotels = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;

    // 海洋大道四座粉彩酒店，阶梯女儿墙 + 霓虹招牌 + 遮阳篷
    const hotels = [
      { x: -168, w: 84, h: 104, c: '#F2B4BE', sign: 'COLONY', neon: '#E8567A', trim: '#FDF2EC' },
      { x: -68, w: 78, h: 120, c: '#AEDCC9', sign: 'BREAKWATER', neon: '#2E8C86', trim: '#F4FBF7' },
      { x: 30, w: 82, h: 112, c: '#F6E4C4', sign: 'CARDOZO', neon: '#D9622F', trim: '#FFF9EC' },
      { x: 128, w: 76, h: 126, c: '#C9BFE0', sign: 'TIDES', neon: '#6B4E9E', trim: '#F7F4FB' }
    ];
    hotels.forEach(function (h, i) {
      hotel(g, K, h, i);
    });

    // 海滨步道栏杆与灯柱，交代海洋大道临海一侧
    K.railing(g, { w: 356, h: 9, y: 0, z: 58, color: '#D8CEBC', rail: '#E8E0D2', posts: 15, postW: 1.8 });
    [-186, -148, -110, -34, 54, 96, 162].forEach(function (x) {
      K.cyl(g, { r: 1.4, h: 22, x: x, y: 11, z: 66, color: '#8F8A7E', seg: 6 });
      K.sphere(g, { r: 3.2, x: x, y: 24, z: 66, color: '#F4DFAA', emissive: '#F4DFAA', emissiveIntensity: 0.5, seg: 8, seg2: 6 });
    });
    // 步道花池与长椅
    [-140, -54, 74, 152].forEach(function (x, i) {
      K.box(g, { w: 26 + (i % 2) * 6, h: 5, d: 12, x: x, y: 2.5, z: 52, color: '#C9C0AF' });
      K.box(g, { w: 22 + (i % 2) * 6, h: 5, d: 9, x: x, y: 7, z: 52, color: '#6F8B5C' });
      K.box(g, { w: 18, h: 2.4, d: 5, x: x, y: 4.4, z: 44, color: '#B08A63' });
      K.box(g, { w: 18, h: 5, d: 1.6, x: x, y: 6.8, z: 42, color: '#B08A63' });
    });

    // 棕榈树
    [[-196, 40], [-116, 48], [-16, 44], [72, 50], [176, 42], [-60, 18], [110, 20]].forEach(function (t, i) {
      palm(g, K, t[0], t[1], 72 + (i % 3) * 12);
    });
    return g;
  };

  function hotel(g, K, h, i) {
    const d = 42;
    const base = 8;             // 台基高度，立面整体抬高
    const top = base + h.h;
    // 台基与入口台阶
    K.box(g, { w: h.w + 10, h: base, d: d + 12, x: h.x, y: base / 2, color: h.trim });
    K.box(g, { w: h.w + 4, h: 3, d: d + 6, x: h.x, y: base - 1.5, color: '#EDE4D5' });
    for (let s = 0; s < 4; s++) {
      K.box(g, { w: h.w * 0.46 - s * 4, h: 3, d: 6, x: h.x, y: 1.5 + s * 1.5, z: d / 2 + 12 + s * 5, color: '#E4DCCB' });
    }
    K.facade(g, { w: h.w, h: h.h, d: d, x: h.x, y: base + h.h / 2, z: 0, color: h.c, glass: '#6E9FA8', cols: 5, rows: 4, top: h.trim, seed: i + 21 });

    // 阶梯女儿墙
    K.box(g, { w: h.w * 0.78, h: 10, d: d + 2, x: h.x, y: top + 5, color: h.trim });
    K.box(g, { w: h.w * 0.46, h: 11, d: d * 0.7, x: h.x, y: top + 15, color: h.c });
    K.box(g, { w: h.w * 0.22, h: 13, d: d * 0.42, x: h.x, y: top + 26, color: h.trim });
    // 女儿墙压顶与屋顶旗杆
    K.box(g, { w: h.w * 0.74, h: 2, d: 2, x: h.x, y: top + 17, z: d / 2 + 1, color: h.trim });
    K.box(g, { w: h.w * 0.74, h: 2, d: 2, x: h.x, y: top + 12, z: d / 2 + 1, color: h.trim });
    K.cyl(g, { r: 0.9, h: 18, x: h.x, y: top + 39, z: 0, color: '#B7B0A2', seg: 5 });
    K.box(g, { w: 12, h: 5, d: 1, x: h.x + 6, y: top + 45, z: 0, color: h.neon });

    // 中央竖板与霓虹招牌
    K.box(g, { w: h.w * 0.3, h: h.h * 0.72, d: 3, x: h.x, y: base + h.h * 0.55, z: d / 2 + 2, color: h.trim });
    K.box(g, { w: h.w * 0.82, h: 20, d: 2, x: h.x, y: top * 0.9, z: d / 2 + 4, color: '#FBF7EF' });
    K.textPlane(g, { text: h.sign, x: h.x, y: top * 0.9, z: d / 2 + 5.5, w: h.w * 0.76, h: 15, fontSize: 52, color: h.neon, weight: '800' });
    // 顶部霓虹字牌
    K.box(g, { w: h.w * 0.5, h: 9, d: 2, x: h.x, y: top + 20, z: d / 2 - 6, color: '#FBF7EF' });
    K.textPlane(g, { text: h.sign.slice(0, 4), x: h.x, y: top + 20, z: d / 2 - 4.8, w: h.w * 0.44, h: 8, fontSize: 40, color: h.neon, weight: '800' });

    // 三道横向遮阳眉檐（Art Deco eyebrow）
    for (let r = 0; r < 3; r++) {
      K.box(g, { w: h.w + 6, h: 2.6, d: 9, x: h.x, y: base + h.h * (0.32 + r * 0.2), z: d / 2 + 4, color: h.trim });
      K.box(g, { w: h.w + 2, h: 1.2, d: 2, x: h.x, y: base + h.h * (0.32 + r * 0.2) - 3, z: d / 2 + 2.6, color: '#EDE4D5' });
    }
    // 底层遮阳篷、门与雨棚支柱
    K.box(g, { w: h.w * 0.9, h: 4, d: 17, x: h.x, y: base + 14, z: d / 2 + 8, rx: -0.18, color: h.neon });
    K.box(g, { w: h.w * 0.22, h: 24, d: 2, x: h.x, y: base + 8, z: d / 2 + 2.5, color: '#3E3B36' });
    [-1, 1].forEach(function (s) {
      K.cyl(g, { r: 1.1, h: base + 10, x: h.x + s * h.w * 0.32, y: (base + 10) / 2, z: d / 2 + 14, color: '#CFC6B6', seg: 5 });
    });
    // 舷窗
    [-1, 1].forEach(function (s) {
      K.cyl(g, { r: 5, h: 2, x: h.x + s * h.w * 0.36, y: base + h.h * 0.62, z: d / 2 + 2, rx: Math.PI / 2, color: '#BFE0E2', seg: 14 });
      K.torus(g, { R: 5, r: 0.8, x: h.x + s * h.w * 0.36, y: base + h.h * 0.62, z: d / 2 + 3.2, color: h.trim, seg2: 14 });
    });
    // 入口两侧花池
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 10, h: 7, d: 10, x: h.x + s * (h.w * 0.27), y: 3.5, z: d / 2 + 16, color: h.trim });
      K.sphere(g, { r: 5, x: h.x + s * (h.w * 0.27), y: 10, z: d / 2 + 16, color: '#6F8B5C', seg: 8, seg2: 6 });
    });
  }

  function palm(g, K, x, z, h) {
    K.cyl(g, { r: 3.2, h: h, x: x, y: h / 2, z: z, color: '#8A7352', seg: 6, rz: 0.04 });
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      K.box(g, { w: 34, h: 2.4, d: 8, x: x + Math.cos(a) * 15, y: h - 3 - (i % 2) * 3, z: z + Math.sin(a) * 15, ry: -a, rz: 0.32, color: i % 2 ? '#5F7C4E' : '#557247' });
    }
    K.sphere(g, { r: 4, x: x, y: h - 1, z: z, color: '#6E8B58', seg: 8, seg2: 6 });
    K.sphere(g, { r: 2.6, x: x + 3, y: h - 6, z: z + 2, color: '#7D6A45', seg: 6, seg2: 5 });
  }
})();
