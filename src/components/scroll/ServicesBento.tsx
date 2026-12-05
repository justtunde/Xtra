import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../../hooks/useSiteContent';
import { pad2 } from '../../lib/content';
import { EASE_EDITORIAL } from '../../lib/motion';
import { Emphasis } from '../Emphasis';
import { ResilientImage } from '../ResilientImage';

interface ServicesBentoProps {
  images: string[];
  plateCount: number;
}

const tileBase =
  'relative overflow-hidden border border-ink/12 p-6 md:p-8 flex flex-col justify-between';

/** Capabilities as a staggered, hover-tilting bento grid. */
export const ServicesBento: React.FC<ServicesBentoProps> = ({ images, plateCount }) => {
  const reduce = useReducedMotion();
  const { home, tools: ARTIST_TOOLS, clients: SELECTED_CLIENTS, services } = useSiteContent();
  // the first four services feature here; missing ones simply render empty
  const SERVICES = [0, 1, 2, 3].map((i) => ({
    number: pad2(i + 1),
    title: services.items[i]?.title ?? '',
    summary: services.items[i]?.summary ?? '',
    deliverables: services.items[i]?.deliverables ?? '',
    startingRate: services.items[i]?.startingRate ?? '',
  }));
  const tile = (i: number) => ({
    initial: reduce ? { opacity: 1 } : { opacity: 0, y: 40, clipPath: 'inset(12% 0% 0% 0%)' },
    whileInView: { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, delay: reduce ? 0 : (i % 3) * 0.09, ease: EASE_EDITORIAL },
  });

  return (
    <section className="py-20 md:py-32 bg-bone border-b border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-3">
              {home.bentoEyebrow}
            </p>
            <h2 className="font-serif text-4xl md:text-6xl text-ink tracking-tight text-balance">
              <Emphasis text={home.bentoHeading} />
            </h2>
          </div>
          <Link
            to="/services"
            data-cursor="Rates"
            className="text-xs uppercase tracking-[0.2em] text-ink hover:text-clay transition-colors underline underline-offset-4"
          >
            {home.bentoLink}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-[repeat(2,minmax(0,1fr))] gap-4 md:gap-5 md:auto-rows-[minmax(280px,auto)]">
          {/* 1 — editorial, big with image */}
          <motion.div
            {...tile(0)}
            className={`${tileBase} md:col-span-3 md:row-span-2 min-h-[460px] bg-ink text-bone-light group`}
          >
            <div className="absolute inset-0 opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]">
              <ResilientImage
                src={images[0]}
                alt=""
                fallbackTitle="Editorial"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <span className="relative text-xs tabular-nums tracking-[0.22em] text-clay-soft">
              {SERVICES[0].number}
            </span>
            <div className="relative">
              <h3 className="font-serif text-3xl md:text-5xl leading-tight mb-3">
                {SERVICES[0].title}
              </h3>
              <p className="text-bone/80 max-w-md leading-relaxed mb-4">{SERVICES[0].summary}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-clay-soft">
                {SERVICES[0].startingRate}
              </p>
            </div>
          </motion.div>

          {/* 2 */}
          <motion.div {...tile(1)} className={`${tileBase} md:col-span-3 bg-bone-light`}>
            <span className="text-xs tabular-nums tracking-[0.22em] text-clay">
              {SERVICES[1].number}
            </span>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-ink mb-2">{SERVICES[1].title}</h3>
              <p className="text-ink-muted text-sm leading-relaxed max-w-sm">{SERVICES[1].summary}</p>
            </div>
          </motion.div>

          {/* 3 — clay stat */}
          <motion.div {...tile(2)} className={`${tileBase} md:col-span-1 bg-clay text-bone-light`}>
            <span className="text-[11px] uppercase tracking-[0.22em] text-bone-light/80">
              {home.statLabel}
            </span>
            <div>
              <p className="font-serif text-6xl leading-none tabular-nums">
                {String(plateCount).padStart(2, '0')}
              </p>
              <p className="text-xs uppercase tracking-[0.16em] mt-2 text-bone-light/85">
                {home.statCaption}
              </p>
            </div>
          </motion.div>

          {/* 4 */}
          <motion.div {...tile(3)} className={`${tileBase} md:col-span-2 bg-bone-dark/60`}>
            <span className="text-xs tabular-nums tracking-[0.22em] text-clay">
              {SERVICES[2].number}
            </span>
            <div>
              <h3 className="font-serif text-2xl text-ink mb-2">{SERVICES[2].title}</h3>
              <p className="text-ink-muted text-sm leading-relaxed">{SERVICES[2].deliverables}</p>
            </div>
          </motion.div>

          {/* 5 — tools */}
          <motion.div {...tile(4)} className={`${tileBase} md:col-span-3 bg-bone-light`}>
            <div className="flex items-center justify-between">
              <span className="text-xs tabular-nums tracking-[0.22em] text-clay">
                {SERVICES[3].number}
              </span>
              <ArrowUpRight size={18} className="text-ink-muted" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-ink mb-4">{SERVICES[3].title}</h3>
              <div className="flex flex-wrap gap-2">
                {ARTIST_TOOLS.map((tool, ti) => (
                  <span
                    key={tool + ti}
                    className="px-3 py-1.5 border border-ink/15 text-[11px] uppercase tracking-[0.14em] text-ink-muted hover:bg-ink hover:text-bone-light hover:border-ink transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 6 — clients */}
          <motion.div {...tile(5)} className={`${tileBase} md:col-span-3 bg-ink text-bone-light`}>
            <span className="text-[11px] uppercase tracking-[0.22em] text-clay-soft">
              {home.clientsLabel}
            </span>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 font-serif italic text-xl md:text-2xl text-bone/90">
              {SELECTED_CLIENTS.map((c, ci) => (
                <li key={c + ci}>{c}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
