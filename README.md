# 一页 · csy265 的个人博客

一个纯静态的个人博客：没有框架、没有数据库、没有构建依赖，打开就能读。

## 特点

- 纯 HTML / CSS / JavaScript，零运行时依赖
- 响应式布局，适配桌面与手机
- 明暗双主题，跟随系统并记住选择
- 文章分类筛选、阅读进度、复制链接
- 首页、文章页、关于页、自定义 404
- 托管于 GitHub Pages，自带 HTTPS

## 目录结构

```text
.
├── index.html              # 首页
├── about.html              # 关于
├── 404.html                # 自定义 404
├── posts/                  # 文章
│   ├── slow-life.html
│   ├── writing-system.html
│   ├── city-walk.html
│   └── little-prince.html
├── assets/
│   ├── styles.css          # 全站样式
│   ├── main.js             # 主题、筛选、进度条等交互
│   ├── favicon.svg
│   └── avatar.svg
├── robots.txt
└── .nojekyll               # 关闭 Jekyll 处理
```

## 本地预览

在仓库根目录运行任意静态服务器即可，例如：

```bash
python -m http.server 8000
```

然后打开 `http://localhost:8000`。

## 修改内容

- **首页**：编辑 `index.html` 中的首屏文案、精选文章和文章卡片。
- **文章**：复制 `posts/` 下的任意 HTML 文件，修改标题、正文与上下篇链接，并在首页添加一张卡片。
- **关于**：编辑 `about.html`。
- **样式**：颜色、字体、间距都在 `assets/styles.css` 顶部的 CSS 变量里。
- **个人信息**：搜索 `csy265` 出现的位置，替换成你的名字、简介和社交链接。

## 部署

本站通过 GitHub Pages 托管。修改并推送到 `main` 分支后，Pages 会自动重新构建，通常一两分钟内生效。

如果使用自定义域名，在仓库根目录添加 `CNAME` 文件，并在域名服务商处配置 CNAME 记录。

## 许可

文字内容归作者所有；页面结构与样式可自由参考和修改。
