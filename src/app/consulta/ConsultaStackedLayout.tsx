"use client";
import type * as React from "react";
import { ConsultaWizard } from "@/components/consulta/ConsultaWizard";
import { ConsultaStartButton } from "@/components/consulta/ConsultaStartButton";
import { useConsultaFlow } from "@/components/consulta/ConsultaFlowContext";

const BLOCKS = [
  { n: "01", title: "Cómo te informas",          bg: "#ffffff", fg: "#0A0C12" },
  { n: "02", title: "Confianza e información",    bg: "#ff4b0b", fg: "#070a12" },
  { n: "03", title: "Cómo procesas lo que llega", bg: "#DD0200", fg: "#ffffff" },
  { n: "04", title: "Tu contexto",                bg: "#1A0706", fg: "#ffffff" },
] as const;

export function ConsultaStackedLayout() {
  const { phase, questionIndex } = useConsultaFlow();
  const activeBlock = phase === "active" ? Math.min(Math.floor(questionIndex / 3), 3) : -1;
  const isIntro = phase === "awaiting_entry";
  const isComplete = phase === "complete";
  const futureBlocks = isIntro ? [...BLOCKS] : activeBlock >= 0 ? [...BLOCKS].slice(activeBlock + 1) : [];
  const currentBlock = activeBlock >= 0 ? BLOCKS[activeBlock] : null;

  return (
    <>
      {/* Contenido principal */}
      <div style={{ width: "100%", maxWidth: 820, margin: "0 auto", paddingLeft: "clamp(1rem,3vw,2rem)", paddingRight: "clamp(1rem,3vw,2rem)", paddingBottom: "clamp(2rem,4vw,3rem)" }}>

      <style dangerouslySetInnerHTML={{ __html: `
        [data-consulta-stacked] #consulta-flujo [class*="prompt"] { color: #0a0c12 !important; }
        [data-consulta-stacked] #consulta-flujo [class*="eyebrow"] { color: rgba(10,12,18,0.5) !important; }
        [data-consulta-stacked] #consulta-flujo [class*="helper"] { color: rgba(10,12,18,0.72) !important; }
        [data-consulta-stacked] #consulta-flujo [class*="navPrimarySolidInner"] { background: #ff4b0b !important; color: #070a12 !important; }
        [data-consulta-stacked] #consulta-flujo [class*="fill"] { background: linear-gradient(90deg,#1A0706,#DD0200) !important; }
        [data-consulta-stacked] #consulta-flujo [class*="segmentDone"],[data-consulta-stacked] #consulta-flujo [class*="segmentCurrent"] { background: #0a0c12 !important; }
        [data-consulta-stacked] #consulta-flujo [class*="navLightDock"] { background: rgba(255,255,255,0.96) !important; border: 1px solid rgba(0,0,0,0.06) !important; }
        [data-consulta-stacked] #consulta-flujo [class*="navGhost"] { color: rgba(10,12,18,0.5) !important; }
      ` }} />

      {/* Tabs tipo carpeta */}
      {futureBlocks.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column" as const }}>
          {[...futureBlocks].reverse().map((block, ri) => {
            const fromFront = futureBlocks.length - 1 - ri;
            return (
              <div key={block.n} style={{ marginBottom: ri < futureBlocks.length - 1 ? -6 : 0, zIndex: ri + 1, position: "relative" as const }}>
                <div style={{
                  background: block.bg,
                  borderRadius: "14px 14px 0 0",
                  padding: "0.65rem 1.5rem 0.85rem",
                  marginLeft: `${fromFront * 56}px`,
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderBottom: "none",
                  boxShadow: "0 -4px 16px rgba(0,0,0,0.15)",
                }}>
                  <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" as const, color: block.fg === "#ffffff" ? "rgba(255,255,255,0.5)" : "rgba(10,12,18,0.4)", display: "block", marginBottom: "0.15rem" }}>{block.n}</span>
                  <span style={{ fontSize: "1rem", fontWeight: 800, color: block.fg, letterSpacing: "-0.025em", lineHeight: 1, display: "block" }}>{block.title}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Archivo principal */}
      <div style={{
        background: isIntro ? "#1A0706" : isComplete ? "#1A0706" : (currentBlock?.bg ?? "#1A0706"),
        borderRadius: futureBlocks.length > 0 ? "0 0 24px 24px" : "24px",
        minHeight: "clamp(520px,74vh,740px)",
        padding: "2.5rem",
        zIndex: 10,
        position: "relative" as const,
        boxShadow: "0 40px 80px rgba(0,0,0,0.55)",
        border: "1px solid rgba(255,255,255,0.07)",
        display: "flex",
        flexDirection: "column" as const,
        transition: "background 0.5s ease",
      }}>

        {isIntro && (
          <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.5rem", flex: 1, minWidth: 0, maxWidth: "100%" }}>
            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "#ff4b0b" }}>
              Precisar · Consulta ciudadana 2026
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column" as const,
                gap: "clamp(2rem, 7vw, 4.25rem)",
                minWidth: 0,
                maxWidth: "100%",
              }}
            >
              <h1
                style={{
                  margin: 0,
                  maxWidth: "100%",
                  minWidth: 0,
                  fontSize: "clamp(1.8rem, 4vw, 3.25rem)",
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.045em",
                  color: "#ffffff",
                  overflowWrap: "break-word",
                  textWrap: "balance",
                }}
              >
                ¿Cómo te informas hoy?
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: "var(--copy-size)",
                  lineHeight: 1.55,
                  color: "rgba(255,255,255,0.88)",
                  maxWidth: "36rem",
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                }}
              >
                Tu experiencia cambia cómo nos informamos todos.
              </p>
            </div>
            <div style={{ marginTop: "auto", display: "flex", flexDirection: "column" as const, gap: "0.75rem", alignItems: "flex-start" }}>
              <ConsultaStartButton />
              <a href="/legal/privacidad-consulta-2026" style={{ fontSize: 13, color: "rgba(255,255,255,0.82)", textDecoration: "underline", textUnderlineOffset: 3, letterSpacing: "0.08em", textTransform: "uppercase" as const }}>
                Política de privacidad →
              </a>
            </div>
          </div>
        )}

        {!isIntro && !isComplete && currentBlock && (
          <>
            <div style={{ marginBottom: "1.25rem" }}>
              <p style={{ margin: "0 0 0.35rem", fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase" as const, color: currentBlock.fg === "#ffffff" ? "rgba(255,255,255,0.45)" : "rgba(10,12,18,0.45)" }}>
                {currentBlock.n} · respondiendo
              </p>
              <h2 style={{ margin: 0, fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 800, color: currentBlock.fg, letterSpacing: "-0.035em", lineHeight: 1.05 }}>
                {currentBlock.title}
              </h2>
            </div>
            <div data-consulta-stacked="true">
              <ConsultaWizard />
            </div>
          </>
        )}

        {isComplete && (
          <div data-consulta-stacked="true">
            <ConsultaWizard />
          </div>
        )}
      </div>
      </div>
    </>
  );
}
