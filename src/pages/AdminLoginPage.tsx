import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { isCloudinaryConfigured } from '../lib/cloudinary';
import {
  getExpectedAdminPasscode,
  isAdminAuthenticated,
  setAdminAuthenticated,
} from '../lib/storage';

const AdminLoginPage: React.FC = () => {
  usePageMeta({
    title: 'Admin Login — Xtra Studio',
    description: 'Sign in to the Xtra fashion illustration studio dashboard.',
  });

  const navigate = useNavigate();
  const [emailInput, setEmailInput] = useState('studio@xtra-illustration.com');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');

  const expectedPasscode = getExpectedAdminPasscode();

  useEffect(() => {
    if (isAdminAuthenticated()) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcodeInput.trim() === expectedPasscode) {
      setAdminAuthenticated(true);
      navigate('/admin', { replace: true });
    } else {
      setAuthError('Invalid studio passcode. Check the demo passcode below.');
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
          <h1 className="font-serif text-3xl text-ink">Xtra Admin Login</h1>
          <p className="text-sm text-ink-muted mt-2">
            Manage archive plates, upload new artwork, reorder the gallery, and review client inquiries.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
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

          <div>
            <label
              htmlFor="admin-passcode"
              className="block text-xs uppercase tracking-[0.16em] text-ink-muted mb-2"
            >
              Studio Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              required
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              placeholder="Enter studio passcode"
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
            className="w-full py-3.5 bg-ink text-bone-light hover:bg-clay transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
          >
            Enter Studio
          </button>
        </form>

        <div className="pt-4 border-t border-ink/10 text-xs text-ink-muted space-y-1">
          <p>
            Demo passcode:{' '}
            <code className="text-ink font-mono bg-bone px-1.5 py-0.5 border border-ink/10">
              {expectedPasscode}
            </code>
          </p>
          <p>
            Cloudinary status:{' '}
            <span className="text-ink font-medium">
              {isCloudinaryConfigured()
                ? 'Connected via .env'
                : 'Local preview mode (configure .env for Cloudinary)'}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AdminLoginPage;
