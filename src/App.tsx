import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { setAppLanguage, type SupportedLocale } from './i18n';
import { HeroMockup, type HeroMode } from './components/HeroMockup';
import { ShowcaseVisual } from './components/ShowcaseVisual';
import { PhoneVideoFrame } from './components/PhoneVideoFrame';

type TrackId = 'b2b' | 'miniapp' | 'outsource';
type ScopeId = 'module' | 'turnkey';
type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'alexander_bullo_theme';

function getInitialTheme(): ThemeMode {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') {
    return attr;
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'light';
}

const HERO_MODES: { id: HeroMode; dot: string }[] = [
  { id: 'catalog', dot: '#3D5740' },
  { id: 'miniapp', dot: '#2B5B78' },
  { id: 'outsource', dot: '#3A3F3D' },
];

const HERO_MODE_TO_TRACK: Record<HeroMode, TrackId> = {
  catalog: 'b2b',
  miniapp: 'miniapp',
  outsource: 'outsource',
};

const HERO_MODE_TO_SLIDE: Record<HeroMode, number> = {
  catalog: 0,
  miniapp: 2,
  outsource: 3,
};

const TRACK_OPTIONS: {
  id: TrackId;
  visualMode: HeroMode;
  dot: string;
}[] = [
  { id: 'b2b', visualMode: 'catalog', dot: '#3D5740' },
  { id: 'miniapp', visualMode: 'miniapp', dot: '#2B5B78' },
  { id: 'outsource', visualMode: 'outsource', dot: '#3A3F3D' },
];

const TELEGRAM_BASE_URL = 'https://t.me/AlexanderBullo';
const DKMLINE_URL = 'https://dkmline.by';
const TAKT_TG_URL = 'https://t.me/takt_slots_bot/app';
const TAKT_WEB_URL = 'https://taktdemo.netlify.app';
const GITHUB_URL = 'https://github.com/Boolick';
const LINKEDIN_URL = 'https://www.linkedin.com/in/alexanderbullo/';

const HERO_SECONDARY_HREF: Record<HeroMode, string> = {
  catalog: DKMLINE_URL,
  miniapp: TAKT_TG_URL,
  outsource: GITHUB_URL,
};

type Case2DemoId = 'booking' | 'rental' | 'stars';

const CASE2_DEMOS: {
  id: Case2DemoId;
  videoSrc: string;
  posterSrc: string;
}[] = [
  {
    id: 'booking',
    videoSrc: '/demos/takt-book-master.mp4',
    posterSrc: '/demos/takt-book-master-poster.jpg',
  },
  {
    id: 'rental',
    videoSrc: '/demos/takt-rental.mp4',
    posterSrc: '/demos/takt-rental-poster.jpg',
  },
  {
    id: 'stars',
    videoSrc: '/demos/tgstarts-game.mp4',
    posterSrc: '/demos/tgstarts-game-poster.jpg',
  },
];

function handleTabListKeyDown(
  e: KeyboardEvent<HTMLDivElement>,
  currentIdx: number,
  count: number,
  onSelect: (nextIdx: number) => void
) {
  let nextIdx: number | null = null;
  if (e.key === 'ArrowRight') {
    nextIdx = (currentIdx + 1) % count;
  } else if (e.key === 'ArrowLeft') {
    nextIdx = (currentIdx - 1 + count) % count;
  } else if (e.key === 'Home') {
    nextIdx = 0;
  } else if (e.key === 'End') {
    nextIdx = count - 1;
  }
  if (nextIdx === null) return;
  e.preventDefault();
  onSelect(nextIdx);
  const tabs = e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  tabs[nextIdx]?.focus();
}

