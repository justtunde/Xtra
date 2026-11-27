import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { CURSOR_EVENT } from '../../lib/cursorBus';

type Mode = 'idle' | 'link' | 'label';

/**
 * Pointer follower: a small inverted dot that swells over links and becomes a
 * labelled clay disc ("View", "Drag", "Open") over anything tagged data-cursor.
 * Only active for fine pointers, never for reduced-motion, never in /admin.
 */
export const CustomCursor: React.FC = () => {
  const { pathname } = useLocation();
  const [capable, setCapable] = useState(false);
  const [mode, setMode] = useState<Mode>('idle');
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 620, damping: 42, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 620, damping: 42, mass: 0.35 });
  const lx = useSpring(x, { stiffness: 190, damping: 24, mass: 0.6 });
  const ly = useSpring(y, { stiffness: 190, damping: 24, mass: 0.6 });

  const enabled = capable && !pathname.startsWith('/admin');

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCapable(fine.matches && !reduced.matches);
    update();
    fine.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('has-custom-cursor', enabled);
    return () => document.documentElement.classList.remove('has-custom-cursor');
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    let busLabel: string | null = null;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = (e.target as Element | null)?.closest?.(
        '[data-cursor], a, button, summary, [role="button"]'
      );
      const domLabel = el?.getAttribute?.('data-cursor') ?? null;
      const next = busLabel ?? domLabel;
      if (next) {
        setLabel(next);
        setMode('label');
      } else if (el) {
        setLabel(null);
        setMode('link');
      } else {
        setLabel(null);
        setMode('idle');
      }
    };
    const onBus = (e: Event) => {
      busLabel = (e as CustomEvent<string | null>).detail;
      if (busLabel) {
        setLabel(busLabel);
        setMode('label');
      }
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener(CURSOR_EVENT, onBus);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener(CURSOR_EVENT, onBus);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const dotScale = mode === 'link' ? 3.2 : mode === 'label' ? 0 : 1;

  return (
    <>
      {/* inverted dot — readable on bone and on ink */}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="fixed top-0 left-0 z-[120] pointer-events-none"
      >
        <motion.div
          animate={{
            scale: pressed ? dotScale * 0.8 : dotScale,
            opacity: visible ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="-translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white mix-blend-difference"
        />
      </motion.div>

      {/* labelled disc */}
      <motion.div
        aria-hidden="true"
        style={{ x: lx, y: ly }}
        className="fixed top-0 left-0 z-[121] pointer-events-none"
      >
        <motion.div
          animate={{
            scale: mode === 'label' && visible ? (pressed ? 0.9 : 1) : 0,
            opacity: mode === 'label' && visible ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          className="-translate-x-1/2 -translate-y-1/2 w-[84px] h-[84px] rounded-full bg-clay text-bone-light flex items-center justify-center text-[10px] uppercase tracking-[0.2em] font-medium"
        >
          {label}
        </motion.div>
      </motion.div>
    </>
  );
};
