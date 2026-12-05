import React, { useEffect, useRef, useState } from 'react';
import { Reorder } from 'framer-motion';
import { ArrowDown, ArrowUp, GripVertical, Pencil, Plus, Trash2 } from 'lucide-react';
import { ResilientImage } from '../../components/ResilientImage';
import { useArtworks } from '../../hooks/useArtworks';
import { useSiteContent } from '../../hooks/useSiteContent';
import { publishArtworks } from '../../lib/backend';
import { slugifyTitle } from '../../lib/store';
import { Artwork } from '../../types/portfolio';
import { AreaField, ImageField, TextField, ToggleField, inputCls } from './fields';

const blank = (category: string) => ({
  title: '',
  category,
  year: String(new Date().getFullYear()),
  medium: '',
  client: '',
  description: '',
  imageUrl: '',
  aspect: 'portrait' as 'portrait' | 'landscape',
  featured: true,
});

type Status = { kind: 'idle' | 'saving' | 'saved' | 'error'; text?: string };

export const ArtworksTab: React.FC = () => {
  const { artworks } = useArtworks();
  const { work } = useSiteContent();
  const [list, setList] = useState<Artwork[]>(artworks);
  const listRef = useRef(list);
  listRef.current = list;
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(blank(work.categories[0] ?? ''));
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // follow published changes (other tabs, Firebase) unless we are mid-drag
  useEffect(() => setList(artworks), [artworks]);

  const persist = async (next: Artwork[]): Promise<boolean> => {
    setStatus({ kind: 'saving' });
    try {
      await publishArtworks(next);
      setStatus({ kind: 'saved', text: 'Saved and published.' });
      return true;
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : 'Save failed.' });
      return false;
    }
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(blank(work.categories[0] ?? ''));
    setFormError('');
    setFormOpen(true);
  };

  const openEdit = (a: Artwork) => {
    setEditingId(a.id);
    setForm({
      title: a.title,
      category: a.category,
      year: a.year,
      medium: a.medium,
      client: a.client,
      description: a.description,
      imageUrl: a.imageUrl,
      aspect: a.aspect,
      featured: a.featured,
    });
    setFormError('');
    setFormOpen(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!form.title.trim() || !form.medium.trim() || !form.imageUrl.trim()) {
      setFormError('Title, medium, and an artwork image are required.');
      return;
    }
    const fields = {
      title: form.title.trim(),
      category: form.category,
      year: form.year.trim() || String(new Date().getFullYear()),
      medium: form.medium.trim(),
      client: form.client.trim() || 'Studio Archive',
      description: form.description.trim() || 'Bespoke digital fashion illustration.',
      imageUrl: form.imageUrl.trim(),
      aspect: form.aspect,
      featured: form.featured,
    };
    let next: Artwork[];
    if (editingId) {
      next = list.map((a) =>
        a.id === editingId
          ? { ...a, ...fields, slug: slugifyTitle(fields.title) || a.slug }
          : a
      );
    } else {
      next = [
        ...list,
        { id: `art-${Date.now()}`, slug: slugifyTitle(fields.title) || 'plate', order: list.length, ...fields },
      ];
    }
    if (await persist(next)) {
      setFormOpen(false);
      setEditingId(null);
    } else {
      setFormError('Could not publish — see the message above.');
    }
  };

  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= list.length) return;
    const copy = [...list];
    const [x] = copy.splice(i, 1);
    copy.splice(j, 0, x);
    setList(copy);
    void persist(copy);
  };

  const remove = async (id: string) => {
    setConfirmDeleteId(null);
    await persist(list.filter((a) => a.id !== id));
  };

  const categories = work.categories.includes(form.category)
    ? work.categories
    : [form.category, ...work.categories].filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink-muted max-w-xl">
          Artwork changes publish as soon as you add, edit, delete or reorder. Drag rows or use
          the arrows to set the order — the first <em>Featured</em> plates lead the home page.
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-clay text-bone-light hover:bg-clay-dark transition-colors text-xs uppercase tracking-[0.18em] font-medium cursor-pointer"
        >
          <Plus size={15} />
          <span>Add Artwork</span>
        </button>
      </div>

      {status.kind !== 'idle' && (
        <p
          role={status.kind === 'error' ? 'alert' : 'status'}
          className={`text-xs font-medium ${status.kind === 'error' ? 'text-clay' : 'text-ink-muted'}`}
        >
          {status.kind === 'saving' ? 'Saving…' : status.text}
        </p>
      )}

      {formOpen && (
        <div className="bg-bone-light border border-ink/15 p-6 md:p-8">
          <div className="flex items-center justify-between pb-4 border-b border-ink/10 mb-6">
            <h2 className="font-serif text-2xl text-ink">
              {editingId ? 'Edit Artwork Plate' : 'New Artwork Plate'}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-ink cursor-pointer"
            >
              Cancel
            </button>
          </div>
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField label="Title" value={form.title} onChange={(v) => setForm((p) => ({ ...p, title: v }))} placeholder="Sienna Drape No. 05" />
                <div>
                  <label htmlFor="art-category" className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5">
                    Category
                  </label>
                  <select
                    id="art-category"
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className={inputCls}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <TextField label="Year" value={form.year} onChange={(v) => setForm((p) => ({ ...p, year: v }))} />
                <div>
                  <label htmlFor="art-aspect" className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5">
                    Grid Proportion
                  </label>
                  <select
                    id="art-aspect"
                    value={form.aspect}
                    onChange={(e) => setForm((p) => ({ ...p, aspect: e.target.value as 'portrait' | 'landscape' }))}
                    className={inputCls}
                  >
                    <option value="portrait">Portrait (3:4)</option>
                    <option value="landscape">Landscape (4:3)</option>
                  </select>
                </div>
                <TextField label="Client / Context" value={form.client} onChange={(v) => setForm((p) => ({ ...p, client: v }))} placeholder="Atelier Issue X" />
              </div>
              <TextField label="Medium" value={form.medium} onChange={(v) => setForm((p) => ({ ...p, medium: v }))} placeholder="Digital Ink & Gouache on Paper" />
              <AreaField label="Description" rows={3} value={form.description} onChange={(v) => setForm((p) => ({ ...p, description: v }))} />
              <ToggleField label="Feature on the Home page" value={form.featured} onChange={(v) => setForm((p) => ({ ...p, featured: v }))} />
            </div>
            <div className="md:col-span-5 space-y-4">
              <ImageField label="Artwork image" value={form.imageUrl} onChange={(v) => setForm((p) => ({ ...p, imageUrl: v }))} />
              {formError && (
                <p role="alert" className="text-xs text-clay font-medium">
                  {formError}
                </p>
              )}
              <button
                type="submit"
                disabled={status.kind === 'saving'}
                className="w-full py-3 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer disabled:opacity-50"
              >
                {editingId ? 'Save Changes' : 'Publish to Archive'}
              </button>
            </div>
          </form>
        </div>
      )}

      {list.length === 0 && (
        <div className="py-16 text-center bg-bone-light border border-ink/12">
          <p className="font-serif text-2xl text-ink mb-2">No artworks yet</p>
          <p className="text-sm text-ink-muted">Use “Add Artwork” to publish the first plate.</p>
        </div>
      )}

      <Reorder.Group axis="y" values={list} onReorder={setList} className="space-y-3">
        {list.map((artwork, index) => (
          <Reorder.Item
            key={artwork.id}
            value={artwork}
            onDragEnd={() => void persist(listRef.current)}
            className="bg-bone-light border border-ink/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <span aria-hidden="true" className="text-ink-muted cursor-grab active:cursor-grabbing shrink-0">
                <GripVertical size={18} />
              </span>
              <div className="w-16 h-16 bg-bone border border-ink/10 overflow-hidden shrink-0">
                <ResilientImage src={artwork.imageUrl} alt={artwork.title} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-lg text-ink truncate">
                  {artwork.title}
                  {artwork.featured && (
                    <span className="ml-2 align-middle text-[10px] uppercase tracking-[0.16em] text-clay border border-clay/40 px-1.5 py-0.5">
                      Featured
                    </span>
                  )}
                </h3>
                <p className="text-xs text-ink-muted truncate">
                  {artwork.category} · <span className="tabular-nums">{artwork.year}</span> · {artwork.medium}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button type="button" aria-label={`Move ${artwork.title} up`} disabled={index === 0} onClick={() => move(index, -1)} className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink hover:border-clay hover:text-clay disabled:opacity-30 cursor-pointer">
                <ArrowUp size={15} />
              </button>
              <button type="button" aria-label={`Move ${artwork.title} down`} disabled={index === list.length - 1} onClick={() => move(index, 1)} className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink hover:border-clay hover:text-clay disabled:opacity-30 cursor-pointer">
                <ArrowDown size={15} />
              </button>
              <button type="button" aria-label={`Edit ${artwork.title}`} onClick={() => openEdit(artwork)} className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink hover:border-clay hover:text-clay cursor-pointer">
                <Pencil size={15} />
              </button>
              {confirmDeleteId === artwork.id ? (
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => void remove(artwork.id)} className="px-2.5 h-9 bg-clay text-bone-light text-xs uppercase tracking-wider cursor-pointer">
                    Confirm
                  </button>
                  <button type="button" onClick={() => setConfirmDeleteId(null)} className="px-2.5 h-9 border border-ink/15 text-xs text-ink-muted cursor-pointer">
                    No
                  </button>
                </div>
              ) : (
                <button type="button" aria-label={`Delete ${artwork.title}`} onClick={() => setConfirmDeleteId(artwork.id)} className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink-muted hover:border-clay hover:text-clay cursor-pointer">
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
};
