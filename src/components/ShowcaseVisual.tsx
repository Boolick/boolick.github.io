interface ShowcaseVisualProps {
  slideIndex: number;
}

function FlowArrow() {
  return (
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
  );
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
            width={1440}
            height={900}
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
            width={1020}
            height={578}
            loading="lazy"
            decoding="async"
            className="showcase-flow-img"
          />
        </div>

        <FlowArrow />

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
            width={497}
            height={147}
            loading="lazy"
            decoding="async"
            className="showcase-flow-img is-telegram"
          />
        </div>
      </div>

      {/* Slide 2: Telegram Mini Apps + Stars — Two-Step Payment Flow */}
      <div
        className={`showcase-visual-slide showcase-visual-stars${slideIndex === 2 ? ' is-active' : ''}`}
        aria-hidden="true"
      >
        <div className="showcase-stars-phone is-unlock">
          <span className="showcase-stars-notch" />
          <div className="showcase-stars-screen">
            <img
              src="/screenshots/showcase__tg-stars__unlock.webp"
              alt=""
              width={517}
              height={1000}
              loading="lazy"
              decoding="async"
              className="showcase-stars-img is-unlock"
            />
          </div>
        </div>

        <FlowArrow />

        <div className="showcase-stars-phone is-confirm">
          <span className="showcase-stars-notch" />
          <div className="showcase-stars-screen">
            <img
              src="/screenshots/showcase__tg-stars__confirm.webp"
              alt=""
              width={529}
              height={1000}
              loading="lazy"
              decoding="async"
              className="showcase-stars-img is-confirm"
            />
          </div>
        </div>
      </div>

      {/* Slide 3: Frontend for Web Studios — Live GitHub FSD Code Screenshot */}
      <div
        className={`showcase-visual-slide showcase-visual-media${slideIndex === 3 ? ' is-active' : ''}`}
        aria-hidden="true"
      >
        <div className="showcase-shot-frame is-code">
          <img
            src="/screenshots/showcase__github__fsd-code.webp"
            alt=""
            width={1280}
            height={599}
            loading="lazy"
            decoding="async"
            className="showcase-shot-img is-code"
          />
        </div>
      </div>
    </div>
  );
}
