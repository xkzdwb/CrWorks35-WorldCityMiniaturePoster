/* 阿姆斯特丹运河屋 — 阿姆斯特丹。参考：https://en.wikipedia.org/wiki/Canals_of_Amsterdam , https://www.iamsterdam.com/ */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.canalHouses = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;

    // 运河两岸的窄面宽联排屋，沿轻微弧线排开
    const row = [
      { x: -178, h: 132, c: '#8C4A3C', g: 'step', gh: 30 },
      { x: -134, h: 120, c: '#C2A272', g: 'bell', gh: 26 },
      { x: -90, h: 152, c: '#A05A44', g: 'neck', gh: 34 },
      { x: -46, h: 128, c: '#7A4B3E', g: 'step', gh: 28 },
      { x: -2, h: 146, c: '#95513F', g: 'bell', gh: 32 },
      { x: 42, h: 118, c: '#6B4236', g: 'neck', gh: 24 },
      { x: 86, h: 156, c: '#D3BF96', g: 'step', gh: 36 },
      { x: 130, h: 136, c: '#A15C46', g: 'bell', gh: 30 },
      { x: 174, h: 124, c: '#74483B', g: 'neck', gh: 26 }
    ];
    row.forEach(function (h, i) {
      const z = -6 + Math.pow(h.x / 180, 2) * 18;
      const ry = -h.x * 0.0007;
      canalHouse(g, K, h.x, 42, h.h, h.c, h.g, h.gh, z, ry, i);
    });

    // 后排两栋高屋，撑起天际线
    [[-118, 168, '#6A4136'], [104, 176, '#7E493B']].forEach(function (b, i) {
      K.facade(g, { w: 44, h: b[1], d: 40, x: b[0], y: b[1] / 2, z: -86, color: b[2], glass: '#3E4A4C', cols: 3, rows: 6, seed: 40 + i });
      K.prism(g, { w: 46, h: 22, d: 42, x: b[0], y: b[1], z: -86, color: '#5A4A3C' });
      K.box(g, { w: 48, h: 3, d: 44, x: b[0], y: b[1] + 1, z: -86, color: '#E8DFCC' });
    });

    // 门前小树与街灯，压住画面的空白
    [[-160, 52], [-58, 56], [66, 54], [160, 50]].forEach(function (t) {
      K.tree(g, { kind: 'round', x: t[0], y: 0, z: t[1], h: 30, r: 8, color: '#6E7B58' });
      K.cyl(g, { r: 1.2, h: 34, x: t[0] + 16, y: 17, z: t[1] - 4, color: '#3A3833', seg: 5 });
      K.sphere(g, { r: 3.2, x: t[0] + 16, y: 36, z: t[1] - 4, color: '#E9D9A8', emissive: '#E9D9A8', emissiveIntensity: 0.4, seg: 8, seg2: 6 });
      K.cone(g, { r: 4.2, h: 4, x: t[0] + 16, y: 40, z: t[1] - 4, color: '#3A3833', seg: 8 });
    });

    // 运河系船桩
    [-190, -120, -50, 20, 90, 160].forEach(function (x) {
      K.cyl(g, { r: 2.4, h: 15, x: x, y: 7.5, z: 40, seg: 6, color: '#4B4237' });
      K.torus(g, { R: 2.6, r: 0.7, x: x, y: 13, z: 40, rx: Math.PI / 2, color: '#3A342C' });
    });
    return g;
  };

  function canalHouse(g, K, x, w, h, color, type, gh, z, ry, i) {
    // 石砌基座，让砖墙不直接落地
    K.box(g, { w: w + 2, h: 6, d: 46, x: x, y: 3, z: z, ry: ry, color: '#8A8274' });
    K.facade(g, { w: w, h: h, d: 44, x: x, y: h / 2, z: z, ry: ry, color: color, glass: '#3E4A4C', cols: 3, rows: 5, seed: i + 11 });
    // 白色窗框边梃，砖红立面才有荷兰式的明暗
    K.box(g, { w: 2.4, h: h * 0.9, d: 1.5, x: x - w / 2 + 2, y: h * 0.47, z: z + 22.6, ry: ry, color: '#E8DFCC' });
    K.box(g, { w: 2.4, h: h * 0.9, d: 1.5, x: x + w / 2 - 2, y: h * 0.47, z: z + 22.6, ry: ry, color: '#E8DFCC' });
    // 山墙与山墙檐口
    K.extrude(g, { pts: gablePts(w, gh, type), depth: 6, x: x, y: h, z: z + 21, ry: ry, color: color });
    K.box(g, { w: w + 2, h: 3, d: 8, x: x, y: h + 1.5, z: z + 21, ry: ry, color: '#EDE4D2' });
    // 山墙上的白色装饰横带
    K.box(g, { w: w * 0.46, h: 1.8, d: 1.4, x: x, y: h + gh * 0.3, z: z + 24.2, ry: ry, color: '#EDE4D2' });
    K.box(g, { w: w * 0.28, h: 1.8, d: 1.4, x: x, y: h + gh * 0.58, z: z + 24.2, ry: ry, color: '#EDE4D2' });
    // 山墙圆窗
    K.cyl(g, { r: gh * 0.13, h: 1.8, x: x, y: h + gh * 0.42, z: z + 24.2, rx: Math.PI / 2, ry: ry, seg: 12, color: '#EDE4D2' });
    K.cyl(g, { r: gh * 0.085, h: 2.2, x: x, y: h + gh * 0.42, z: z + 24.2, rx: Math.PI / 2, ry: ry, seg: 10, color: '#35403F' });
    // 主层大窗：窗框、窗台与竖棂
    const wy = h * 0.52;
    K.box(g, { w: 15, h: 22, d: 1.4, x: x, y: wy, z: z + 22.8, ry: ry, color: '#35403F' });
    K.box(g, { w: 19, h: 2.6, d: 2.4, x: x, y: wy + 12.2, z: z + 22.9, ry: ry, color: '#EDE4D2' });
    K.box(g, { w: 19, h: 2.2, d: 2.6, x: x, y: wy - 12.2, z: z + 22.9, ry: ry, color: '#EDE4D2' });
    K.box(g, { w: 2.4, h: 22, d: 2.2, x: x - 8.2, y: wy, z: z + 22.9, ry: ry, color: '#EDE4D2' });
    K.box(g, { w: 2.4, h: 22, d: 2.2, x: x + 8.2, y: wy, z: z + 22.9, ry: ry, color: '#EDE4D2' });
    K.box(g, { w: 2, h: 20, d: 2.4, x: x, y: wy, z: z + 22.9, ry: ry, color: '#EDE4D2' });
    // 底层门：门框与门扇
    K.box(g, { w: w * 0.24, h: h * 0.16, d: 2, x: x, y: h * 0.08, z: z + 23, ry: ry, color: '#2F2C28' });
    K.box(g, { w: w * 0.3, h: 2.4, d: 2.4, x: x, y: h * 0.16, z: z + 23.2, ry: ry, color: '#EDE4D2' });
    K.box(g, { w: 2.2, h: h * 0.16, d: 2.2, x: x - w * 0.14, y: h * 0.08, z: z + 23.2, ry: ry, color: '#EDE4D2' });
    K.box(g, { w: 2.2, h: h * 0.16, d: 2.2, x: x + w * 0.14, y: h * 0.08, z: z + 23.2, ry: ry, color: '#EDE4D2' });
    // 顶层吊货梁与挂钩
    K.box(g, { w: 3, h: 3, d: 18, x: x, y: h + gh - 8, z: z + 28, ry: ry, color: '#3A3530' });
    K.torus(g, { R: 3, r: 0.8, x: x, y: h + gh - 11, z: z + 36, rx: Math.PI / 2, color: '#3A3530' });
  }

  function gablePts(w, gh, type) {
    if (type === 'bell') {
      const pts = [[-w / 2, 0], [w / 2, 0]];
      const right = [];
      for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        right.push([w * (0.5 - 0.38 * Math.pow(u, 1.35)), gh * (0.14 + 0.74 * u)]);
      }
      pts.push.apply(pts, right);
      pts.push([-w * 0.12, gh * 0.88]);
      for (let i = 6; i >= 0; i--) {
        const u = i / 6;
        pts.push([-w * (0.5 - 0.38 * Math.pow(u, 1.35)), gh * (0.14 + 0.74 * u)]);
      }
      pts.push([-w / 2, gh * 0.14]);
      return pts;
    }
    if (type === 'neck') {
      return [[-w / 2, 0], [w / 2, 0], [w / 2, gh * 0.18], [w * 0.28, gh * 0.18], [w * 0.28, gh * 0.54], [w * 0.40, gh * 0.62], [w * 0.40, gh * 0.74], [w * 0.14, gh * 0.86], [0, gh], [-w * 0.14, gh * 0.86], [-w * 0.40, gh * 0.74], [-w * 0.40, gh * 0.62], [-w * 0.28, gh * 0.54], [-w * 0.28, gh * 0.18], [-w / 2, gh * 0.18]];
    }
    // step gable
    return [[-w / 2, 0], [w / 2, 0], [w / 2, gh * 0.22], [w * 0.32, gh * 0.22], [w * 0.32, gh * 0.45], [w * 0.17, gh * 0.45], [w * 0.17, gh * 0.68], [w * 0.06, gh * 0.68], [w * 0.06, gh * 0.86], [0, gh], [-w * 0.06, gh * 0.86], [-w * 0.06, gh * 0.68], [-w * 0.17, gh * 0.68], [-w * 0.17, gh * 0.45], [-w * 0.32, gh * 0.45], [-w * 0.32, gh * 0.22], [-w / 2, gh * 0.22]];
  }
})();
