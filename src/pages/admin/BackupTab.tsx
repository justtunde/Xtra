import React, { useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { useArtworks } from '../../hooks/useArtworks';
import { publishArtworks, resetEverything } from '../../lib/backend';
import { normalizeContent } from '../../lib/content';
import { SiteContent } from '../../types/content';
import { Artwork } from '../../types/portfolio';
import { Card } from './fields';

interface Props {
  content: SiteContent;
  /** load imported content into the editor (the user reviews, then saves) */
  onImport: (c: SiteContent) => void;
}

export const BackupTab: React.FC<Props> = ({ content, onImport }) => {
  const { artworks } = useArtworks();
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const exportAll = () => {
    const blob = new Blob(
      [JSON.stringify({ app: 'xtra', version: 1, exportedAt: new Date().toISOString(), content, artworks }, null, 2)],
      { type: 'application/json' }
    );
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `xtra-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMsg('Backup downloaded.');
    setErr('');
  };

  const importFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErr('');
    setMsg('');
    try {
      const data = JSON.parse(await file.text()) as { app?: string; content?: unknown; artworks?: unknown };
      if (data.app !== 'xtra' || typeof data.content !== 'object' || data.content === null) {
        throw new Error('This is not an Xtra backup file.');
      }
      onImport(normalizeContent(data.content));
      let note = 'Text and settings loaded into the editor — review them, then press “Save & publish”.';
      if (Array.isArray(data.artworks)) {
        const valid = (data.artworks as Artwork[]).filter(
          (a) => a && typeof a.title === 'string' && typeof a.imageUrl === 'string'
        );
        await publishArtworks(valid);
        note += ` ${valid.length} artworks restored and published.`;
      }
      setMsg(note);
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Could not read that file.');
    }
  };

  const reset = async () => {
    setErr('');
    try {
      await resetEverything();
      onImport(normalizeContent(null));
      setMsg('Everything has been reset to the original content.');
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Reset failed.');
    }
    setConfirmReset(false);
  };

  const btn =
    'inline-flex items-center gap-2 px-5 py-2.5 border border-ink/20 text-ink hover:border-clay hover:text-clay transition-colors text-xs uppercase tracking-[0.16em] cursor-pointer';

  return (
    <div className="space-y-6">
      <Card title="Backup" hint="Download everything (all text, settings and artwork details) as one file. Images hosted on Cloudinary stay there; the file only remembers their links.">
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={exportAll} className={btn}>
            <Download size={14} />
            <span>Download backup</span>
          </button>
          <label className={btn}>
            <Upload size={14} />
            <span>Restore from backup</span>
            <input type="file" accept="application/json,.json" onChange={importFile} className="sr-only" />
          </label>
        </div>
      </Card>
      <Card title="Start over" hint="Puts every text, setting and the artwork list back to how the site was first delivered. Inquiries are not touched.">
        {confirmReset ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-ink">This replaces everything you have edited. Sure?</span>
            <button type="button" onClick={() => void reset()} className="px-4 h-9 bg-clay text-bone-light text-xs uppercase tracking-wider cursor-pointer">
              Yes, reset
            </button>
            <button type="button" onClick={() => setConfirmReset(false)} className="px-4 h-9 border border-ink/15 text-xs text-ink-muted cursor-pointer">
              Cancel
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirmReset(true)} className={btn}>
            <RotateCcw size={14} />
            <span>Reset everything to defaults</span>
          </button>
        )}
      </Card>
      {msg && (
        <p role="status" className="text-sm text-ink-muted">
          {msg}
        </p>
      )}
      {err && (
        <p role="alert" className="text-sm text-clay font-medium">
          {err}
        </p>
      )}
    </div>
  );
};
