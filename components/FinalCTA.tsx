import { cta, finalCta } from "@/lib/content";
import { Contours } from "./Contours";
import { LeadForm } from "./LeadForm";
import { Reveal } from "./Reveal";

/**
 * CTA final — a âncora #avaliacao para onde TODOS os botões da página
 * apontam. Recapitula a oferta e abriga o formulário de conversão.
 */
export function FinalCTA() {
  return (
    <section id="avaliacao" className="relative overflow-hidden bg-ardosia text-nevoa">
      <div className="absolute inset-0 opacity-60">
        <Contours className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ardosia via-ardosia/70 to-ardosia/30" />
      </div>

      <div className="container-page relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2">
        <Reveal>
          <div className="max-w-xl">
            <span className="instrument inline-flex items-center gap-2 text-alvorada">
              <span aria-hidden className="h-px w-8 bg-alvorada" />
              {finalCta.eyebrow}
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">{finalCta.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-nevoa/80">{finalCta.sub}</p>
            <p className="instrument mt-6 text-nevoa/55">{cta.helper}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-nevoa/12 bg-ardosia-claro/60 p-6 backdrop-blur-sm sm:p-8">
            <LeadForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
