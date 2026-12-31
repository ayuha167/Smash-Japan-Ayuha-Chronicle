import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type DefaultTheme } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

function parseSidebarFromMarkdown(filePath: string): DefaultTheme.SidebarItem[] {
  const raw = fs.readFileSync(filePath, 'utf-8')
  const lines = raw.split(/\r?\n/)
  const root: DefaultTheme.SidebarItem[] = []
  let currentGroup: DefaultTheme.SidebarItem | null = null

  for (const line of lines) {
    const topMatch = line.match(/^- \[(.+?)\]\((.+?)\)\s*$/)
    if (topMatch) {
      const [, text, rawLink] = topMatch
      const link = rawLink === '/' ? '/' : rawLink.replace(/\.md$/, '')
      const item: DefaultTheme.SidebarItem = { text, link }
      root.push(item)
      currentGroup = item
      continue
    }

    const childMatch = line.match(/^  - \[(.+?)\]\((.+?)\)\s*$/)
    if (childMatch && currentGroup) {
      const [, text, rawLink] = childMatch
      const link = rawLink.replace(/\.md$/, '')
      if (!currentGroup.items) {
        currentGroup.items = []
        currentGroup.collapsed = true
      }
      currentGroup.items.push({ text, link })
    }
  }

  return root
}

const sidebarItems = parseSidebarFromMarkdown(
  path.resolve(__dirname, '../_sidebar.md')
)

const SITE_URL = 'https://ayuha167.github.io/Smash-Japan-Ayuha-Chronicle/'

export default withMermaid(
  defineConfig({
    base: '/Smash-Japan-Ayuha-Chronicle/',
    lang: 'ja-JP',
    title: 'Smash Japan Ayuha Chronicle',
    titleTemplate: ':title | Smash Japan Ayuha Chronicle',
    description:
      '日本における『大乱闘スマッシュブラザーズ』競技シーンの歴史（X→for→SP系譜中心）を編年体・紀伝体で記録するオープンアーカイブ',
    cleanUrls: false,
    lastUpdated: true,
    ignoreDeadLinks: [/^\/raw\/(articles|videos|notes)\//],

    rewrites: {
      'README.md': 'index.md',
    },

    srcExclude: [
      'raw/articles/**',
      'raw/videos/**',
      'raw/notes/**',
      'templates/**',
      '_sidebar.md',
      'node_modules/**',
      'index.html',
    ],

    sitemap: {
      hostname: SITE_URL,
    },

    head: [
      [
        'script',
        {
          async: '',
          src: 'https://www.googletagmanager.com/gtag/js?id=G-EXZVRKSJXM',
        },
      ],
      [
        'script',
        {},
        `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-EXZVRKSJXM');`,
      ],
      ['link', { rel: 'icon', type: 'image/png', href: '/Smash-Japan-Ayuha-Chronicle/favicon.png' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: 'Smash Japan Ayuha Chronicle' }],
      ['meta', { property: 'og:locale', content: 'ja_JP' }],
      ['meta', { property: 'og:title', content: 'Smash Japan Ayuha Chronicle — 日本スマブラ競技シーン歴史Wiki' }],
      [
        'meta',
        {
          property: 'og:description',
          content:
            '日本における『大乱闘スマッシュブラザーズ』競技シーンの歴史（X→for→SP系譜中心）を編年体・紀伝体で記録するオープンアーカイブ',
        },
      ],
      ['meta', { property: 'og:url', content: SITE_URL }],
      ['meta', { name: 'twitter:card', content: 'summary' }],
    ],

    themeConfig: {
      siteTitle: 'Smash Japan Chronicle',
      logo: '/favicon.png',
      sidebar: sidebarItems,
      outline: {
        level: [2, 3],
        label: '目次',
      },
      search: {
        provider: 'local',
        options: {
          translations: {
            button: {
              buttonText: 'Wiki内を検索',
              buttonAriaLabel: 'Wiki内を検索',
            },
            modal: {
              noResultsText: '見つかりませんでした',
              resetButtonTitle: '検索条件をリセット',
              footer: {
                selectText: '選択',
                navigateText: '移動',
                closeText: '閉じる',
              },
            },
          },
        },
      },
      socialLinks: [
        {
          icon: 'github',
          link: 'https://github.com/ayuha167/Smash-Japan-Ayuha-Chronicle',
        },
      ],
      docFooter: {
        prev: '前のページ',
        next: '次のページ',
      },
      lastUpdated: {
        text: '最終更新',
      },
      returnToTopLabel: 'トップへ戻る',
      sidebarMenuLabel: 'メニュー',
      darkModeSwitchLabel: 'テーマ切替',
    },

    mermaid: {
      theme: 'default',
    },
  })
)