export default function App() {
  const { t, i18n } = useTranslation();
  const currentLang: SupportedLocale =
    i18n.resolvedLanguage === 'en' ? 'en' : 'ru';

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [heroMode, setHeroMode] = useState<HeroMode>('catalog');
  const [showcaseIdx, setShowcaseIdx] = useState<number>(0);
  const [sliderPos, setSliderPos] = useState<number>(55);
  const [isDraggingSlider, setIsDraggingSlider] = useState<boolean>(false);
  const [track, setTrack] = useState<TrackId>('b2b');
  const [scope, setScope] = useState<ScopeId>('module');
  const [case2DemoIdx, setCase2DemoIdx] = useState<number>(0);
  const touchStartXRef = useRef<number | null>(null);
  const deliverySliderRef = useRef<HTMLDivElement | null>(null);

  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t('meta.description'));
    }
  }, [currentLang, t]);

  useEffect(() => {
    const rootEl = document.documentElement;
    rootEl.classList.remove('js-boot');
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        rootEl.classList.add('theme-ready');
      });
    });

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const hasFinePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;

    let cancelled = false;
    let cleanupHeroGl: (() => void) | null = null;
    let lenis: { raf: (time: number) => void; destroy: () => void } | null = null;
    let lenisRafId = 0;
    let idleHandle: number | null = null;
    let timeoutHandle: number | null = null;

    const initEnhancements = () => {
      if (cancelled) return;

      void import('./webgl/heroCanvas').then(({ initHeroCanvas }) => {
        if (!cancelled) {
          cleanupHeroGl = initHeroCanvas(heroCanvasRef.current);
        }
      });

      if (!prefersReduced && hasFinePointer) {
        void import('lenis').then(({ default: Lenis }) => {
          if (cancelled) return;
          lenis = new Lenis({
            duration: 1.0,
            easing: (val: number) => Math.min(1, 1.001 - Math.pow(2, -10 * val)),
            smoothWheel: true,
          });
          const rafLenis = (time: number) => {
            if (cancelled) return;
            lenis?.raf(time);
            lenisRafId = requestAnimationFrame(rafLenis);
          };
          lenisRafId = requestAnimationFrame(rafLenis);
        });
      }
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(initEnhancements, { timeout: 600 });
    } else {
      timeoutHandle = window.setTimeout(initEnhancements, 250);
    }

    let targetRotX = 0;
    let targetRotY = 0;
    let curRotX = 0;
    let curRotY = 0;
    let velX = 0;
    let velY = 0;
    let tiltRafId = 0;

    const stepTilt = () => {
      tiltRafId = 0;
      const ax = (targetRotX - curRotX) * 0.08;
      const ay = (targetRotY - curRotY) * 0.08;
      velX = (velX + ax) * 0.82;
      velY = (velY + ay) * 0.82;
      curRotX += velX;
      curRotY += velY;

      const settled =
        Math.abs(targetRotX - curRotX) < 0.01 &&
        Math.abs(targetRotY - curRotY) < 0.01 &&
        Math.abs(velX) < 0.01 &&
        Math.abs(velY) < 0.01;

      if (settled) {
        curRotX = targetRotX;
        curRotY = targetRotY;
        velX = 0;
        velY = 0;
      }

      if (tiltWrapRef.current) {
        tiltWrapRef.current.style.transform =
          settled && targetRotX === 0 && targetRotY === 0
            ? ''
            : `rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.transform =
          settled && targetRotX === 0 && targetRotY === 0
            ? ''
            : `translateX(${(-curRotY * 1.4).toFixed(1)}px) scale(${1 - Math.abs(curRotX) * 0.01})`;
      }

      if (!settled && !cancelled) {
        tiltRafId = requestAnimationFrame(stepTilt);
      }
    };

    const scheduleTilt = () => {
      if (tiltRafId === 0 && !cancelled) {
        tiltRafId = requestAnimationFrame(stepTilt);
      }
    };

    const heroStage = heroStageRef.current;
    const onHeroMove = (e: PointerEvent) => {
      if (!heroStage) return;
      const rect = heroStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = nx * 8;
      targetRotX = -ny * 6;
      scheduleTilt();
    };
    const onHeroLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
      scheduleTilt();
    };

    if (heroStage && tiltWrapRef.current && !prefersReduced) {
      heroStage.addEventListener('pointermove', onHeroMove);
      heroStage.addEventListener('pointerleave', onHeroLeave);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      if (idleHandle !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle);
      }
      if (tiltRafId !== 0) cancelAnimationFrame(tiltRafId);
      if (lenisRafId !== 0) cancelAnimationFrame(lenisRafId);
      cleanupHeroGl?.();
      lenis?.destroy();
      heroStage?.removeEventListener('pointermove', onHeroMove);
      heroStage?.removeEventListener('pointerleave', onHeroLeave);
    };
  }, []);

  const toggleLanguage = () => {
    setAppLanguage(currentLang === 'ru' ? 'en' : 'ru');
  };

  const deliveryIdx: 0 | 1 = sliderPos >= 50 ? 0 : 1;

  const updateSliderFromClientX = (clientX: number) => {
    const el = deliverySliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nextPos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(100, Math.max(0, nextPos)));
  };

  const selectDeliveryMode = (idx: 0 | 1) => {
    setIsDraggingSlider(false);
    setSliderPos(idx === 0 ? 82 : 18);
  };

  const selectHeroMode = (mode: HeroMode) => {
    setHeroMode(mode);
    setTrack(HERO_MODE_TO_TRACK[mode]);
    setShowcaseIdx(HERO_MODE_TO_SLIDE[mode]);
  };

  const heroModeIdx = HERO_MODES.findIndex((item) => item.id === heroMode);

  const selectedTrackMeta =
    TRACK_OPTIONS.find((item) => item.id === track) ?? TRACK_OPTIONS[0];

  const isOutsourceTrack = track === 'outsource';
  const formattedTimeline = t(`configurator.timelines.${track}.${scope}`);

  const scopeOptionOneLabel = isOutsourceTrack
    ? t('configurator.scopes.outsourceModule')
    : t('configurator.scopes.module');

  const scopeOptionTwoLabel = isOutsourceTrack
    ? t('configurator.scopes.sprint')
    : t('configurator.scopes.turnkey');

  const activeScopeDisplayLabel =
    scope === 'module' ? scopeOptionOneLabel : scopeOptionTwoLabel;

  const activeTrackDisplayLabel = t(`configurator.tracks.${track}.label`);
  const activeCase2Demo = CASE2_DEMOS[case2DemoIdx] ?? CASE2_DEMOS[0];

  const prefillText = t('configurator.telegramPrefill', {
    track: activeTrackDisplayLabel,
    scope: activeScopeDisplayLabel,
    timeline: formattedTimeline,
  });
  const configuratorTelegramHref = `${TELEGRAM_BASE_URL}?text=${encodeURIComponent(prefillText)}`;
  const headerTelegramHref = `${TELEGRAM_BASE_URL}?text=${encodeURIComponent(t('header.telegramPrefill'))}`;
  const newTabNotice = (
    <span className="visually-hidden"> ({t('common.opensInNewTab')})</span>
  );

  return (
    <>
      <a href="#main" className="skip-link">
        {t('common.skipToContent')}
      </a>

      <div className="grain-overlay" aria-hidden="true" />

      <header className="site-header" id="site-header">
        <div className="container header-inner">
          <a
            href="#hero"
            className="brand-lockup"
            aria-label={t('header.brandAria')}
          >
            <svg
              className="brand-mark"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2.5"
                y="2.5"
                width="19"
                height="19"
                rx="4.5"
                stroke="currentColor"
                strokeWidth="1.9"
              />
              <path
                d="M7.5 8.5H13.5C15.1569 8.5 16.5 9.61929 16.5 11C16.5 12.1 15.65 13 14.4 13.3C15.85 13.55 16.9 14.65 16.9 16C16.9 17.5 15.5 18.5 13.8 18.5H7.5V8.5Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            <span className="brand-wordmark">{t('header.brand')}</span>
          </a>

          <nav className="header-nav" aria-label={t('header.navAria')}>
            <a href="#work" className="nav-link">
              {t('header.navCases')}
            </a>
            <a href="#configurator" className="nav-link">
              {t('header.navFormats')}
            </a>

            <button
              type="button"
              className="lang-toggle"
              lang={t('header.langTarget')}
              aria-label={t('header.langAria')}
              onClick={toggleLanguage}
            >
              {t('header.langSwitch')}
            </button>

            <button
              type="button"
              className="icon-btn theme-toggle"
              id="theme-toggle"
              aria-label={t('header.themeAria')}
              aria-pressed={theme === 'dark'}
              title={t('header.themeTitle')}
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              <svg
                id="theme-icon-sun"
                width="17"
                height="17"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="128"
                  cy="128"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="18"
                />
                <line x1="128" y1="24" x2="128" y2="44" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="128" y1="212" x2="128" y2="232" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="24" y1="128" x2="44" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="212" y1="128" x2="232" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="54" x2="68" y2="68" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="188" x2="202" y2="202" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="202" x2="68" y2="188" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="68" x2="202" y2="54" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              </svg>
              <svg
                id="theme-icon-moon"
                width="17"
                height="17"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M210.69 158.18A96.78 96.78 0 0 1 192 160 96.11 96.11 0 0 1 96 64a96.78 96.78 0 0 1 1.82-18.69A96.04 96.04 0 1 0 210.69 158.18Z"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <a
              href={headerTelegramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm header-cta"
            >
              {t('header.telegramCta')}
              {newTabNotice}
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* SECTION 1: Open 2-Column Hero */}
        <section id="hero" className="page-section hero-section">
          <canvas
            ref={heroCanvasRef}
            id="hero-gl-canvas"
            className="hero-canvas"
            aria-hidden="true"
          />

          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title">{t('hero.headline')}</h1>

              <div
                className="hero-swatches"
                role="tablist"
                aria-label={t('hero.tabsAria')}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    heroModeIdx >= 0 ? heroModeIdx : 0,
                    HERO_MODES.length,
                    (nextIdx) => selectHeroMode(HERO_MODES[nextIdx].id)
                  )
                }
              >
                {HERO_MODES.map((item) => {
                  const isActive = heroMode === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`hero-tab-${item.id}`}
                      type="button"
                      role="tab"
                      tabIndex={isActive ? 0 : -1}
                      className={`swatch-btn${isActive ? ' is-active' : ''}`}
                      aria-selected={isActive}
                      aria-controls={`hero-panel-${item.id}`}
                      onClick={() => selectHeroMode(item.id)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ background: item.dot }}
                      />
                      <span className="swatch-label">
                        {t(`hero.tabs.${item.id}.label`)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hero-sub-stack">
                {HERO_MODES.map((item) => {
                  const isActive = heroMode === item.id;
                  return (
                    <div
                      key={item.id}
                      id={`hero-panel-${item.id}`}
                      role="tabpanel"
                      aria-labelledby={`hero-tab-${item.id}`}
                      aria-hidden={!isActive}
                      inert={!isActive}
                      className={`hero-sub-item${isActive ? ' is-active' : ''}`}
                    >
                      <p>{t(`hero.tabs.${item.id}.subheadline`)}</p>
                      {item.id === 'miniapp' && (
                        <div className="hero-proof-links">
                          <a
                            href={TAKT_WEB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link hero-proof-link"
                            tabIndex={isActive ? undefined : -1}
                          >
                            {t('hero.tabs.miniapp.proofWebLabel')}
                            {newTabNotice}
                          </a>
                        </div>
                      )}
                      {item.id === 'outsource' && (
                        <div className="hero-proof-links">
                          <a
                            href={LINKEDIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link hero-proof-link"
                            tabIndex={isActive ? undefined : -1}
                          >
                            {t('hero.tabs.outsource.proofLinkedinLabel')}
                            {newTabNotice}
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="hero-actions">
                <a
                  href="#configurator"
                  className="btn btn-primary"
                  onClick={() => setTrack(HERO_MODE_TO_TRACK[heroMode])}
                >
                  {t('hero.primaryCta')}
                </a>
                <div className="hero-secondary-cta-stack">
                  {HERO_MODES.map((item) => {
                    const isActive = heroMode === item.id;
                    return (
                      <a
                        key={item.id}
                        href={HERO_SECONDARY_HREF[item.id]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-hidden={!isActive}
                        inert={!isActive}
                        tabIndex={isActive ? undefined : -1}
                        className={`btn btn-ghost hero-secondary-cta-item${
                          isActive ? ' is-active' : ''
                        }`}
                      >
                        {t(`hero.tabs.${item.id}.secondaryCtaLabel`)}
                        {newTabNotice}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="hero-stage" ref={heroStageRef} id="hero-stage">
              <div
                className="flask-tilt-wrap hero-mockup-wrap"
                ref={tiltWrapRef}
                id="hero-tilt-wrap"
              >
                <HeroMockup mode={heroMode} priority />
              </div>
              <div
                className="flask-shadow"
                ref={shadowRef}
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* SHOWCASE CAROUSEL: 4-Slide Architectural Vector Showcase */}
        <section
          id="showcase"
          className="showcase-carousel-section"
          aria-label={t('showcase.ariaLabel')}
        >
          <div className="container">
            <div
              className="showcase-mock-frame"
              onClick={() => setShowcaseIdx((prev) => (prev + 1) % 4)}
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                const deltaX = endX - touchStartXRef.current;
                touchStartXRef.current = null;
                if (Math.abs(deltaX) > 36) {
                  setShowcaseIdx((prev) =>
                    deltaX < 0 ? (prev + 1) % 4 : (prev + 3) % 4
                  );
                }
              }}
            >
              <ShowcaseVisual slideIndex={showcaseIdx} />

              <div className="showcase-mock-caption">
                <span className="visually-hidden" aria-live="polite">
                  {t(`showcase.slides.${showcaseIdx}.title`)} —{' '}
                  {t(`showcase.slides.${showcaseIdx}.subtitle`)}
                </span>
                {[0, 1, 2, 3].map((idx) => {
                  const isActive = showcaseIdx === idx;
                  return (
                    <div
                      key={idx}
                      id={`showcase-panel-${idx}`}
                      role="tabpanel"
                      aria-labelledby={`showcase-tab-${idx}`}
                      aria-hidden={!isActive}
                      inert={!isActive}
                      className={`showcase-caption-item${
                        isActive ? ' is-active' : ''
                      }`}
                    >
                      <p className="showcase-mock-title">
                        {t(`showcase.slides.${idx}.title`)}
                      </p>
                      <p className="showcase-mock-sub">
                        {t(`showcase.slides.${idx}.subtitle`)}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div
                className="showcase-mock-pill"
                role="tablist"
                aria-label={t('showcase.tabsAria')}
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) =>
                  handleTabListKeyDown(e, showcaseIdx, 4, (nextIdx) =>
                    setShowcaseIdx(nextIdx)
                  )
                }
              >
                {[0, 1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    id={`showcase-tab-${idx}`}
                    type="button"
                    role="tab"
                    tabIndex={showcaseIdx === idx ? 0 : -1}
                    aria-selected={showcaseIdx === idx}
                    aria-controls={`showcase-panel-${idx}`}
                    aria-label={t('showcase.slideAria', { num: idx + 1 })}
                    className={`showcase-dash-btn${
                      showcaseIdx === idx ? ' is-active' : ''
                    }`}
                    onClick={() => setShowcaseIdx(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DELIVERY SECTION: Two-Column Open Editorial (Draggable Split Comparison + 2 Toggle Pills + 2 Big Numbers) */}
        <section
          id="delivery"
          className="delivery-section"
          aria-label={t('delivery.ariaLabel')}
        >
          <div className="container delivery-grid">
            <div
              ref={deliverySliderRef}
              className={`delivery-slider${
                isDraggingSlider ? ' is-dragging' : ''
              }`}
              onPointerDown={(e) => {
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                setIsDraggingSlider(true);
                updateSliderFromClientX(e.clientX);
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  // Pointer capture unsupported in some synthetic event environments
                }
              }}
              onPointerMove={(e) => {
                if (!isDraggingSlider) return;
                updateSliderFromClientX(e.clientX);
              }}
              onPointerUp={(e) => {
                if (!isDraggingSlider) return;
                setIsDraggingSlider(false);
                try {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                } catch {
                  // Ignore release error
                }
              }}
              onPointerCancel={() => setIsDraggingSlider(false)}
            >
              {/* Bottom / Right Layer: Manager Admin Panel */}
              <div className="delivery-layer delivery-layer-turnkey">
                <span className="delivery-corner-badge is-right">
                  {t('delivery.pills.1')}
                </span>
                <img
                  src="/screenshots/compare__dkmline__right-admin.webp"
                  alt={t('delivery.imageAlts.1')}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="delivery-screenshot"
                />
              </div>

              {/* Top / Left Layer: Customer Storefront (Clipped via clip-path) */}
              <div
                className="delivery-layer delivery-layer-sprint"
                style={{
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <span className="delivery-corner-badge is-left">
                  {t('delivery.pills.0')}
                </span>
                <img
                  src="/screenshots/compare__dkmline__left-storefront.webp"
                  alt={t('delivery.imageAlts.0')}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="delivery-screenshot"
                />
              </div>

              {/* Tactile Vertical Handle */}
              <div
                className="delivery-slider-handle"
                style={{ left: `${sliderPos}%` }}
                aria-hidden="true"
              >
                <span className="delivery-slider-line" />
                <span className="delivery-slider-knob">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M9 7L4 12L9 17M15 7L20 12L15 17"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              {/* Accessible Keyboard Range Control */}
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(sliderPos)}
                aria-label={t('delivery.sliderAria')}
                aria-valuetext={
                  deliveryIdx === 0
                    ? t('delivery.pills.0')
                    : t('delivery.pills.1')
                }
                className="delivery-slider-range"
                onChange={(e) => {
                  setIsDraggingSlider(false);
                  setSliderPos(Number(e.target.value));
                }}
              />
            </div>

            <div className="delivery-copy">
              <h2 className="delivery-title">{t('delivery.title')}</h2>
              <p className="delivery-subtitle">{t('delivery.subtitle')}</p>

              <div
                className="delivery-pills"
                role="tablist"
                aria-label={t('delivery.pillsAria')}
                onKeyDown={(e) =>
                  handleTabListKeyDown(e, deliveryIdx, 2, (nextIdx) =>
                    selectDeliveryMode(nextIdx === 0 ? 0 : 1)
                  )
                }
              >
                {([0, 1] as const).map((idx) => {
                  const isActive = deliveryIdx === idx;
                  return (
                    <button
                      key={idx}
                      id={`delivery-tab-${idx}`}
                      type="button"
                      role="tab"
                      tabIndex={isActive ? 0 : -1}
                      aria-selected={isActive}
                      aria-controls={`delivery-panel-${idx}`}
                      className={`pill-option delivery-pill${
                        isActive ? ' is-active' : ''
                      }`}
                      onClick={() => selectDeliveryMode(idx)}
                    >
                      <span
                        className="dot"
                        style={{
                          background: idx === 0 ? '#2B5B78' : '#3D5740',
                        }}
                      />
                      <span>{t(`delivery.pills.${idx}`)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="delivery-caption-stack">
                {([0, 1] as const).map((idx) => {
                  const isActive = deliveryIdx === idx;
                  return (
                    <p
                      key={idx}
                      id={`delivery-panel-${idx}`}
                      role="tabpanel"
                      aria-labelledby={`delivery-tab-${idx}`}
                      aria-hidden={!isActive}
                      inert={!isActive}
                      className={`delivery-status-caption${
                        isActive ? ' is-active' : ''
                      }`}
                    >
                      {t(`delivery.modeDescriptions.${idx}`)}
                    </p>
                  );
                })}
              </div>

              <div className="delivery-metrics">
                {([0, 1] as const).map((idx) => {
                  const isActive = deliveryIdx === idx;
                  return (
                    <div
                      key={idx}
                      className={`delivery-metric-item${
                        isActive ? ' is-active' : ''
                      }`}
                    >
                      <span className="delivery-metric-value">
                        {t(`delivery.metrics.${idx}.value`)}
                      </span>
                      <span className="delivery-metric-label">
                        {t(`delivery.metrics.${idx}.label`)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Open Borderless Editorial List */}
        <section
          id="work"
          className="page-section editorial-section"
          aria-label={t('work.ariaLabel')}
        >
          <div className="container">
            <h2 className="visually-hidden">{t('work.sectionTitle')}</h2>
            <div className="editorial-list">
              <article className="editorial-row">
                <span className="editorial-index">
                  {t('work.items.dkm.index')}
                </span>
                <div className="editorial-body">
                  <div className="editorial-head">
                    <h3 className="editorial-title">
                      {t('work.items.dkm.title')}
                    </h3>
                    <a
                      href={DKMLINE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      {t('work.items.dkm.linkLabel')}
                      {newTabNotice}
                    </a>
                  </div>
                  <p className="editorial-text">{t('work.items.dkm.text')}</p>
                </div>
              </article>

              <article className="editorial-row has-demo">
                <span className="editorial-index">
                  {t('work.items.stars.index')}
                </span>
                <div className="editorial-body">
                  <div className="editorial-split">
                    <div className="editorial-split-copy">
                      <div className="editorial-head">
                        <h3 className="editorial-title">
                          {t('work.items.stars.title')}
                        </h3>
                      </div>
                      <p className="editorial-text">
                        {t('work.items.stars.text')}
                      </p>
                      <p className="editorial-caption">
                        {t('work.items.stars.caption')}
                      </p>
                      <div className="editorial-actions">
                        <a
                          href={TAKT_TG_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary editorial-btn"
                        >
                          {t('work.items.stars.tgLabel')}
                          {newTabNotice}
                        </a>
                        <a
                          href={TAKT_WEB_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost editorial-btn"
                        >
                          {t('work.items.stars.webLabel')}
                          {newTabNotice}
                        </a>
                      </div>
                    </div>

                    <div className="editorial-split-media">
                      <div
                        id="case2-demo-panel"
                        role="tabpanel"
                        aria-labelledby={`case2-demo-tab-${activeCase2Demo.id}`}
                        className="demo-phone-panel"
                      >
                        <PhoneVideoFrame
                          videoSrc={activeCase2Demo.videoSrc}
                          posterSrc={activeCase2Demo.posterSrc}
                          ariaLabel={t(
                            `work.items.stars.demos.tabs.${activeCase2Demo.id}.ariaLabel`
                          )}
                          playLabel={t('work.items.stars.demos.playAria')}
                          pauseLabel={t('work.items.stars.demos.pauseAria')}
                          caption={t(
                            `work.items.stars.demos.tabs.${activeCase2Demo.id}.ariaLabel`
                          )}
                          aspectRatio="9 / 19"
                        />
                      </div>

                      <div
                        className="demo-switcher"
                        role="tablist"
                        aria-label={t('work.items.stars.demos.switcherAria')}
                        onKeyDown={(e) =>
                          handleTabListKeyDown(
                            e,
                            case2DemoIdx,
                            CASE2_DEMOS.length,
                            (nextIdx) => setCase2DemoIdx(nextIdx)
                          )
                        }
                      >
                        {CASE2_DEMOS.map((demo, idx) => {
                          const isActive = case2DemoIdx === idx;
                          return (
                            <button
                              key={demo.id}
                              id={`case2-demo-tab-${demo.id}`}
                              type="button"
                              role="tab"
                              tabIndex={isActive ? 0 : -1}
                              aria-selected={isActive}
                              aria-controls="case2-demo-panel"
                              className={`demo-tab-btn${
                                isActive ? ' is-active' : ''
                              }`}
                              onClick={() => setCase2DemoIdx(idx)}
                            >
                              {t(`work.items.stars.demos.tabs.${demo.id}.label`)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <article className="editorial-row">
                <span className="editorial-index">
                  {t('work.items.outsource.index')}
                </span>
                <div className="editorial-body">
                  <div className="editorial-head">
                    <h3 className="editorial-title">
                      {t('work.items.outsource.title')}
                    </h3>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      {t('work.items.outsource.linkLabel')}
                      {newTabNotice}
                    </a>
                  </div>
                  <p className="editorial-text">
                    {t('work.items.outsource.text')}
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 3: Open Material Configurator */}
        <section id="configurator" className="page-section order-section">
          <div className="container order-grid">
            <div className="order-visual-wrap" id="configurator-preview">
              <HeroMockup mode={selectedTrackMeta.visualMode} />
            </div>

            <div className="order-panel">
              <h2 className="section-title">{t('configurator.title')}</h2>
              <div className="order-price-stack" id="configurator-timeline">
                <span
                  className="visually-hidden"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {formattedTimeline}
                </span>
                {TRACK_OPTIONS.flatMap((opt) =>
                  (['module', 'turnkey'] as const).map((sc) => {
                    const isActive = track === opt.id && scope === sc;
                    return (
                      <span
                        key={`${opt.id}-${sc}`}
                        aria-hidden={!isActive}
                        inert={!isActive}
                        className={`order-price order-price-item${
                          isActive ? ' is-active' : ''
                        }`}
                      >
                        {t(`configurator.timelines.${opt.id}.${sc}`)}
                      </span>
                    );
                  })
                )}
              </div>

              <div className="config-group">
                <span className="config-label" id="configurator-track-label">
                  {t('configurator.trackLabel')}
                </span>
                <div
                  className="option-row"
                  id="configurator-track-row"
                  role="group"
                  aria-labelledby="configurator-track-label"
                >
                  {TRACK_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`pill-option${
                        track === opt.id ? ' is-active' : ''
                      }`}
                      aria-pressed={track === opt.id}
                      onClick={() => setTrack(opt.id)}
                    >
                      <span
                        className="dot"
                        style={{ background: opt.dot }}
                      />
                      {t(`configurator.tracks.${opt.id}.label`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="config-group">
                <span className="config-label" id="configurator-scope-label">
                  {t('configurator.scopeLabel')}
                </span>
                <div
                  className="option-row"
                  id="configurator-scope-row"
                  role="group"
                  aria-labelledby="configurator-scope-label"
                >
                  <button
                    type="button"
                    className={`pill-option${
                      scope === 'module' ? ' is-active' : ''
                    }`}
                    aria-pressed={scope === 'module'}
                    onClick={() => setScope('module')}
                  >
                    <span className="pill-label-stack">
                      <span
                        aria-hidden={isOutsourceTrack}
                        className={`pill-label-item${
                          !isOutsourceTrack ? ' is-active' : ''
                        }`}
                      >
                        {t('configurator.scopes.module')}
                      </span>
                      <span
                        aria-hidden={!isOutsourceTrack}
                        className={`pill-label-item${
                          isOutsourceTrack ? ' is-active' : ''
                        }`}
                      >
                        {t('configurator.scopes.outsourceModule')}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className={`pill-option${
                      scope === 'turnkey' ? ' is-active' : ''
                    }`}
                    aria-pressed={scope === 'turnkey'}
                    onClick={() => setScope('turnkey')}
                  >
                    <span className="pill-label-stack">
                      <span
                        aria-hidden={isOutsourceTrack}
                        className={`pill-label-item${
                          !isOutsourceTrack ? ' is-active' : ''
                        }`}
                      >
                        {t('configurator.scopes.turnkey')}
                      </span>
                      <span
                        aria-hidden={!isOutsourceTrack}
                        className={`pill-label-item${
                          isOutsourceTrack ? ' is-active' : ''
                        }`}
                      >
                        {t('configurator.scopes.sprint')}
                      </span>
                    </span>
                  </button>
                </div>
              </div>

              <div className="spec-list">
                <div className="spec-row spec-row-stack">
                  {TRACK_OPTIONS.map((opt) => {
                    const isActive = track === opt.id;
                    return (
                      <div
                        key={opt.id}
                        aria-hidden={!isActive}
                        inert={!isActive}
                        className={`spec-row-variant${
                          isActive ? ' is-active' : ''
                        }`}
                      >
                        <span className="spec-key">
                          {t(`configurator.trackSpecs.${opt.id}.resultKey`)}
                        </span>
                        <span className="spec-val">
                          {t(`configurator.trackSpecs.${opt.id}.resultVal`)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="spec-row spec-row-stack">
                  {TRACK_OPTIONS.map((opt) => {
                    const isActive = track === opt.id;
                    return (
                      <div
                        key={opt.id}
                        aria-hidden={!isActive}
                        inert={!isActive}
                        className={`spec-row-variant${
                          isActive ? ' is-active' : ''
                        }`}
                      >
                        <span className="spec-key">
                          {t(`configurator.trackSpecs.${opt.id}.stackKey`)}
                        </span>
                        <span className="spec-val">
                          {t(`configurator.trackSpecs.${opt.id}.stackVal`)}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="spec-row">
                  <span className="spec-key">
                    {t('configurator.billing.key')}
                  </span>
                  <span className="spec-val">
                    {t('configurator.billing.val')}
                  </span>
                </div>
              </div>

              <a
                href={configuratorTelegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-full"
                id="configurator-telegram-cta"
              >
                {t('configurator.cta')}
                {newTabNotice}
              </a>
              <p className="order-cta-note">{t('configurator.ctaNote')}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-line">
            <span>{t('footer.brandCopy')}</span>
            <span aria-hidden="true">{t('footer.separator')}</span>
            <a
              href={DKMLINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {t('footer.dkmline')}
              {newTabNotice}
            </a>
            <span aria-hidden="true">{t('footer.separator')}</span>
            <a
              href={TAKT_TG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {t('footer.taktTg')}
              {newTabNotice}
            </a>
            <span aria-hidden="true">{t('footer.separator')}</span>
            <a
              href={TAKT_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {t('footer.taktWeb')}
              {newTabNotice}
            </a>
            <span aria-hidden="true">{t('footer.separator')}</span>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {t('footer.github')}
              {newTabNotice}
            </a>
            <span aria-hidden="true">{t('footer.separator')}</span>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {t('footer.linkedin')}
              {newTabNotice}
            </a>
            <span aria-hidden="true">{t('footer.separator')}</span>
            <a
              href={TELEGRAM_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {t('footer.telegram')}
              {newTabNotice}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
