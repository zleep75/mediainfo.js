import { themes as prismThemes } from 'prism-react-renderer'
import type { Config, ThemeConfig } from '@docusaurus/types'

import copyWasmPlugin from './plugins/copyWasm'
import extractVersionsPlugin from './plugins/extractVersions'
import postcss from './plugins/postcss'
import webpackResolveWasm from './plugins/webpackResolveWasm'

const PROJECT_NAME = 'Media File Technical Parameter Analysis'
const ORGANIZATION_NAME = 'buzz'
const SHORT_DESCRIPTION = 'Extract media file metadata in the browser using WebAssembly.'
const URL = 'https://mediainfo.js.org/'

const config: Config = {
  title: PROJECT_NAME,
  tagline: SHORT_DESCRIPTION,
  favicon: 'img/favicon.ico',
  url: URL,
  baseUrl: '/',
  trailingSlash: true,

  // GitHub pages deployment config.
  organizationName: ORGANIZATION_NAME,
  projectName: PROJECT_NAME,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-CN'],
  },

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    image: 'img/mediainfo-social-card.jpg',
    metadata: [
      { name: 'twitter:card', content: SHORT_DESCRIPTION },
      {
        name: 'keywords',
        content: 'javascript, mediainfo, wasm, emscripten, video, audio, metadata',
      },
    ],
    headTags: [
      {
        tagName: 'link',
        attributes: {
          rel: 'preconnect',
          href: URL,
        },
      },
    ],
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies ThemeConfig,

  plugins: [
    [
      '@docusaurus/plugin-svgr',
      {
        svgrConfig: {},
      },
    ],
    '@docusaurus/plugin-content-pages',
    [
      '@docusaurus/theme-classic',
      {
        customCss: './src/css/custom.css',
      },
    ],
    copyWasmPlugin,
    extractVersionsPlugin,
    postcss,
    webpackResolveWasm,
    process.env.NODE_ENV !== 'production' && '@docusaurus/plugin-debug',
    '@docusaurus/plugin-sitemap',
  ].filter(Boolean),
}

export default config
