import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ArtworkCard } from '../components/ArtworkCard';
import { Emphasis } from '../components/Emphasis';
import { Marquee } from '../components/Marquee';
import { StaticHero } from '../components/hero/StaticHero';
import { HorizontalGallery } from '../components/scroll/HorizontalGallery';
import { InkCta } from '../components/scroll/InkCta';
import { PortraitReveal } from '../components/scroll/PortraitReveal';
import { ServicesBento } from '../components/scroll/ServicesBento';
import { StatementReveal } from '../components/scroll/StatementReveal';
import { useArtworks } from '../hooks/useArtworks';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteContent } from '../hooks/useSiteContent';
import { hasIntroPlayed, markIntroPlayed } from '../lib/storage';
import { supportsWebGL } from '../lib/webgl';

// the 3D scene (three.js) is its own chunk so other pages never pay for it
const ImmersiveHero = lazy(() => import('../components/hero/ImmersiveHero'));

const HomePage: React.FC = () => {
  usePageMeta('home');
  const { home } = useSiteContent();

  const shouldReduceMotion = useReducedMotion();
  const [playIntro] = useState(() => !hasIntroPlayed());
  const [immersive] = useState(() => !shouldReduceMotion && supportsWebGL());
  const { artworks } = useArtworks();

  useEffect(() => {
    if (playIntro) markIntroPlayed();
  }, [playIntro]);

  // featured plates lead, everything else follows in archive order
  const ordered = useMemo(
    () =>
      [...artworks].sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order
      ),
    [artworks]
  );
  const images = useMemo(() => ordered.map((a) => a.imageUrl), [ordered]);

  return (
    <>
      {immersive && ordered.length > 0 ? (
        <Suspense fallback={<div className="h-svh -mt-16 md:-mt-20 bg-bone" />}>
          <ImmersiveHero artworks={ordered} />
        </Suspense>
      ) : (
        <StaticHero animate={playIntro && !shouldReduceMotion} />
      )}

      <Marquee items={home.marqueeItems} />

      <StatementReveal images={images} />

      {shouldReduceMotion ? (
        <section className="py-20 md:py-28 border-b border-ink/10 bg-bone-light">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-ink/12 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-3">
                  {home.galleryEyebrow}
                </p>
                <h2 className="font-serif text-4xl md:text-5xl text-ink tracking-tight">
                  <Emphasis text={home.galleryTitle} />
                </h2>
              </div>
              <Link
                to="/work"
                className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-ink hover:text-clay transition-colors"
              >
                <span>{home.galleryArchiveLabel} ({artworks.length})</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 items-start">
              {ordered.slice(0, 4).map((artwork, index) => (
                <ArtworkCard key={artwork.id} artwork={artwork} index={index} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        ordered.length > 0 && <HorizontalGallery artworks={ordered.slice(0, 8)} />
      )}

      <ServicesBento images={images} plateCount={artworks.length} />

      <PortraitReveal />

      <InkCta />
    </>
  );
};

export default HomePage;
