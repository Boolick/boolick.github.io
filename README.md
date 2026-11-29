# Александр Булло — Веб-разработка и Telegram Mini Apps

Коммерческая визитка и презентация B2B-услуг Александра Булло: быстрые веб-продукты и каталоги на Next.js и Payload CMS, интеграция оплаты в Telegram Stars, а также фронтенд-разработка на субподряд для веб-студий.

## Что предлагает страница

- **B2B-сайты и каталоги:** разработка на Next.js, TypeScript и Payload CMS с отправкой заявок напрямую в Telegram-бот и деплоем в Docker на сервер клиента (живой кейс: [dkmline.by](https://dkmline.by)).
- **Telegram Mini Apps + Stars:** мини-приложения под ключ и интеграция нативной оплаты в Telegram Stars за 2–3 дня.
- **Субподряд для студий:** подключение к проектам на React, Next.js, TypeScript и архитектуре FSD (фикс или почасовая ставка).
- **Интерактивный калькулятор оценки:** выбор направления и формата работы с переходом в [Telegram](https://t.me/AlexanderBullo) и предзаполненным брифом.

## Стек и особенности реализации

- **Frontend:** React 19, TypeScript 7 (`strict`), Vite 8
- **Локализация:** `i18next` / `react-i18next` (RU / EN с сохранением выбранного языка в `localStorage`)
- **Визуал и анимация:** процедурный WebGL2-фон с поддержкой `prefers-reduced-motion`, GSAP + Lenis, векторные архитектурные схемы, светлая и тёмная темы
- **Безопасность:** production-CSP в собранном `dist/index.html`, `Referrer-Policy`, `rel="noopener noreferrer"` на всех внешних ссылках, отсутствие source maps в production-сборке
- **SEO и Agentic Browsing (ARD):** `public/llms.txt`, `public/.well-known/ai-catalog.json`, `public/.well-known/ard.json` и `<link rel="ai-catalog" / "ard">` в `index.html`

## Локальный запуск

Требуется **Node.js 22+** (рекомендуется LTS 24).

```bash
# Установка зависимостей
npm ci

# Запуск dev-сервера (http://127.0.0.1:3000)
npm run dev

# Проверка типов TypeScript
npm run lint

# Проверка безопасности зависимостей
npm audit

# Сборка production-версии в ./dist
npm run build

# Локальный предпросмотр production-сборки (http://localhost:4173)
npm run preview
```

## Деплой на GitHub Pages

Проект настроен для автоматического деплоя через GitHub Actions (`.github/workflows/deploy.yml`) и использует относительный `base: './'` в `vite.config.ts`, поэтому корректно работает как на корневом домене (`https://<username>.github.io/`), так и в подкаталоге проекта (`https://<username>.github.io/<repo>/`).

1. Создайте репозиторий на GitHub и запушьте проект в ветку `main`:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "chore: prepare commercial landing for GitHub Pages"
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. В настройках репозитория на GitHub откройте **Settings → Pages**.
3. В разделе **Build and deployment → Source** выберите **GitHub Actions**.
4. После завершения workflow `Deploy to GitHub Pages` сайт будет опубликован по URL из вкладки Actions / Settings → Pages.

> **Совет по SEO и AI-индексации после публикации:** когда получите финальный URL сайта на GitHub Pages (или подключите свой домен), при желании добавьте `public/sitemap.xml`, строку `Sitemap: https://<ваш-домен>/sitemap.xml` в `public/robots.txt`, а также запись `llms.txt` (`"type": "text/markdown"`, `"url": "https://<ваш-домен>/llms.txt"`) в `public/.well-known/ai-catalog.json` и `public/.well-known/ard.json`.

## Кастомизация контента

- **Тексты, тарифы и кейсы:** `src/locales/ru.ts` и `src/locales/en.ts`
- **Ссылки, контакты и логика оценки:** `src/App.tsx`
- **Векторные схемы витрины и блока форматов:** `src/components/ShowcaseVisual.tsx` и `src/components/HeroMockup.tsx` (при желании схемы в витрине можно заменить на реальные скриншоты проектов в `public/`)

