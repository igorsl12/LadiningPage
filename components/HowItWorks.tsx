import { steps } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-nevoa py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} />

        {/* Ordenada de propósito: cada etapa depende da anterior. */}
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.items.map((step, i) => (
            <Reveal as="li" delay={i * 0.08} key={step.altitude} className="relative">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-bold text-cume/25">{step.altitude}</span>
                {i < steps.items.length - 1 && (
                  <span aria-hidden className="hidden h-px flex-1 bg-ardosia/15 lg:block" />
                )}
              </div>
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-ardosia/70">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
