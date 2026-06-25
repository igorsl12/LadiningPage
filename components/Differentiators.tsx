import { differentiators } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Differentiators() {
  return (
    <section id="diferenciais" className="bg-ardosia py-20 text-nevoa sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={differentiators.eyebrow} title={differentiators.title} invert />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-nevoa/10 bg-nevoa/10 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.items.map((d, i) => (
            <Reveal delay={(i % 3) * 0.06} key={d.title} className="bg-ardosia p-7">
              <h3 className="text-lg font-semibold text-nevoa">{d.title}</h3>
              <p className="mt-2 text-nevoa/65">{d.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
