import { FadeIn } from "./motion";

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto w-full max-w-content px-6 py-16 sm:py-24 ${className}`}>
      {(eyebrow || title) && (
        <FadeIn className="mb-10 max-w-2xl">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          {title && (
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          )}
          {lead && <p className="mt-4 text-ink-muted leading-relaxed">{lead}</p>}
        </FadeIn>
      )}
      {children}
    </section>
  );
}
