import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HERO_FEATURED_IMAGE } from '../../data/seedArtworks';
import { EASE_EDITORIAL } from '../../lib/motion';

const WORDMARK_LETTERS = ['X', 't', 'r', 'a'];

interface StaticHeroProps {
  /** play the letter-by-letter reveal (first visit, motion allowed) */
  animate?: boolean;
}

/**
 * Lightweight editorial hero used when WebGL is unavailable, the visitor
 * prefers reduced motion, or the 3D scene fails to start.
 */
export const StaticHero: React.FC<StaticHeroProps> = ({ animate = false }) => {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2 md:py-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-6">
                Fashion Digital Illustration · Issue 2026
              </p>

              <h1
                aria-label="Xtra"
                className="font-serif text-[5.5rem] sm:text-[7.5rem] md:text-[9.5rem] lg:text-[10.5rem] leading-[0.86] tracking-[-0.03em] text-ink font-normal mb-8 select-none"
              >
                <span className="inline-flex">
                  {WORDMARK_LETTERS.map((letter, idx) => (
                    <span
                      key={letter + idx}
                      className="inline-block overflow-hidden pr-[0.02em]"
                    >
                      <motion.span
                        className="inline-block"
                        initial={
                          animate ? { y: '108%', opacity: 0 } : { y: '0%', opacity: 1 }
                        }
                        animate={{ y: '0%', opacity: 1 }}
                        transition={{
                          duration: 0.78,
                          delay: animate ? 0.1 + idx * 0.075 : 0,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        {letter}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h1>

              <p className="max-w-xl text-xl md:text-2xl font-serif italic text-ink/85 leading-relaxed">
                Editorial silhouettes shaped by ink, drape, and contemporary character.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-ink/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-1 text-sm text-ink-muted max-w-sm">
                <p className="text-ink font-medium">Atelier Monograph</p>
                <p className="leading-relaxed">
                  Bespoke magazine spreads, lookbook silhouette studies, and character
                  campaigns crafted across London and Lagos.
                </p>
              </div>

              <Link
                to="/work"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium whitespace-nowrap shrink-0 self-start sm:self-end"
              >
                <span>Explore Portfolio</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <figure className="relative flex-1 bg-bone-light border border-ink/12 overflow-hidden min-h-[420px] lg:min-h-[560px]">
              <img
                src={HERO_FEATURED_IMAGE}
                alt="Featured fashion digital illustration by Xtra showing a draped terracotta clay and charcoal silk coat"
                loading="eager"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/75 via-ink/30 to-transparent px-5 py-4 flex items-center justify-between text-xs text-bone-light">
                <span className="font-serif italic text-sm">Sienna Drape No. 04</span>
                <span className="uppercase tracking-[0.16em] tabular-nums opacity-90">
                  Editorial · 2026
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
