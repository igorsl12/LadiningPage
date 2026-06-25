import { problem } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Problem() {
  return (
    <section id="problema" className="bg-nevoa py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={problem.eyebrow} title={problem.title} />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ardosia/10 bg-ardosia/10 md:grid-cols-3">
          {problem.points.map((p, i) => (
            <Reveal as="li" delay={i * 0.08} key={p.title} className="bg-nevoa p-7">
              <span className="instrument text-cume">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold leading-snug">{p.title}</h3>
              <p className="mt-3 text-ardosia/70">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
