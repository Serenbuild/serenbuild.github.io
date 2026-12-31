# serenbuild.github.io

[XTASTE](https://serenbuild.github.io/) 的网站源码。纯静态页面，没有依赖，也不需要构建。

## 本地预览

脚本使用 ES 模块，需要通过本地服务器打开，直接双击 `index.html` 会是空白页。

```bash
python3 -m http.server 8000
```

然后访问 <http://localhost:8000>。网址后加 `?zh` 或 `?en` 可以指定语言。

## 目录

| 位置 | 内容 |
| --- | --- |
| `js/apps.js` | 六个应用的中英文文案、系统要求和仓库地址 |
| `js/home.js`、`js/product.js`、`js/layout.js` | 首页、详情页、页头页脚 |
| `js/art/` | 首屏图案、界面示意图、分步小图 |
| `js/capture/` | CaptureAnything 的门票演示和截图库 |
| `js/main.js` | 入口，负责渲染和点击 |
| `css/` | 按 `base`、`art`、`home`、`product`、`capture` 分文件 |
