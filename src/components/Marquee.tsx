import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

interface MarqueeProps {
  items?: string[];
  /** base speed in % of one loop per second */
  speed?: number;
  /** invert direction (the marquee still reacts to scroll direction) */
  reverse?: boolean;
  /** tone of the band */
  tone?: 'light' | 'dark';
  /** outlined giant type instead of small italic */
  display?: boolean;
}

const DEFAULT_ITEMS = [
  'Fashion',
  'Illustration',
  'Design',
  'Editorial',
  'Silhouette',
  'Character',
];

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * Infinite marquee whose speed — and direction — are driven by scroll velocity,
 * with a touch of skew so the type feels like it has weight.
 */
export const Marquee: React.FC<MarqueeProps> = ({
  items = DEFAULT_ITEMS,
  speed = 2.2,
  reverse = false,
  tone = 'light',
  display = false,
}) => {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const dir = useRef(reverse ? 1 : -1);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-2000, 0, 2000], [-5, 0, 5], { clamp: false });
  const skew = useTransform(smooth, [-2000, 0, 2000], [4, 0, -4], { clamp: true });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const b = boost.get();
    if (b > 0.05) dir.current = reverse ? 1 : -1;
    else if (b < -0.05) dir.current = reverse ? -1 : 1;
    // keep drifting in the last-scrolled direction; scrolling speeds it up
    const move = dir.current * (speed + Math.abs(b)) * (delta / 1000);
    baseX.set(baseX.get() + move);
  });

  const phrase = items.join(' · ') + ' · ';
  const text =
    tone === 'dark'
      ? display
        ? 'text-transparent [-webkit-text-stroke:1px_rgba(246,242,235,0.55)]'
        : 'text-bone-light/80'
      : display
      ? 'text-transparent [-webkit-text-stroke:1px_rgba(20,19,18,0.5)]'
      : 'text-ink/75';
  const size = display
    ? 'text-[clamp(4rem,12vw,11rem)] leading-none py-4'
    : 'text-lg md:text-xl py-4';
  const band =
    tone === 'dark'
      ? 'bg-ink border-bone/10'
      : 'bg-bone-light border-ink/10';

  const row = (
    <span
      className={`font-serif italic tracking-wide whitespace-nowrap pr-6 ${text} ${size}`}
    >
      {phrase}
      {phrase}
      {phrase}
    </span>
  );

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden border-y select-none ${band}`}
    >
      <motion.div style={{ x, skewX: skew }} className="flex w-max will-change-transform">
        {row}
        {row}
      </motion.div>
    </div>
  );
};
