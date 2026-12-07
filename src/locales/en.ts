export const en = {
  meta: {
    title: 'Alexander Bullo — Business Websites & Telegram Mini Apps',
    description:
      'I build fast B2B websites, product catalogs, and Telegram Mini Apps. Direct collaboration with an engineer, clear timelines, and full code & server ownership.',
  },
  common: {
    opensInNewTab: 'opens in a new tab',
    skipToContent: 'Skip to content',
  },
  header: {
    brand: 'Alexander Bullo',
    brandAria: 'Alexander Bullo — Back to top',
    navAria: 'Primary navigation',
    navCases: 'Case Studies',
    navFormats: 'Timelines',
    langSwitch: 'RU',
    langAria: 'RU — Русская версия',
    langTarget: 'ru',
    themeAria: 'Toggle light or dark theme',
    themeTitle: 'Switch theme',
    telegramCta: 'Telegram',
    telegramPrefill: 'Hi Alexander! About the task: ',
  },
  hero: {
    headline: 'I build business websites and Telegram Mini Apps.',
    primaryCta: 'Estimate Timeline',
    tabsAria: 'Select solution area',
    tabs: {
      catalog: {
        label: 'Business Catalog',
        subheadline:
          'Fast website with an intuitive admin panel: your team updates products and prices without a developer, and inquiries arrive straight in Telegram. Launched in 7–10 days on your server.',
        secondaryCtaLabel: 'Live case: dkmline.by ↗',
      },
      miniapp: {
        label: 'Telegram Service',
        subheadline:
          'Telegram Mini Apps for booking, service catalogs, client portals, and native Telegram Stars payments. Nothing for customers to download — it all runs inside Telegram.',
        secondaryCtaLabel: 'Open Takt demo in Telegram ↗',
        proofWebLabel: 'Web version ↗',
      },
      outsource: {
        label: 'For Web Studios',
        subheadline:
          'Extra frontend capacity on React, Next.js and TypeScript: I work from your Figma and specs, follow your repo architecture (FSD), and ship clean PRs with no micromanagement.',
        secondaryCtaLabel: 'Code on GitHub ↗',
        proofLinkedinLabel: 'LinkedIn ↗',
      },
    },
  },
  showcase: {
    ariaLabel: 'Project and solution showcase',
    tabsAria: 'Showcase slide navigation',
    slideAria: 'Slide {{num}}',
    slides: [
      {
        title: 'A catalog easy to manage',
        subtitle:
          'Your team updates products and prices in a clean admin panel — no developer needed',
      },
      {
        title: 'Inquiries don’t get lost in email',
        subtitle:
          'Website quote requests arrive instantly in your sales team Telegram bot',
      },
      {
        title: 'Native payments inside Telegram',
        subtitle:
          'Customers pay for access or services in two taps via Telegram Stars',
      },
      {
        title: 'Frontend capacity for web studios',
        subtitle:
          'React, Next.js and TypeScript in your repo and conventions (FSD) — clean PRs, no micromanagement',
      },
    ],
  },
  delivery: {
    ariaLabel: 'Storefront and admin panel comparison for dkmline.by',
    pillsAria: 'Switch between customer storefront and manager admin panel',
    sliderAria:
      'Compare dkmline.by interface: customer storefront vs manager admin panel',
    title: 'Manage your catalog yourself — no developer needed.',
    subtitle:
      'Live example from dkmline.by: drag the slider to compare the customer storefront with the admin panel behind it.',
    pills: ['Customer storefront', 'Manager admin panel'],
    imageAlts: [
      'dkmline.by B2B industrial container catalog storefront with category filters and product cards',
      'Manager admin panel for dkmline.by with product table and CSV import/export actions',
    ],
    modeDescriptions: [
      'Fast catalog with filters and stock status. Quote requests go straight to your team in Telegram.',
      'Simple admin panel: your team updates products, photos, stock, and bulk CSV/Excel lists on their own — with built-in instructions.',
    ],
    metrics: [
      {
        value: 'No bottleneck',
        label: 'Your team updates products and stock in minutes',
      },
      {
        value: 'Full ownership',
        label: 'Website, data, and hosting belong to you — no platform fees or vendor lock-in',
      },
    ],
  },
  work: {
    ariaLabel: 'Selected work and formats',
    sectionTitle: 'Selected work',
    items: {
      dkm: {
        index: '01',
        title: 'B2B Catalog for dkmline.by',
        text: 'Live catalog of industrial containers — open it on your phone and check the speed yourself. Managers add and edit products without a developer, quote requests go straight to Telegram, and it runs on the client’s own server.',
        linkLabel: 'Visit dkmline.by ↗',
      },
      stars: {
        index: '02',
        title: 'Telegram Mini App — Takt Demo & Stars Payments',
        text: 'Live demo of a direct booking, rental, and local events system inside Telegram (zero app install): client storefront, double-booking protection, and an integrated owner cabinet. Native Telegram Stars payment integration delivered in 2–3 days.',
        caption:
          'Interactive sandbox: client storefront and owner cabinet are open without registration.',
        tgLabel: 'Open in Telegram ↗',
        webLabel: 'Web Demo in Browser ↗',
        demos: {
          switcherAria: 'Switch demo recording',
          playAria: 'Play demo video',
          pauseAria: 'Pause demo video',
          tabs: {
            booking: {
              label: 'Booking',
              ariaLabel: 'Video demo of Takt Telegram Mini App: specialist booking flow',
            },
            rental: {
              label: 'Rental',
              ariaLabel: 'Video demo of Takt Telegram Mini App: rental booking flow',
            },
            stars: {
              label: 'Stars',
              ariaLabel: 'Video demo of native Telegram Stars checkout inside a Mini App',
            },
          },
        },
      },
      outsource: {
        index: '03',
        title: 'Frontend Capacity for Web Studios',
        text: 'React, Next.js, TypeScript and FSD work for agencies and product teams, as fixed-scope tasks or sprints from one week. I work inside your repo and conventions, deliver clean PRs, and talk directly to the founder or tech lead. Code samples on GitHub.',
        linkLabel: 'Code on GitHub ↗',
      },
    },
  },
  configurator: {
    title: 'Timeline Estimate',
    trackLabel: 'Project Type',
    scopeLabel: 'Format',
    tracks: {
      b2b: {
        label: 'Website / B2B Catalog',
      },
      miniapp: {
        label: 'Telegram Mini App / Stars',
      },
      outsource: {
        label: 'Web Studio Support',
      },
    },
    scopes: {
      module: 'Updates / Integration',
      turnkey: 'Turnkey Launch',
      outsourceModule: 'Targeted Tasks',
      sprint: 'Dedicated Sprint',
    },
    timelines: {
      b2b: {
        module: '3–5 days',
        turnkey: '7–10 days',
      },
      miniapp: {
        module: '2–3 days',
        turnkey: '5–8 days',
      },
      outsource: {
        module: 'Start in 1–2 days',
        turnkey: 'Sprint from 1 week',
      },
    },
    trackSpecs: {
      b2b: {
        resultKey: 'Ownership',
        resultVal:
          'Website, admin panel, and hosting are 100% yours — full handover on launch',
        stackKey: 'Foundation',
        stackVal:
          'Standard modern web stack — no proprietary lock-in, easy for any developer to maintain later',
      },
      miniapp: {
        resultKey: 'Ownership',
        resultVal: 'Bot, Mini App code and hosting are yours',
        stackKey: 'Stack',
        stackVal: 'Telegram Mini Apps · Telegram Stars',
      },
      outsource: {
        resultKey: 'Delivery',
        resultVal: 'Clean PRs into your repository, following your conventions',
        stackKey: 'Stack',
        stackVal: 'React, Next.js, TypeScript, FSD',
      },
    },
    billing: {
      key: 'Terms',
      val: 'Fixed scope; contract, invoice, or other payment methods by agreement',
    },
    cta: 'Discuss Project on Telegram',
    ctaNote:
      'No spec needed. Send 2–3 lines about the task. I reply within the day with questions and a proposed approach. Scope, budget and dates are fixed before any work starts.',
    telegramPrefill:
      'Hi Alexander! I’m interested in: {{track}} — {{scope}} (estimate: {{timeline}}).\nAbout the task: ',
  },
  footer: {
    brandCopy: '© 2026 Alexander Bullo',
    separator: ' · ',
    dkmline: 'dkmline.by',
    taktTg: 'Takt Mini App',
    taktWeb: 'Takt Web Demo',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    telegram: 'Telegram',
  },
} as const;
