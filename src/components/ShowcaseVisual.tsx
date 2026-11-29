import { useId } from 'react';

interface ShowcaseVisualProps {
  slideIndex: number;
}

export function ShowcaseVisual({ slideIndex }: ShowcaseVisualProps) {
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${uid}_${name}`;

  return (
    <div className="showcase-visual-stage" aria-hidden="true">
      {/* Slide 0: B2B Catalog dkmline.by — Grid + Payload CMS + Docker */}
      <svg
        viewBox="0 0 960 380"
        fill="none"
        className={`showcase-visual-svg${slideIndex === 0 ? ' is-active' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={id('s0Card')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--illus-surface-hi)" />
            <stop offset="100%" stopColor="var(--illus-surface-lo)" />
          </linearGradient>
          <linearGradient id={id('s0Sage')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#657D68" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#3D5740" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        <rect x="88" y="28" width="784" height="236" rx="22" fill={`url(#${id('s0Card')})`} stroke="var(--illus-stroke)" strokeWidth="1.2" />
        <line x1="88" y1="72" x2="872" y2="72" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <circle cx="118" cy="50" r="4.5" fill="var(--illus-dot)" />
        <circle cx="134" cy="50" r="4.5" fill="var(--illus-dot)" />
        <circle cx="150" cy="50" r="4.5" fill="var(--illus-dot)" />
        <rect x="186" y="42" width="180" height="16" rx="8" fill="var(--illus-pill-muted)" />
        <rect x="742" y="40" width="104" height="20" rx="10" fill="var(--accent)" fillOpacity="0.16" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1" />
        <text x="794" y="54" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">B2B CATALOG</text>

        {/* Sidebar filter column */}
        <rect x="116" y="96" width="152" height="142" rx="14" fill="var(--illus-stone-lo)" fillOpacity="0.65" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="134" y="118" width="84" height="8" rx="4" fill="var(--illus-bar-strong)" />
        <rect x="134" y="142" width="112" height="22" rx="8" fill="var(--accent)" fillOpacity="0.18" />
        <rect x="134" y="176" width="96" height="8" rx="4" fill="var(--illus-bar-soft)" />
        <rect x="134" y="198" width="76" height="8" rx="4" fill="var(--illus-bar-soft)" />

        {/* 3 catalog item cards */}
        <rect x="292" y="96" width="174" height="142" rx="14" fill={`url(#${id('s0Sage')})`} stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="314" y="116" width="130" height="58" rx="10" fill="var(--illus-sage-solid)" fillOpacity="0.22" />
        <rect x="314" y="190" width="88" height="8" rx="4" fill="var(--illus-bar-strong)" />
        <rect x="314" y="208" width="54" height="7" rx="3.5" fill="var(--illus-bar-soft)" />

        <rect x="484" y="96" width="174" height="142" rx="14" fill="var(--illus-stone-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="506" y="116" width="130" height="58" rx="10" fill="var(--illus-bar-soft)" />
        <rect x="506" y="190" width="96" height="8" rx="4" fill="var(--illus-bar-strong)" />
        <rect x="506" y="208" width="64" height="7" rx="3.5" fill="var(--illus-bar-soft)" />

        <rect x="676" y="96" width="170" height="142" rx="14" fill="var(--illus-silver-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="698" y="116" width="126" height="58" rx="10" fill="var(--illus-bar-soft)" />
        <rect x="698" y="190" width="82" height="8" rx="4" fill="var(--illus-bar-strong)" />
        <rect x="698" y="208" width="48" height="7" rx="3.5" fill="var(--illus-bar-soft)" />
      </svg>

      {/* Slide 1: Instant Telegram Leads — Form -> Bot Notification */}
      <svg
        viewBox="0 0 960 380"
        fill="none"
        className={`showcase-visual-svg${slideIndex === 1 ? ' is-active' : ''}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="112" y="42" width="300" height="214" rx="20" fill="var(--illus-surface-hi)" stroke="var(--illus-stroke)" strokeWidth="1.2" />
        <rect x="142" y="72" width="112" height="9" rx="4.5" fill="var(--illus-bar-strong)" />
        <rect x="142" y="100" width="240" height="32" rx="10" fill="var(--illus-pill-muted)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="142" y="144" width="240" height="32" rx="10" fill="var(--illus-pill-muted)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="142" y="192" width="144" height="36" rx="18" fill="var(--accent)" fillOpacity="0.9" />
        <rect x="176" y="207" width="76" height="6" rx="3" fill="var(--accent-text)" fillOpacity="0.85" />

        {/* Flow arrow */}
        <path d="M438 148H522" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />
        <path d="M512 138L524 148L512 158" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Telegram Bot Message Card */}
        <rect x="548" y="42" width="300" height="214" rx="20" fill="var(--illus-stone-hi)" stroke="var(--illus-stroke)" strokeWidth="1.2" />
        <circle cx="592" cy="84" r="18" fill="var(--accent)" />
        <path
          d="M599 77.5L583.5 83.5C582.6 83.8 582.6 85.1 583.5 85.4L587.9 86.9L596.2 80.7L589.9 88.7L589.7 92.9C589.7 93.6 590.6 93.9 591.1 93.4L593.4 90.9L597 93.5C597.7 94 598.6 93.6 598.7 92.8L600.6 78.8C600.7 77.9 599.9 77.2 599 77.5Z"
          fill="var(--accent-text)"
        />
        <rect x="624" y="74" width="116" height="9" rx="4.5" fill="var(--illus-bar-strong)" />
        <rect x="624" y="92" width="76" height="6" rx="3" fill="var(--illus-bar-soft)" />
        <rect x="576" y="124" width="244" height="104" rx="14" fill="var(--illus-surface-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
        <rect x="598" y="146" width="164" height="8" rx="4" fill="var(--illus-bar-strong)" />
        <rect x="598" y="166" width="196" height="7" rx="3.5" fill="var(--illus-bar-soft)" />
        <rect x="598" y="184" width="132" height="7" rx="3.5" fill="var(--illus-bar-soft)" />
        <rect x="752" y="198" width="48" height="16" rx="8" fill="var(--accent)" fillOpacity="0.18" />
      </svg>

      {/* Slide 2: Telegram Mini Apps + Stars */}
      <svg
        viewBox="0 0 960 380"
        fill="none"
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

interface DeliveryVisualProps {
  variant: 'sprint' | 'turnkey';
}

export function DeliveryVisual({ variant }: DeliveryVisualProps) {
  if (variant === 'sprint') {
    return (
      <svg
        viewBox="0 0 480 360"
        fill="none"
        className="delivery-visual-svg"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="56" y="76" width="368" height="208" rx="20" fill="var(--illus-screen-hi)" stroke="var(--illus-stroke)" strokeWidth="1.2" />
        <line x1="112" y1="138" x2="352" y2="138" stroke="var(--illus-stroke)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M180 138C210 138 214 214 248 214H336" stroke="#2B5B78" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="128" cy="138" r="8" fill="var(--illus-bar-strong)" />
        <circle cx="180" cy="138" r="8" fill="#2B5B78" />
        <circle cx="248" cy="214" r="8" fill="#2B5B78" />
        <circle cx="336" cy="214" r="9" fill="var(--accent)" />
        <rect x="272" y="102" width="112" height="22" rx="11" fill="var(--illus-pill-muted)" />
        <text x="328" y="117" textAnchor="middle" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">INTEGRATION</text>
        <rect x="112" y="240" width="144" height="8" rx="4" fill="var(--illus-bar-soft)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      className="delivery-visual-svg"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="56" y="76" width="368" height="208" rx="20" fill="var(--illus-surface-hi)" stroke="var(--illus-stroke)" strokeWidth="1.2" />
      <rect x="86" y="112" width="92" height="128" rx="14" fill="var(--illus-stone-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
      <rect x="104" y="132" width="56" height="44" rx="8" fill="var(--illus-bar-soft)" />
      <rect x="104" y="192" width="48" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
      <rect x="104" y="208" width="36" height="6" rx="3" fill="var(--illus-bar-soft)" />

      <rect x="194" y="112" width="92" height="128" rx="14" fill="var(--illus-silver-hi)" stroke="var(--illus-stroke-soft)" strokeWidth="1" />
      <rect x="212" y="132" width="56" height="44" rx="8" fill="var(--accent)" fillOpacity="0.2" />
      <rect x="212" y="192" width="56" height="7" rx="3.5" fill="var(--illus-bar-strong)" />
      <rect x="212" y="208" width="40" height="6" rx="3" fill="var(--illus-bar-soft)" />

      <rect x="302" y="112" width="92" height="128" rx="14" fill="var(--accent)" fillOpacity="0.14" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="1.2" />
      <circle cx="348" cy="156" r="18" fill="var(--accent)" />
      <path d="M341 156L346 161L356 151" stroke="var(--accent-text)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="348" y="208" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="600">LIVE LAUNCH</text>
    </svg>
  );
}
