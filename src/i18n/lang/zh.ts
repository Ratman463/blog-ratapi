import type { UIStrings } from "../types";

export default {
  nav: {
    home: "首页",
    posts: "博客",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
  },
  post: {
    publishedAt: "发布于",
    updatedAt: "更新于",
    sharePostIntro: "分享这篇文章：",
    sharePostOn: "分享到 {{platform}}",
    sharePostViaEmail: "通过邮件分享",
    tagLabel: "标签",
    backToTop: "返回顶部",
    tableOfContents: "文章目录",
    goBack: "返回",
    editPage: "编辑此页",
    previousPost: "上一篇",
    nextPost: "下一篇",
  },
  pagination: {
    prev: "上一页",
    next: "下一页",
    page: "第",
  },
  home: {
    socialLinks: "找到我",
    featured: "精选文章",
    recentPosts: "最近更新",
    allPosts: "查看全部文章",
  },
  footer: {
    copyright: "版权所有",
    allRightsReserved: "RatAPI Blog · 基于 Astro 构建",
  },
  pages: {
    tagTitle: "标签",
    tagDesc: "包含该标签的全部文章",

    tagsTitle: "标签",
    tagsDesc: "按主题浏览全部文章标签。",

    postsTitle: "博客",
    postsDesc: "记录技术实践、工具探索与生活随想。",

    archivesTitle: "归档",
    archivesDesc: "按时间线回顾所有已发布的文章。",

    searchTitle: "搜索",
    searchDesc: "支持全文检索标题与正文关键词。",
  },
  a11y: {
    skipToContent: "跳至正文",
    skipTableOfContents: "跳过目录",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    toggleTheme: "切换亮色/暗色主题",
    searchPlaceholder: "搜索文章标题或正文...",
    noResults: "未找到匹配的文章",
    goToPreviousPage: "上一页",
    goToNextPage: "下一页",
  },
  notFound: {
    title: "404 页面未找到",
    message: "你访问的页面似乎不存在或已被移动。",
    goHome: "返回首页",
  },
} satisfies UIStrings;
