import { ImageResponse } from "next/og";

// Gera a imagem de Open Graph / Twitter sem precisar de asset externo.
export const runtime = "edge";
export const alt = "Vértice — Mentoria fitness online com método e acompanhamento";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#1F242A",
          color: "#F1EFE8",
          fontFamily: "sans-serif",
        }}
      >
        {/* Curvas de nível — elemento-assinatura, em SVG */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M -50 ${520 - i * 70} Q 600 ${300 - i * 70} 1250 ${520 - i * 70}`}
              fill="none"
              stroke="#2E5E5B"
              strokeWidth={2}
              opacity={0.55}
            />
          ))}
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#E0A24A",
            }}
          >
            Vértice — Mentoria fitness online
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>
            Treino personalizado, ajustado toda semana, com alguém acompanhando.
          </div>
          <div style={{ fontSize: 30, color: "#E0A24A", marginTop: 18 }}>
            Agende uma avaliação gratuita →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
