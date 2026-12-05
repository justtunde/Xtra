import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useProgress } from '@react-three/drei';
import { useSiteContent } from '../../hooks/useSiteContent';
import { EASE_EDITORIAL } from '../../lib/motion';
import { isCoarsePointer } from '../../lib/webgl';
import { Artwork } from '../../types/portfolio';
import HeroCanvas from './HeroCanvas';
import { StaticHero } from './StaticHero';
import { HeroPlate } from './types';

interface ImmersiveHeroProps {
  artworks: Artwork[];
}

class HeroErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn('[Xtra] 3D hero failed, using static hero.', error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const pad = (n: number) => String(n).padStart(2, '0');

const LoaderVeil: React.FC<{ visible: boolean }> = ({ visible }) => {
  const { progress } = useProgress();
  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-bone pointer-events-none"
    >
      <p className="font-serif italic text-2xl text-ink/80 mb-6">Opening the atelier</p>
      <div className="w-44 h-px bg-ink/15 overflow-hidden">
        <motion.div
          className="h-full bg-clay origin-left"
          style={{ scaleX: Math.max(0.06, progress / 100) }}
        />
      </div>
    </motion.div>
  );
};

const ImmersiveHeroInner: React.FC<ImmersiveHeroProps> = ({ artworks }) => {
  const navigate = useNavigate();
  const { site, home } = useSiteContent();
  const sectionRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [running, setRunning] = useState(true);
  const [active, setActive] = useState(0);
  const [showIntroCopy, setShowIntroCopy] = useState(true);

  const touch = useMemo(() => isCoarsePointer(), []);
  const lowPower = useMemo(
    () =>
      touch ||
      (typeof navigator !== 'undefined' &&
        (navigator.hardwareConcurrency || 8) <= 4),
    [touch]
  );

  const plates = useMemo<HeroPlate[]>(
    () =>
      artworks.slice(0, Math.min(7, Math.max(2, home.heroPlateCount))).map((a) => ({
        slug: a.slug,
        title: a.title,
        category: a.category,
        year: a.year,
        imageUrl: a.imageUrl,
      })),
    [artworks, home.heroPlateCount]
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setShowIntroCopy(v < 0.075);
  });

  // stop rendering WebGL while the hero is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setRunning(entry.isIntersecting),
      { rootMargin: '10% 0px 10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleReady = useCallback(() => setReady(true), []);
  const handleOpen = useCallback(
    (slug: string) => navigate(`/work/${slug}`),
    [navigate]
  );

  // HUD transforms
  const cueOpacity = useTransform(scrollYProgress, [0, 0.04], [1, 0]);
  const hudOpacity = useTransform(scrollYProgress, [0.975, 1], [1, 0]);
  const railFill = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  const current = plates[Math.min(active, plates.length - 1)];

  return (
    <section
      ref={sectionRef}
      aria-label={`${site.brandName} — immersive portfolio introduction`}
      className="relative -mt-16 md:-mt-20 h-[440vh] md:h-[480vh]"
    >
      <h1 className="sr-only">
        {site.brandName} — {site.heroLabel}. {site.tagline}
      </h1>

      <div className="sticky top-0 h-svh w-full overflow-hidden bg-bone">
        {/* soft paper vignette behind the canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 40%, #F6F2EB 0%, #EFE9DF 55%, #E3DBCE 100%)',
          }}
        />

        <div className="absolute inset-0" aria-hidden="true">
          <HeroCanvas
            plates={plates}
            progress={scrollYProgress}
            running={running}
            lowPower={lowPower}
            touch={touch}
            onActiveChange={setActive}
            onReady={handleReady}
            onOpen={handleOpen}
            brand={site.brandName}
          />
        </div>

        {/* film grain over everything for a printed-paper feel */}
        <div aria-hidden="true" className="paper-grain absolute inset-0 pointer-events-none z-10" />

        <LoaderVeil visible={!ready} />

        {/* ---------------------------- HUD ---------------------------- */}
        <motion.div
          style={{ opacity: hudOpacity }}
          className="absolute inset-0 z-10 pointer-events-none"
        >
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE_EDITORIAL }}
            className="absolute top-24 md:top-28 left-6 md:left-10 bg-bone-light/85 backdrop-blur-sm px-3 py-1.5 text-[11px] md:text-xs uppercase tracking-[0.22em] text-clay font-medium"
          >
            {site.heroLabel}
          </motion.p>

          {/* bottom-left copy: tagline first, then the active plate caption */}
          <div className="absolute left-6 md:left-10 right-6 md:right-auto bottom-8 md:bottom-12 md:max-w-xl">
            <AnimatePresence mode="wait">
              {showIntroCopy ? (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 18 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.6, delay: ready ? 0.7 : 0, ease: EASE_EDITORIAL }}
                >
                  <p className="font-serif italic text-xl md:text-3xl text-ink leading-snug mb-5 md:mb-6 text-balance">
                    {site.tagline}
                  </p>
                  <Link
                    to="/work"
                    data-cursor="Enter"
                    className="pointer-events-auto group inline-flex items-center gap-3 px-6 py-3.5 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium"
                  >
                    <span>{home.heroCtaLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>
              ) : (
                current && (
                  <motion.div
                    key={`plate-${active}`}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                    className="inline-block max-w-full bg-bone-light/92 backdrop-blur-sm border border-ink/12 px-5 py-4 md:px-6 md:py-5 shadow-[0_18px_40px_-24px_rgba(20,19,18,0.55)]"
                  >
                    <p className="text-[11px] uppercase tracking-[0.22em] text-clay font-medium mb-2 tabular-nums">
                      Plate {pad(active + 1)} / {pad(plates.length)} · {current.category} ·{' '}
                      {current.year}
                    </p>
                    <h2 className="font-serif italic text-2xl md:text-4xl text-ink leading-tight mb-3 text-balance">
                      {current.title}
                    </h2>
                    <Link
                      to={`/work/${current.slug}`}
                      data-cursor="Open"
                      className="pointer-events-auto group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-ink hover:text-clay transition-colors"
                    >
                      <span>View plate</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>

          {/* scroll cue */}
          <motion.div
            style={{ opacity: cueOpacity }}
            className="absolute right-6 md:right-10 bottom-8 md:bottom-12 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ink/70"
          >
            <span className="hidden sm:inline">Scroll</span>
            <span className="relative block w-px h-14 bg-ink/20 overflow-hidden">
              <span className="absolute inset-x-0 top-0 h-5 bg-clay animate-scroll-cue" />
            </span>
          </motion.div>

          {/* progress rail */}
          <div className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 flex-col items-center gap-4 text-[11px] tabular-nums text-ink/60">
            <span>{pad(Math.min(active + 1, plates.length))}</span>
            <span className="relative block w-px h-40 bg-ink/15">
              <motion.span
                style={{ scaleY: railFill }}
                className="absolute inset-0 bg-clay origin-top"
              />
            </span>
            <span>{pad(plates.length)}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const ImmersiveHero: React.FC<ImmersiveHeroProps> = (props) => (
  <HeroErrorBoundary fallback={<StaticHero />}>
    <Suspense fallback={null}>
      <ImmersiveHeroInner {...props} />
    </Suspense>
  </HeroErrorBoundary>
);

export default ImmersiveHero;
