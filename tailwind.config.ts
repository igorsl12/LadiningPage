import type { Config } from "tailwindcss";

/**
 * ─────────────────────────────────────────────────────────────
 *  TOKENS DE DESIGN — Vértice
 *  Para reaproveitar este projeto em outro nicho, ajuste as cores
 *  abaixo e as fontes em app/layout.tsx. Todo o resto se adapta.
 * ─────────────────────────────────────────────────────────────
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ardosia: "#1F242A", // tinta / seções escuras (grafite frio)
        nevoa: "#F1EFE8", // papel de fundo (off-white quente-frio)
        cume: "#2E5E5B", // teal alpino profundo — cor de marca
        crista: "#8FB3AD", // tinta teal — curvas de nível / hover
        areia: "#DAD0BD", // neutro quente
        alvorada: "#E0A24A", // ouro fosco — só CTA e fio-assinatura
        "cume-escuro": "#234A48",
        "ardosia-claro": "#2C333A",
      },
      fontFamily: {
        // Variáveis vêm de next/font em app/layout.tsx
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        instrument: "0.22em", // labels de "instrumento" (mono)
      },
      maxWidth: {
        prose: "62ch",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
