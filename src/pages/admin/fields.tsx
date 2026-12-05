import React, { useId, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from 'lucide-react';
import { ResilientImage } from '../../components/ResilientImage';
import { uploadArtworkImage } from '../../lib/cloudinary';

export const inputCls =
  'w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay';
const labelCls = 'block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5';

export const Card: React.FC<{
  title: string;
  hint?: string;
  children: React.ReactNode;
}> = ({ title, hint, children }) => (
  <section className="bg-bone-light border border-ink/12 p-5 md:p-7">
    <header className="mb-5 pb-4 border-b border-ink/10">
      <h2 className="font-serif text-2xl text-ink">{title}</h2>
      {hint && <p className="text-xs text-ink-muted mt-1 leading-relaxed">{hint}</p>}
    </header>
    <div className="space-y-5">{children}</div>
  </section>
);

export const Grid: React.FC<{ cols?: 2 | 3; children: React.ReactNode }> = ({
  cols = 2,
  children,
}) => (
  <div className={`grid grid-cols-1 gap-4 ${cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
    {children}
  </div>
);

interface BaseProps {
  label: string;
  hint?: string;
}

export const TextField: React.FC<
  BaseProps & { value: string; onChange: (v: string) => void; placeholder?: string; type?: string }
> = ({ label, hint, value, onChange, placeholder, type = 'text' }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls}
      />
      {hint && <p className="text-xs text-ink-muted mt-1.5">{hint}</p>}
    </div>
  );
};

export const AreaField: React.FC<
  BaseProps & { value: string; onChange: (v: string) => void; rows?: number }
> = ({ label, hint, value, onChange, rows = 3 }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls}
      />
      {hint && <p className="text-xs text-ink-muted mt-1.5">{hint}</p>}
    </div>
  );
};

export const ToggleField: React.FC<
  BaseProps & { value: boolean; onChange: (v: boolean) => void }
> = ({ label, hint, value, onChange }) => (
  <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
    <input
      type="checkbox"
      checked={value}
      onChange={(e) => onChange(e.target.checked)}
      className="accent-clay w-4 h-4 mt-0.5"
    />
    <span>
      {label}
      {hint && <span className="block text-xs text-ink-muted mt-0.5">{hint}</span>}
    </span>
  </label>
);

export const NumberField: React.FC<
  BaseProps & { value: number; min: number; max: number; onChange: (v: number) => void }
> = ({ label, hint, value, min, max, onChange }) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label} <span className="tabular-nums text-ink">({value})</span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-clay"
      />
      {hint && <p className="text-xs text-ink-muted mt-1.5">{hint}</p>}
    </div>
  );
};

export const ImageField: React.FC<
  BaseProps & { value: string; onChange: (v: string) => void }
> = ({ label, hint, value, onChange }) => {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const id = useId();

  const pick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    setNote('');
    try {
      const r = await uploadArtworkImage(file);
      onChange(r.url);
      setNote(
        r.provider === 'cloudinary'
          ? 'Uploaded.'
          : 'Saved as a local preview (Cloudinary not configured).'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <span className={labelCls}>{label}</span>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-36 aspect-[3/4] bg-bone border border-ink/12 overflow-hidden shrink-0">
          {value ? (
            <ResilientImage src={value} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-ink-muted">
              No image
            </div>
          )}
        </div>
        <div className="flex-1 space-y-3">
          <label
            htmlFor={id}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-ink/20 text-xs uppercase tracking-[0.16em] text-ink hover:border-clay hover:text-clay cursor-pointer"
          >
            <Upload size={14} />
            <span>{busy ? 'Uploading…' : 'Upload image'}</span>
          </label>
          <input id={id} type="file" accept="image/*" onChange={pick} className="sr-only" />
          <input
            type="text"
            inputMode="url"
            aria-label={`${label} URL`}
            value={value.startsWith('data:') ? '' : value}
            placeholder={value.startsWith('data:') ? '(uploaded image)' : 'Or paste an image URL'}
            onChange={(e) => onChange(e.target.value)}
            className={inputCls}
          />
          {hint && <p className="text-xs text-ink-muted">{hint}</p>}
          {note && <p className="text-xs text-ink-muted">{note}</p>}
          {error && (
            <p role="alert" className="text-xs text-clay font-medium">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const iconBtn =
  'w-8 h-8 border border-ink/15 flex items-center justify-center text-ink hover:border-clay hover:text-clay disabled:opacity-30 cursor-pointer shrink-0';

/** Reorderable list of plain strings. */
export const StringList: React.FC<
  BaseProps & {
    items: string[];
    onChange: (items: string[]) => void;
    addLabel?: string;
    multiline?: boolean;
  }
> = ({ label, hint, items, onChange, addLabel = 'Add item', multiline }) => {
  const set = (i: number, v: string) => onChange(items.map((x, idx) => (idx === i ? v : x)));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    onChange(copy);
  };
  return (
    <div>
      <span className={labelCls}>{label}</span>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            {multiline ? (
              <textarea
                aria-label={`${label} ${i + 1}`}
                rows={4}
                value={item}
                onChange={(e) => set(i, e.target.value)}
                className={inputCls}
              />
            ) : (
              <input
                aria-label={`${label} ${i + 1}`}
                value={item}
                onChange={(e) => set(i, e.target.value)}
                className={inputCls}
              />
            )}
            <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className={iconBtn}>
              <ArrowUp size={14} />
            </button>
            <button type="button" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)} className={iconBtn}>
              <ArrowDown size={14} />
            </button>
            <button type="button" aria-label="Remove" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className={iconBtn}>
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...items, ''])}
        className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-clay hover:text-ink cursor-pointer"
      >
        <Plus size={14} />
        <span>{addLabel}</span>
      </button>
      {hint && <p className="text-xs text-ink-muted mt-2">{hint}</p>}
    </div>
  );
};

/** Reorderable list of objects, each rendered with the caller's fields. */
export function ObjectList<T>({
  label,
  hint,
  items,
  onChange,
  newItem,
  title,
  addLabel = 'Add',
  children,
}: BaseProps & {
  items: T[];
  onChange: (items: T[]) => void;
  newItem: () => T;
  title: (item: T, index: number) => string;
  addLabel?: string;
  children: (item: T, patch: (p: Partial<T>) => void, index: number) => React.ReactNode;
}) {
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    onChange(copy);
  };
  return (
    <div>
      <span className={labelCls}>{label}</span>
      {hint && <p className="text-xs text-ink-muted mb-3">{hint}</p>}
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="border border-ink/12 bg-bone p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <p className="font-serif text-lg text-ink truncate">
                <span className="text-clay tabular-nums mr-2 text-sm">{String(i + 1).padStart(2, '0')}</span>
                {title(item, i) || 'Untitled'}
              </p>
              <div className="flex gap-2">
                <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} className={iconBtn}>
                  <ArrowUp size={14} />
                </button>
                <button type="button" aria-label="Move down" disabled={i === items.length - 1} onClick={() => move(i, 1)} className={iconBtn}>
                  <ArrowDown size={14} />
                </button>
                <button type="button" aria-label="Remove" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className={iconBtn}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="space-y-4">
              {children(
                item,
                (p) => onChange(items.map((x, idx) => (idx === i ? { ...x, ...p } : x))),
                i
              )}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...items, newItem()])}
        className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-clay hover:text-ink cursor-pointer"
      >
        <Plus size={14} />
        <span>{addLabel}</span>
      </button>
    </div>
  );
}
