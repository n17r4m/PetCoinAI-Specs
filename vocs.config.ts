import { defineConfig } from 'vocs'

export default defineConfig({
  title: 'PetCoinAI Docs',
  description: 'Documentation for the PetCoinAI app and CNU token ecosystem.',
  logoText: 'PetCoinAI',
  sidebar: [
    {
      text: 'Getting Started',
      link: '/',
    },
    {
      text: 'App',
      items: [
        { text: 'Overview', link: '/app/overview' },
        { text: 'Getting Started', link: '/app/getting-started' },
        { text: 'Architecture', link: '/app/architecture' },
        { text: 'Features', link: '/app/features' },
        { text: 'Meteor Backend', link: '/app/server' },
      ],
    },
    {
      text: 'CNU Token',
      items: [
        { text: 'Overview', link: '/token/overview' },
        { text: 'Tokenomics', link: '/token/tokenomics' },
        { text: 'Contracts', link: '/token/contracts' },
        { text: 'Staking & Access Tiers', link: '/token/staking' },
        { text: 'Deployment', link: '/token/deployment' },
      ],
    },
    {
      text: 'Business',
      items: [
        { text: 'Overview', link: '/business/overview' },
        { text: 'Who Is This For', link: '/business/who-is-this-for' },
        { text: 'Revenue Model', link: '/business/model' },
        { text: 'Subscription Mechanics', link: '/business/subscription' },
        { text: 'Token Economics', link: '/business/token-economics' },
        { text: 'Why Hold CNU', link: '/business/why-hold' },
        { text: 'Charity & Mission', link: '/business/charity' },
        { text: 'Infrastructure & Costs', link: '/business/infrastructure' },
        { text: 'Financial Projections', link: '/business/projections' },
        { text: 'Go-to-Market', link: '/business/go-to-market' },
        { text: 'Open Source & Clonability', link: '/business/open-source' },
        { text: 'Expansion', link: '/business/expansion' },
        { text: 'Risk Factors', link: '/business/risk-factors' },
      ],
    },
  ],
  topNav: [
    { text: 'App', link: '/app/overview' },
    { text: 'Token', link: '/token/overview' },
    { text: 'Business', link: '/business/overview' },
  ],
})
