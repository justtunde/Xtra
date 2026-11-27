import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COMMISSION_PROCESS, SERVICES } from '../data/seedArtworks';
import { usePageMeta } from '../hooks/usePageMeta';
import { EASE_EDITORIAL } from '../lib/motion';

const ServicesPage: React.FC = () => {
  usePageMeta({
    title: 'Services & Commissions — Xtra Fashion Illustration',
    description:
      'Commission bespoke editorial spreads, lookbook silhouette design, character key art, and live runway illustration from Xtra.',
  });

  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-24 bg-bone">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-ink/12 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-3">
              Services &amp; Commissions
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-ink tracking-tight text-balance">
              Editorial Offerings &amp; Process
            </h1>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 self-start md:self-end px-6 py-3.5 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.18em] font-medium whitespace-nowrap shrink-0"
          >
            <span>Request a Quote</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Services Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 mb-20">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: EASE_EDITORIAL,
              }}
              className="pt-6 border-t border-ink/15 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h2 className="font-serif text-2xl md:text-3xl text-ink">
                    {service.title}
                  </h2>
                  <span className="text-xs uppercase tracking-[0.18em] text-clay font-medium tabular-nums shrink-0">
                    {service.number}
                  </span>
                </div>
                <p className="text-sm md:text-base text-ink-muted leading-relaxed mb-5">
                  {service.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-ink/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="text-ink-muted">{service.deliverables}</span>
                <span className="font-medium text-ink tabular-nums shrink-0">
                  {service.startingRate}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Commission Process */}
        <div className="bg-bone-light border border-ink/12 p-8 md:p-12 mb-16">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-2">
              Studio Workflow
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-ink">
              From Brief to Archival Delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMMISSION_PROCESS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className="space-y-3"
              >
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-clay tabular-nums block">
                  Step {item.step}
                </span>
                <h3 className="font-serif text-xl text-ink">{item.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote Banner */}
        <div className="border border-ink/12 bg-bone-light p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl text-ink mb-2">
              Custom Licensing &amp; Multi-Plate Packages
            </h2>
            <p className="text-sm text-ink-muted max-w-xl">
              Rates adjust based on print run, exclusivity window, and turnaround schedule. Share your brief for an itemized estimate within 48 hours.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-7 py-3.5 bg-clay text-bone-light hover:bg-clay-dark transition-colors text-xs uppercase tracking-[0.2em] font-medium whitespace-nowrap shrink-0"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
