import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useSiteContent } from '../hooks/useSiteContent';
import { instagramUrl } from '../lib/content';
import { EASE_EDITORIAL } from '../lib/motion';

export const Navbar: React.FC = () => {
  const { site, contact } = useSiteContent();
  const NAV_LINKS = [
    { label: 'Work', to: '/work' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    ...(site.showAdminLink ? [{ label: 'Admin', to: '/admin' }] : []),
  ];
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [location.pathname]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
    if (shouldReduceMotion || menuOpen) {
      setHidden(false);
      lastScrollY.current = latest;
      return;
    }

    const delta = latest - lastScrollY.current;
    if (latest > 110 && delta > 6) {
      setHidden(true);
    } else if (delta < -6 || latest <= 48) {
      setHidden(false);
    }
    lastScrollY.current = latest;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-bone/92 backdrop-blur-md border-b border-ink/10'
            : 'bg-bone/75 backdrop-blur-sm border-b border-ink/8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-2xl md:text-[1.75rem] tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-clay focus-visible:outline-offset-4"
          >
            {site.brandName}
          </Link>

          {/* Zone 2: 4 Single-line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm tracking-wide text-ink-muted"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-clay focus-visible:outline-offset-4 ${
                    isActive ? 'text-ink font-medium' : 'hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'xtra-nav-active'}
                        transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-clay"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-px bg-clay origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium bg-ink text-bone-light hover:bg-clay transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-clay focus-visible:outline-offset-2"
            >
              {site.navCtaLabel}
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:text-clay transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-clay"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: 'circle(0% at calc(100% - 44px) 36px)' }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { clipPath: 'circle(150% at calc(100% - 44px) 36px)' }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { clipPath: 'circle(0% at calc(100% - 44px) 36px)' }
            }
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-50 bg-bone flex flex-col justify-between p-8 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-ink/10 pb-5">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="font-serif text-2xl text-ink"
              >
                {site.brandName}
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="w-11 h-11 flex items-center justify-center text-ink hover:text-clay cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5 my-auto">
              {[
                { label: 'Home', to: '/' },
                { label: 'Work', to: '/work' },
                { label: 'About', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Contact', to: '/contact' },
                ...(site.showAdminLink ? [{ label: 'Admin', to: '/admin' }] : []),
              ].map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: shouldReduceMotion ? 0 : 0.06 + idx * 0.055,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-baseline gap-4 font-serif text-5xl transition-colors py-1 ${
                        isActive ? 'text-clay italic' : 'text-ink hover:text-clay'
                      }`
                    }
                  >
                    <span className="font-sans text-[11px] tracking-[0.2em] text-ink-muted not-italic tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-ink/10 pt-5 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-ink-muted">
              <span>{site.mobileMenuLeft}</span>
              {contact.instagramHandle && (
                <a href={instagramUrl(contact.instagramHandle)} target="_blank" rel="noopener noreferrer">
                  {contact.instagramHandle}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
