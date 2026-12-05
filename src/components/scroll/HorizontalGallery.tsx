import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useSiteContent } from '../../hooks/useSiteContent';
import { Artwork } from '../../types/portfolio';
import { Emphasis } from '../Emphasis';
import { ResilientImage } from '../ResilientImage';

interface HorizontalGalleryProps {
  artworks: Artwork[];
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Vertical scroll drives a horizontal run through the featured plates.
 * Plates parallax inside their frames, skew with scroll velocity, and the
 * oversized heading drifts at a different speed to the cards.
 */
export const HorizontalGallery: React.FC<HorizontalGalleryProps> = ({ artworks }) => {
  const { home } = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [index, setIndex] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDist(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [artworks.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const x = useSpring(rawX, { stiffness: 140, damping: 30, mass: 0.35 });
  const bigX = useTransform(scrollYProgress, [0, 1], [0, -dist * 0.35]);
  const imgShift = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const velocity = useVelocity(scrollYProgress);
  const smoothVel = useSpring(velocity, { stiffness: 120, damping: 24 });
  const skewX = useTransform(smoothVel, [-1.2, 0, 1.2], [5, 0, -5], { clamp: true });
  const fill = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setIndex(Math.min(artworks.length - 1, Math.max(0, Math.round(v * (artworks.length - 1)))));
  });

  useEffect(() => setIndex(0), [artworks.length]);

  return (
    <section
      ref={sectionRef}
      aria-label="Selected works"
      style={{ height: `calc(100svh + ${dist}px)` }}
      className="relative bg-bone-light border-b border-ink/10"
    >
      <div className="sticky top-0 h-svh overflow-hidden flex items-center">
        {/* giant ghost heading */}
        <motion.p
          aria-hidden="true"
          style={{ x: bigX }}
          className="absolute left-[4vw] top-[12svh] md:top-[8svh] font-serif italic whitespace-nowrap text-[26vw] md:text-[19vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(20,19,18,0.14)] select-none"
        >
          {`${home.galleryTitle.replace(/\*/g, '')} · ${home.galleryTitle.replace(/\*/g, '')}`}
        </motion.p>

        <motion.div
          ref={trackRef}
          style={{ x, skewX }}
          className="relative flex items-center gap-[7vw] md:gap-[5vw] pl-[7vw] pr-[18vw] will-change-transform"
        >
          {/* intro panel */}
          <div className="shrink-0 w-[78vw] md:w-[30vw]">
            <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-4">
              {home.galleryEyebrow}
            </p>
            <h2 className="font-serif text-5xl md:text-7xl text-ink tracking-tight leading-[0.95] mb-6">
              <Emphasis text={home.galleryTitle} />
            </h2>
            <p className="text-ink-muted leading-relaxed max-w-xs">
              {home.galleryBlurb}
            </p>
          </div>

          {artworks.map((artwork, i) => {
            const wide = artwork.aspect === 'landscape';
            return (
              <article
                key={artwork.id}
                className={`shrink-0 ${
                  wide ? 'w-[84vw] md:w-[46vw]' : 'w-[68vw] md:w-[27vw]'
                } ${i % 2 === 1 ? 'md:mt-24' : 'md:-mt-10'}`}
              >
                <Link
                  to={`/work/${artwork.slug}`}
                  data-cursor="View"
                  aria-label={`View ${artwork.title}, ${artwork.category}, ${artwork.year}`}
                  className="group block"
                >
                  <div
                    className={`relative overflow-hidden bg-bone border border-ink/10 shadow-[0_30px_60px_-40px_rgba(20,19,18,0.55)] ${
                      wide ? 'aspect-[4/3]' : 'aspect-[3/4]'
                    }`}
                  >
                    <motion.div
                      style={{ x: imgShift }}
                      className="absolute inset-[-12%] will-change-transform"
                    >
                      <ResilientImage
                        src={artwork.imageUrl}
                        alt={`${artwork.title} — ${artwork.medium}`}
                        fallbackTitle={artwork.title}
                        className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      />
                    </motion.div>
                    <span className="absolute top-4 left-4 bg-clay text-bone-light px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] font-medium">
                      {artwork.category}
                    </span>
                    <span className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-bone-light/90 text-ink flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                  <div className="pt-4 flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
                    <div className="min-w-0">
                      <p className="text-[11px] tabular-nums uppercase tracking-[0.2em] text-clay mb-1">
                        {pad(i + 1)}
                      </p>
                      <h3 className="font-serif text-2xl md:text-3xl text-ink group-hover:text-clay transition-colors duration-300 truncate">
                        {artwork.title}
                      </h3>
                    </div>
                    <span className="text-xs text-ink-muted tabular-nums">{artwork.year}</span>
                  </div>
                </Link>
              </article>
            );
          })}

          {/* closing panel */}
          <div className="shrink-0 w-[70vw] md:w-[24vw] flex items-center justify-center">
            <Link
              to="/work"
              data-cursor="Enter"
              className="group relative w-52 h-52 md:w-64 md:h-64 rounded-full border border-ink/25 flex flex-col items-center justify-center text-center hover:bg-ink hover:text-bone-light transition-colors duration-500"
            >
              <span className="text-[11px] uppercase tracking-[0.22em] text-clay group-hover:text-clay-soft mb-2">
                {artworks.length} plates
              </span>
              <span className="font-serif italic text-3xl">{home.galleryArchiveLabel}</span>
              <ArrowUpRight
                size={22}
                className="mt-3 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </motion.div>

        {/* counter + progress */}
        <div className="absolute left-6 md:left-10 right-6 md:right-10 bottom-6 md:bottom-8 flex items-center gap-5 text-[11px] uppercase tracking-[0.22em] text-ink-muted tabular-nums">
          <span className="text-ink">{pad(index + 1)}</span>
          <span className="relative flex-1 h-px bg-ink/15">
            <motion.span
              style={{ scaleX: fill }}
              className="absolute inset-0 bg-clay origin-left"
            />
          </span>
          <span>{pad(artworks.length)}</span>
        </div>
      </div>
    </section>
  );
};
