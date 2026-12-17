import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-5">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent-cyan">404</p>
      <h1 className="text-4xl font-bold text-slate-50">Page Not Found</h1>
      <p className="text-slate-400">The page you are looking for does not exist or has been moved.</p>
      <Link
        href="/"
        className="px-5 py-3 rounded-xl bg-accent-cyan text-ocean-bg font-semibold text-sm"
      >
        Back to Home
      </Link>
    </div>
  );
}

