# onychen.github.io

onychen 的个人网站。纯静态页面，无构建步骤，直接部署到 GitHub Pages。

## 结构

- `index.html` — 首页：自我介绍、关于、联系
- `articles.html` + `articles.js` — 文章列表，按「产品 / 技术 / 人生」分类 Tab 切换（支持 `#product` `#tech` `#life`）
- `posts/` — 文章页面，每篇一个 HTML，`.md` 为原文
- `style.css` — 全站样式（浅色 / 深色主题变量在最上方）
- `script.js` — 主题切换
- `assets/` — 图片

## 本地预览

```bash
python3 -m http.server 8000
```

然后打开 <http://localhost:8000>。

## 新增文章

1. 在 `posts/` 下新建 `xxx.html`，复制现有文章的骨架。
2. 在 `articles.html` 对应分类的 `.panel`（`#panel-product` / `#panel-tech` / `#panel-life`）里的 `.post-list` 加一条 `<li>`，并把该面板的「N 篇」加一。
