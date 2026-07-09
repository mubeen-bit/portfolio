import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-content flex-col items-start px-6 py-32">
      <p className="eyebrow">HTTP 404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">This page didn't ship.</h1>
      <p className="mt-3 max-w-md text-ink-muted">
        The URL doesn't match anything in production. The homepage and the project index definitely do.
      </p>
      <div className="mt-7 flex gap-3">
        <Link href="/" className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface">Home</Link>
        <Link href="/projects" className="rounded-full border border-line px-5 py-2.5 text-sm font-medium">Projects</Link>
      </div>
    </section>
  );
}
