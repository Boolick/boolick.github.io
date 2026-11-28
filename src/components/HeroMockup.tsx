import { useId } from 'react';
import { useTranslation } from 'react-i18next';

export type HeroMode = 'catalog' | 'miniapp' | 'outsource';

interface HeroMockupProps {
  mode: HeroMode;
}

export function HeroMockup({ mode }: HeroMockupProps) {
  const { t } = useTranslation();
  const uid = useId().replace(/:/g, '');

  const id = (name: string) => `${uid}_${name}`;

  return (
    <div
      className="hero-visual-card"
      data-mode={mode}
      role="img"
      aria-label={t(`hero.tabs.${mode}.label`)}
    >
      {/* Tab 1: B2B Catalog — Minimalist Floating Browser & 3 Matte Product Tiles + Telegram Accent */}
      <div
        className={`hero-illus-layer${mode === 'catalog' ? ' is-active' : ''}`}
        aria-hidden={mode !== 'catalog'}
      >
        <svg
          viewBox="0 0 460 360"
          fill="none"
          className="hero-illus-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={id('catBrowserFill')}
              x1="60"
              y1="54"
              x2="392"
              y2="308"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--illus-surface-hi)" />
              <stop offset="100%" stopColor="var(--illus-surface-lo)" />
            </linearGradient>
            <linearGradient id={id('catTileSage')} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#657D68" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#3D5740" stopOpacity="0.16" />
            </linearGradient>
            <linearGradient id={id('catTileStone')} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--illus-stone-hi)" />
              <stop offset="100%" stopColor="var(--illus-stone-lo)" />
            </linearGradient>
            <linearGradient id={id('catTileSilver')} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--illus-silver-hi)" />
              <stop offset="100%" stopColor="var(--illus-silver-lo)" />
            </linearGradient>
            <filter
              id={id('catSoftShadow')}
              x="28"
              y="34"
              width="404"
              height="304"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow
                dx="0"
                dy="18"
                stdDeviation="16"
                floodColor="#111614"
                floodOpacity="0.11"
              />
            </filter>
            <filter
              id={id('catBadgeShadow')}
              x="320"
              y="218"
              width="94"
              height="94"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="10"
                floodColor="#2F4633"
                floodOpacity="0.22"
              />
            </filter>
          </defs>

          <g filter={`url(#${id('catSoftShadow')})`}>
            <rect
              x="56"
              y="52"
              width="340"
              height="248"
              rx="22"
              fill={`url(#${id('catBrowserFill')})`}
              stroke="var(--illus-stroke)"
              strokeWidth="1.2"
            />
            <line
              x1="56"
              y1="94"
              x2="396"
              y2="94"
              stroke="var(--illus-stroke-soft)"
              strokeWidth="1"
            />
            <circle cx="80" cy="73" r="4" fill="var(--illus-dot)" />
            <circle cx="95" cy="73" r="4" fill="var(--illus-dot)" />
            <circle cx="110" cy="73" r="4" fill="var(--illus-dot)" />
            <rect
              x="148"
              y="67"
              width="148"
              height="12"
              rx="6"
              fill="var(--illus-pill-muted)"
            />

            <rect
              x="80"
              y="118"
              width="86"
              height="148"
              rx="16"
              fill={`url(#${id('catTileSage')})`}
              stroke="var(--illus-stroke-soft)"
              strokeWidth="1"
            />
            <rect
              x="98"
              y="140"
              width="50"
              height="60"
              rx="12"
              fill="var(--illus-sage-solid)"
              fillOpacity="0.28"
            />
            <rect x="96" y="218" width="44" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
            <rect x="96" y="233" width="28" height="6" rx="3" fill="var(--illus-bar-soft)" />

            <rect
              x="183"
              y="118"
              width="86"
              height="148"
              rx="16"
              fill={`url(#${id('catTileStone')})`}
              stroke="var(--illus-stroke-soft)"
              strokeWidth="1"
            />
            <circle cx="226" cy="170" r="24" fill="var(--illus-bar-soft)" />
            <rect x="199" y="218" width="48" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
            <rect x="199" y="233" width="32" height="6" rx="3" fill="var(--illus-bar-soft)" />

            <rect
              x="286"
              y="118"
              width="86"
              height="148"
              rx="16"
              fill={`url(#${id('catTileSilver')})`}
              stroke="var(--illus-stroke-soft)"
              strokeWidth="1"
            />
            <rect
              x="306"
              y="146"
              width="46"
              height="48"
              rx="14"
              fill="var(--illus-bar-soft)"
            />
            <rect x="302" y="218" width="40" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
            <rect x="302" y="233" width="24" height="6" rx="3" fill="var(--illus-bar-soft)" />
          </g>

          <g filter={`url(#${id('catBadgeShadow')})`}>
            <circle cx="368" cy="260" r="28" fill="var(--accent)" />
            <path
              d="M379.5 249.5L355.5 258.8C354.1 259.3 354.1 261.2 355.5 261.7L362.4 264.1L375.2 254.4L365.4 266.8L365.1 273.3C365.1 274.4 366.5 274.9 367.2 274.1L370.8 270.2L376.4 274.3C377.4 275 378.8 274.4 379 273.2L381.9 251.5C382.1 250.1 380.8 249 379.5 249.5Z"
              fill="var(--accent-text)"
            />
          </g>
        </svg>
      </div>

      {/* Tab 2: TG Mini App + Stars — Minimalist Floating Smartphone + Luminous Star Emblem */}
      <div
        className={`hero-illus-layer${mode === 'miniapp' ? ' is-active' : ''}`}
        aria-hidden={mode !== 'miniapp'}
      >
        <svg
          viewBox="0 0 460 360"
          fill="none"
          className="hero-illus-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={id('phoneBodyGrad')}
              x1="142"
              y1="30"
              x2="318"
              y2="332"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--illus-surface-hi)" />
              <stop offset="100%" stopColor="var(--illus-surface-lo)" />
            </linearGradient>
            <linearGradient
              id={id('phoneScreenGrad')}
              x1="156"
              y1="48"
              x2="304"
              y2="312"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--illus-screen-hi)" />
              <stop offset="100%" stopColor="var(--illus-screen-lo)" />
            </linearGradient>
            <radialGradient id={id('starHalo')} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6E9272" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#6E9272" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#6E9272" stopOpacity="0" />
            </radialGradient>
            <linearGradient
              id={id('starEmblemGrad')}
              x1="196"
              y1="126"
              x2="264"
              y2="206"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#5D8062" />
              <stop offset="100%" stopColor="#344D37" />
            </linearGradient>
            <filter
              id={id('phoneShadow')}
              x="112"
              y="16"
              width="236"
              height="336"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow
                dx="0"
                dy="20"
                stdDeviation="18"
                floodColor="#111614"
                floodOpacity="0.13"
              />
            </filter>
            <filter
              id={id('starGlow')}
              x="174"
              y="106"
              width="112"
              height="112"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow
                dx="0"
                dy="8"
                stdDeviation="10"
                floodColor="#3D5740"
                floodOpacity="0.24"
              />
            </filter>
          </defs>

          <g filter={`url(#${id('phoneShadow')})`}>
            <rect
              x="144"
              y="28"
              width="172"
              height="304"
              rx="34"
              fill={`url(#${id('phoneBodyGrad')})`}
              stroke="var(--illus-stroke)"
              strokeWidth="1.4"
            />
            <rect
              x="154"
              y="38"
              width="152"
              height="284"
              rx="26"
              fill={`url(#${id('phoneScreenGrad')})`}
              stroke="var(--illus-stroke-soft)"
              strokeWidth="1"
            />
            <rect
              x="208"
              y="50"
              width="44"
              height="5"
              rx="2.5"
              fill="var(--illus-dot)"
            />

            <circle cx="230" cy="166" r="64" fill={`url(#${id('starHalo')})`} />
            <circle
              cx="230"
              cy="166"
              r="42"
              stroke="var(--illus-stroke-soft)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />

            <g filter={`url(#${id('starGlow')})`}>
              <path
                d="M230 126C231.9 126 233.6 127.1 234.4 128.9L242.5 147.6L262.7 149.7C266.9 150.1 268.6 155.3 265.4 158.1L250.2 171.6L254.6 191.5C255.5 195.6 251 198.8 247.4 196.7L230 186.4L212.6 196.7C209 198.8 204.5 195.6 205.4 191.5L209.8 171.6L194.6 158.1C191.4 155.3 193.1 150.1 197.3 149.7L217.5 147.6L225.6 128.9C226.4 127.1 228.1 126 230 126Z"
                fill={`url(#${id('starEmblemGrad')})`}
              />
              <path
                d="M230 138L235.4 151.2L249.6 152.6L238.9 162.1L242 176L230 168.9L218 176L221.1 162.1L210.4 152.6L224.6 151.2L230 138Z"
                fill="#F3F6F4"
                fillOpacity="0.22"
              />
            </g>

            <rect
              x="198"
              y="228"
              width="64"
              height="6"
              rx="3"
              fill="var(--illus-bar-strong)"
            />
            <rect
              x="210"
              y="242"
              width="40"
              height="5"
              rx="2.5"
              fill="var(--illus-bar-soft)"
            />
            <rect
              x="178"
              y="268"
              width="104"
              height="32"
              rx="16"
              fill="var(--accent)"
              fillOpacity="0.88"
            />
            <rect
              x="212"
              y="281.5"
              width="36"
              height="5"
              rx="2.5"
              fill="var(--accent-text)"
              fillOpacity="0.85"
            />
          </g>
        </svg>
      </div>

      {/* Tab 3: Agency Outsourcing — Three Smooth Floating Translucent Stacked Layers */}
      <div
        className={`hero-illus-layer${mode === 'outsource' ? ' is-active' : ''}`}
        aria-hidden={mode !== 'outsource'}
      >
        <svg
          viewBox="0 0 460 360"
          fill="none"
          className="hero-illus-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id={id('layerBottomGrad')}
              x1="90"
              y1="210"
              x2="370"
              y2="300"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--illus-silver-hi)" />
              <stop offset="100%" stopColor="var(--illus-silver-lo)" />
            </linearGradient>
            <linearGradient
              id={id('layerMidGrad')}
              x1="90"
              y1="150"
              x2="370"
              y2="240"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--illus-surface-hi)" stopOpacity="0.88" />
              <stop offset="100%" stopColor="var(--illus-stone-lo)" stopOpacity="0.78" />
            </linearGradient>
            <linearGradient
              id={id('layerTopGrad')}
              x1="100"
              y1="74"
              x2="356"
              y2="176"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#607C64" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#3D5740" stopOpacity="0.22" />
            </linearGradient>
            <filter
              id={id('layerShadow1')}
              x="62"
              y="182"
              width="336"
              height="146"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow
                dx="0"
                dy="16"
                stdDeviation="14"
                floodColor="#111614"
                floodOpacity="0.11"
              />
            </filter>
            <filter
              id={id('layerShadow2')}
              x="62"
              y="126"
              width="336"
              height="146"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow
                dx="0"
                dy="14"
                stdDeviation="12"
                floodColor="#111614"
                floodOpacity="0.1"
              />
            </filter>
            <filter
              id={id('layerShadow3')}
              x="62"
              y="68"
              width="336"
              height="146"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow
                dx="0"
                dy="12"
                stdDeviation="12"
                floodColor="#2F4633"
                floodOpacity="0.14"
              />
            </filter>
          </defs>

          <line
            x1="230"
            y1="56"
            x2="230"
            y2="306"
            stroke="var(--illus-stroke-soft)"
            strokeWidth="1"
            strokeDasharray="3 5"
          />

          <g filter={`url(#${id('layerShadow1')})`}>
            <path
              d="M217.5 193.5C225.2 189.2 234.8 189.2 242.5 193.5L350.5 253.8C360.8 259.6 360.8 274.4 350.5 280.2L242.5 340.5C234.8 344.8 225.2 344.8 217.5 340.5L109.5 280.2C99.2 274.4 99.2 259.6 109.5 253.8L217.5 193.5Z"
              transform="translate(0 -30)"
              fill={`url(#${id('layerBottomGrad')})`}
              stroke="var(--illus-stroke)"
              strokeWidth="1.2"
            />
          </g>

          <g filter={`url(#${id('layerShadow2')})`}>
            <path
              d="M217.5 137.5C225.2 133.2 234.8 133.2 242.5 137.5L350.5 197.8C360.8 203.6 360.8 218.4 350.5 224.2L242.5 284.5C234.8 288.8 225.2 288.8 217.5 284.5L109.5 224.2C99.2 218.4 99.2 203.6 109.5 197.8L217.5 137.5Z"
              transform="translate(0 -26)"
              fill={`url(#${id('layerMidGrad')})`}
              stroke="var(--illus-stroke)"
              strokeWidth="1.2"
            />
          </g>

          <g filter={`url(#${id('layerShadow3')})`}>
            <path
              d="M217.5 81.5C225.2 77.2 234.8 77.2 242.5 81.5L350.5 141.8C360.8 147.6 360.8 162.4 350.5 168.2L242.5 228.5C234.8 232.8 225.2 232.8 217.5 228.5L109.5 168.2C99.2 162.4 99.2 147.6 109.5 141.8L217.5 81.5Z"
              transform="translate(0 -22)"
              fill={`url(#${id('layerTopGrad')})`}
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.3"
            />
            <path
              d="M224.5 103.5C227.9 101.6 232.1 101.6 235.5 103.5L272 123.9C276.2 126.2 276.2 132.2 272 134.5L235.5 154.9C232.1 156.8 227.9 156.8 224.5 154.9L188 134.5C183.8 132.2 183.8 126.2 188 123.9L224.5 103.5Z"
              fill="var(--illus-surface-hi)"
              fillOpacity="0.65"
              stroke="var(--illus-stroke-soft)"
              strokeWidth="1"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
