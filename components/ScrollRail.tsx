"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Trilho de elevação — assinatura secundária.
 * Linha vertical fixa na lateral que "sobe" com o scroll, com ticks
 * tipo régua de altímetro. Decorativo, escondido no mobile e em telas
 * sem hover. aria-hidden.
 */
export function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  // Posição do marcador ao longo do trilho (0% → 100%).
  const markerTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  const ticks = Array.from({ length: 11 }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-5 top-1/2 z-20 hidden -translate-y-1/2 lg:block"
    >
      <div className="relative h-64 w-px bg-ardosia/15">
        {/* preenchimento que sobe com o scroll */}
        <motion.div
          className="absolute bottom-0 left-0 w-px origin-bottom bg-cume"
          style={{ height: "100%", scaleY: progress }}
        />
        {/* ticks da régua */}
        {ticks.map((t) => (
          <span
            key={t}
            className="absolute -left-1 h-px w-2 bg-ardosia/25"
            style={{ top: `${(t / (ticks.length - 1)) * 100}%` }}
          />
        ))}
        {/* marcador de posição */}
        <motion.span
          className="absolute -left-[3px] -mt-1 block h-2 w-2 rounded-full bg-alvorada"
          style={{ top: markerTop }}
        />
      </div>
    </div>
  );
}
