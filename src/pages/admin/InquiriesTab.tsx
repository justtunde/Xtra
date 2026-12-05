import React, { useCallback, useEffect, useState } from 'react';
import { RefreshCw, Trash2 } from 'lucide-react';
import { deleteInquiry, fetchInquiries } from '../../lib/backend';
import { Inquiry } from '../../types/portfolio';

export const InquiriesTab: React.FC<{ onCount: (n: number) => void }> = ({ onCount }) => {
  const [items, setItems] = useState<Inquiry[] | null>(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const rows = await fetchInquiries();
      setItems(rows);
      onCount(rows.length);
    } catch (e) {
      setItems([]);
      setError(e instanceof Error ? e.message : 'Could not load inquiries.');
    }
  }, [onCount]);

  useEffect(() => {
    void load();
  }, [load]);

  const remove = async (id: string) => {
    try {
      await deleteInquiry(id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-xs text-ink-muted">Messages sent from the Contact page.</p>
        <button type="button" onClick={() => void load()} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-clay cursor-pointer">
          <RefreshCw size={13} />
          <span>Refresh</span>
        </button>
      </div>
      {error && (
        <p role="alert" className="text-xs text-clay font-medium">
          {error}
        </p>
      )}
      {items === null && <p className="text-sm text-ink-muted">Loading…</p>}
      {items && items.length === 0 && !error && (
        <div className="py-16 text-center bg-bone-light border border-ink/12">
          <p className="font-serif text-2xl text-ink mb-2">No inquiries received yet</p>
          <p className="text-sm text-ink-muted">Messages submitted via the contact form will appear here.</p>
        </div>
      )}
      {items?.map((inq) => (
        <div key={inq.id} className="bg-bone-light border border-ink/12 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-clay uppercase tracking-[0.16em] font-medium">
              <span>{inq.projectType}</span>
              <span aria-hidden="true">·</span>
              <span className="text-ink-muted tabular-nums">{new Date(inq.createdAt).toLocaleString()}</span>
            </div>
            <h3 className="font-serif text-xl text-ink">
              {inq.name}{' '}
              <a href={`mailto:${inq.email}`} className="text-sm font-sans text-clay font-normal hover:underline">
                ({inq.email})
              </a>
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed whitespace-pre-wrap break-words">{inq.message}</p>
          </div>
          <button type="button" aria-label="Delete inquiry" onClick={() => void remove(inq.id)} className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink-muted hover:border-clay hover:text-clay shrink-0 cursor-pointer">
            <Trash2 size={15} />
          </button>
        </div>
      ))}
    </div>
  );
};
