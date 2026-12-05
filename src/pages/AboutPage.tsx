import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteContent } from '../hooks/useSiteContent';
import { EASE_EDITORIAL } from '../lib/motion';

const AboutPage: React.FC = () => {
  usePageMeta('about');
  const { about, tools, clients } = useSiteContent();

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
                  src={about.portraitImage}
                  alt={about.portraitAlt}
                  fallbackTitle="Studio Portrait"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
            <p className="mt-3 text-xs text-ink-muted flex items-center justify-between">
              <span className="font-serif italic">{about.captionLeft}</span>
              <span className="uppercase tracking-[0.16em]">{about.captionRight}</span>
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
                {about.eyebrow}
              </p>
              <h1 className="font-serif text-4xl md:text-6xl text-ink tracking-tight mb-8 text-balance">
                {about.heading}
              </h1>

              <div className="space-y-5 text-base md:text-lg text-ink-muted leading-relaxed">
                {about.bio.map((para, i) =>
                  i === 0 && para.length > 1 ? (
                    <p key={i}>
                      <span className="float-left mr-3.5 mt-1 font-serif text-5xl leading-none text-clay">
                        {para.charAt(0)}
                      </span>
                      {para.slice(1)}
                    </p>
                  ) : (
                    <p key={i}>{para}</p>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-ink/12">
              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-ink font-semibold mb-4">
                  {about.toolsHeading}
                </h2>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {tools.map((tool, i) => (
                    <li key={tool + i} className="py-1.5 border-b border-ink/8">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xs uppercase tracking-[0.2em] text-ink font-semibold mb-4">
                  {about.clientsHeading}
                </h2>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {clients.map((client, i) => (
                    <li key={client + i} className="py-1.5 border-b border-ink/8">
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
                {about.exhibitionsEyebrow}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-ink">
                {about.exhibitionsHeading}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink hover:text-clay transition-colors"
            >
              <span>{about.servicesLinkLabel}</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
            {about.exhibitions.map((item, i) => (
              <div
                key={item.title + i}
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
              {about.ctaHeading}
            </h2>
            <p className="text-sm text-ink-muted">
              {about.ctaText}
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/work"
              className="px-6 py-3 border border-ink text-ink hover:bg-ink hover:text-bone-light transition-colors text-xs uppercase tracking-[0.18em] font-medium"
            >
              {about.ctaPrimary}
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-clay text-bone-light hover:bg-clay-dark transition-colors text-xs uppercase tracking-[0.18em] font-medium"
            >
              {about.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
