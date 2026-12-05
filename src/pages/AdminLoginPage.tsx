import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { adminSignIn, expectedPasscode, isRemote, watchAdminAuth } from '../lib/backend';
import { isCloudinaryConfigured } from '../lib/cloudinary';

const AdminLoginPage: React.FC = () => {
  usePageMeta({
    title: 'Admin Login',
    description: 'Sign in to the studio dashboard.',
  });

  const navigate = useNavigate();
  const [emailInput, setEmailInput] = useState('');
  const [secret, setSecret] = useState('');
  const [authError, setAuthError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(
    () =>
      watchAdminAuth((s) => {
        if (s === 'in') navigate('/admin', { replace: true });
      }),
    [navigate]
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);
    try {
      await adminSignIn(emailInput, secret);
      navigate('/admin', { replace: true });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not sign in.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="min-h-[82vh] py-16 px-6 flex items-center justify-center bg-bone">
      <div className="w-full max-w-md bg-bone-light border border-ink/15 p-8 md:p-10 space-y-6">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-clay mb-6"
          >
            <ArrowLeft size={14} />
            <span>Return to portfolio</span>
          </Link>
          <p className="text-xs uppercase tracking-[0.22em] text-clay font-medium mb-2">
            Studio Access
          </p>
          <h1 className="font-serif text-3xl text-ink">Admin Login</h1>
          <p className="text-sm text-ink-muted mt-2">
            Edit artworks, text, images, services and contact details, and read client inquiries.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {isRemote && (
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-2"
            >
              Studio Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full bg-bone border border-ink/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-clay"
            />
          </div>
          )}

          <div>
            <label
              htmlFor="admin-passcode"
              className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-2"
            >
              {isRemote ? 'Password' : 'Studio Passcode'}
            </label>
            <input
              id="admin-passcode"
              type="password"
              required
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder={isRemote ? 'Your password' : 'Enter studio passcode'}
              className="w-full bg-bone border border-ink/15 px-4 py-3 text-sm text-ink focus:outline-none focus:border-clay"
            />
          </div>

          {authError && (
            <p role="alert" className="text-xs text-clay font-medium">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3.5 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer disabled:opacity-60"
          >
            {busy ? 'Signing in…' : 'Enter Studio'}
          </button>
        </form>

        {!isRemote && (
          <div className="pt-4 border-t border-ink/10 text-xs text-ink-muted space-y-1">
            <p>
              Preview-mode passcode:{' '}
              <code className="text-ink font-mono bg-bone px-1.5 py-0.5 border border-ink/10">
                {expectedPasscode()}
              </code>
            </p>
            <p>
              Cloudinary:{' '}
              <span className="text-ink font-medium">
                {isCloudinaryConfigured() ? 'Connected via .env' : 'Local preview mode'}
              </span>
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminLoginPage;
