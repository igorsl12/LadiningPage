import { solution } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Solution() {
  return (
    <section id="solucao" className="bg-areia/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={solution.eyebrow} title={solution.title} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {solution.benefits.map((b, i) => (
            <Reveal delay={i * 0.06} key={b.title}>
              <article className="flex h-full gap-4 rounded-2xl border border-ardosia/10 bg-nevoa p-6">
                {/* marcador de vértice — repete a assinatura em miniatura */}
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="mt-1 shrink-0 text-cume">
                  <path d="M12 4 L20 19 L13 19 L12 16 L11 19 L4 19 Z" fill="currentColor" />
                </svg>
                <div>
                  <h3 className="text-lg font-semibold">{b.title}</h3>
                  <p className="mt-2 text-ardosia/70">{b.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
