export const ru = {
  meta: {
    title: 'Александр Булло — Веб-продукты и Telegram Mini Apps',
    description:
      'B2B-каталоги на Next.js и Payload CMS, оплата в Telegram Stars и фронтенд на субподряд для студий.',
  },
  header: {
    brand: 'Александр Булло',
    brandAria: 'Александр Булло — На главную',
    navAria: 'Основная навигация',
    navCases: 'Кейсы',
    navFormats: 'Форматы',
    langSwitch: 'EN',
    langAria: 'Switch language to English',
    themeAria: 'Переключить светлую или тёмную тему',
    themeTitle: 'Сменить тему',
    telegramCta: 'Telegram',
    telegramAria: 'Написать Александру Булло в Telegram',
  },
  hero: {
    headline: 'Делаю быстрые веб-продукты и Telegram Mini Apps.',
    subheadline:
      'B2B-каталоги на Next.js и Payload CMS, оплата в Telegram Stars и фронтенд на субподряд для студий.',
    primaryCta: 'Оценить задачу',
    secondaryCta: 'dkmline.by ↗',
    secondaryCtaAria: 'Открыть DKMline.by в новой вкладке',
    tabsAria: 'Выбрать направление разработки',
    tabs: {
      catalog: {
        label: 'B2B-каталог',
      },
      miniapp: {
        label: 'TG Mini App + Stars',
      },
      outsource: {
        label: 'Субподряд студиям',
      },
    },
  },
  showcase: {
    ariaLabel: 'Витрина проектов и решений',
    tabsAria: 'Переключение слайдов витрины',
    slideAria: 'Слайд {{num}}',
    slides: [
      {
        title: 'B2B-каталог dkmline.by',
        subtitle: 'Next.js 16 · Payload CMS · Docker',
      },
      {
        title: 'Заявки сразу в Telegram',
        subtitle: 'Автозаполнение формы и отправка в бот клиента',
      },
      {
        title: 'Telegram Mini Apps + Stars',
        subtitle: 'Нативная оплата внутри Telegram за 2–3 дня',
      },
      {
        title: 'Фронтенд для веб-студий',
        subtitle: 'React, TypeScript, Next.js и архитектура FSD',
      },
    ],
  },
  delivery: {
    ariaLabel: 'Форматы подключения и сроки',
    pillsAria: 'Выбрать формат работы',
    sliderAria: 'Сравнение форматов: спринт или продукт под ключ',
    title: 'Точечно в задачу или продукт под ключ.',
    subtitle:
      'Подключаюсь к вашему коду и архитектуре или собираю сервис с нуля — с деплоем в Docker на ваш сервер.',
    pills: ['Интеграция / Спринт', 'Продукт под ключ'],
    modeDescriptions: [
      'Режим спринта: точечное подключение к вашему коду, интеграция Telegram Stars и новых модулей.',
      'Режим под ключ: проектирование, разработка сервиса с нуля и деплой в Docker на ваш сервер.',
    ],
    metrics: [
      {
        value: '2–3 дня',
        label: 'Интеграция Stars и модулей',
      },
      {
        value: '7–10 дней',
        label: 'B2B-каталог или MVP',
      },
    ],
  },
  work: {
    ariaLabel: 'Кейсы и направления работы',
    items: {
      dkm: {
        index: '01',
        title: 'B2B-каталог dkmline.by',
        text: 'Коммерческий каталог промышленной тары на Next.js и Payload CMS. Заявки с сайта сразу уходят в Telegram-бот, проект развёрнут в Docker.',
        linkLabel: 'dkmline.by ↗',
        linkAria: 'Открыть сайт dkmline.by в новой вкладке',
      },
      stars: {
        index: '02',
        title: 'Telegram Mini Apps и Stars',
        text: 'Собираю мини-приложения под ключ и встраиваю нативную оплату в Telegram Stars за 2–3 дня.',
      },
      outsource: {
        index: '03',
        title: 'Субподряд для веб-студий',
        text: 'Подключаюсь к задачам на React, Next.js, TypeScript и FSD по фиксу или почасовке. Работаю напрямую с лидом или основателем.',
      },
    },
  },
  configurator: {
    title: 'Оценка задачи',
    trackLabel: 'Направление',
    scopeLabel: 'Формат',
    tracks: {
      b2b: {
        label: 'B2B-сайт / Каталог',
      },
      miniapp: {
        label: 'TG Mini App / Stars',
      },
      outsource: {
        label: 'Аутсорс для студии',
      },
    },
    scopes: {
      module: 'Модуль / Интеграция',
      turnkey: 'Под ключ (MVP)',
      sprint: 'Full-time спринт',
    },
    priceHourly: '$15/h',
    specs: {
      stackKey: 'Стек',
      stackVal: 'React, Next.js, TypeScript, Payload CMS',
      deployKey: 'Деплой',
      deployVal: 'Docker на ваш VPS + Git',
      billingKey: 'Оплата',
      billingVal: 'USDT или безнал',
    },
    cta: 'Обсудить в Telegram — {{price}}',
    telegramPrefill:
      'Привет, Александр! Интересует направление «{{track}}», формат «{{scope}}» (ориентир {{price}}). Обсудим задачу?',
  },
  footer: {
    brandCopy: '© 2026 Александр Булло',
    separator: ' · ',
    github: 'GitHub',
    telegram: 'Telegram',
  },
} as const;
