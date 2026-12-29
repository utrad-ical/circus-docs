'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronIcon } from './icons.tsx';
import styles from './ScreenshotCarousel.module.css';

type Slide = { src: string; title: string; alt: string };

const ScreenshotCarousel = (props: { slides: Slide[] }) => {
  const { slides } = props;
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const touchStart = useRef<number | null>(null);
  const stop = () => setAutoPlay(false);
  const step = (delta: number) =>
    setCurrent(i => (i + delta + slides.length) % slides.length);

  useEffect(() => {
    if (
      !autoPlay ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const timer = window.setInterval(() => {
      setCurrent(i => (i + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoPlay, slides.length]);

  return (
    <section
      className={styles.carousel}
      aria-label="CIRCUS screenshots"
      aria-roledescription="carousel"
      onFocus={stop}
      onPointerDown={stop}
      onClick={stop}
      onKeyDown={event => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
    >
      <a
        className={styles.preview}
        href={slides[current].src}
        onTouchStart={event => {
          touchStart.current =
            event.touches.length === 1 ? event.touches[0].clientX : null;
        }}
        onTouchEnd={event => {
          if (touchStart.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(distance) > 40) {
            event.preventDefault();
            step(distance < 0 ? 1 : -1);
          }
        }}
      >
        {slides.map(({ src, alt }, i) => (
          <img key={src} src={src} alt={alt} aria-hidden={i !== current} />
        ))}
      </a>
      <div className={styles.controls}>
        <span aria-live={autoPlay ? 'off' : 'polite'} aria-atomic="true">
          {slides[current].title}
        </span>
        {slides.map(({ title }, i) => (
          <button
            key={title}
            className={styles.indicator}
            aria-label={`Show ${title}`}
            aria-current={i === current}
            onClick={() => setCurrent(i)}
          />
        ))}
        <button aria-label="Previous screenshot" onClick={() => step(-1)}>
          <ChevronIcon />
        </button>
        <button aria-label="Next screenshot" onClick={() => step(1)}>
          <ChevronIcon />
        </button>
      </div>
    </section>
  );
};

export default ScreenshotCarousel;
