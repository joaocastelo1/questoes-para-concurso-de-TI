import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 50%, #7c3aed 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -100,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.12)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -180,
            left: 260,
            width: 380,
            height: 380,
            borderRadius: 9999,
            background: "rgba(244,114,182,0.22)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 104,
              height: 104,
              borderRadius: 28,
              background: "rgba(255,255,255,0.18)",
              border: "2px solid rgba(255,255,255,0.35)",
              fontSize: 46,
              fontWeight: 800,
              letterSpacing: -1,
            }}
          >
            TI
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.1 }}>
              InfoConcurso PI
            </div>
            <div style={{ fontSize: 24, color: "#dbeafe", marginTop: 6 }}>
              Técnico de Informática · COPESE/UFPI
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            Sua aprovação em Técnico de Informática
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#dbeafe", marginTop: 26 }}>
            Questões comentadas · Quiz · Flashcards
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          <div style={{ display: "flex" }}>Concurso Unificado do Piauí</div>
          <div style={{ display: "flex" }}>questoes-para-concurso-de-ti.vercel.app</div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
