"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * ELEMENTO-ASSINATURA — curvas de nível topográficas que desenham
 * um vértice/cume. A ousadia da página mora aqui (e só aqui).
 * No load, as linhas se "desenham" (pathLength). Decorativo: aria-hidden.
 */
export function Contours({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  // Curvas em "V" empilhadas, formando um vértice no centro.
  const lines = Array.from({ length: 9 }, (_, i) => i);

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
    >
      {lines.map((i) => {
        const offset = i * 46;
        // Vértice apontando pra cima, abrindo conforme desce.
        const d = `M -40 ${560 - offset} L 600 ${180 + offset * 0.55} L 1240 ${560 - offset}`;
        const isAccent = i === 3; // um único fio em ouro — fio-assinatura
        return (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={isAccent ? "#E0A24A" : "#2E5E5B"}
            strokeWidth={isAccent ? 2 : 1.25}
            strokeLinejoin="round"
            opacity={isAccent ? 0.9 : 0.32}
            initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: reduce ? 0 : 1.6,
              ease: "easeInOut",
              delay: reduce ? 0 : 0.2 + i * 0.08,
            }}
          />
        );
      })}
    </svg>
  );
}
