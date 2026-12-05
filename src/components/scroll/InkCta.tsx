import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Marquee } from '../Marquee';
import { Magnetic } from '../ui/Magnetic';
import { RollLink } from '../ui/RollLink';
import { useSiteContent } from '../../hooks/useSiteContent';
import { parseEmphasis } from '../../lib/content';
import { EASE_EDITORIAL } from '../../lib/motion';

/**
 * The page inverts from bone to ink as this section scrolls into view; the
 * headline resolves word by word and the button chases the cursor.
 */
export const InkCta: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { home } = useSiteContent();
  const WORDS = parseEmphasis(home.ctaHeading);
  const reduce = useReducedMotion();
  const headRef = useRef<HTMLHeadingElement>(null);
  const headIn = useInView(headRef, { once: true, amount: 0.4 });
  const show = reduce || headIn;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 95%', 'start 20%'],
  });
  const bg = useTransform(scrollYProgress, [0, 1], ['#EFE9DF', '#141312']);
  const fg = useTransform(scrollYProgress, [0, 1], ['#141312', '#F6F2EB']);
  const muted = useTransform(scrollYProgress, [0, 1], ['#57524C', 'rgba(239,233,223,0.7)']);

  return (
    <motion.section
      ref={ref}
      style={reduce ? { backgroundColor: '#141312', color: '#F6F2EB' } : { backgroundColor: bg, color: fg }}
      className="relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 md:pt-36 pb-20 md:pb-28 text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-8">
          {home.ctaEyebrow}
        </p>
        <h2 ref={headRef} className="font-serif text-[2.6rem] sm:text-6xl md:text-7xl lg:text-8xl leading-[1.04] tracking-tight text-balance mb-10">
          <span className="sr-only">{WORDS.map((w) => w.word).join(' ')}</span>
          {WORDS.map(({ word, emph }, i) => (
            <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.1em] pr-[0.08em] mr-[0.16em]">
              <motion.span
                initial={false}
                animate={{ y: show ? '0%' : '105%' }}
                transition={{ duration: 0.85, delay: i * 0.06, ease: EASE_EDITORIAL }}
                className={`inline-block ${emph ? 'italic text-clay' : ''}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>
        <motion.p
          style={reduce ? undefined : { color: muted }}
          className="text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-12 opacity-80"
        >
          {home.ctaBlurb}
        </motion.p>
        <Magnetic strength={0.4}>
          <RollLink to="/contact" variant="clay" cursor="Write" className="!px-10 !py-5 !text-sm">
            {home.ctaButton}
          </RollLink>
        </Magnetic>
      </div>
      <Marquee tone="dark" display speed={1.4} items={home.ctaMarquee} />
    </motion.section>
  );
};
