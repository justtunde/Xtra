import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, RotateCcw } from 'lucide-react';
import { useSiteContent } from '../hooks/useSiteContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { AuthState, adminSignOut, isRemote, publishContent, watchAdminAuth } from '../lib/backend';
import { isCloudinaryConfigured } from '../lib/cloudinary';
import { cloneContent } from '../lib/content';
import { DEFAULT_CONTENT } from '../data/defaultContent';
import { SiteContent } from '../types/content';
import { ArtworksTab } from './admin/ArtworksTab';
import { BackupTab } from './admin/BackupTab';
import { InquiriesTab } from './admin/InquiriesTab';
import {
  AboutTab,
  ContactTab,
  HomeTab,
  ServicesTab,
  SiteTab,
  WorkTab,
} from './admin/contentTabs';

type TabKey =
  | 'artworks'
  | 'home'
  | 'about'
  | 'services'
  | 'work'
  | 'contact'
  | 'site'
  | 'inquiries'
  | 'backup';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'artworks', label: 'Artworks' },
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'services', label: 'Services' },
  { key: 'work', label: 'Work page' },
  { key: 'contact', label: 'Contact' },
  { key: 'site', label: 'Site & SEO' },
  { key: 'inquiries', label: 'Inquiries' },
  { key: 'backup', label: 'Backup' },
];

/** Which parts of the content a tab's "restore defaults" button resets. */
const RESTORE: Partial<Record<TabKey, (d: SiteContent) => void>> = {
  home: (d) => {
    d.home = cloneContent(DEFAULT_CONTENT).home;
    d.site.heroLabel = DEFAULT_CONTENT.site.heroLabel;
    d.site.tagline = DEFAULT_CONTENT.site.tagline;
  },
  about: (d) => {
    const x = cloneContent(DEFAULT_CONTENT);
    d.about = x.about;
    d.tools = x.tools;
    d.clients = x.clients;
  },
  services: (d) => void (d.services = cloneContent(DEFAULT_CONTENT).services),
  work: (d) => void (d.work = cloneContent(DEFAULT_CONTENT).work),
  contact: (d) => void (d.contact = cloneContent(DEFAULT_CONTENT).contact),
  site: (d) => {
    const x = cloneContent(DEFAULT_CONTENT);
    const { heroLabel, tagline } = d.site;
    d.site = { ...x.site, heroLabel, tagline };
    d.seo = x.seo;
  },
};

