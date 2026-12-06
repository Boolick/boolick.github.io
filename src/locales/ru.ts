export const ru = {
  meta: {
    title: 'Александр Булло — Сайты для бизнеса и Telegram Mini Apps',
    description:
      'Разрабатываю быстрые сайты, B2B-каталоги и сервисы внутри Telegram. Прямая работа с инженером, понятные сроки, передача кода и сервера вам.',
  },
  common: {
    opensInNewTab: 'откроется в новой вкладке',
    skipToContent: 'К содержанию',
  },
  header: {
    brand: 'Александр Булло',
    brandAria: 'Александр Булло — На главную',
    navAria: 'Основная навигация',
    navCases: 'Кейсы',
    navFormats: 'Сроки',
    langSwitch: 'EN',
    langAria: 'EN — English version',
    langTarget: 'en',
    themeAria: 'Переключить светлую или тёмную тему',
    themeTitle: 'Сменить тему',
    telegramCta: 'Telegram',
    telegramPrefill: 'Здравствуйте, Александр! Коротко о задаче: ',
  },
  hero: {
    headline: 'Разрабатываю сайты для бизнеса и сервисы в Telegram.',
    primaryCta: 'Рассчитать сроки',
    tabsAria: 'Выбрать направление работы',
    tabs: {
      catalog: {
        label: 'Каталог для бизнеса',
        subheadline:
          'Быстрый сайт с удобной панелью управления: менеджеры сами обновляют товары и цены без программиста, а заявки сразу приходят в Telegram. Запуск за 7–10 дней на вашем сервере.',
        secondaryCtaLabel: 'Живой кейс: dkmline.by ↗',
      },
      miniapp: {
        label: 'Сервис в Telegram',
        subheadline:
          'Telegram Mini Apps для записи на услуги, бронирования, мини-витрин и приёма оплат через Telegram Stars. Клиентам не нужно ничего скачивать — всё работает прямо внутри мессенджера.',
        secondaryCtaLabel: 'Открыть демо Takt в Telegram ↗',
        proofWebLabel: 'Веб-версия ↗',
      },
      outsource: {
        label: 'Для веб-студий',
        subheadline:
          'Усиливаю студии и команды на React, Next.js и TypeScript: работаю по вашим макетам и ТЗ, соблюдаю архитектуру репозитория (FSD) и сдаю чистые PR — без микроменеджмента.',
        secondaryCtaLabel: 'Код на GitHub ↗',
        proofLinkedinLabel: 'LinkedIn ↗',
      },
    },
  },
  showcase: {
    ariaLabel: 'Витрина проектов и решений',
    tabsAria: 'Переключение слайдов витрины',
    slideAria: 'Слайд {{num}}',
    slides: [
      {
        title: 'Каталог, которым легко управлять',
        subtitle:
          'Менеджеры сами обновляют товары и цены через удобную панель — без программиста',
      },
      {
        title: 'Заявки не теряются в почте',
        subtitle:
          'Обращения с сайта мгновенно приходят в Telegram-бот отдела продаж',
      },
      {
        title: 'Оплата прямо внутри Telegram',
        subtitle:
          'Клиент покупает доступ или услугу в два касания через Telegram Stars',
      },
      {
        title: 'Фронтенд-ресурс для веб-студий',
        subtitle:
          'React, Next.js и TypeScript в вашем репозитории по вашим правилам (FSD) — чистые PR без микроменеджмента',
      },
    ],
  },
  delivery: {
    ariaLabel: 'Сравнение витрины и админ-панели dkmline.by',
    pillsAria: 'Переключить режим просмотра: витрина или админка',
    sliderAria:
      'Сравнение интерфейса dkmline.by: витрина для клиентов и админка менеджера',
    title: 'Управляйте каталогом сами — без программиста.',
    subtitle:
      'Реальный пример проекта dkmline.by: потяните ползунок, чтобы сравнить витрину для покупателей и панель управления внутри.',
    pills: ['Витрина для клиентов', 'Админка менеджера'],
    imageAlts: [
      'Витрина каталога промышленной тары dkmline.by с фильтрами и карточками товаров',
      'Панель управления Payload CMS для dkmline.by с таблицей товаров и кнопками импорта/экспорта CSV',
    ],
    modeDescriptions: [
      'Быстрый каталог с фильтрами и статусом наличия. Заявки с кнопок сразу уходят менеджеру в Telegram.',
      'Панель на Payload CMS: редактирование товаров, фото, категорий, FAQ и импорт/экспорт через CSV — с встроенной инструкцией.',
    ],
    metrics: [
      {
        value: 'Без зависимости',
        label: 'Менеджеры обновляют ассортимент и наличие сами',
      },
      {
        value: 'Ваш сервер и код',
        label: 'Работает на Payload CMS и Docker без привязки ко мне',
      },
    ],
  },
  work: {
    ariaLabel: 'Кейсы и направления работы',
    sectionTitle: 'Кейсы',
    items: {
      dkm: {
        index: '01',
        title: 'B2B-каталог для dkmline.by',
        text: 'Рабочий каталог промышленной тары — откройте с телефона и проверьте скорость сами. Менеджеры сами добавляют и меняют товары, заявки приходят сразу в Telegram, всё работает на сервере заказчика (Next.js, Payload CMS, Docker).',
        linkLabel: 'Открыть dkmline.by ↗',
      },
      stars: {
        index: '02',
        title: 'Telegram Mini App — демо Takt и оплата Stars',
        text: 'Живое демо системы прямой записи, аренды и локальных ивентов прямо внутри Telegram (без установки приложения): клиентская витрина, защита от двойных броней и встроенный кабинет владельца. Также подключаю нативную оплату через Telegram Stars за 2–3 дня.',
        caption:
          'Интерактивная песочница: витрина клиента и кабинет владельца доступны без регистрации.',
        tgLabel: 'Открыть в Telegram ↗',
        webLabel: 'Веб-демо в браузере ↗',
      },
      outsource: {
        index: '03',
        title: 'Усиление команд и веб-студий',
        text: 'Задачи на React, Next.js, TypeScript и FSD для студий и продуктовых команд — фиксированный объём или спринты от недели. Работаю в вашем репозитории по вашим правилам, сдаю чистые PR, общаюсь напрямую с основателем или техлидом. Примеры кода — на GitHub.',
        linkLabel: 'Код на GitHub ↗',
      },
    },
  },
  configurator: {
    title: 'Ориентир по срокам',
    trackLabel: 'Задача',
    scopeLabel: 'Формат',
    tracks: {
      b2b: {
        label: 'Сайт / B2B-каталог',
      },
      miniapp: {
        label: 'Telegram Mini App / Stars',
      },
      outsource: {
        label: 'Помощь веб-студии',
      },
    },
    scopes: {
      module: 'Доработка / Интеграция',
      turnkey: 'Запуск под ключ',
      outsourceModule: 'Точечные задачи',
      sprint: 'Выделенный спринт',
    },
    timelines: {
      b2b: {
        module: '3–5 дней',
        turnkey: '7–10 дней',
      },
      miniapp: {
        module: '2–3 дня',
        turnkey: '5–8 дней',
      },
      outsource: {
        module: 'Старт за 1–2 дня',
        turnkey: 'Спринт от 1 недели',
      },
    },
    trackSpecs: {
      b2b: {
        resultKey: 'Владение',
        resultVal: 'Код, админка и сервер — ваши, без привязки ко мне',
        stackKey: 'Технологии',
        stackVal:
          'Next.js, Payload CMS, Docker — открытые распространённые инструменты, проект сможет вести любой разработчик',
      },
      miniapp: {
        resultKey: 'Владение',
        resultVal: 'Бот, код Mini App и хостинг — ваши',
        stackKey: 'Технологии',
        stackVal: 'Telegram Mini Apps · Telegram Stars',
      },
      outsource: {
        resultKey: 'Результат',
        resultVal: 'Чистые PR в ваш репозиторий по вашим правилам',
        stackKey: 'Технологии',
        stackVal: 'React, Next.js, TypeScript, FSD',
      },
    },
    billing: {
      key: 'Условия',
      val: 'Договор и безналичный расчёт; иные способы — по согласованию',
    },
    cta: 'Обсудить задачу в Telegram',
    ctaNote:
      'ТЗ не обязательно. Напишите 2–3 строки о задаче — в течение дня отвечу с вопросами и вариантом решения. Объём, бюджет и сроки фиксируем до старта работ.',
    telegramPrefill:
      'Здравствуйте, Александр! Интересует: {{track}} — {{scope}} (ориентир: {{timeline}}).\nКоротко о задаче: ',
  },
  footer: {
    brandCopy: '© 2026 Александр Булло',
    separator: ' · ',
    dkmline: 'dkmline.by',
    taktTg: 'Takt Mini App',
    taktWeb: 'Веб-демо Takt',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    telegram: 'Telegram',
  },
} as const;
