import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ko-KR',
  title: "공모주 연구실 위키",
  description: "공모주 확정공고, 청약일정, 수요예측 결과, 기관경쟁률과 배정 정보를 정리한 공모주 연구실 위키입니다.",
  base: process.env.NODE_ENV === 'production' ? '/ipowiki/' : '/',
  outDir: './dist',
  sitemap: {
    hostname: 'https://sdrlurker.github.io/ipowiki/'
  },
  themeConfig: {
    nav: [],
    docFooter: {
      prev: false,
      next: false
    },
    sidebar: [
      {
        text: '메뉴',
        items: [
          { text: '증권사', link: '/broker' },
          { text: '확정공고', link: '/stock' },
          { text: '환매청구권', link: '/putback' },
        ]
      }
    ],
  }
})
