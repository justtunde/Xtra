import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  ARTIST_PORTRAIT_IMAGE,
  ARTIST_TOOLS,
  EXHIBITIONS,
  SELECTED_CLIENTS,
} from '../data/seedArtworks';
import { usePageMeta } from '../hooks/usePageMeta';
import { EASE_EDITORIAL } from '../lib/motion';

const AboutPage: React.FC = () => {
  usePageMeta({
    title: 'About Xtra — Fashion Digital Illustrator',
    description:
      'Meet Xtra, a London and Lagos-based fashion digital illustrator specializing in editorial couture spreads, tools, and exhibitions.',
  });

  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, 36]
  );

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-bone">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Split: Portrait + Drop-Cap Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-ink/12">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <div className="aspect-square bg-bone-light border border-ink/12 overflow-hidden">
              <motion.div style={{ y: portraitY }} className="w-full h-full scale-[1.04]">
                <ResilientImage
                  src={ARTIST_PORTRAIT_IMAGE}
                  alt="Xtra working with a digital stylus in her sunlit atelier"
                  fallbackTitle="Xtra Studio Portrait"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
            <p className="mt-3 text-xs text-ink-muted flex items-center justify-between">
              <span className="font-serif italic">Atelier Desk, Natural Light</span>
              <span className="uppercase tracking-[0.16em]">London · Lagos</span>
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 space-y-8"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-3">
                About the Illustrator
              </p>
              <h1 className="font-serif text-4xl md:text-6xl text-ink tracking-tight mb-8 text-balance">
                Line, Fabric &amp; Quiet Gesture
              </h1>

              <div className="space-y-5 text-base md:text-lg text-ink-muted leading-relaxed">
                <p>
                  <span className="float-left mr-3.5 mt-1 font-serif text-5xl leading-none text-clay">
                    X
                  </span>
                  tra is a fashion digital illustrator whose practice bridges traditional haute couture portraiture and tactile digital craft. Trained in womenswear pattern cutting before turning to full-time illustration, she draws garments from the inside out—respecting seam tension, shoulder pitch, and the quiet fall of cloth.
                </p>
                <p>
                  Working between London and Lagos, her commissions span editorial spreads, pre-production collection lookbooks, eyewear and beauty character campaigns, and live runway dispatches. Each plate begins with rapid gesture studies before layering calligraphic ink contours, gouache washes, and archival cold-press texture.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-ink/12">
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-ink font-semibold mb-4">
                  Tools &amp; Software
                </h2>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {ARTIST_TOOLS.map((tool) => (
                    <li key={tool} className="py-1.5 border-b border-ink/8">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-ink font-semibold mb-4">
                  Selected Collaborators
                </h2>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {SELECTED_CLIENTS.map((client) => (
                    <li key={client} className="py-1.5 border-b border-ink/8">
                      {client}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Exhibitions & Editorial Features */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="py-16 md:py-20 border-b border-ink/12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-2">
                Exhibitions &amp; Press
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-ink">
                Selected Features
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink hover:text-clay transition-colors"
            >
              <span>View Commission Services</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
            {EXHIBITIONS.map((item) => (
              <div
                key={item.title}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <span className="md:col-span-2 text-xs uppercase tracking-[0.18em] text-clay tabular-nums font-medium">
                  {item.year}
                </span>
                <span className="md:col-span-5 font-serif text-xl text-ink">
                  {item.title}
                </span>
                <span className="md:col-span-3 text-sm text-ink-muted">
                  {item.venue}
                </span>
                <span className="md:col-span-2 text-xs uppercase tracking-[0.16em] text-ink-muted md:text-right">
                  {item.location}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div className="pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl text-ink mb-2">
              Commission an Illustration
            </h2>
            <p className="text-sm text-ink-muted">
              Explore selected plates or reach out with your editorial brief.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/work"
              className="px-6 py-3 border border-ink text-ink hover:bg-ink hover:text-bone-light transition-colors text-xs uppercase tracking-[0.18em] font-medium"
            >
              View Portfolio
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-clay text-bone-light hover:bg-clay-dark transition-colors text-xs uppercase tracking-[0.18em] font-medium"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
