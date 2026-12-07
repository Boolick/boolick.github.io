import { useEffect, useRef, useState } from 'react';

export type HeroMode = 'catalog' | 'miniapp' | 'outsource';

interface HeroMockupProps {
  mode: HeroMode;
  priority?: boolean;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const PR_FILES = [
  { path: 'src/widgets/catalog-grid/CatalogGrid.tsx', add: '+142', del: '−18' },
  { path: 'src/features/filter-bar/useFilters.ts', add: '+64', del: '−9' },
] as const;

export function HeroMockup({ mode, priority = false }: HeroMockupProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isInView, setIsInView] = useState<boolean>(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    getInitialReducedMotion
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', onChange);
    return () => {
      mediaQuery.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting && entry.intersectionRatio >= 0.15);
      },
      { threshold: [0, 0.15, 0.4] }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const shouldPlay =
      mode === 'miniapp' && isInView && !prefersReducedMotion;

    if (shouldPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore autoplay restriction errors; poster remains visible
        });
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [mode, isInView, prefersReducedMotion]);

  const isCatalog = mode === 'catalog';
  const isMiniapp = mode === 'miniapp';
  const isOutsource = mode === 'outsource';

  return (
    <div
      ref={containerRef}
      className="hero-visual-card"
      data-mode={mode}
      aria-hidden="true"
    >
      {/* Tab 1: Real dkmline.by storefront screenshot */}
      <div
        className={`hero-preview-layer${isCatalog ? ' is-active' : ''}`}
        aria-hidden="true"
        inert={!isCatalog}
      >
        <div className="hero-preview-card hero-preview-browser">
          <div className="hero-browser-bar">
            <span className="hero-browser-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="hero-browser-url">dkmline.by</span>
          </div>
          <div className="hero-browser-viewport">
            <img
              src="/screenshots/compare__dkmline__left-storefront.webp"
              alt=""
              width={1440}
              height={900}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : undefined}
              decoding="async"
              className="hero-browser-img"
            />
          </div>
        </div>
      </div>

      {/* Tab 2: Real Takt Telegram Mini App vertical demo video */}
      <div
        className={`hero-preview-layer${isMiniapp ? ' is-active' : ''}`}
        aria-hidden="true"
        inert={!isMiniapp}
      >
        <div className="hero-preview-card hero-preview-phone-stage">
          <div className="hero-mini-phone">
            <span className="hero-mini-phone-notch" />
            <div className="hero-mini-phone-screen">
              <video
                ref={videoRef}
                src="/demos/takt-book-master.mp4"
                poster="/demos/takt-book-master-poster.jpg"
                muted
                loop
                playsInline
                preload={isMiniapp ? 'metadata' : 'none'}
                className="hero-mini-phone-video"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tab 3: Realistic Pull Request card for Web Studios */}
      <div
        className={`hero-preview-layer${isOutsource ? ' is-active' : ''}`}
        aria-hidden="true"
        inert={!isOutsource}
      >
        <div className="hero-preview-card hero-preview-pr">
          <div className="hero-pr-header">
            <span className="hero-pr-branch">feat/catalog-ui</span>
            <span className="hero-pr-status">Ready for review</span>
          </div>

          <div className="hero-pr-files">
            {PR_FILES.map((file) => (
              <div key={file.path} className="hero-pr-file-row">
                <span className="hero-pr-file-path">{file.path}</span>
                <span className="hero-pr-file-stat">
                  <span className="is-add">{file.add}</span>{' '}
                  <span className="is-del">{file.del}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="hero-pr-stack">
            React · Next.js · TypeScript · FSD
          </div>

          <div className="hero-pr-checks">
            <span>✓ typecheck</span>
            <span aria-hidden="true">·</span>
            <span>✓ vitest</span>
            <span aria-hidden="true">·</span>
            <span>✓ build passed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
