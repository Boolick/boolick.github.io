interface ShowcaseVisualProps {
  slideIndex: number;
}

export function ShowcaseVisual({ slideIndex }: ShowcaseVisualProps) {
  return (
    <div className="showcase-visual-stage" aria-hidden="true">
      {/* Slide 0: B2B Catalog dkmline.by — Real Storefront Screenshot */}
      <div
        className={`showcase-visual-slide showcase-visual-media${slideIndex === 0 ? ' is-active' : ''}`}
        aria-hidden="true"
      >
        <div className="showcase-shot-frame">
          <img
            src="/screenshots/compare__dkmline__left-storefront.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="showcase-shot-img"
          />
        </div>
      </div>

      {/* Slide 1: Instant Telegram Leads — Form -> Bot Notification */}
      <div
        className={`showcase-visual-slide showcase-visual-flow${slideIndex === 1 ? ' is-active' : ''}`}
        aria-hidden="true"
      >
        <div className="showcase-flow-card is-form">
          <img
            src="/screenshots/showcase__dkmline__form.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="showcase-flow-img"
          />
        </div>

        <svg
          viewBox="0 0 88 24"
          fill="none"
          className="showcase-flow-arrow"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 12H80"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <path
            d="M72 5L82 12L72 19"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="showcase-flow-card is-telegram">
          <div className="showcase-tg-header">
            <span className="showcase-tg-badge">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
                <path
                  d="M20.5 5.5L3.5 12.1C2.5 12.5 2.5 13.8 3.5 14.2L8.1 15.8L17.2 9.1L10.3 17.7L10.1 21.8C10.1 22.5 11 22.8 11.5 22.3L14 19.6L17.9 22.4C18.6 22.9 19.6 22.5 19.7 21.6L21.9 6.9C22 5.9 21.3 5.2 20.5 5.5Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="showcase-tg-label">Telegram Bot</span>
          </div>
          <img
            src="/screenshots/showcase__dkmline__telegram.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="showcase-flow-img is-telegram"
          />
        </div>
      </div>

      {/* Slide 2: Telegram Mini Apps + Stars */}
      <svg
        viewBox="0 0 960 380"
        fill="none"
        aria-hidden="true"
        className={`showcase-visual-svg${slideIndex === 2 ? ' is-active' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="376" y="24" width="208" height="248" rx="30" fill="var(--illus-surface-hi)" stroke="var(--illus-stroke)" strokeWidth="1.4" />
        <rect x="390" y="38" width="180" height="220" rx="22" fill="var(--illus-screen-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="458" y="48" width="44" height="5" rx="2.5" fill="var(--illus-dot)" />

        <circle cx="480" cy="126" r="44" fill="var(--accent)" fillOpacity="0.14" stroke="var(--accent)" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
        <path
          d="M480 98L487.4 115.6L506.4 117.4L492 130L496.2 148.6L480 138.8L463.8 148.6L468 130L453.6 117.4L472.6 115.6L480 98Z"
          fill="var(--accent)"
        />
        <rect x="434" y="186" width="92" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
        <rect x="452" y="202" width="56" height="6" rx="3" fill="var(--illus-bar-soft)" />
        <rect x="424" y="220" width="112" height="26" rx="13" fill="var(--accent)" />

        {/* Side Telemetry Chips */}
        <rect x="148" y="92" width="184" height="64" rx="16" fill="var(--illus-stone-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <circle cx="180" cy="124" r="10" fill="#2B5B78" fillOpacity="0.24" />
        <circle cx="180" cy="124" r="4.5" fill="#2B5B78" />
        <rect x="204" y="114" width="94" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
        <rect x="204" y="130" width="66" height="6" rx="3" fill="var(--illus-bar-soft)" />

        <rect x="628" y="136" width="184" height="64" rx="16" fill="var(--illus-silver-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <circle cx="660" cy="168" r="10" fill="var(--accent)" fillOpacity="0.24" />
        <path d="M655 168L658.5 171.5L666 164" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="684" y="158" width="94" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
        <rect x="684" y="174" width="58" height="6" rx="3" fill="var(--illus-bar-soft)" />
      </svg>

      {/* Slide 3: Frontend for Web Studios — FSD Layers */}
      <svg
        viewBox="0 0 960 380"
        fill="none"
        aria-hidden="true"
        className={`showcase-visual-svg${slideIndex === 3 ? ' is-active' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {[
          { y: 36, label: 'app / pages', accent: true },
          { y: 94, label: 'widgets / features', accent: false },
          { y: 152, label: 'entities / shared', accent: false },
        ].map((row) => (
          <g key={row.label}>
            <rect
              x="164"
              y={row.y}
              width="632"
              height="44"
              rx="14"
              fill={row.accent ? 'var(--accent)' : 'var(--illus-surface-hi)'}
              fillOpacity={row.accent ? 0.14 : 1}
              stroke={row.accent ? 'var(--accent)' : 'var(--illus-stroke)'}
              strokeOpacity={row.accent ? 0.5 : 1}
              strokeWidth="1.2"
            />
            <text
              x="192"
              y={row.y + 26}
              fill={row.accent ? 'var(--accent)' : 'var(--text-secondary)'}
              fontFamily="var(--font-mono)"
              fontSize="12.5"
              fontWeight="600"
            >
              {row.label}
            </text>
            <rect x="520" y={row.y + 18} width="120" height="8" rx="4" fill="var(--illus-bar-strong)" />
            <rect x="660" y={row.y + 18} width="108" height="8" rx="4" fill="var(--illus-bar-soft)" />
          </g>
        ))}

        <rect x="164" y="216" width="296" height="44" rx="14" fill="var(--illus-stone-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <text x="192" y="242" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">React · Next.js · TypeScript</text>

        <rect x="480" y="216" width="316" height="44" rx="14" fill="var(--illus-silver-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <text x="508" y="242" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="12" fontWeight="500">PR Review · CI/CD · Docker</text>
      </svg>
    </div>
  );
}
