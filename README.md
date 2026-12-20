# 世界城市微缩海报 2.0

64 座城市，64 张 1086 × 1448 的微缩海报。上半张是程序化生成的城市天光，下半张是 Three.js 拼装的低多边形地标模型。2.0 版把 61 个地标模型全部细化了一档，1.0 原样保留在 `../1.0/`。

![八城预览](preview/cover.jpg)

## 打开

双击 `2.0/index.html`，不需要服务器，也不需要联网。

- 顶部按地区筛选：中国 18、亚洲 8、欧洲 25、北美洲 8、南美洲 1、非洲 2、大洋洲 2。
- 点任意海报进入详情；用左右按钮或 ← / → 切换城市，拖动模型旋转，双击复位，Esc 关闭。
- 详情页的「导出 PNG」按 1086 × 1448 输出单张海报。

## 成品

- `posters/`：64 张 JPG，全部 1086 × 1448，合计约 7.6 MB。
- `preview/cover.jpg`：八城拼版预览。
- `index.html`：离线单文件网页（约 1140 KB，Three.js 已内联）。
- 61 个模型类型的 mesh 数在 112–299 之间，高度 161.5–450.1，最大宽度 452；除青岛栈桥的桩基入水外，底面基本贴地。

城市清单：

- 中国（18）：宁波、杭州、上海、北京、广州、深圳、济南、苏州、青岛、南京、哈尔滨、绍兴、南昌、重庆、成都、大理、香港、澳门
- 亚洲（8）：东京、首尔、新加坡、迪拜、吉隆坡、孟买、大阪、曼谷
- 欧洲（25）：伦敦、巴黎、柏林、莫斯科、圣彼得堡、威尼斯、梵蒂冈、米兰、爱丁堡、阿姆斯特丹、巴塞罗那、布鲁塞尔、哥本哈根、都柏林、法兰克福、日内瓦、伊斯坦布尔、里斯本、马德里、慕尼黑、布拉格、罗马、维也纳、华沙、苏黎世
- 北美洲（8）：纽约、旧金山、芝加哥、洛杉矶、墨西哥城、迈阿密、多伦多、西雅图
- 南美洲（1）：圣保罗
- 非洲（2）：内罗毕、开普敦
- 大洋洲（2）：墨尔本、悉尼

## 项目结构

```
2.0/
  index.html          构建后的离线页面
  posters/            64 张成品海报
  preview/cover.jpg   README 预览图
  src/
    index.html        页面模板与样式
    app.js            画廊、详情、旋转与导出
    kit.js            Three.js 几何体、材质与建筑细节工具
    poster.js         Canvas 2D 海报排版与背景
    cities.js         城市数据（由 tools/make_cities.py 生成）
    models/           61 个细化后的地标模型
  MODEL_GUIDE.md      新增模型时的尺寸、命名与自检规范
共享工具在项目根目录：
  tools/build.py      把 src/ 内联成单文件 index.html
  tools/capture.py    用 Playwright + Edge 渲染、截图、验收
  tools/model_report.py 统计模型 mesh 数与尺寸
  vendor/three.min.js Three.js r150 本地副本
```

## 重新构建与验收

需要本机有 Python、Playwright 和 Microsoft Edge。

```powershell
cd "P:\\工程\\DeepseekHarness\\创作\\35-世界城市微缩海报"

# 改完 2.0/src/ 后重新生成单文件页面
python tools/build.py --version 2.0

# 统计全部模型
python tools/model_report.py --version 2.0

# 重新输出 64 张 1086 × 1448 海报
python tools/capture.py --version 2.0 --mode all --out-dir 2.0/posters

# 画廊整页截图（可选）
python tools/capture.py --version 2.0 --mode gallery --out 2.0/preview/gallery.png
```

`capture.py` 会检查 64 张缩略图是否全部生成，并在有 `pageerror` 或 `console.error` 时以非零状态退出，可作为验收脚本。

## 说明

- 地标模型全部用 Three.js 基础几何体拼装，每个模型文件顶部保留两条参考链接（Wikipedia / 官方旅游或机构网站）。
- 天空、水面、山体、纸张颗粒全部由 Canvas 2D 程序化生成，不依赖外部图片，所以整包离线可用，也没有照片版权问题。
- 城市资料 `src/cities.js` 由 `tools/make_cities.py` 生成；改数据请改生成脚本后重跑，不要直接手改生成文件。
- 每个模型按 `MODEL_GUIDE.md` 的 2.0 规范制作：110–300 个 mesh、无 NaN、无穿地、底面基本落在 y=0（栈桥桩基可入水）。
- 1.0 的旧模型和成品在 `../1.0/`，两版互不影响；共同工具只维护根目录一份。
