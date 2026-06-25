import { brand, cta, pricing } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Pricing() {
  return (
    <section id="planos" className="bg-areia/40 py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} align="center" />

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {pricing.plans.map((plan, i) => (
            <Reveal delay={i * 0.08} key={plan.name}>
              <article
                className={`relative flex h-full flex-col rounded-2xl border p-7 ${
                  plan.highlighted
                    ? "border-cume bg-ardosia text-nevoa shadow-xl lg:-mt-4 lg:pb-10"
                    : "border-ardosia/10 bg-nevoa"
                }`}
              >
                {plan.highlighted && plan.badge && (
                  <span className="absolute -top-3 left-7 rounded-full bg-alvorada px-3 py-1 text-xs font-semibold text-ardosia">
                    {plan.badge}
                  </span>
                )}

                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p
                  className={`mt-1 text-sm ${
                    plan.highlighted ? "text-nevoa/70" : "text-ardosia/60"
                  }`}
                >
                  {plan.summary}
                </p>

                <p className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">{plan.price}</span>
                  <span className={plan.highlighted ? "text-nevoa/60" : "text-ardosia/55"}>
                    {plan.cadence}
                  </span>
                </p>

                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <span
                        aria-hidden
                        className={plan.highlighted ? "text-alvorada" : "text-cume"}
                      >
                        ▲
                      </span>
                      <span className={plan.highlighted ? "text-nevoa/85" : "text-ardosia/80"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={brand.ctaAnchor}
                  className={`mt-7 w-full ${plan.highlighted ? "btn-primary" : "btn-secondary"} ${
                    plan.highlighted ? "" : ""
                  }`}
                >
                  {cta.label}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-sm text-ardosia/60">{pricing.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
