import { Reveal } from "./Reveal";

/**
 * Cabeçalho de seção. O "eyebrow" é uma label de instrumento (mono)
 * e existe para codificar de que parte do "percurso" a seção trata.
 */
export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  invert = false,
}: {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <span
          className={`instrument inline-flex items-center gap-2 ${
            invert ? "text-crista" : "text-cume"
          }`}
        >
          <span aria-hidden className="h-px w-6 bg-current" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          className={`mt-4 text-3xl font-semibold leading-tight sm:text-4xl ${
            invert ? "text-nevoa" : "text-ardosia"
          }`}
        >
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
