---
title: "你好，RatAPI Blog：写作、构建与发布指南"
pubDatetime: 2026-12-02T13:00:00+08:00
featured: true
tags:
  - 随笔
  - Astro
  - 指南
description: "欢迎来到 blog.ratapi.com。本文记录了本站的搭建初衷，以及日常新增文章与一键发布到服务器的完整流程。"
---

欢迎来到 **RatAPI Blog**。

这是本站的第一篇文章。我希望这里能成为一个足够安静、纯粹的角落，用来沉淀开发过程中的架构思考、工具踩坑记录，以及日常的技术与生活随想。

## 为什么选择纯静态架构？

在 2GB 内存的轻量服务器上同时运行多个服务时，博客最理想的状态是**零常驻内存开销**：

- 构建期通过 Astro 将 Markdown 编译为纯 HTML / CSS / JS
- 运行期直接由 Nginx 托管 `/var/www/blog`，静态资源开启强缓存
- 全文检索交给 **Pagefind**，在构建时生成分片索引，搜索无需任何后端数据库

## 如何新增一篇文章

所有文章都存放在本地项目的 `src/content/posts/` 目录下。新建一个 `.md` 或 `.mdx` 文件，写入 Frontmatter 即可：

```markdown
---
title: "你的文章标题"
pubDatetime: 2026-12-02T14:00:00+08:00
featured: false
tags:
  - 技术
  - 笔记
description: "一段简短的摘要，会展示在首页卡片与 SEO 描述中。"
---

在这里开始正文写作……
```

## 一键构建与发布

写完文章后，在项目根目录运行：

```bash
python deploy.py
```

脚本会自动完成 `npm run build`、打包 `dist/` 并原子替换服务器 `/var/www/blog` 目录，几秒钟即可上线。
