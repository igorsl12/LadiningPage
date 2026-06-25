"use client";

import { motion, useReducedMotion } from "framer-motion";
import { brand, cta, hero } from "@/lib/content";
import { Contours } from "./Contours";

export function Hero() {
  const reduce = useReducedMotion();

  // Sequência orquestrada de entrada no load — uma só, contida.
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="topo" className="relative overflow-hidden bg-ardosia text-nevoa">
      {/* Elemento-assinatura ao fundo */}
      <div className="absolute inset-0">
        <Contours className="h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-ardosia/40 via-ardosia/10 to-ardosia" />
      </div>

      <div className="container-page relative flex min-h-[92vh] flex-col justify-center pb-20 pt-32">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.span
            variants={item}
            className="instrument inline-flex items-center gap-2 text-alvorada"
          >
            <span aria-hidden className="h-px w-8 bg-alvorada" />
            {hero.eyebrow}
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-prose text-lg leading-relaxed text-nevoa/80"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center"
          >
            <a href={brand.ctaAnchor} className="btn-primary w-full sm:w-auto">
              {cta.label}
              <span aria-hidden>→</span>
            </a>
            <span className="instrument text-nevoa/55">{cta.helper}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
