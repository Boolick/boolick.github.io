export const en = {
  meta: {
    title: 'Alexander Bullo — Business Websites & Telegram Mini Apps',
    description:
      'I build fast B2B websites, product catalogs, and Telegram Mini Apps. Direct collaboration with an engineer, clear timelines, and full code & server ownership.',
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
    headline: 'I build business websites and Telegram Mini Apps.',
    primaryCta: 'Estimate Timeline',
    secondaryCta: 'Case: dkmline.by ↗',
    secondaryCtaAria: 'Open live case study dkmline.by in a new tab',
    tabsAria: 'Select solution area',
    tabs: {
      catalog: {
        label: 'Business Catalog',
        subheadline:
          'Fast website with an intuitive admin panel: your team updates products and prices without a developer, and inquiries arrive straight in Telegram. Launched in 7–10 days on your server.',
      },
      miniapp: {
        label: 'Telegram Service',
        subheadline:
          'Telegram Mini Apps for booking, service catalogs, client portals, and native Telegram Stars payments. Nothing for customers to download — everything works seamlessly inside Telegram.',
      },
      outsource: {
        label: 'For Web Studios',
        subheadline:
          'Plugging into client projects on React, Next.js, and TypeScript: working directly from Figma and specs, following repository architecture (FSD), and delivering on time without hand-holding.',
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
        title: 'Zero lost sales inquiries',
        subtitle:
          'Website quote requests arrive instantly in your sales team Telegram bot',
      },
      {
        title: 'Native payments inside Telegram',
        subtitle:
          'Customers pay for access or services in two taps via Telegram Stars',
      },
      {
        title: 'Reliable frontend for web studios',
        subtitle:
          'Clean React, Next.js & TypeScript code following FSD — predictable delivery, zero hand-holding',
      },
    ],
  },
  delivery: {
    ariaLabel: 'Collaboration formats and timelines',
    pillsAria: 'Select collaboration format',
    sliderAria:
      'Compare formats: integration and updates vs turnkey launch',
    title: 'Join your existing product or launch from scratch.',
    subtitle:
      'I work directly with you — no account managers or middlemen. Scope is agreed upfront, and all source code and infrastructure stay fully yours.',
    pills: ['Updates & Integrations', 'Turnkey Launch'],
    modeDescriptions: [
      'Targeted work on your existing site or product: Telegram Stars payments, lead capture workflows, and new modules.',
      'End-to-end delivery: structure, development, admin panel, and deployment to your own server.',
    ],
    metrics: [
      {
        value: '2–3 days',
        label: 'Payments & module integration',
      },
      {
        value: '7–10 days',
        label: 'Catalog or service launch',
      },
    ],
  },
  work: {
    ariaLabel: 'Selected work and formats',
    items: {
      dkm: {
        index: '01',
        title: 'B2B Catalog for dkmline.by',
        text: 'Production industrial container catalog built for speed on any device. Managers update products independently, quote requests go straight to Telegram, and the platform runs on the client’s own server (Next.js, Payload CMS, Docker).',
        linkLabel: 'Visit dkmline.by ↗',
        linkAria: 'Open live site dkmline.by in a new tab',
      },
      stars: {
        index: '02',
        title: 'Telegram Mini Apps & Stars Payments',
        text: 'I build services and client portals directly inside Telegram — no separate app install required. Native Telegram Stars payment integration delivered in 2–3 days for subscriptions, digital services, and fast checkout.',
      },
      outsource: {
        index: '03',
        title: 'Frontend Capacity for Web Studios',
        text: 'Plugging into client and product teams with React, Next.js, TypeScript, and FSD on fixed-scope tasks or dedicated sprints. Direct communication with founders or tech leads, adhering strictly to repo standards and deadlines.',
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
    specs: {
      resultKey: 'Handover',
      resultVal: 'Full source code ownership & deployment to your server',
      stackKey: 'Tech Stack',
      stackVal: 'React, Next.js, TypeScript, Payload CMS, Docker',
      billingKey: 'Terms',
      billingVal: 'Contract & bank invoice; flexible payment options on request',
    },
    cta: 'Discuss Project on Telegram',
    ctaNote:
      'No formal spec needed — we will walk through your goals, outline the best approach, and confirm budget and dates. I reply within the day.',
    telegramPrefill:
      'Hello Alexander! I am interested in "{{track}}" ({{scope}}, timeline: {{timeline}}). When would be a good time to discuss the project?',
  },
  footer: {
    brandCopy: '© 2026 Alexander Bullo',
    separator: ' · ',
    github: 'GitHub',
    telegram: 'Telegram',
  },
} as const;
