import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useArtworks } from '../hooks/useArtworks';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteContent } from '../hooks/useSiteContent';
import { EASE_EDITORIAL } from '../lib/motion';

const ArtworkDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { artworks } = useArtworks();
  const { site } = useSiteContent();

  const currentIndex = artworks.findIndex((item) => item.slug === slug);
  const artwork = currentIndex >= 0 ? artworks[currentIndex] : null;

  usePageMeta({
    title: artwork
      ? `${artwork.title} — ${site.brandName}`
      : `Plate Not Found — ${site.brandName}`,
    description: artwork
      ? artwork.description
      : 'The requested fashion illustration plate could not be located.',
  });

  const prevArtwork =
    artwork && artworks.length > 1
      ? artworks[currentIndex > 0 ? currentIndex - 1 : artworks.length - 1]
      : null;
  const nextArtwork =
    artwork && artworks.length > 1
      ? artworks[currentIndex < artworks.length - 1 ? currentIndex + 1 : 0]
      : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && prevArtwork) {
        navigate(`/work/${prevArtwork.slug}`);
      } else if (e.key === 'ArrowRight' && nextArtwork) {
        navigate(`/work/${nextArtwork.slug}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate, nextArtwork, prevArtwork]);

  if (!artwork) {
    return (
      <section className="py-28 px-6 text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-4">
          Archive Lookup
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-ink mb-6">
          Plate Not Found
        </h1>
        <p className="text-base text-ink-muted mb-8">
          This illustration may have been renamed or removed from the current exhibition.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.18em] font-medium"
        >
          <ArrowLeft size={14} />
          <span>Return to Selected Work</span>
        </Link>
      </section>
    );
  }

  return (
    <article className="py-10 md:py-16 bg-bone">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Breadcrumb / Plate Counter */}
        <div className="flex items-center justify-between gap-4 pb-8 mb-8 border-b border-ink/10">
          <Link
            to="/work"
            className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-ink hover:text-clay transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Back to Selected Work</span>
          </Link>

          <span className="text-xs uppercase tracking-[0.2em] text-ink-muted tabular-nums">
            Plate {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(artworks.length).padStart(2, '0')}
          </span>
        </div>

        {/* Full-Bleed Image + Editorial Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 bg-bone-light border border-ink/10 overflow-hidden">
            <motion.div
              layoutId={
                shouldReduceMotion ? undefined : `artwork-plate-${artwork.slug}`
              }
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
              className="w-full"
            >
              <ResilientImage
                src={artwork.imageUrl}
                alt={`${artwork.title} — ${artwork.medium}`}
                fallbackTitle={artwork.title}
                loading="eager"
                className="w-full max-h-[82vh] object-contain mx-auto bg-bone-light"
              />
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-clay font-medium mb-4">
                <span>{artwork.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{artwork.year}</span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl text-ink leading-tight mb-6 text-balance">
                {artwork.title}
              </h1>

              <p className="text-base md:text-lg text-ink-muted leading-relaxed mb-8">
                {artwork.description}
              </p>

              <dl className="border-t border-ink/12 divide-y divide-ink/10 text-sm">
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-ink-muted uppercase tracking-[0.14em] text-xs">
                    Medium
                  </dt>
                  <dd className="text-ink text-right font-medium">
                    {artwork.medium}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-ink-muted uppercase tracking-[0.14em] text-xs">
                    Client / Context
                  </dt>
                  <dd className="text-ink text-right font-medium">
                    {artwork.client}
                  </dd>
                </div>
                <div className="py-3.5 flex justify-between gap-4">
                  <dt className="text-ink-muted uppercase tracking-[0.14em] text-xs">
                    Year
                  </dt>
                  <dd className="text-ink text-right font-medium tabular-nums">
                    {artwork.year}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 space-y-6">
              <Link
                to="/contact"
                className="block text-center w-full py-3.5 px-6 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium"
              >
                Inquire about a similar commission
              </Link>

              {prevArtwork && nextArtwork && (
                <div className="grid grid-cols-2 border border-ink/12 divide-x divide-ink/12 bg-bone-light">
                  <Link
                    to={`/work/${prevArtwork.slug}`}
                    className="p-4 text-left hover:bg-bone-dark/40 transition-colors group"
                  >
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-1">
                      <ArrowLeft
                        size={12}
                        className="transition-transform group-hover:-translate-x-0.5"
                      />
                      Previous
                    </span>
                    <span className="font-serif text-base text-ink block truncate">
                      {prevArtwork.title}
                    </span>
                  </Link>

                  <Link
                    to={`/work/${nextArtwork.slug}`}
                    className="p-4 text-right hover:bg-bone-dark/40 transition-colors group"
                  >
                    <span className="flex items-center justify-end gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-1">
                      Next
                      <ArrowRight
                        size={12}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="font-serif text-base text-ink block truncate">
                      {nextArtwork.title}
                    </span>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </article>
  );
};

export default ArtworkDetailPage;
