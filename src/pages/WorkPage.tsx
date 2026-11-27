import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArtworkCard } from '../components/ArtworkCard';
import { useArtworks } from '../hooks/useArtworks';
import { usePageMeta } from '../hooks/usePageMeta';
import { EASE_EDITORIAL } from '../lib/motion';
import { FilterCategory } from '../types/portfolio';

const CATEGORIES: FilterCategory[] = [
  'All',
  'Editorial',
  'Fashion Design',
  'Character',
  'Personal',
];

const WorkPage: React.FC = () => {
  usePageMeta({
    title: 'Selected Work — Xtra Fashion Illustration',
    description:
      'Browse Xtra’s complete fashion digital illustration archive across Editorial, Fashion Design, Character, and Personal series.',
  });

  const shouldReduceMotion = useReducedMotion();
  const { artworks } = useArtworks();
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filteredArtworks =
    activeFilter === 'All'
      ? artworks
      : artworks.filter((item) => item.category === activeFilter);

  return (
    <section className="py-16 md:py-24 bg-bone min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header & Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-ink/12 mb-12 md:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-3">
              Portfolio Archive
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-ink tracking-tight text-balance">
              Selected Work
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter illustrations by category"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeFilter === category;
              const count =
                category === 'All'
                  ? artworks.length
                  : artworks.filter((a) => a.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`relative py-2 text-sm cursor-pointer whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-clay ${
                    active ? 'text-ink font-medium' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 text-[11px] tabular-nums opacity-60">
                    ({count})
                  </span>
                  {active && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion ? undefined : 'xtra-work-filter-line'
                      }
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-clay"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredArtworks.length === 0 ? (
          <div className="py-20 text-center border border-ink/10 bg-bone-light">
            <p className="font-serif text-2xl text-ink mb-2">
              No plates in this category yet.
            </p>
            <p className="text-sm text-ink-muted">
              Select another category or add plates in the Admin Studio.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 items-start">
            {filteredArtworks.map((artwork, index) => (
              <ArtworkCard key={artwork.id} artwork={artwork} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkPage;
