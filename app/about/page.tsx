import type { Metadata } from "next";
import { Section } from "@/components/section";
import { FadeIn } from "@/components/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `Who ${site.name} is, why he builds software, and what drives him.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Section eyebrow="About" title="An engineer who stays for the whole lifecycle">
      <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
        <div className="prose-site max-w-2xl">
          <p>
            The first piece of software I shipped wasn't impressive. It was a small tool that saved
            a handful of people a few minutes a day — and it broke, twice, in ways I hadn't imagined.
            Fixing it in front of the people using it taught me more than building it had. That's
            when engineering clicked for me: the job isn't writing code, it's being responsible for
            what the code does in the world.
          </p>
          <p>
            Since then I've kept choosing the whole lifecycle. I like the early part — sitting with a
            problem until it fits in one sentence. I like the architecture part — the quiet decisions
            about data models and failure modes that determine whether year two is pleasant or
            painful. And I especially like the part most portfolios skip: running the thing.
            Monitoring it, reading the logs, watching real people collide with your assumptions, and
            improving it because you're still there.
          </p>
          <p>
            I'm currently doing an MSc in Artificial Intelligence at the University of Surrey. I
            went back to study not to change direction but to deepen one: I'd been building AI
            features in production and wanted the theory underneath them to be as solid as the
            infrastructure around them. The degree feeds the work — retrieval systems, evaluation,
            models under real constraints — and the work keeps the degree honest.
          </p>
          <h2>What drives me</h2>
          <p>
            <strong>Ownership.</strong> The distance between "I wrote that component" and "I run that
            product" is the distance I care about. Every project on this site was carried from
            problem statement to production, and most of them are still running.
          </p>
          <p>
            <strong>Craftsmanship.</strong> I believe software quality is mostly invisible — the
            error message that tells you what to do, the reconnect that doesn't lose your place, the
            schema that made next year's feature easy. I optimise for the person using the software
            and the engineer maintaining it, in that order.
          </p>
          <p>
            <strong>Curiosity, with receipts.</strong> I learn by shipping. When I wanted to
            understand retrieval, I built an evaluation harness and measured three approaches instead
            of reading a fourth blog post. Opinions on this site come from things that ran in
            production, not things I saw in a talk.
          </p>
          <p>
            Outside of work: I write about what I build, I read post-mortems the way other people
            read fiction, and I keep a running list of small problems that deserve better software.
          </p>
        </div>

        <FadeIn>
          <aside className="space-y-6 rounded-2xl border border-line bg-surface-raised p-6 shadow-card">
            <div>
              <p className="eyebrow mb-2">Currently</p>
              <p className="text-sm text-ink-muted">
                MSc Artificial Intelligence, University of Surrey · Guildford, UK
              </p>
            </div>
            <div>
              <p className="eyebrow mb-2">Looking for</p>
              <p className="text-sm text-ink-muted">
                Software Engineer roles — full stack or AI-focused — where owning outcomes matters.
              </p>
            </div>
            <div>
              <p className="eyebrow mb-2">Principles</p>
              <ul className="space-y-1.5 text-sm text-ink-muted">
                <li>Boring technology, deliberate exceptions</li>
                <li>Ship small, ship often</li>
                <li>The unhappy path is the product</li>
                <li>Write it down</li>
              </ul>
            </div>
          </aside>
        </FadeIn>
      </div>
    </Section>
  );
}
