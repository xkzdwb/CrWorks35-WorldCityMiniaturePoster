/* 圣瓦西里大教堂 — 莫斯科。参考：https://en.wikipedia.org/wiki/Saint_Basil%27s_Cathedral ，https://en.shm.ru/museum/hvb/
 * 俄罗斯东正教：九座独立礼拜堂环绕中央帐篷顶主塔，彩色洋葱穹顶。 */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.stBasil = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const brick = '#9c4f43';
    const trim = p.body || '#D8C4A0';
    const domes = ['#B34A3C', '#3E7A5E', '#3F6E9C', '#C9A227', '#E7DDC6', '#C56A37', '#4E8C86', '#8A5A86'];

    // 八角基座平台与正面台阶
    K.cyl(g, { r: 102, h: 5, y: 2.5, seg: 8, color: '#8e463c' });
    K.cyl(g, { r: 95, h: 4, y: 6.5, seg: 8, color: '#a5574a' });
    K.stairs(g, { steps: 5, w: 40, rise: 1.7, run: 3, z: 104, color: '#b86a54' });

    // 中央帐篷顶主塔
    K.cyl(g, { r: 30, h: 92, y: 46, seg: 8, color: brick });
    K.cyl(g, { r: 32, h: 6, y: 94, seg: 8, color: trim });
    // 主塔帐篷顶（带棱线与装饰环）
    K.cone(g, { r: 33, h: 92, y: 140, seg: 8, color: '#7d3f36' });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.beam(g, { a: [Math.cos(a) * 32, 99, Math.sin(a) * 32], b: [Math.cos(a) * 3, 184, Math.sin(a) * 3], r: 1.4, color: '#6d352e', seg: 4 });
    }
    [118, 146, 172].forEach(function (y, i) {
      K.cyl(g, { r: 26 - i * 7, h: 2.2, y: y, seg: 8, color: i % 2 ? '#c9a227' : '#e0d3b8' });
    });
    K.cyl(g, { r: 9, h: 5, y: 186, seg: 8, color: trim });
    K.onion(g, { r: 10, h: 22, y: 188.5, seg: 12, color: '#C9A227' });
    K.cross(g, { s: 5, y: 209.5, color: '#d8c9a6' });

    // 八座环绕礼拜堂（基座、彩带、拱龛）
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const x = Math.cos(a) * 74, z = Math.sin(a) * 74;
      const bodyH = 48 + (i % 3) * 8;
      const drumH = 20 + (i % 2) * 8;
      // 礼拜堂基座
      K.cyl(g, { r: 24, h: 10, x: x, y: 5, z: z, seg: 8, color: '#8e463c' });
      K.cyl(g, { r: 21, h: bodyH, x: x, y: bodyH / 2, z: z, seg: 8, color: brick });
      // 礼拜堂山墙拱龛（朝外与朝内）
      [0, Math.PI].forEach(function (off) {
        K.arch(g, { w: 8, h: 17, depth: 1.4, x: x + Math.cos(a + off) * 19.5, y: 8, z: z + Math.sin(a + off) * 19.5, ry: -(a + off), color: '#5c3a32' });
      });
      K.cyl(g, { r: 23, h: 5, x: x, y: bodyH, z: z, seg: 8, color: trim });
      K.cyl(g, { r: 15, h: drumH, x: x, y: bodyH + drumH / 2 + 5, z: z, seg: 8, color: trim });
      // 鼓座小拱窗
      for (let j = 0; j < 4; j++) {
        const b = j * Math.PI / 2;
        K.arch(g, { w: 4, h: 10, depth: 1.1, x: x + Math.cos(b) * 15, y: bodyH + 8, z: z + Math.sin(b) * 15, ry: -b, color: '#5c3a32' });
      }
      const oy = bodyH + drumH + 5;
      const oh = 40 + (i % 2) * 8;
      K.onion(g, { r: 23, h: oh, x: x, y: oy, z: z, seg: 14, color: domes[i] });
      // 洋葱顶彩带（两层）
      [0.28, 0.58].forEach(function (f, k) {
        K.cyl(g, { r: 23 * (1 - f * 0.55), h: 2.2, x: x, y: oy + oh * f, z: z, seg: 14, color: k ? '#e0d3b8' : '#c9a227' });
      });
      K.cyl(g, { r: 17, h: 2.6, x: x, y: oy + 15, z: z, seg: 14, color: '#f0e7d2' });
      K.cyl(g, { r: 10, h: 2.4, x: x, y: oy + 27, z: z, seg: 14, color: '#d9c48a' });
      K.cross(g, { s: 4, x: x, y: oy + oh + 0.5, z: z, color: '#d8c9a6' });
      // 连接中央的拱廊
      K.box(g, { w: 26, h: 24, d: 14, x: Math.cos(a) * 46, y: 12, z: Math.sin(a) * 46, ry: -a, color: '#8e463c' });
    }

    // 外圈连廊拱门与角部小尖塔
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      K.arch(g, { w: 18, h: 24, depth: 2, x: Math.cos(a) * 96, y: 4, z: Math.sin(a) * 96, ry: Math.PI / 2 - a, color: '#5c3a32' });
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      K.cyl(g, { r: 3, h: 16, x: Math.cos(a) * 92, y: 12, z: Math.sin(a) * 92, seg: 6, color: '#b86a54' });
      K.cone(g, { r: 4.2, h: 14, x: Math.cos(a) * 92, y: 27, z: Math.sin(a) * 92, seg: 6, color: '#7d3f36' });
    }
    return g;
  };
})();
