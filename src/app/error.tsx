'use client';

import React from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center space-y-4">
      <h2 className="text-2xl font-bold text-slate-50">Something went wrong</h2>
      <p className="text-sm text-slate-400 max-w-md">{error.message || 'An unexpected error occurred.'}</p>
      <button
        type="button"
        onClick={reset}
        className="px-5 py-2.5 rounded-xl bg-accent-cyan text-ocean-bg font-semibold text-sm"
      >
        Try Again
      </button>
    </div>
  );
}

