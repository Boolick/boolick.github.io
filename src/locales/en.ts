export const en = {
  meta: {
    title: 'Alexander Bullo — Web Products & Telegram Mini Apps',
    description:
      'B2B catalogs on Next.js & Payload CMS, Telegram Stars payments, and reliable frontend outsourcing for studios.',
  },
  header: {
    brand: 'Alexander Bullo',
    brandAria: 'Alexander Bullo — Back to top',
    navAria: 'Primary navigation',
    navCases: 'Case Studies',
    navFormats: 'Formats',
    langSwitch: 'RU',
    langAria: 'Переключить язык на русский',
    themeAria: 'Toggle light or dark theme',
    themeTitle: 'Switch theme',
    telegramCta: 'Telegram',
    telegramAria: 'Message Alexander Bullo on Telegram',
  },
  hero: {
    headline: 'I build fast web products & Telegram Mini Apps.',
    subheadline:
      'B2B catalogs on Next.js & Payload CMS, Telegram Stars payments, and reliable frontend outsourcing for studios.',
    primaryCta: 'Estimate Project',
    secondaryCta: 'dkmline.by ↗',
    secondaryCtaAria: 'Open dkmline.by in a new tab',
    tabsAria: 'Select visual preview',
    tabs: {
      catalog: {
        label: 'B2B Catalog',
      },
      miniapp: {
        label: 'TG Mini App + Stars',
      },
      outsource: {
        label: 'Agency Outsourcing',
      },
    },
  },
  showcase: {
    ariaLabel: 'Project and solution showcase',
    tabsAria: 'Showcase slide navigation',
    slideAria: 'Slide {{num}}',
    slides: [
      {
        title: 'dkmline.by B2B Catalog',
        subtitle: 'Next.js 16 · Payload CMS · Docker',
      },
      {
        title: 'Instant Telegram Leads',
        subtitle: "Automated quote routing straight to client's bot",
      },
      {
        title: 'Telegram Mini Apps + Stars',
        subtitle: 'Native in-app payments delivered in 2–3 days',
      },
      {
        title: 'Frontend for Web Studios',
        subtitle: 'React, TypeScript, Next.js & FSD architecture',
      },
    ],
  },
  delivery: {
    ariaLabel: 'Delivery formats and timelines',
    pillsAria: 'Select delivery mode',
    sliderAria: 'Compare delivery modes: sprint vs turnkey product',
    title: 'Targeted sprint or turnkey product.',
    subtitle:
      'I plug directly into your existing codebase or build a product from scratch — shipped with Docker on your own server.',
    pills: ['Sprint / Integration', 'Turnkey Product'],
    modeDescriptions: [
      'Sprint mode: plugging straight into your repository for Telegram Stars, features, and fixes.',
      'Turnkey mode: architecture, full-cycle development from scratch, and Docker deployment.',
    ],
    metrics: [
      {
        value: '2–3 days',
        label: 'Stars & module integration',
      },
      {
        value: '7–10 days',
        label: 'B2B catalog or MVP',
      },
    ],
  },
  work: {
    ariaLabel: 'Selected work and formats',
    items: {
      dkm: {
        index: '01',
        title: 'dkmline.by B2B Catalog',
        text: 'Live B2B industrial container catalog built with Next.js & Payload CMS. Quote requests route straight to a Telegram bot, deployed via Docker.',
        linkLabel: 'dkmline.by ↗',
        linkAria: 'Open dkmline.by in a new tab',
      },
      stars: {
        index: '02',
        title: 'Telegram Mini Apps & Stars',
        text: 'Turnkey Mini Apps and native Telegram Stars payment integration delivered in 2–3 days.',
      },
      outsource: {
        index: '03',
        title: 'Frontend Outsourcing for Studios',
        text: 'Jumping into React, Next.js, TypeScript & FSD projects on fixed or hourly terms. Direct communication with founders or tech leads.',
      },
    },
  },
  configurator: {
    title: 'Project Estimator',
    trackLabel: 'Track',
    scopeLabel: 'Scope',
    tracks: {
      b2b: {
        label: 'B2B Site / Catalog',
      },
      miniapp: {
        label: 'TG Mini App / Stars',
      },
      outsource: {
        label: 'Agency Outsourcing',
      },
    },
    scopes: {
      module: 'Module / Integration',
      turnkey: 'Turnkey MVP',
      sprint: 'Full-time Sprint',
    },
    priceHourly: '$15/h',
    specs: {
      stackKey: 'Stack',
      stackVal: 'React, Next.js, TypeScript, Payload CMS',
      deployKey: 'Deploy',
      deployVal: 'Docker on your VPS + Git',
      billingKey: 'Billing',
      billingVal: 'USDT or bank invoice',
    },
    cta: 'Discuss on Telegram — {{price}}',
    telegramPrefill:
      'Hi Alexander! I am interested in "{{track}}" ({{scope}}, estimate {{price}}). Could we discuss the project?',
  },
  footer: {
    brandCopy: '© 2026 Alexander Bullo',
    separator: ' · ',
    github: 'GitHub',
    telegram: 'Telegram',
  },
} as const;