const AdminDashboardPage: React.FC = () => {
  usePageMeta({
    title: 'Admin Studio',
    description: 'Edit every part of the site: artworks, text, images, services and contact details.',
  });

  const navigate = useNavigate();
  const published = useSiteContent();
  const [auth, setAuth] = useState<AuthState>('loading');
  const [tab, setTab] = useState<TabKey>('artworks');
  const [draft, setDraft] = useState<SiteContent>(() => cloneContent(published));
  const [inquiryCount, setInquiryCount] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);

  useEffect(() => watchAdminAuth(setAuth), []);

  const dirty = JSON.stringify(draft) !== JSON.stringify(published);
  const dirtyRef = useRef(dirty);
  dirtyRef.current = dirty;

  // follow published changes (e.g. first Firebase snapshot) while nothing is being edited
  useEffect(() => {
    if (!dirtyRef.current) setDraft(cloneContent(published));
  }, [published]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const set = useCallback((fn: (d: SiteContent) => void) => {
    setNotice(null);
    setDraft((prev) => {
      const next = cloneContent(prev);
      fn(next);
      return next;
    });
  }, []);

  const save = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const saved = await publishContent(draft);
      setDraft(cloneContent(saved));
      setNotice({
        kind: 'ok',
        text: isRemote ? 'Published — visitors now see your changes.' : 'Saved in this browser.',
      });
    } catch (e) {
      setNotice({ kind: 'error', text: e instanceof Error ? e.message : 'Save failed.' });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await adminSignOut();
    navigate('/admin/login', { replace: true });
  };

  if (auth === 'loading') {
    return (
      <section className="min-h-[60vh] flex items-center justify-center bg-bone">
        <p className="text-sm text-ink-muted">Checking sign-in…</p>
      </section>
    );
  }
  if (auth === 'out') return <Navigate to="/admin/login" replace />;

  const restore = RESTORE[tab];
  const isContentTab = tab !== 'artworks' && tab !== 'inquiries' && tab !== 'backup';

  return (
    <section className="min-h-[82vh] py-12 md:py-16 bg-bone pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ink/12 mb-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-clay mb-4">
              <ArrowLeft size={14} />
              <span>View public site</span>
            </Link>
            <h1 className="font-serif text-4xl text-ink tracking-tight">Studio Dashboard</h1>
            <p className="text-sm text-ink-muted mt-1">
              Edit anything on the site — text, images, services, contact details and more.
            </p>
          </div>
          <button type="button" onClick={() => void handleLogout()} className="inline-flex items-center gap-2 px-4 py-2.5 border border-ink/20 text-ink-muted hover:text-ink transition-colors text-xs uppercase tracking-[0.16em] cursor-pointer self-start md:self-auto">
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>

        <div
          role="status"
          className={`mb-8 px-4 py-3 text-xs leading-relaxed border ${
            isRemote ? 'bg-bone-light border-ink/12 text-ink-muted' : 'bg-clay/10 border-clay/40 text-ink'
          }`}
        >
          {isRemote ? (
            <>
              <strong className="text-ink">Live mode.</strong> Changes you save are published to the
              website for every visitor.{' '}
              {isCloudinaryConfigured() ? 'Image uploads go to Cloudinary.' : 'Image uploads need Cloudinary — see the README.'}
            </>
          ) : (
            <>
              <strong>Preview mode — saved in this browser only.</strong> Visitors on other devices
              will not see these edits until Firebase is connected (see the README, “Going live”).
            </>
          )}
        </div>

        <nav aria-label="Dashboard sections" className="flex items-center gap-x-7 gap-y-2 flex-wrap border-b border-ink/10 mb-8">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              aria-current={tab === t.key ? 'page' : undefined}
              className={`pb-3 text-sm cursor-pointer border-b-2 transition-colors ${
                tab === t.key ? 'border-clay text-ink font-medium' : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {t.label}
              {t.key === 'inquiries' && inquiryCount !== null ? ` (${inquiryCount})` : ''}
            </button>
          ))}
        </nav>

        {isContentTab && restore && (
          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={() => set(restore)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-clay cursor-pointer"
            >
              <RotateCcw size={13} />
              <span>Restore this page’s original text</span>
            </button>
          </div>
        )}

        {tab === 'artworks' && <ArtworksTab />}
        {tab === 'home' && <HomeTab c={draft} set={set} />}
        {tab === 'about' && <AboutTab c={draft} set={set} />}
        {tab === 'services' && <ServicesTab c={draft} set={set} />}
        {tab === 'work' && <WorkTab c={draft} set={set} />}
        {tab === 'contact' && <ContactTab c={draft} set={set} />}
        {tab === 'site' && <SiteTab c={draft} set={set} />}
        {tab === 'inquiries' && <InquiriesTab onCount={setInquiryCount} />}
        {tab === 'backup' && <BackupTab content={published} onImport={(c) => setDraft(cloneContent(c))} />}
      </div>

      {(dirty || notice) && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-ink text-bone-light border-t border-bone/15">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <p
              role={notice?.kind === 'error' ? 'alert' : 'status'}
              className={`text-sm ${notice?.kind === 'error' ? 'text-clay-soft' : ''}`}
            >
              {dirty
                ? notice?.kind === 'error'
                  ? notice.text
                  : 'You have unsaved changes.'
                : notice?.text}
            </p>
            {dirty && (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDraft(cloneContent(published));
                    setNotice(null);
                  }}
                  disabled={saving}
                  className="px-4 py-2 border border-bone/30 text-xs uppercase tracking-[0.16em] hover:border-clay-soft cursor-pointer disabled:opacity-50"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={() => void save()}
                  disabled={saving}
                  className="px-5 py-2 bg-clay text-bone-light hover:bg-clay-dark text-xs uppercase tracking-[0.18em] font-medium cursor-pointer disabled:opacity-60"
                >
                  {saving ? 'Saving…' : isRemote ? 'Save & publish' : 'Save changes'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default AdminDashboardPage;
