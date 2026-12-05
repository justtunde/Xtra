import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useSiteContent } from '../hooks/useSiteContent';
import { instagramUrl, mailtoUrl, safeUrl } from '../lib/content';
import { EASE_EDITORIAL } from '../lib/motion';

const LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

const FooterLink: React.FC<{ to?: string; href?: string; children: string }> = ({
  to,
  href,
  children,
}) => {
  const inner = (
    <span className="relative block overflow-hidden h-[1.3em] leading-[1.3em]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full block text-clay-soft transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
      >
        {children}
      </span>
    </span>
  );
  const cls =
    'group inline-block text-xs uppercase tracking-[0.18em] text-bone/85 whitespace-nowrap';
  return to ? (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  );
};

export const Footer: React.FC = () => {
  const { site, contact } = useSiteContent();
  const EXTERNAL = [
    ...(contact.instagramHandle
      ? [{ label: 'Instagram', href: instagramUrl(contact.instagramHandle) }]
      : []),
    ...(contact.email ? [{ label: 'Email', href: mailtoUrl(contact.email) }] : []),
    ...contact.socials
      .filter((l) => l.label && l.url)
      .map((l) => ({ label: l.label, href: safeUrl(l.url) })),
  ];
  const LETTERS = Array.from(site.brandName || 'Xtra');
  const reduce = useReducedMotion();
  const wordRef = useRef<HTMLDivElement>(null);
  const wordInView = useInView(wordRef, { once: true, amount: 0.25 });
  const show = reduce || wordInView;

  return (
    <footer className="relative bg-ink text-bone-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-bone/12">
          <div className="md:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-clay-soft mb-4">
              {site.footerEyebrow}
            </p>
            <p className="font-serif italic text-2xl md:text-4xl leading-snug max-w-md text-bone-light text-balance">
              {site.footerQuote}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 flex flex-col gap-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-bone/45 mb-1">Index</p>
            {LINKS.map((l) => (
              <FooterLink key={l.to} to={l.to}>
                {l.label}
              </FooterLink>
            ))}
            {site.showAdminLink && <FooterLink to="/admin">Admin</FooterLink>}
          </nav>

          <div className="md:col-span-3 flex flex-col gap-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-bone/45 mb-1">Say hello</p>
            {EXTERNAL.map((l) => (
              <FooterLink key={l.label} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
            <button
              type="button"
              data-cursor="Top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-bone/85 hover:text-clay-soft transition-colors self-start"
            >
              <span>Back to top</span>
              <ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" />
            </button>
          </div>
        </div>
      </div>

      {/* giant wordmark — letters rise into place as the footer arrives */}
      <div
        ref={wordRef}
        aria-hidden="true"
        style={
          {
            '--fs-m': `${Math.min(40, 160 / Math.max(LETTERS.length, 1))}vw`,
            '--fs-d': `${Math.min(34, 136 / Math.max(LETTERS.length, 1))}vw`,
          } as React.CSSProperties
        }
        className="relative select-none leading-[0.78] text-center font-serif text-bone-light tracking-[-0.04em] text-[length:var(--fs-m)] md:text-[length:var(--fs-d)] pt-6 md:pt-10 -mb-[0.06em] overflow-hidden"
      >
        <span className="inline-flex">
          {LETTERS.map((letter, i) => (
            <span key={letter + i} className="inline-block overflow-hidden pb-[0.12em] pr-[0.01em]">
              <motion.span
                initial={false}
                animate={{ y: show ? '0%' : '105%' }}
                transition={{ duration: 1.1, delay: i * 0.09, ease: EASE_EDITORIAL }}
                className="inline-block hover:text-clay transition-colors duration-500"
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </span>
      </div>

      <div className="relative border-t border-bone/12">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-bone/55">
          <p className="tabular-nums">{site.copyright}</p>
          <p>{site.footerLocation}</p>
        </div>
      </div>
    </footer>
  );
};
