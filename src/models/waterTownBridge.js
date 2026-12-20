/* 八字桥/绍兴水乡石拱桥 — Shaoxing。参考：https://wapbaike.baidu.com/item/%E5%85%AB%E5%AD%97%E6%A1%A5 ; https://wapbaike.baidu.com/item/%E4%BB%93%E6%A1%A5%E7%9B%B4%E8%A1%97 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.waterTownBridge = function (K, city) {
    const THREE = K.THREE;
    const g = new K.THREE.Group();
    const p = city.palette;
    const stone = p.body || '#D9D2C1';
    const stone2 = '#BDB5A3';
    const stoneDark = '#9C9484';
    const tile = '#3E4440', tile2 = '#2F3532';
    const white = '#E9E4D7', wood = '#6B4E3C';

    // 侧立面：随石阶起伏的桥墙，中央单孔
    const right = [[130, 12]];
    for (let i = 0; i < 6; i++) {
      const x = 130 - (i + 1) * 13.3;
      right.push([x, 12 + i * 8], [x, 12 + (i + 1) * 8]);
    }
    const pts = [[-130, 0], [130, 0]].concat(right);
    pts.push([50.2, 68], [-50.2, 68]);
    right.map(function (q) { return [-q[0], q[1]]; }).reverse().forEach(function (q) { pts.push(q); });
    K.extrude(g, { pts: pts, holes: [archHole(0, 96, 50)], depth: 46, color: stone });

    // 拱券石、拱眉、龙门石
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (i + 0.5) / 9;
      K.box(g, { w: 9, h: 8, d: 48, x: Math.cos(a) * 50, y: 8 + Math.sin(a) * 50, rz: -a + Math.PI / 2, color: stone2 });
    }
    K.box(g, { w: 11, h: 10, d: 49, x: 0, y: 60, color: '#cfc7b3' });
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (i + 0.5) / 7;
      K.box(g, { w: 7, h: 4, d: 50, x: Math.cos(a) * 56, y: 8 + Math.sin(a) * 56, rz: -a + Math.PI / 2, color: stoneDark });
    }
    // 桥洞两侧金刚墙与分水尖
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 10, h: 30, d: 48, x: s * 54, y: 15, color: stone2 });
      K.box(g, { w: 4, h: 34, d: 52, x: s * 61, y: 17, color: stoneDark });
    });
    // 石阶踏面勾缝
    for (let i = 0; i < 6; i++) {
      const y = 12 + i * 8;
      [-1, 1].forEach(function (s) {
        K.box(g, { w: 13, h: 1.2, d: 44, x: s * (130 - (i + 0.5) * 13.3 - 6.6), y: y, color: stoneDark });
      });
    }
    // 桥栏：望柱、栏板、压顶（随坡度）
    [-1, 1].forEach(function (s) {
      [-1, 1].forEach(function (d) {
        const outerX = d * 128, innerX = d * 50;
        for (let i = 0; i < 5; i++) {
          const x1 = outerX + (innerX - outerX) * i / 5;
          const y1 = 22 + i * 11;
          K.box(g, { w: 15, h: 10, d: 5, x: x1, y: y1, z: s * 23, color: stone2 });
          K.box(g, { w: 4.5, h: 17, d: 4.5, x: x1 + (innerX - outerX) / 10, y: y1 + 6, z: s * 23, color: stoneDark });
          K.box(g, { w: 6, h: 3, d: 6, x: x1 + (innerX - outerX) / 10, y: y1 + 16, z: s * 23, color: stone2 });
        }
        K.beam(g, { a: [outerX, 33, s * 23], b: [innerX, 77, s * 23], r: 2.6, color: stoneDark, seg: 4 });
      });
      K.beam(g, { a: [-50, 78, s * 23], b: [50, 78, s * 23], r: 3, color: stoneDark, seg: 4 });
      [-24, 0, 24].forEach(function (x) { K.box(g, { w: 5.5, h: 18, d: 5.5, x, y: 84, z: s * 23, color: stone2 }); });
    });

    // 两岸河埠石阶与缆桩
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 4; i++) {
        K.box(g, { w: 28 - i * 3, h: 5, d: 12, x: s * 132, y: 3 + i * 5, z: -38, color: stone2 });
        K.box(g, { w: 22 - i * 3, h: 5, d: 10, x: s * 132, y: 3 + i * 5, z: 62, color: stone2 });
      }
      [38, 72].forEach(function (z) {
        K.cyl(g, { r: 3.4, h: 18, x: s * 140, y: 9, z, color: stoneDark, seg: 8 });
        K.sphere(g, { r: 4, x: s * 140, y: 19, z, color: stone2, seg: 8, seg2: 6 });
      });
    });

    // 临河民居：白墙、黑瓦、马头墙、木窗
    house(g, K, -136, -72, 150, white, tile, tile2, wood);
    house(g, K, 136, -78, 172, white, tile, tile2, wood);
    house(g, K, -142, 106, 118, white, tile, tile2, wood);
    // 柳树
    [[-118, -118], [118, -122]].forEach(function (t) {
      K.cyl(g, { r: 4, h: 52, x: t[0], y: 26, z: t[1], color: '#5B4634', seg: 7 });
      K.sphere(g, { r: 22, x: t[0], y: 64, z: t[1], sy: 0.7, color: '#6E8257', seg: 9, seg2: 6 });
      for (let i = 0; i < 5; i++) K.beam(g, { a: [t[0] + (i - 2) * 7, 62, t[1]], b: [t[0] + (i - 2) * 10, 34, t[1] + (i % 2 ? 4 : -3)], r: 1.1, color: '#778B60', seg: 4 });
    });
    // 桥头灯笼
    [-1, 1].forEach(function (s) {
      K.cyl(g, { r: 1.8, h: 30, x: s * 120, y: 34, z: 36, color: wood, seg: 6 });
      K.box(g, { w: 8, h: 10, d: 8, x: s * 120, y: 50, z: 36, color: '#B2483C' });
      K.pyramid(g, { w: 11, h: 3, x: s * 120, y: 56, z: 36, color: tile2 });
    });

    // 乌篷船
    const bx = 96, bz = 80;
    K.box(g, { w: 88, h: 9, d: 24, x: bx, y: 5, z: bz, color: '#4A3A2E' });
    K.cyl(g, { rt: 0, rb: 5.5, h: 20, x: bx + 51, y: 6, z: bz, rz: -Math.PI / 2, seg: 8, color: '#4A3A2E' });
    K.cyl(g, { rt: 0, rb: 5.5, h: 20, x: bx - 51, y: 6, z: bz, rz: Math.PI / 2, seg: 8, color: '#4A3A2E' });
    K.cyl(g, { r: 12, h: 42, x: bx - 2, y: 16, z: bz, rz: Math.PI / 2, seg: 12, color: '#232323' });
    K.box(g, { w: 44, h: 3, d: 22, x: bx - 2, y: 9, z: bz, color: '#3A3028' });
    K.cyl(g, { rt: 2, rb: 3.4, h: 14, x: bx + 22, y: 16, z: bz + 2, seg: 6, color: '#6B5A44' });
    K.sphere(g, { r: 2.8, x: bx + 22, y: 25, z: bz + 2, seg: 8, seg2: 6, color: '#C8B08A' });
    K.cone(g, { r: 5, h: 4, x: bx + 22, y: 28.5, z: bz + 2, seg: 8, color: '#2A2622' });
    K.beam(g, { a: [bx + 20, 18, bz], b: [bx - 8, 24, bz + 26], r: 0.9, color: '#6B5A44', seg: 4 });

    return g;
  };

  function house(g, K, x, z, h, white, tile, tile2, wood) {
    const w = 82, d = 58, bh = h - 34;
    K.box(g, { w, h: bh, d, x, y: bh / 2, z, color: white });
    K.box(g, { w: w + 10, h: 6, d: d + 10, x, y: bh + 3, z, color: '#d8d0be' });
    // 瓦顶与瓦垄
    K.prism(g, { w: w + 18, h: 30, d: d + 18, x, y: bh + 6, color: tile });
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: w + 12, h: 2, d: 2.6, x, y: bh + 12 + i * 4, z: -d / 2 - 6 + i * (d + 12) / 5, color: tile2 });
    }
    // 马头墙
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 8, h: bh + 26, d: d + 12, x: x + s * (w / 2 + 5), y: (bh + 26) / 2, z, color: '#DED6C4' });
      K.box(g, { w: 12, h: 5, d: d + 16, x: x + s * (w / 2 + 5), y: bh + 26, z, color: tile2 });
      K.box(g, { w: 12, h: 4, d: d + 16, x: x + s * (w / 2 + 5), y: bh + 14, z, color: tile2 });
    });
    // 门窗棂格
    K.box(g, { w: 22, h: 34, d: 1.6, x, y: 17, z: z + d / 2 + 0.8, color: wood });
    for (let i = 0; i < 3; i++) K.box(g, { w: 1.2, h: 30, d: 2, x: x - 6 + i * 6, y: 17, z: z + d / 2 + 1.5, color: '#c9b59a' });
    for (let i = 0; i < 2; i++) K.box(g, { w: 20, h: 1.2, d: 2, x, y: 8 + i * 12, z: z + d / 2 + 1.5, color: '#c9b59a' });
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 16, h: 18, d: 1.4, x: x + s * 26, y: bh - 22, z: z + d / 2 + 0.8, color: '#4B3A2C' });
      for (let i = 0; i < 2; i++) K.box(g, { w: 1, h: 16, d: 1.8, x: x + s * 26 - 4 + i * 8, y: bh - 22, z: z + d / 2 + 1.4, color: '#c9b59a' });
    });
    // 檐下木撑
    for (let i = 0; i < 5; i++) K.box(g, { w: 3, h: 9, d: 5, x: x - w / 2 + 8 + i * (w - 16) / 4, y: bh + 2, z: z + d / 2 + 4, color: wood });
  }

  function archHole(cx, w, h) {
    const r = w / 2, pts = [[cx - w / 2, 0], [cx + w / 2, 0], [cx + w / 2, h - r]];
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI;
      pts.push([cx + Math.cos(a) * r, h - r + Math.sin(a) * r]);
    }
    return pts;
  }
})();
