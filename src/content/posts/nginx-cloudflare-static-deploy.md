---
title: "2GB 轻量服务器上的 Nginx + Cloudflare 静态站部署实践"
pubDatetime: 2026-11-30T19:00:00+08:00
featured: false
tags:
  - 运维
  - Nginx
  - Cloudflare
description: "记录如何在多站点共存的 Ubuntu 服务器上，利用 Cloudflare Origin 证书与不可变静态缓存高效托管 Astro 站点。"
---

当一台 2GB 内存的 VPS 同时承载多个项目时，静态站点托管最核心的原则是：**把计算留在构建期，把缓存推到边缘层**。

## Nginx 核心配置要点

对于 Astro 构建产物，`_astro/` 目录下的 JS 与 CSS 文件均带有内容哈希，可以放心设置长达一年的不可变缓存：

```nginx
location /_astro/ {
    try_files $uri =404;
    add_header Cache-Control "public, max-age=31536000, immutable";
}

location /pagefind/ {
    try_files $uri =404;
    add_header Cache-Control "public, max-age=3600";
}

location / {
    try_files $uri $uri/ $uri.html =404;
}
```

## 原子化发布避免 404 闪断

更新站点时，不要直接 `rm -rf /var/www/blog/*` 再慢慢上传文件——那样会导致发布窗口内访问出现短暂 404。更稳妥的做法是：

1. 将本地 `dist/` 打包为 `blog-dist.tar.gz` 上传至服务器 `/tmp/`
2. 解压到同级临时目录 `/var/www/blog_new`
3. 通过 `mv` 原子切换目录并清理旧目录

整个切换过程耗时不到 10 毫秒，零停机且易于回滚。
