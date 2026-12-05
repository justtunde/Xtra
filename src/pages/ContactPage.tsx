import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Instagram, Link2, Mail, MessageCircle } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSiteContent } from '../hooks/useSiteContent';
import { submitInquiry } from '../lib/backend';
import { instagramUrl, mailtoUrl, safeUrl, whatsappUrl } from '../lib/content';
import { EASE_EDITORIAL } from '../lib/motion';

const ContactRow: React.FC<{
  href: string;
  icon: React.ReactNode;
  label: string;
  tag: string;
  external?: boolean;
}> = ({ href, icon, label, tag, external }) => (
  <a
    href={href}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className="py-4 flex items-center justify-between gap-4 text-ink hover:text-clay transition-colors group"
  >
    <span className="flex items-center gap-3 text-sm font-medium">
      {icon}
      <span>{label}</span>
    </span>
    <span className="text-xs uppercase tracking-[0.16em] text-ink-muted group-hover:text-clay">
      {tag}
    </span>
  </a>
);

const ContactPage: React.FC = () => {
  usePageMeta('contact');
  const { contact } = useSiteContent();

  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const selectedType = contact.projectTypes.includes(projectType)
    ? projectType
    : contact.projectTypes[0] ?? 'General inquiry';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and project details.');
      return;
    }

    setSending(true);
    try {
      await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        projectType: selectedType,
        message: message.trim(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your message.');
      setSending(false);
      return;
    }
    setSending(false);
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
                {contact.eyebrow}
              </p>
              <h1 className="font-serif text-4xl md:text-6xl text-ink tracking-tight mb-6 text-balance">
                {contact.heading}
              </h1>
              <p className="text-base text-ink-muted leading-relaxed">
                {contact.intro}
              </p>
            </div>

            <div className="border-t border-ink/12 divide-y divide-ink/10">
              {contact.email && (
                <ContactRow
                  href={mailtoUrl(contact.email)}
                  icon={<Mail size={16} className="text-clay" />}
                  label={contact.email}
                  tag="Email"
                />
              )}
              {contact.instagramHandle && (
                <ContactRow
                  href={instagramUrl(contact.instagramHandle)}
                  external
                  icon={<Instagram size={16} className="text-clay" />}
                  label={contact.instagramHandle}
                  tag="Instagram"
                />
              )}
              {contact.whatsappNumber && (
                <ContactRow
                  href={whatsappUrl(contact.whatsappNumber)}
                  external
                  icon={<MessageCircle size={16} className="text-clay" />}
                  label={contact.whatsappLabel}
                  tag="Message"
                />
              )}
              {contact.socials
                .filter((l) => l.label && l.url)
                .map((l, i) => (
                  <ContactRow
                    key={l.label + i}
                    href={safeUrl(l.url)}
                    external
                    icon={<Link2 size={16} className="text-clay" />}
                    label={l.label}
                    tag="Follow"
                  />
                ))}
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
                <h2 className="font-serif text-3xl text-ink">{contact.successTitle}</h2>
                <p className="text-sm md:text-base text-ink-muted max-w-md mx-auto leading-relaxed">
                  {contact.successText}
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
                    value={selectedType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-bone border border-ink/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-clay transition-colors"
                  >
                    {contact.projectTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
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
                    {contact.responseNote}
                  </span>
                  <button
                    type="submit"
                    disabled={sending}
                    className="px-7 py-3.5 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium whitespace-nowrap cursor-pointer disabled:opacity-60"
                  >
                    {sending ? 'Sending…' : 'Send Inquiry'}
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
