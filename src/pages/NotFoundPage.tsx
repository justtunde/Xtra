import React from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { HERO_FEATURED_IMAGE } from '../data/seedArtworks';
import { usePageMeta } from '../hooks/usePageMeta';
import { EASE_EDITORIAL } from '../lib/motion';
import { Marquee } from '../components/Marquee';
import { RollLink } from '../components/ui/RollLink';

const DIGITS = ['4', '0', '4'];

const NotFoundPage: React.FC = () => {
  usePageMeta({
    title: 'Page Not Found — Xtra Fashion Illustration',
    description: 'The requested page could not be found in the Xtra portfolio.',
  });

  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });
  const rotY = useTransform(sx, [-1, 1], [-14, 14]);
  const rotX = useTransform(sy, [-1, 1], [10, -10]);
  const driftX = useTransform(sx, [-1, 1], [-26, 26]);
  const driftY = useTransform(sy, [-1, 1], [-16, 16]);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section
      onPointerMove={onMove}
      className="relative overflow-hidden bg-bone min-h-[82vh] flex flex-col justify-between"
    >
      <div className="relative flex-1 flex items-center justify-center px-6 py-16 md:py-24">
        {/* giant outlined numerals behind */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center select-none"
        >
          <motion.span
            style={reduce ? undefined : { x: driftX, y: driftY }}
            className="inline-flex font-serif italic leading-none text-[42vw] md:text-[30vw] text-transparent [-webkit-text-stroke:1.5px_rgba(20,19,18,0.16)] tracking-[-0.04em]"
          >
            {DIGITS.map((d, i) => (
              <motion.span
                key={i}
                initial={reduce ? false : { y: '40%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.1 + i * 0.12, ease: EASE_EDITORIAL }}
                className="inline-block"
              >
                {d}
              </motion.span>
            ))}
          </motion.span>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center max-w-5xl w-full">
          {/* the "missing plate": a tilting empty frame holding a fading sketch */}
          <div className="[perspective:1000px] flex justify-center">
            <motion.div
              style={reduce ? undefined : { rotateX: rotX, rotateY: rotY }}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE_EDITORIAL }}
              className="relative w-56 sm:w-64 md:w-72 aspect-[3/4] bg-bone-light border border-ink/15 shadow-[0_40px_70px_-35px_rgba(20,19,18,0.55)] [transform-style:preserve-3d]"
            >
              <img
                src={HERO_FEATURED_IMAGE}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-25 grayscale"
              />
              <span className="absolute inset-3 border border-dashed border-ink/30" />
              <span className="absolute inset-0 flex items-center justify-center font-serif italic text-2xl text-ink/70 [transform:translateZ(40px)]">
                Plate missing
              </span>
            </motion.div>
          </div>

          <div className="space-y-6 text-center md:text-left">
            <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium tabular-nums">
              Error 404
            </p>
            <h1 className="font-serif text-5xl md:text-7xl text-ink tracking-tight leading-[1.02]">
              This page left
              <br />
              <span className="italic text-clay">the atelier</span>
            </h1>
            <p className="text-base md:text-lg text-ink-muted leading-relaxed max-w-md mx-auto md:mx-0">
              The page you are looking for has been archived, renamed, or never made it onto
              the rail. The rest of the collection is right here.
            </p>
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-4">
              <RollLink to="/" variant="solid" cursor="Home">
                Back to home
              </RollLink>
              <RollLink to="/work" variant="outline" cursor="View">
                Browse selected work
              </RollLink>
            </div>
          </div>
        </div>
      </div>

      <Marquee items={['Plate missing', 'Keep looking', 'Error 404']} reverse />
    </section>
  );
};

export default NotFoundPage;
