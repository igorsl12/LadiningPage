import { proof } from "@/lib/content";
import { Reveal } from "./Reveal";

export function SocialProof() {
  return (
    <section aria-label="Prova social" className="border-b border-ardosia/10 bg-ardosia text-nevoa">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-14">
        <Reveal>
          <div>
            <p className="instrument text-crista">{proof.intro}</p>
            <dl className="mt-6 grid grid-cols-3 gap-6">
              {proof.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-bold text-alvorada sm:text-4xl">
                      {s.value}
                    </span>
                    <span className="mt-1 block text-sm text-nevoa/70">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <figure className="border-l-2 border-cume pl-5">
            <blockquote className="text-lg leading-relaxed text-nevoa/90">
              “{proof.quote.text}”
            </blockquote>
            <figcaption className="mt-3 text-sm text-nevoa/60">
              <span className="font-semibold text-nevoa">{proof.quote.author}</span> —{" "}
              {proof.quote.context}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
