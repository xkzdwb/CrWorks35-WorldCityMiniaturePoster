/* 悉尼歌剧院 — 悉尼。参考：https://en.wikipedia.org/wiki/Sydney_Opera_House , https://www.sydneyoperahouse.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.sydneyOpera = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const white = '#F3EFE3';
    const shade = '#DCE3DD';
    const glass = '#33403F';

    // 基座平台与台阶
    K.box(g, { w: 330, h: 16, d: 186, y: 8, color: '#D8CCB2', rough: 0.9 });
    K.box(g, { w: 300, h: 18, d: 160, y: 25, color: '#E7DCC4', rough: 0.9 });
    K.box(g, { w: 336, h: 3, d: 192, y: 17.5, color: '#CFC3A8' });
    for (let i = 0; i < 6; i++) {
      K.box(g, { w: 168 - i * 12, h: 3, d: 12, y: 1.5 + i * 2.2, z: 98 + i * 7, color: '#DDD2BA' });
    }
    // 前庭铺装与矮墙
    K.box(g, { w: 300, h: 2, d: 60, y: 1, z: 122, color: '#D2C7AE' });
    [-1, 1].forEach(function (s) {
      K.box(g, { w: 60, h: 6, d: 4, x: s * 138, y: 3, z: 104, color: '#C8BCA2' });
    });

    // 两座大厅的深色玻璃体量
    K.box(g, { w: 132, h: 50, d: 76, x: -80, y: 60, z: 8, color: glass, rough: 0.35, metal: 0.25 });
    K.box(g, { w: 152, h: 58, d: 86, x: 86, y: 64, z: 2, color: glass, rough: 0.35, metal: 0.25 });
    // 玻璃竖挺与横档
    for (let i = 0; i < 8; i++) {
      K.box(g, { w: 2, h: 50, d: 1.5, x: -128 + i * 15, y: 60, z: 46.8, color: '#BFC9C2' });
    }
    for (let i = 0; i < 8; i++) {
      K.box(g, { w: 2, h: 58, d: 1.5, x: 30 + i * 16, y: 64, z: 45.8, color: '#BFC9C2' });
    }
    [-1, 1].forEach(function (s) {
      for (let i = 0; i < 3; i++) {
        K.box(g, { w: 2, h: 48, d: 1.4, x: -80 + s * 64, y: 60, z: 4 - 24 + i * 24, color: '#BFC9C2' });
        K.box(g, { w: 2, h: 54, d: 1.4, x: 86 + s * 74, y: 64, z: 2 - 27 + i * 27, color: '#BFC9C2' });
      }
    });
    K.box(g, { w: 130, h: 2, d: 1.6, y: 62, z: 46.9, color: '#BFC9C2' });
    K.box(g, { w: 150, h: 2, d: 1.6, y: 66, z: 45.9, color: '#BFC9C2' });

    // 白色帆片：两组壳体，最高的一片在每组外侧，尖端朝天
    const sails = [
      [-145, 84, 66, 128, 26], [-92, 84, 78, 176, 30], [-38, 84, 70, 122, 22],
      [18, 84, 74, 138, 18], [72, 84, 86, 200, 28], [132, 84, 78, 158, 16], [186, 84, 62, 112, 6]
    ];
    sails.forEach(function (s) {
      sail(g, K, s[0], s[1], s[2], s[3], s[4]);
      // 壳体下的石质基座
      K.box(g, { w: s[2] * 0.42, h: 8, d: 18, x: s[0], y: 36, z: s[4], color: '#CBBD9F' });
    });

    // 西侧小餐厅壳
    K.box(g, { w: 46, h: 26, d: 34, x: -186, y: 40, z: 20, color: '#C9B99C' });
    sail(g, K, -188, 56, 54, 46, 18);

    // 前庭栏杆、旗杆与灯柱
    K.railing(g, { w: 280, h: 7, y: 1, z: 138, color: '#CFC5AE', rail: '#DED4BD', posts: 18, postW: 1.3 });
    [-200, -70, 70, 200].forEach(function (x) {
      K.cyl(g, { r: 0.9, h: 30, x: x, y: 15, z: 116, color: '#B5AA92', seg: 5 });
      K.box(g, { w: 12, h: 6, d: 0.8, x: x + 6, y: 26, z: 116, color: '#4E7180' });
      K.sphere(g, { r: 1.4, x: x, y: 31, z: 116, color: '#C9A45D', metal: 0.5, rough: 0.4, seg: 6, seg2: 5 });
    });
    [[-168, 130], [-140, 144], [154, 132], [180, 118]].forEach(function (c, i) {
      K.tree(g, { kind: i % 2 ? 'round' : 'cone', x: c[0], y: 0, z: c[1], h: 22 + (i % 3) * 5, r: 7, color: '#60794F' });
    });
    [[-120, 128], [126, 126]].forEach(function (c) {
      K.cyl(g, { r: 1.2, h: 16, x: c[0], y: 8, z: c[1], color: '#9A9486', seg: 5 });
      K.sphere(g, { r: 2.6, x: c[0], y: 18, z: c[1], color: '#F2DCA8', emissive: '#F2DCA8', emissiveIntensity: 0.45, seg: 7, seg2: 5 });
    });

    return g;
  };

  function sail(g, K, x, y, w, h, z) {
    const pts = [];
    const n = 9;
    // 前缘缓慢起坡、近顶急收，后缘陡落，交成尖角
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      pts.push([-w / 2 + w * 0.72 * u, h * Math.pow(u, 1.9)]);
    }
    for (let i = 1; i <= n; i++) {
      const u = i / n;
      pts.push([w * 0.22 + w * 0.28 * u * (1 + u * 0.6), h * (1 - Math.pow(u, 0.55))]);
    }
    K.extrude(g, { pts: pts, depth: 12, x: x, y: y, z: z, color: '#F3EFE3', flat: false });
    // 层叠的第二片，制造壳体厚度
    K.extrude(g, { pts: pts, depth: 8, x: x + w * 0.03, y: y + 2, z: z - 16, color: '#DCE3DD', flat: false });
    // 前缘反光棱线
    const rib = [];
    for (let i = 0; i <= 6; i++) {
      const u = i / 6;
      rib.push([x - w / 2 + w * 0.72 * u, y + h * Math.pow(u, 1.9), z + 7]);
    }
    K.tube(g, { points: rib, r: 2.1, seg: 12, radial: 5, color: '#FFFFFF' });
    // 后缘与中央壳肋
    const rib2 = [];
    const rib3 = [];
    for (let i = 0; i <= 6; i++) {
      const u = i / 6;
      rib2.push([x + w * 0.22 + w * 0.28 * u * (1 + u * 0.6), y + h * (1 - Math.pow(u, 0.55)), z + 7]);
      rib3.push([x + w * 0.08 + w * 0.1 * u, y + h * Math.pow(u, 1.5), z + 8]);
    }
    K.tube(g, { points: rib2, r: 1.7, seg: 12, radial: 5, color: '#E7E9E2' });
    K.tube(g, { points: rib3, r: 1.5, seg: 12, radial: 5, color: '#F7F4EA' });
    // 壳顶脊冠
    K.box(g, { w: 4, h: 7, d: 10, x: x + w * 0.22, y: y + h - 2, z: z + 4, color: '#FFFFFF' });
  }
})();
