import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found-shell">
      <div className="not-found-card">
        <p className="eyebrow">404 — Page not found</p>
        <h1 className="not-found-title">This path does not exist in the archive.</h1>
        <p className="not-found-copy">
          The page or section you requested may have moved during the Portfolio V3 redesign.
        </p>
        <Link href="/" className="btn btn-primary">
          Return to portfolio
        </Link>
      </div>
    </main>
  );
}
