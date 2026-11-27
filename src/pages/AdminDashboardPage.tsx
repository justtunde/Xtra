import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Reorder } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  GripVertical,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useArtworks } from '../hooks/useArtworks';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  isCloudinaryConfigured,
  uploadArtworkImage,
} from '../lib/cloudinary';
import {
  deleteInquiryById,
  isAdminAuthenticated,
  loadInquiries,
  setAdminAuthenticated,
  slugifyTitle,
} from '../lib/storage';
import { Artwork, ArtworkCategory, Inquiry } from '../types/portfolio';

const CATEGORIES: ArtworkCategory[] = [
  'Editorial',
  'Fashion Design',
  'Character',
  'Personal',
];

const EMPTY_FORM = {
  title: '',
  category: 'Editorial' as ArtworkCategory,
  year: String(new Date().getFullYear()),
  medium: '',
  client: '',
  description: '',
  imageUrl: '',
  aspect: 'portrait' as 'portrait' | 'landscape',
  featured: true,
};

const AdminDashboardPage: React.FC = () => {
  usePageMeta({
    title: 'Admin Studio — Xtra Fashion Illustration',
    description: 'Manage artwork plates, reorder gallery items, and review inquiries.',
  });

  const navigate = useNavigate();
  const authed = isAdminAuthenticated();
  const { artworks, updateArtworks, resetArtworks } = useArtworks();

  const [activeTab, setActiveTab] = useState<'artworks' | 'inquiries'>('artworks');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [uploadNotice, setUploadNotice] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>(() => loadInquiries());

  if (!authed) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    setAdminAuthenticated(false);
    navigate('/admin/login', { replace: true });
  };

  const openCreateForm = () => {
    setEditingId(null);
    setFormState(EMPTY_FORM);
    setUploadNotice('');
    setFormError('');
    setFormOpen(true);
  };

  const openEditForm = (artwork: Artwork) => {
    setEditingId(artwork.id);
    setFormState({
      title: artwork.title,
      category: artwork.category,
      year: artwork.year,
      medium: artwork.medium,
      client: artwork.client,
      description: artwork.description,
      imageUrl: artwork.imageUrl,
      aspect: artwork.aspect,
      featured: artwork.featured,
    });
    setUploadNotice('');
    setFormError('');
    setFormOpen(true);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setFormError('');
    setUploadNotice('');
    try {
      const result = await uploadArtworkImage(file);
      setFormState((prev) => ({ ...prev, imageUrl: result.url }));
      setUploadNotice(
        result.provider === 'cloudinary'
          ? 'Uploaded to Cloudinary successfully.'
          : 'Cloudinary keys not configured in .env — saved compressed preview locally.'
      );
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Unable to process image upload.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (
      !formState.title.trim() ||
      !formState.medium.trim() ||
      !formState.imageUrl.trim()
    ) {
      setFormError('Title, medium, and an artwork image are required.');
      return;
    }

    if (editingId) {
      const updated = artworks.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: formState.title.trim(),
              slug: slugifyTitle(formState.title) || item.slug,
              category: formState.category,
              year: formState.year.trim() || '2026',
              medium: formState.medium.trim(),
              client: formState.client.trim() || 'Studio Archive',
              description:
                formState.description.trim() ||
                'Bespoke digital fashion illustration.',
              imageUrl: formState.imageUrl.trim(),
              aspect: formState.aspect,
              featured: formState.featured,
            }
          : item
      );
      updateArtworks(updated);
    } else {
      const baseSlug = slugifyTitle(formState.title) || 'plate';
      const uniqueSlug = artworks.some((a) => a.slug === baseSlug)
        ? `${baseSlug}-${Date.now().toString().slice(-4)}`
        : baseSlug;

      const nextItem: Artwork = {
        id: `art-${Date.now()}`,
        slug: uniqueSlug,
        title: formState.title.trim(),
        category: formState.category,
        year: formState.year.trim() || '2026',
        medium: formState.medium.trim(),
        client: formState.client.trim() || 'Studio Archive',
        description:
          formState.description.trim() ||
          'Bespoke digital fashion illustration.',
        imageUrl: formState.imageUrl.trim(),
        aspect: formState.aspect,
        featured: formState.featured,
        order: artworks.length,
      };
      updateArtworks([...artworks, nextItem]);
    }

    setFormOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    updateArtworks(artworks.filter((item) => item.id !== id));
    setConfirmDeleteId(null);
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= artworks.length) return;
    const copy = [...artworks];
    const [removed] = copy.splice(index, 1);
    copy.splice(targetIndex, 0, removed);
    updateArtworks(copy);
  };

  return (
    <section className="min-h-[82vh] py-12 md:py-16 bg-bone">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-ink/12 mb-10">
          <div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-clay mb-4"
            >
              <ArrowLeft size={14} />
              <span>View Public Gallery</span>
            </Link>
            <h1 className="font-serif text-4xl text-ink tracking-tight">
              Archive &amp; Commission Studio
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              {isCloudinaryConfigured()
                ? 'Cloudinary uploads active'
                : 'Local image upload fallback active'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-clay text-bone-light hover:bg-clay-dark transition-colors text-xs uppercase tracking-[0.18em] font-medium cursor-pointer"
            >
              <Plus size={15} />
              <span>Add Artwork</span>
            </button>

            <button
              type="button"
              onClick={resetArtworks}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-ink/20 text-ink hover:border-clay hover:text-clay transition-colors text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-ink/20 text-ink-muted hover:text-ink transition-colors text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Studio Tabs */}
        <div className="flex items-center gap-8 border-b border-ink/10 mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('artworks')}
            className={`pb-3 text-sm cursor-pointer border-b-2 transition-colors ${
              activeTab === 'artworks'
                ? 'border-clay text-ink font-medium'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            Artworks ({artworks.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`pb-3 text-sm cursor-pointer border-b-2 transition-colors ${
              activeTab === 'inquiries'
                ? 'border-clay text-ink font-medium'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            Inquiries ({inquiries.length})
          </button>
        </div>

        {/* Add / Edit Form */}
        {formOpen && (
          <div className="mb-12 bg-bone-light border border-ink/15 p-6 md:p-8">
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

            <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="art-title"
                      className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                    >
                      Title
                    </label>
                    <input
                      id="art-title"
                      type="text"
                      required
                      value={formState.title}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, title: e.target.value }))
                      }
                      placeholder="Sienna Drape No. 05"
                      className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="art-category"
                      className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                    >
                      Category
                    </label>
                    <select
                      id="art-category"
                      value={formState.category}
                      onChange={(e) =>
                        setFormState((p) => ({
                          ...p,
                          category: e.target.value as ArtworkCategory,
                        }))
                      }
                      className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="art-year"
                      className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                    >
                      Year
                    </label>
                    <input
                      id="art-year"
                      type="text"
                      value={formState.year}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, year: e.target.value }))
                      }
                      className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink tabular-nums focus:outline-none focus:border-clay"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="art-aspect"
                      className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                    >
                      Grid Proportion
                    </label>
                    <select
                      id="art-aspect"
                      value={formState.aspect}
                      onChange={(e) =>
                        setFormState((p) => ({
                          ...p,
                          aspect: e.target.value as 'portrait' | 'landscape',
                        }))
                      }
                      className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay"
                    >
                      <option value="portrait">Portrait (3:4)</option>
                      <option value="landscape">Landscape (4:3)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="art-client"
                      className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                    >
                      Client / Context
                    </label>
                    <input
                      id="art-client"
                      type="text"
                      value={formState.client}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, client: e.target.value }))
                      }
                      placeholder="Atelier Issue X"
                      className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="art-medium"
                    className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                  >
                    Medium
                  </label>
                  <input
                    id="art-medium"
                    type="text"
                    required
                    value={formState.medium}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, medium: e.target.value }))
                    }
                    placeholder="Digital Ink & Gouache on Paper"
                    className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay"
                  />
                </div>

                <div>
                  <label
                    htmlFor="art-desc"
                    className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                  >
                    Description
                  </label>
                  <textarea
                    id="art-desc"
                    rows={3}
                    value={formState.description}
                    onChange={(e) =>
                      setFormState((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Editorial notes, inspiration, or garment details..."
                    className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay"
                  />
                </div>

                <label className="inline-flex items-center gap-2.5 text-sm text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.featured}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, featured: e.target.checked }))
                    }
                    className="accent-clay w-4 h-4"
                  />
                  <span>Feature on Home page preview</span>
                </label>
              </div>

              <div className="md:col-span-5 space-y-4">
                <label className="block text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Artwork Image (Cloudinary / Upload)
                </label>

                <label className="flex flex-col items-center justify-center border border-dashed border-ink/30 bg-bone p-6 text-center cursor-pointer hover:border-clay transition-colors">
                  <Upload size={20} className="text-clay mb-2" />
                  <span className="text-sm font-medium text-ink">
                    {uploading ? 'Uploading image...' : 'Choose illustration file'}
                  </span>
                  <span className="text-xs text-ink-muted mt-1">
                    PNG, JPG or WebP
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                <div>
                  <label
                    htmlFor="art-url"
                    className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-1.5"
                  >
                    Or paste Cloudinary / Image URL
                  </label>
                  <input
                    id="art-url"
                    type="url"
                    value={formState.imageUrl}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, imageUrl: e.target.value }))
                    }
                    placeholder="https://res.cloudinary.com/..."
                    className="w-full bg-bone border border-ink/15 px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-clay"
                  />
                </div>

                {formState.imageUrl && (
                  <div className="aspect-[4/3] bg-bone border border-ink/12 overflow-hidden">
                    <ResilientImage
                      src={formState.imageUrl}
                      alt="Artwork preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {uploadNotice && (
                  <p className="text-xs text-ink-muted">{uploadNotice}</p>
                )}
                {formError && (
                  <p role="alert" className="text-xs text-clay font-medium">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full py-3 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer disabled:opacity-50"
                >
                  {editingId ? 'Save Changes' : 'Publish to Archive'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Artworks List */}
        {activeTab === 'artworks' && (
          <div className="space-y-4">
            <p className="text-xs text-ink-muted">
              Drag rows or use the arrow buttons to reorder how plates appear in Selected Work.
            </p>

            <Reorder.Group
              axis="y"
              values={artworks}
              onReorder={updateArtworks}
              className="space-y-3"
            >
              {artworks.map((artwork, index) => (
                <Reorder.Item
                  key={artwork.id}
                  value={artwork}
                  className="bg-bone-light border border-ink/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      aria-hidden="true"
                      className="text-ink-muted cursor-grab active:cursor-grabbing shrink-0"
                    >
                      <GripVertical size={18} />
                    </span>

                    <div className="w-16 h-16 bg-bone border border-ink/10 overflow-hidden shrink-0">
                      <ResilientImage
                        src={artwork.imageUrl}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-serif text-lg text-ink truncate">
                        {artwork.title}
                      </h3>
                      <p className="text-xs text-ink-muted truncate">
                        <span>{artwork.category}</span>
                        <span className="mx-1.5">·</span>
                        <span className="tabular-nums">{artwork.year}</span>
                        <span className="mx-1.5">·</span>
                        <span>{artwork.medium}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      aria-label={`Move ${artwork.title} up`}
                      disabled={index === 0}
                      onClick={() => moveItem(index, -1)}
                      className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink hover:border-clay hover:text-clay disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp size={15} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Move ${artwork.title} down`}
                      disabled={index === artworks.length - 1}
                      onClick={() => moveItem(index, 1)}
                      className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink hover:border-clay hover:text-clay disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown size={15} />
                    </button>
                    <button
                      type="button"
                      aria-label={`Edit ${artwork.title}`}
                      onClick={() => openEditForm(artwork)}
                      className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink hover:border-clay hover:text-clay cursor-pointer"
                    >
                      <Pencil size={15} />
                    </button>

                    {confirmDeleteId === artwork.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDelete(artwork.id)}
                          className="px-2.5 h-9 bg-clay text-bone-light text-xs uppercase tracking-wider cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 h-9 border border-ink/15 text-xs text-ink-muted cursor-pointer"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        aria-label={`Delete ${artwork.title}`}
                        onClick={() => setConfirmDeleteId(artwork.id)}
                        className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink-muted hover:border-clay hover:text-clay cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
        )}

        {/* Inquiries Tab */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="py-16 text-center bg-bone-light border border-ink/12">
                <p className="font-serif text-2xl text-ink mb-2">
                  No inquiries received yet
                </p>
                <p className="text-sm text-ink-muted">
                  Messages submitted via /contact will appear here.
                </p>
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-bone-light border border-ink/12 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-clay uppercase tracking-[0.16em] font-medium">
                      <span>{inq.projectType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-ink-muted tabular-nums">
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl text-ink">
                      {inq.name}{' '}
                      <span className="text-sm font-sans text-ink-muted font-normal">
                        ({inq.email})
                      </span>
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {inq.message}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Delete inquiry"
                    onClick={() => setInquiries(deleteInquiryById(inq.id))}
                    className="w-9 h-9 border border-ink/15 flex items-center justify-center text-ink-muted hover:border-clay hover:text-clay shrink-0 cursor-pointer"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboardPage;
