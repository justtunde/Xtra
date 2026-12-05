import React, { useMemo, useRef } from 'react';
import { MotionValue, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useSiteContent } from '../../hooks/useSiteContent';

type Token = string | { img: number };

/** "word word {1} word" → words, with `{n}` becoming the nth artwork thumbnail. */
function tokenize(text: string): Token[] {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      const m = /^\{(\d+)\}$/.exec(w);
      return m ? { img: Math.max(0, Number(m[1]) - 1) } : w;
    });
}

interface StatementRevealProps {
  images: string[];
}

const Word: React.FC<{
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.34, 1]);
  const y = useTransform(progress, range, [12, 0]);
  const blur = useTransform(progress, range, [1.2, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ opacity, y, filter }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
};

const Thumb: React.FC<{
  src: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ src, progress, range }) => {
  const width = useTransform(progress, range, ['0em', '1.9em']);
  const opacity = useTransform(progress, range, [0, 1]);
  const rotate = useTransform(progress, range, [-8, 0]);
  return (
    <motion.span
      aria-hidden="true"
      style={{ width, opacity, rotate }}
      className="inline-block align-[-0.12em] h-[0.95em] overflow-hidden rounded-full mr-[0.28em] bg-bone-dark"
    >
      <img src={src} alt="" className="w-full h-full object-cover" />
    </motion.span>
  );
};

/**
 * A pinned manifesto: as the visitor scrolls, each word resolves out of blur
 * and inline illustration pills swell open between the words.
 */
export const StatementReveal: React.FC<StatementRevealProps> = ({ images }) => {
  const ref = useRef<HTMLElement>(null);
  const { home } = useSiteContent();
  const TOKENS = useMemo(() => tokenize(home.manifesto), [home.manifesto]);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // reveal across the first 80% of the pinned distance, then hold
  const total = TOKENS.length;
  const bg = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  if (reduce) {
    return (
      <section className="py-24 md:py-32 border-b border-ink/10 bg-bone">
        <p className="max-w-5xl mx-auto px-6 md:px-10 font-serif text-3xl md:text-6xl leading-[1.12] text-ink text-balance">
          {TOKENS.filter((t): t is string => typeof t === 'string').join(' ')}
        </p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[280vh] bg-bone border-b border-ink/10">
      <div className="sticky top-0 h-svh flex items-center">
        <div className="max-w-6xl mx-auto px-6 md:px-10 w-full">
          <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-8 md:mb-10">
            {home.manifestoLabel}
          </p>
          <p className="font-serif text-[2rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.14] text-ink tracking-tight">
            {TOKENS.map((t, i) => {
              const start = (i / total) * 0.78;
              const range: [number, number] = [start, start + 0.08];
              return typeof t === 'string' ? (
                <Word key={i} word={t} progress={scrollYProgress} range={range} />
              ) : (
                <Thumb
                  key={i}
                  src={images[t.img % Math.max(images.length, 1)] ?? ''}
                  progress={scrollYProgress}
                  range={range}
                />
              );
            })}
          </p>
          <motion.div
            style={{ scaleX: bg }}
            className="mt-12 h-px bg-clay origin-left"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
};
