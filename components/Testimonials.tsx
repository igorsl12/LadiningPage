import { testimonials } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-nevoa py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.items.map((t, i) => (
            <Reveal delay={i * 0.08} key={t.author}>
              <figure className="flex h-full flex-col rounded-2xl border border-ardosia/10 bg-areia/30 p-6">
                <blockquote className="flex-1 text-ardosia/85">“{t.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {/* Avatar com iniciais — sem fotos falsas de banco de imagem */}
                  <span
                    aria-hidden
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-cume text-sm font-semibold text-nevoa"
                  >
                    {t.initials}
                  </span>
                  <span className="text-sm">
                    <span className="block font-semibold">{t.author}</span>
                    <span className="text-ardosia/60">{t.context}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
