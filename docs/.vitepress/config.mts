import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // 站点的标题。
  title: 'mini-vue',
  // 站点的描述。这将呈现为页面 HTML 中的 <meta> 标签。
  description: '实现mini-vue的各个模块',
  // 主题配置，用于自定义主题， https://vitepress.dev/reference/default-theme-config
  themeConfig: {
    // 导航菜单配置，参考：https://vitepress.dev/zh/reference/default-theme-nav
    nav: [
      { text: 'Home', link: '/' },
    ],
    // 大纲容器, 参考：https://vitepress.dev/zh/reference/default-theme-config#outline
    outline: {
      level: [2, 6],
      label: '页面导航',
    },
    // 侧边栏菜单项的配置，参考：https://vitepress.dev/zh/reference/default-theme-sidebar
    sidebar: [
      {
        text: '工程搭建',
        link: '/工程搭建',
      },
      {
        text: '手写响应式',
        link: '',
      },
      {
        text: '手写watch、watchEffect',
        link: '',
      },
      {
        text: '虚拟DOM',
        link: '',
      },
      {
        text: '组件渲染以及api相关',
        link: '',
      },
      {
        text: '生命周期',
        link: '',
      },
      {
        text: '内置组件',
        link: '',
      },
      {
        text: '模版编译',
        link: '',
      },
    ],
    // 可以定义此选项以在导航栏中展示带有图标的社交帐户链接，参考：https://vitepress.dev/zh/reference/default-theme-config#sociallinks
    socialLinks: [
      { icon: 'gitlab', link: 'http://43.136.232.43:30086/YangHai/mini-vue' },
    ],
    // 允许自定义上次更新的文本和日期格式，参考：https://vitepress.dev/zh/reference/default-theme-config#lastupdated
    lastUpdated: {
      text: '上次更新在',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short',
      },
    },
    // 支持搜索站点文档，参考：https://vitepress.dev/zh/reference/default-theme-search
    search: {
      provider: 'local',
    },
  },
  markdown: {
    // 图片懒加载，参考：https://vitepress.dev/zh/guide/markdown#image-lazy-loading
    image: {
      lazyLoading: true,
    },
  },
})
