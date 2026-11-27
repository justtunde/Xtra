import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EASE_EDITORIAL } from '../lib/motion';
import { Artwork } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface ArtworkCardProps {
  artwork: Artwork;
  index: number;
  variant?: 'editorial' | 'uniform';
}

export const ArtworkCard: React.FC<ArtworkCardProps> = ({
  artwork,
  index,
  variant = 'editorial',
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 320, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const isWide =
    variant === 'editorial' && (artwork.aspect === 'landscape' || index % 5 === 1);
  const colSpanClass =
    variant === 'uniform'
      ? 'md:col-span-4'
      : isWide
      ? 'md:col-span-7'
      : 'md:col-span-5';
  const aspectClass =
    variant === 'uniform'
      ? 'aspect-[3/4]'
      : isWide
      ? 'aspect-[4/3]'
      : 'aspect-[3/4]';

  return (
    <motion.article
      ref={cardRef}
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.24),
        ease: EASE_EDITORIAL,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      className={`${colSpanClass} group flex flex-col`}
    >
      <Link
        to={`/work/${artwork.slug}`}
        className="text-left w-full block focus-visible:outline-2 focus-visible:outline-clay focus-visible:outline-offset-4"
        aria-label={`View ${artwork.title}, ${artwork.category}, ${artwork.year}`}
      >
        <div
          className={`relative w-full ${aspectClass} bg-bone-light border border-ink/10 overflow-hidden`}
        >
          <motion.div
            layoutId={shouldReduceMotion ? undefined : `artwork-plate-${artwork.slug}`}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="w-full h-full"
          >
            <ResilientImage
              src={artwork.imageUrl}
              alt={`${artwork.title} — ${artwork.medium}`}
              fallbackTitle={artwork.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </motion.div>

          {/* Clay Category Tag Overlay */}
          <div
            className={`absolute top-4 left-4 bg-clay text-bone-light px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-300 ${
              hovered
                ? 'opacity-100 translate-y-0'
                : 'opacity-90 md:opacity-0 md:-translate-y-1'
            }`}
          >
            {artwork.category}
          </div>

          {/* Cursor-Follow "View" Label */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ x: springX, y: springY }}
              animate={{
                opacity: hovered ? 1 : 0,
                scale: hovered ? 1 : 0.85,
              }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="hidden md:flex pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 bg-ink text-bone-light px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] font-medium shadow-md"
            >
              <span>View</span>
              <ArrowUpRight size={13} />
            </motion.div>
          )}
        </div>

        <div className="pt-4 pb-2 border-b border-ink/10 flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-serif text-2xl text-ink group-hover:text-clay transition-colors duration-200 truncate">
              {artwork.title}
            </h3>
            <p className="text-xs text-ink-muted mt-1 tracking-wide truncate">
              <span>{artwork.medium}</span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>{artwork.client}</span>
            </p>
          </div>
          <span className="text-xs font-medium text-ink-muted tabular-nums shrink-0">
            {artwork.year}
          </span>
        </div>
      </Link>
    </motion.article>
  );
};
