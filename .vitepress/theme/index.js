import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    'doc-before': () => h('aside', {
      style: 'color:var(--vp-c-text-2);font-size:14px;line-height:1.7;margin-bottom:1.5rem'
    }, '阅读提示 · 研究结果受人群和实验条件限制。涉及伤病、用药或补剂时，请咨询医生或药师。')
  })
}
