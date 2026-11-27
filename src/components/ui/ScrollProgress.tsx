import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin clay hairline across the top of the viewport tracking page scroll. */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-clay origin-left z-[70] pointer-events-none"
    />
  );
};
