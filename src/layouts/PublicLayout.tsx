import React, { useEffect, useRef } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import Lenis from 'lenis';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { EASE_EDITORIAL } from '../lib/motion';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { CustomCursor } from '../components/ui/CustomCursor';
import { ScrollProgress } from '../components/ui/ScrollProgress';

export const PublicLayout: React.FC = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const shouldReduceMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    if (shouldReduceMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldReduceMotion]);

  // Scroll to top on route change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  const isWorkTransition =
    location.pathname.startsWith('/work') && outlet !== null;

  return (
    <div className="min-h-screen bg-bone text-ink flex flex-col">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <LayoutGroup>
        <AnimatePresence mode={isWorkTransition ? 'popLayout' : 'wait'}>
          <motion.main
            key={location.pathname}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
            className="flex-1 pt-16 md:pt-20"
          >
            {outlet}
          </motion.main>
        </AnimatePresence>
      </LayoutGroup>

      <Footer />
    </div>
  );
};
