import { defineConfig, DefaultTheme } from 'vitepress'

export default defineConfig({
  title: '3l3ven.com',
  description: 'DJ & Entertainment Booking | Eleven Entertainment',
  base: '/',
  themeConfig: {
    name: '3l3ven.com',
    logo: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudmV0MS5vcmcvMjAwMC9wZCI+PHBhdGggZD0iTTI4IDJMMTMuMjkgMjQuNjdDMzkuNjkgMjguNDVDNTMuODUgMzkuMDcgNTMuODUgNDYuNDMgMzkuNjkgNTYuMjEgMjggNjMuMThDMTEuMzEgNjYuMjEgNS41NiA1Ni40NyA1LjU2IDQ2LjQzTDA0LjI5IDM4LjY1Qy0wLjY2IDM0LjI4IDAuNjYgMjkuNzIgMTAuMjkgMjUuNDVDMjIuMTcgMjAuNDcgMzcuNDggMjAuNDcgNTAuMjkgMjUuNDVDNTYuMTMgMjcuNjIgNjIuNDIgMzMuNDggNjYuNDQgNDAuMjVDNjYuNDQgNDcuMDcgNjIuMDMgNTUuNDUgNTUuNDUgNjEuMDhDMzguMTcgNjYuNDcgMjggNjYuNDcgMjggNjIuNDdaIiBmaWxsPSIjZmY2ZTMiLz48L3N2Zz4=',
    author: {
      name: 'Eleven Entertainment',
      link: 'https://3l3ven.com',
    },
    nav: [
      { text: 'Home', link: '/', activeMatch: '^/([^/]*)$' },
      { text: 'Services', link: '/services' },
      { text: 'Packages', link: '/packages' },
      { text: 'Book Online', link: '/booking' },
      { text: 'Contact', link: '/contact' },
    ],
    sidebar: [
      {
        text: 'Content',
        items: [
          { text: 'Home', link: '/' },
          { text: 'About', link: '/about' },
          { text: 'Services', link: '/services' },
          { text: 'Packages', link: '/packages' },
          { text: 'Booking', link: '/booking' },
          { text: 'Contact', link: '/contact' },
        ],
      },
    ],
    socialPreview: {
      image: '/og-image.png',
      title: '3l3ven.com - DJ & Entertainment Booking',
      description: 'Premium DJ services for weddings, corporate events, parties, and special occasions in West Michigan.',
    },
  },
  head: [
    ['meta', { name: 'keywords', content: 'DJ, wedding DJ, event DJ, West Michigan DJ, Grand Rapids DJ, entertainment, corporate events, Eleven Entertainment' }],
    ['meta', { name: 'theme-color', content: '#ff6b35' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: 'https://3l3ven.com' }],
    ['meta', { property: 'og:title', content: 'Eleven Entertainment | West Michigan DJ & Event Entertainment' }],
    ['meta', { property: 'og:description', content: 'Professional DJ & event entertainment services for West Michigan. Weddings, corporate events, parties & festivals. Book now!' }],
    ['meta', { property: 'og:site_name', content: 'Eleven Entertainment' }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: 'Eleven Entertainment | West Michigan DJ & Event Entertainment' }],
    ['meta', { name: 'twitter:description', content: 'Professional DJ & event entertainment services for West Michigan. Weddings, corporate events, parties & festivals. Book now!' }],
  ],
  theme: './theme/index.js',
  cleanUrls: true,
  rollupSingleDependencies: false,
})