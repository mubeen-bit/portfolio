export default function Loading() {
  return (
    <div className="mx-auto max-w-content px-6 py-24" aria-busy="true" aria-label="Loading">
      <div className="h-4 w-32 animate-pulse rounded-full bg-ink/10" />
      <div className="mt-6 h-10 w-3/4 animate-pulse rounded-xl bg-ink/10" />
      <div className="mt-4 h-4 w-1/2 animate-pulse rounded-full bg-ink/10" />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-56 animate-pulse rounded-2xl bg-ink/5" />
        ))}
      </div>
    </div>
  );
}
