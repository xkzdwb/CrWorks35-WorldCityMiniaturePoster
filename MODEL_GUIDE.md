# 模型文件制作规范（2.0 子 Agent 共用）

项目：`P:/工程/DeepseekHarness/创作/35-世界城市微缩海报/2.0`
目标：在 1.0 基础上把全部地标模型细化一档，仍是「上半城市天光 / 下半 3D 微缩地标 / 无底座 / 白底」城市海报。你只负责分配给你的地标模型文件。

## 先读这三个文件

1. `2.0/src/kit.js` —— 全部建模辅助函数。2.0 新增 `railing`、`stairs`、`columns`、`cornice`、`windowFrames`，优先用它们补细节；不要新增依赖、不要纹理贴图文件、不要外部网络资源。
2. `2.0/src/models/pagoda.js` 和 `eiffel.js` —— 1.0 参考写法。看懂结构后在你的文件里加更多层次，不要照抄成一样。
3. `2.0/src/cities.js` —— 城市数据。查你负责的城市的 `palette`、`model.opts`、`details`。

查单个城市数据：

```bash
cd "P:/工程/DeepseekHarness/创作/35-世界城市微缩海报"
PYTHONIOENCODING=utf-8 python - <<'PY'
import json
s=open('2.0/src/cities.js',encoding='utf-8').read(); a=json.loads(s[s.index('['):s.rindex(']')+1])
for c in a:
    if c['model']['type']=='eiffel': print(json.dumps(c,ensure_ascii=False,indent=2))
PY
```

## 文件格式

每个 type 一个文件：`2.0/src/models/<type>.js`，文件名必须等于 `city.model.type`（例如 `eiffel.js`）。不要改 `2.0/src/cities.js`、`2.0/src/kit.js`、`2.0/src/app.js`、`2.0/src/poster.js`、`2.0/index.html` 或别人的模型文件；更不要碰 `1.0/`。

```js
/* <中文名> — <城市>。参考：<1-2 个真实资料 URL> */
(function () {
  const M = window.MODEL_LIB = window.MODEL_LIB || {};
  M.eiffel = function (K, city) {
    const THREE = K.THREE;
    const g = new THREE.Group();
    const p = city.palette;
    const opts = city.model.opts || {};
    // y=0 是地面；从下往上搭
    return g;
  };
})();
```

## 硬性约定

- 模型中心在 `x=0,z=0`，底面在 `y=0`，**不要自己做底座/圆盘/地面/水景**；海报下半部分是纯白，模型下面只有程序生成的柔和阴影。
- 高度：地标主体通常 260–430 单位；塔类可到 450，低矮建筑 160–260。宽度（含两侧）一般不超过 320；大桥类可到 500。
- 朝向：正面朝 +z（观众方向），细节优先给正面和侧面；背面也要成立，因为详情页可以拖拽旋转。
- 材质：用 `city.palette` 的 `body/roof/accent/glass/dark/light` 等字段做主色，`K.mat(color, {rough, metal, flat})`；金属塔用 `metal: 0.5–0.8, rough: 0.25–0.4`，石材用 `rough: 0.85–0.95`。
- 网格预算：每个模型约 110–300 个 mesh（2.0 的细化目标；1.0 中位数约 69）。窗户可成组用 `K.windowFrames`/`K.facade`/`K.windows`，但不要超过 350 个 mesh。64 张海报要在一台电脑上渲染，控制台不能报错。
- 细化方向（至少做到 4 项）：檐口/腰线/基座分层、窗框与窗棂、柱廊/壁柱、栏杆/台阶、屋脊/瓦缝/尖饰、拱券/扶壁、周边小体量（树、灯、矮墙、码头）；保持主体轮廓可辨，不要用碎小体量把轮廓糊掉。
- 缩略图只有 543×724，轮廓和明暗比小字更重要；先保证塔身/屋顶/拱门等大形正确，再加 4–6 个标志性细节（尖顶、钟面、圆顶、拱券、旗帜、灯光）。
- 禁止：`document`/`window` 以外依赖、`fetch`、图片、base64、`THREE.TextureLoader`、`OrbitControls`。用 `K.textPlane` 做招牌文字。
- 写注释只写「为什么」和参考 URL；不要长篇解释。

## 自检（必须跑）

用你的 type 列表单独构建一个测试页，不覆盖主 index.html：

```bash
cd "P:/工程/DeepseekHarness/创作/35-世界城市微缩海报"
python tools/build.py --version 2.0 --models <你的type逗号列表> --out 2.0/preview/tmp/<组名>.html
python tools/capture.py --file 2.0/preview/tmp/<组名>.html --mode detail --slug <抽2-3个城市slug> --out 2.0/preview/tmp/<组名>-<slug>.png --width 1200 --height 900
python tools/model_report.py --version 2.0 --file 2.0/preview/tmp/<组名>.html
```

看截图确认：模型没有悬空/穿地、没有全黑或全白、比例不怪异、主色对、能认出地标。如果城市没有对应模型，`--mode detail` 会回退到别的模型——测试页只包含你的模型时，抽的城市必须属于你。也可以 `--mode one --slugs a,b,c --out-dir 2.0/preview/tmp/<组名>` 批量出纯海报。`model_report.py` 必须显示每个 type 的 `meshes` 达到 110–300、`minY` 接近 0。

**不要修改 `2.0/index.html` 的最终版本；只生成 `2.0/preview/tmp/` 下的测试文件。** 完成后报告：写了哪些文件、参考了哪些 URL、测试了哪些城市、截图路径、mesh 统计、还缺什么。
