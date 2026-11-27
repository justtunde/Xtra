import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Instagram, Mail, MessageCircle } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { EASE_EDITORIAL } from '../lib/motion';
import { saveInquiry } from '../lib/storage';

const ContactPage: React.FC = () => {
  usePageMeta({
    title: 'Contact & Commissions — Xtra Fashion Illustration',
    description:
      'Inquire about editorial fashion illustration, lookbook design, character key art, or private commissions with Xtra.',
  });

  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Editorial Spread');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and project details.');
      return;
    }

    saveInquiry({
      name: name.trim(),
      email: email.trim(),
      projectType,
      message: message.trim(),
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="py-16 md:py-24 bg-bone min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 flex flex-col justify-between space-y-10"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-3">
                Contact &amp; Inquiries
              </p>
              <h1 className="font-serif text-4xl md:text-6xl text-ink tracking-tight mb-6 text-balance">
                Commission a New Silhouette
              </h1>
              <p className="text-base text-ink-muted leading-relaxed">
                Available for autumn/winter editorial commissions, lookbook direction, character key art, and private portraiture.
              </p>
            </div>

            <div className="border-t border-ink/12 divide-y divide-ink/10">
              <a
                href="mailto:studio@xtra-illustration.com"
                className="py-4 flex items-center justify-between gap-4 text-ink hover:text-clay transition-colors group"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Mail size={16} className="text-clay" />
                  <span>studio@xtra-illustration.com</span>
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-ink-muted group-hover:text-clay">
                  Email
                </span>
              </a>

              <a
                href="https://instagram.com/xtra.atelier"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 text-ink hover:text-clay transition-colors group"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Instagram size={16} className="text-clay" />
                  <span>@xtra.atelier</span>
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-ink-muted group-hover:text-clay">
                  Instagram
                </span>
              </a>

              <a
                href="https://wa.me/447700900123"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 text-ink hover:text-clay transition-colors group"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <MessageCircle size={16} className="text-clay" />
                  <span>WhatsApp Studio Desk</span>
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-ink-muted group-hover:text-clay">
                  Message
                </span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 bg-bone-light border border-ink/12 p-8 md:p-10"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-12 h-12 mx-auto bg-clay text-bone-light flex items-center justify-center">
                  <Check size={22} />
                </div>
                <h2 className="font-serif text-3xl text-ink">Inquiry Received</h2>
                <p className="text-sm md:text-base text-ink-muted max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. Xtra reviews new commission briefs within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 border border-ink/25 text-xs uppercase tracking-[0.18em] text-ink hover:border-clay hover:text-clay transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.18em] text-ink-muted mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Clara Laurent"
                      className="w-full bg-bone border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-clay transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-[0.18em] text-ink-muted mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@atelier.com"
                      className="w-full bg-bone border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-clay transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs uppercase tracking-[0.18em] text-ink-muted mb-2"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-bone border border-ink/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-clay transition-colors"
                  >
                    <option value="Editorial Spread">Editorial Spread</option>
                    <option value="Fashion Design & Lookbook">
                      Fashion Design &amp; Lookbook
                    </option>
                    <option value="Character & Campaign Key Art">
                      Character &amp; Campaign Key Art
                    </option>
                    <option value="Live Runway Sketching">
                      Live Runway Sketching
                    </option>
                    <option value="Private Commission">Private Commission</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-[0.18em] text-ink-muted mb-2"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share scope, garment references, timeline, and intended usage..."
                    className="w-full bg-bone border border-ink/15 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-clay transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-clay font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-ink-muted">
                    Direct studio response within 48 hours.
                  </span>
                  <button
                    type="submit"
                    className="px-7 py-3.5 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium whitespace-nowrap cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
