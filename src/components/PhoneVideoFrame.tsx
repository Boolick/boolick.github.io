import { useEffect, useRef, useState } from 'react';

export interface PhoneVideoFrameProps {
  videoSrc: string;
  posterSrc: string;
  ariaLabel: string;
  playLabel: string;
  pauseLabel: string;
  caption?: string;
  aspectRatio?: string;
  className?: string;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function PhoneVideoFrame({
  videoSrc,
  posterSrc,
  ariaLabel,
  playLabel,
  pauseLabel,
  caption,
  aspectRatio,
  className,
}: PhoneVideoFrameProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevSrcRef = useRef<string>(videoSrc);

  const [isInView, setIsInView] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    getInitialReducedMotion
  );
  const [userIntent, setUserIntent] = useState<'play' | 'pause' | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isSwapping, setIsSwapping] = useState<boolean>(false);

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
        setIsInView(entry.isIntersecting && entry.intersectionRatio >= 0.25);
      },
      { threshold: [0, 0.25, 0.5] }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    setUserIntent(null);
    setIsPlaying(false);
    if (prevSrcRef.current !== videoSrc) {
      prevSrcRef.current = videoSrc;
      setIsSwapping(true);
    }
  }, [videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const shouldPlay =
      isInView &&
      (userIntent === 'play' ||
        (userIntent !== 'pause' && !prefersReducedMotion));

    if (shouldPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [videoSrc, isInView, prefersReducedMotion, userIntent]);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying || !video.paused) {
      setUserIntent('pause');
      video.pause();
      setIsPlaying(false);
    } else {
      setUserIntent('play');
      video.defaultMuted = true;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  };

  const figureClassName = className
    ? `phone-frame-figure ${className}`
    : 'phone-frame-figure';

  return (
    <figure ref={containerRef} className={figureClassName}>
      <div className="phone-frame-bezel">
        <span className="phone-frame-notch" aria-hidden="true" />
        <div
          className="phone-frame-screen"
          style={aspectRatio ? { aspectRatio } : undefined}
        >
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            muted
            loop
            playsInline
            preload={isInView ? 'metadata' : 'none'}
            aria-label={ariaLabel}
            className={`phone-frame-video${isSwapping ? ' is-swapping' : ''}`}
            onAnimationEnd={() => setIsSwapping(false)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
          <button
            type="button"
            className={`phone-frame-toggle${isPlaying ? ' is-playing' : ''}`}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? pauseLabel : playLabel}
            onClick={handleTogglePlayback}
          >
            <span
              className={`phone-toggle-icon ${isPlaying ? 'is-pause' : 'is-play'}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
      {caption ? (
        <figcaption className="visually-hidden">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
