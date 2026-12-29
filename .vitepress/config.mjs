import { readFileSync, readdirSync } from 'node:fs'
import { defineConfig } from 'vitepress'
import topics from './topics.json'

const sections = Object.entries(topics).map(([dir, text]) => {
  const items = readdirSync(dir, { recursive: true })
    .filter(file => file.endsWith('.md') && file !== 'index.md')
    .sort()
    .map(file => {
      const path = `${dir}/${file}`
      const heading = readFileSync(path, 'utf8').match(/^# (.+)$/m)?.[1] || file
      const title = heading.match(/\(([^()]*[一-鿿][^()]*)\)/)?.[1] ||
        heading.replace(/^(relay-neuron [—/] |Source: )/i, '').split(' (')[0]
      return { text: title, link: '/' + path.slice(0, -3) }
    })
  return { text, link: `/${dir}/`, collapsed: true, items }
})

export default defineConfig({
  lang: 'zh-CN',
  title: 'Atlas',
  description: '运动科学笔记与研究摘要',
  base: '/atlas/',
  srcExclude: ['raw/**', 'history/**', 'drafts/**', 'scripts/**', 'README.md', 'CLAUDE.md', 'AGENTS.md'],
  vite: { server: { fs: { deny: ['**/.env*', '**/*.{crt,pem}', '**/.git/**', '**/{raw,history,drafts}/**'] } } },
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '主题', items: sections.slice(0, -1).map(({ text, link }) => ({ text, link })) },
      { text: '来源摘要', link: '/sources/' },
      { text: '技术笔记', link: 'https://sphinxes0o0.github.io/notes/' }
    ],
    sidebar: sections,
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '主题目录',
    returnToTopLabel: '返回顶部',
    darkModeSwitchLabel: '外观',
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: (text) => Array.from(new Intl.Segmenter('zh', { granularity: 'word' }).segment(text))
              .filter(word => word.isWordLike).map(word => word.segment)
          }
        },
        translations: {
          button: { buttonText: '搜索笔记', buttonAriaLabel: '搜索笔记' },
          modal: { noResultsText: '没有找到相关笔记', resetButtonTitle: '清空搜索',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
        }
      }
    }
  }
})
