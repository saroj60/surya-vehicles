import { useState, useEffect } from 'react';

export default function AuthModal({ onClose }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/70 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface text-light-on-surface rounded-xl border border-light-outline-variant shadow-2xl max-w-md w-full p-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md mb-gutter-md">
          <div>
            <h2 id="auth-modal-title" className="font-headline text-headline-sm text-deep-navy">
              {isSignUp ? 'Create an Account' : 'Welcome Back'}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              {isSignUp
                ? 'Manage bookings and unlock member rates across Nepal.'
                : 'Sign in to view your active reservations and invoices.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full hover:bg-light-surface-container-low flex items-center justify-center text-light-on-surface-variant"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {submitted ? (
          <div className="py-gutter-md text-center flex flex-col items-center gap-gutter-md">
            <span className="w-12 h-12 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                verified_user
              </span>
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isSignUp ? 'Account created' : 'Signed in'} for <strong>{email}</strong> (demo mode).
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-md"
            >
              Continue Browsing
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            {isSignUp && (
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-deep-navy">Full Name</span>
                <input
                  type="text"
                  required
                  placeholder="Aarav Thapa"
                  className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
                />
              </label>
            )}
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-navy">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-deep-navy">Password</span>
              <input
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                className="rounded-md border border-light-outline-variant px-3 py-2 font-body text-body-md focus:border-deep-navy focus:ring-1 focus:ring-deep-navy"
              />
            </label>
            <button
              type="submit"
              className="w-full px-5 py-2.5 rounded-md bg-vibrant-orange text-on-vibrant-orange font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              {isSignUp ? 'Sign Up' : 'Login'}
            </button>
            <p className="text-center font-body text-body-sm text-light-on-surface-variant">
              {isSignUp ? 'Already have an account?' : 'New to Chandra Surya Vehicles?'}{' '}
              <button
                type="button"
                onClick={() => setIsSignUp((prev) => !prev)}
                className="font-label text-label-md text-deep-navy hover:text-light-secondary underline"
              >
                {isSignUp ? 'Login' : 'Create one'}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
