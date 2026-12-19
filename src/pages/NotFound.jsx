import { Link } from 'react-router-dom';

function NotFound() {
    return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <title>Page not found – RideJeddah</title>
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">This page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark">
        Back to home
      </Link>
    </section>
  );
}

export default NotFound;