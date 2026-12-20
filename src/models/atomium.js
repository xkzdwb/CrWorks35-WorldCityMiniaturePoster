/* 原子球塔 — 布鲁塞尔。参考：https://en.wikipedia.org/wiki/Atomium https://www.atomium.be/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.atomium = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const silver = '#cfd3d4';
    const silver2 = '#b9bec0';
    const dark = '#3d4448';

    const CX = 0, CY = 175, CZ = 0, A = 95, R = 24;
    // 立方体 8 个角球 + 中心球
    const corners = [];
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sy) {
        [-1, 1].forEach(function (sz) {
          const x = sx * A, y = CY + sy * A, z = sz * A;
          corners.push([x, y, z]);
          K.sphere(g, { r: R, x: x, y: y, z: z, color: silver, metal: 0.78, rough: 0.22, seg: 24, seg2: 16 });
          // 球体赤道环缝
          K.torus(g, { R: R + 0.2, r: 0.9, x: x, y: y, z: z, rx: Math.PI / 2, seg: 5, seg2: 28, color: silver2, metal: 0.7, rough: 0.3 });
          // 每球两扇外侧面舷窗
          K.cyl(g, { r: 5.2, h: 1.8, x: x + sx * (R - 0.5), y: y, z: z, rz: Math.PI / 2, seg: 14, color: dark, metal: 0.3, rough: 0.4 });
          K.cyl(g, { r: 5.2, h: 1.8, x: x, y: y, z: z + sz * (R - 0.5), rx: Math.PI / 2, seg: 14, color: dark, metal: 0.3, rough: 0.4 });
        });
      });
    });
    K.sphere(g, { r: R + 2, y: CY, color: silver, metal: 0.78, rough: 0.22, seg: 24, seg2: 16 });

    // 立方体 12 条棱的连管
    [-1, 1].forEach(function (sy) {
      [-1, 1].forEach(function (sz) { K.beam(g, { a: [-A, CY + sy * A, sz * A], b: [A, CY + sy * A, sz * A], r: 4.5, color: silver, metal: 0.6, rough: 0.3, seg: 10 }); });
      [-1, 1].forEach(function (sx) { K.beam(g, { a: [sx * A, CY + sy * A, -A], b: [sx * A, CY + sy * A, A], r: 4.5, color: silver, metal: 0.6, rough: 0.3, seg: 10 }); });
    });
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) { K.beam(g, { a: [sx * A, CY - A, sz * A], b: [sx * A, CY + A, sz * A], r: 4.5, color: silver, metal: 0.6, rough: 0.3, seg: 10 }); });
    });

    // 中心到 8 个角球的斜管，构成体心立方
    corners.forEach(function (c) {
      const mid = [c[0] * 0.5, CY + (c[1] - CY) * 0.5, c[2] * 0.5];
      K.beam(g, { a: [0, CY, 0], b: c, r: 3.2, color: silver, metal: 0.6, rough: 0.3, seg: 8 });
      K.sphere(g, { r: 6.5, x: mid[0], y: mid[1], z: mid[2], color: '#b9bec0', metal: 0.6, rough: 0.3, seg: 10, seg2: 8 });
    });

    // ---- 基座广场：圆形铺装、台阶、环列矮柱
    K.cyl(g, { r: 138, h: 6, y: 3, seg: 32, color: '#9EA3A4', rough: 0.85 });
    K.cyl(g, { r: 118, h: 8, y: 10, seg: 32, color: '#C8CBCD', rough: 0.8 });
    K.torus(g, { R: 132, r: 1.6, y: 7, rx: Math.PI / 2, seg: 5, seg2: 48, color: '#7F8486' });
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      K.box(g, { w: 2.4, h: 0.8, d: 72, x: Math.cos(a) * 78, y: 14.4, z: Math.sin(a) * 78, ry: -a, color: '#B4B8BA' });
    }
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      const x = Math.cos(a) * 128, z = Math.sin(a) * 128;
      K.cyl(g, { r: 2.4, h: 12, x: x, y: 12, z: z, seg: 6, color: '#6E7476' });
      K.sphere(g, { r: 3.4, x: x, y: 19, z: z, seg: 8, seg2: 6, color: '#E8E2CF', emissive: '#E8E2CF', emissiveIntensity: 0.25 });
    }

    // 底部四球落地支撑（原塔亦有细支柱）
    [-1, 1].forEach(function (sx) {
      [-1, 1].forEach(function (sz) {
        const h = CY - A - R + 2;
        K.box(g, { w: 18, h: 4, d: 18, x: sx * A, y: 16, z: sz * A, color: '#8F9496' });
        K.cyl(g, { r: 3, h: h, x: sx * A, y: (h + 16) / 2, z: sz * A, color: '#aeb3b5', metal: 0.4, rough: 0.5, seg: 8 });
        K.beam(g, { a: [sx * A, 18, sz * A], b: [sx * (A - 26), 54, sz * (A - 26)], r: 1.8, color: silver2, seg: 6 });
      });
    });
    // 中央观光竖井
    K.cyl(g, { r: 7, h: CY - 20, y: 20 + (CY - 20) / 2, seg: 16, color: '#AEB3B5', metal: 0.5, rough: 0.4 });
    for (let i = 0; i < 4; i++) {
      K.torus(g, { R: 7.3, r: 0.8, y: 40 + i * 34, rx: Math.PI / 2, seg: 5, seg2: 20, color: '#8F9496' });
    }

    // 中心球观景环廊
    K.torus(g, { R: 17, r: 1.4, y: CY, rx: Math.PI / 2, seg: 6, seg2: 32, color: '#8F9496' });
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      K.box(g, { w: 1.4, h: 10, d: 1.4, x: Math.cos(a) * 17, y: CY + 5, z: Math.sin(a) * 17, color: silver2 });
    }
    K.torus(g, { R: 17, r: 1, y: CY + 10, rx: Math.PI / 2, seg: 5, seg2: 32, color: silver2 });

    // 顶部信号灯与天线
    K.cyl(g, { r: 2, h: 8, y: CY + A + R + 4, seg: 10, color: dark });
    K.sphere(g, { r: 3.4, y: CY + A + R + 10, seg: 10, seg2: 8, color: '#E8E2CF', emissive: '#E8E2CF', emissiveIntensity: 0.5 });
    K.cyl(g, { r: 0.8, h: 14, y: CY + A + R + 19, seg: 6, color: silver2 });
    return g;
  };
})();
