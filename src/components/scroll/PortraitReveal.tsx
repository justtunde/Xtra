import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ResilientImage } from '../ResilientImage';
import { RollLink } from '../ui/RollLink';
import { ARTIST_PORTRAIT_IMAGE } from '../../data/seedArtworks';
import { EASE_EDITORIAL } from '../../lib/motion';

const LINES = ['Line, fabric', '& quiet gesture'];

/** Arch-shaped portrait that opens into a full frame as the section scrolls. */
export const PortraitReveal: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const headRef = useRef<HTMLHeadingElement>(null);
  const headIn = useInView(headRef, { once: true, amount: 0.5 });
  const show = reduce || headIn;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'center 45%'],
  });
  const { scrollYProgress: parallax } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const clip = useTransform(
    scrollYProgress,
    [0, 1],
    [
      'inset(14% 20% 8% 20% round 999px 999px 0px 0px)',
      'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
    ]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.45, 1.02]);
  const imgY = useTransform(parallax, [0, 1], ['-6%', '6%']);
  const textY = useTransform(parallax, [0, 1], [50, -50]);

  return (
    <section ref={ref} className="relative py-24 md:py-36 bg-bone-light border-b border-ink/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <motion.div
              style={reduce ? undefined : { clipPath: clip }}
              className="aspect-[4/5] bg-bone border border-ink/10 overflow-hidden"
            >
              <motion.div
                style={reduce ? undefined : { scale, y: imgY }}
                className="w-full h-full"
              >
                <ResilientImage
                  src={ARTIST_PORTRAIT_IMAGE}
                  alt="Xtra in her sunlit digital illustration studio"
                  fallbackTitle="Xtra Studio Portrait"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            style={reduce ? undefined : { y: textY }}
            className="lg:col-span-7 space-y-7"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium">
              The Illustrator
            </p>
            <h2 ref={headRef} className="font-serif text-5xl md:text-7xl text-ink tracking-tight leading-[1.02]">
              {LINES.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    initial={false}
                    animate={{ y: show ? '0%' : '110%' }}
                    transition={{ duration: 0.9, delay: i * 0.12, ease: EASE_EDITORIAL }}
                    className={`block ${i === 1 ? 'italic text-clay' : ''}`}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
            <p className="text-base md:text-lg text-ink-muted leading-relaxed max-w-2xl">
              Xtra works at the intersection of haute couture linework and tactile digital
              gouache — translating wool weight, bias-cut silk, and runway poise into
              enduring editorial plates.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <RollLink to="/about" variant="outline" cursor="Read">
                Read full bio
              </RollLink>
              <RollLink to="/services" variant="solid" cursor="Rates">
                Commissions &amp; rates
              </RollLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
