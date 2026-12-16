import React from "react";
import { interpolate } from "remotion";
import { Globe3D } from "./Globe3D";
import beats from "../data/scene1_beats.json";
import { themes, Variant } from "../theme";
import { MarkerUnderline } from "../shots/MarkerUnderline";
import { NeedleGauge } from "../shots/NeedleGauge";

const B = beats as Record<string, any>;
const SANS = "'DejaVu Sans', sans-serif";
const SERIF = "'DejaVu Serif', serif";

const win = (t: number, a: number, b: number, fi = 0.4, fo = 0.4) =>
  interpolate(t, [a, a + fi, b - fo, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const ease = (p: number) => 1 - Math.pow(1 - p, 3);
const span = (k: string) => B[k] as [number, number];

const Section: React.FC<{ t: number; k: string; children: React.ReactNode }> = ({ t, k, children }) => {
  const [a, b] = span(k);
  const p = win(t, a, b);
  if (p <= 0) return null;
  return <div style={{ position: "absolute", inset: 0, opacity: p }}>{children}</div>;
};

const CubeScale: React.FC<{ p: number; accent: string; line: string; dim: string }> = ({ p, accent, line, dim }) => {
  const n = Math.round(34 * p);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 730, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(17, 22px)", gap: 6 }}>
        {Array.from({ length: 34 }, (_, i) => (
          <div key={i} style={{ width: 22, height: 22, borderRadius: 3, background: i < n ? accent : line, opacity: i < n ? 1 : 0.5 }} />
        ))}
      </div>
      <div style={{ fontFamily: SANS, fontSize: 22, letterSpacing: 4, color: dim }}>34 × USD 100 JUTA</div>
    </div>
  );
};

export const Background: React.FC<{ t: number; variant?: Variant }> = ({ t, variant = "dark" }) => {
  const C = themes[variant];
  const b1 = span("b1"), b2 = span("b2"), b3 = span("b3"), b4 = span("b4"), b5 = span("b5"), b6 = span("b6");
  const p3 = interpolate(t, [b3[0], b3[0] + (b3[1] - b3[0]) * 0.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const val = (3.4 * ease(p3)).toFixed(1).replace(".", ",");

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: C.bg }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: `linear-gradient(${C.grid} 1px, transparent 1px), linear-gradient(90deg, ${C.grid} 1px, transparent 1px)`, backgroundSize: "96px 96px" }} />
      <div style={{ position: "absolute", width: 1500, height: 1500, left: 600, top: -500, background: `radial-gradient(circle, ${C.glow}, rgba(0,0,0,0) 62%)` }} />

      <div style={{ position: "absolute", left: 96, top: 104, fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: C.accent }}>G20 MIAMI · DESEMBER 2026</div>
      <div style={{ position: "absolute", right: 96, top: 106, fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 4, color: C.dim }}>RI–AS · 7 KESEPAKATAN</div>
      {variant === "news" && (
        <div style={{ position: "absolute", right: 96, top: 146, fontFamily: SANS, fontWeight: 700, fontSize: 18, letterSpacing: 3, color: C.accentInk, background: C.accent, padding: "7px 14px", opacity: win(t, b2[0], b2[1], 0.2, 0.3) }}>SUMBER: DOKUMEN RI–AS · 2026</div>
      )}

      <Section t={t} k="b1">
        {t < b1[1] + 0.6 && (
          <div style={{ position: "absolute", left: 1286, top: 74, opacity: Math.min(1, Math.max(0, (b1[1] + 0.2 - t) / 1.2)) }}>
            <Globe3D size={440} variant={variant} />
          </div>
        )}
        <div style={{ position: "absolute", left: 110, top: 300 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 104, lineHeight: 1.02, color: C.ink, letterSpacing: -2 }}>INDONESIA</div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 104, lineHeight: 1.02, color: C.accent, letterSpacing: -2 }}>BERTEMU AS</div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.dim, marginTop: 26, letterSpacing: 2 }}>di sela KTT G20 · Miami, Florida</div>
        </div>
      </Section>

      <Section t={t} k="b2">
        <div style={{ position: "absolute", left: 110, top: 230, fontFamily: SANS, fontWeight: 800, fontSize: 58, letterSpacing: 1, color: C.ink }}>7 NOTA KESEPAHAMAN</div>
        <div style={{ position: "absolute", left: 112, top: 310, fontFamily: SANS, fontWeight: 500, fontSize: 28, color: C.dim }}>energi · migas · pertahanan · siber/AI · riset</div>
        <div style={{ position: "absolute", left: 180, top: 400, display: "flex", gap: 16 }}>
          {Array.from({ length: 7 }, (_, i) => {
            const q = win(t, b2[0] + i * 0.08, b2[1], 0.35, 0.3);
            return (
              <div key={i} style={{ width: 190, height: 250, borderRadius: 10, border: `2px solid ${i === 0 ? C.accent : C.line}`, background: i === 0 ? C.accent : C.card, color: i === 0 ? C.accentInk : C.ink, opacity: q, transform: `translateY(${(1 - q) * 30 + (i % 2) * 12}px)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 58 }}>{String(i + 1).padStart(2, "0")}</div>
                <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 17, opacity: 0.7 }}>{["ENERGI", "ENERGI", "MIGAS", "MIGAS", "DEF", "CYBER", "RISET"][i]}</div>
              </div>
            );
          })}
        </div>
        {(() => {
          const q = win(t, b2[0] + 3.4, b2[1], 0.25, 0.35);
          return (
            <div style={{ position: "absolute", left: 1250, top: 170, width: 470, height: 190, border: `5px solid ${C.accent}`, borderRadius: 12, transform: `rotate(-8deg) scale(${0.9 + 0.1 * q})`, opacity: q, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: C.accent, fontFamily: SANS }}>
              <div style={{ fontWeight: 800, fontSize: 64, letterSpacing: 2 }}>USD 3,4 M</div>
              <div style={{ fontWeight: 700, fontSize: 26, letterSpacing: 6 }}>7 DEAL · MIAMI</div>
            </div>
          );
        })()}
      </Section>

      <Section t={t} k="b3">
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: C.accent }}>NILAI KOMITMEN BISNIS</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 168, color: C.ink, letterSpacing: -3 }}>USD {val} MILIAR</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 600, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 64, color: C.accent }}>≈ Rp 62,56 TRILIUN</div>
        <CubeScale p={p3} accent={C.accent} line={C.line} dim={C.dim} />
      </Section>

      <Section t={t} k="b4">
        <div style={{ position: "absolute", left: 110, top: 250, fontFamily: SANS, fontWeight: 800, fontSize: 66, color: C.ink }}>KE MANA UANGNYA?</div>
        <div style={{ position: "absolute", left: 960, top: 330, transform: "translateX(-50%)", width: 220, height: 220, borderRadius: "50%", border: `3px solid ${C.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 44, color: C.accent }}>USD 3,4 M</div>
        {[["ENERGI", "97%", C.accent, 300, 620], ["SIBER & AI", "USD 100 jt", C.accent2, 760, 620], ["PERTAHANAN", "USD 163 jt", C.accent3, 1220, 620]].map(([a, b, c, x, y]: any, i) => {
          const q = win(t, b4[0] + 0.15 + i * 0.25, b4[1] + 0.6, 0.3, 0.3);
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, width: 400, height: 150, borderRadius: 14, border: `2px solid ${c}`, background: C.card, opacity: q, transform: `translateY(${(1 - q) * 24}px)`, padding: "22px 26px" }}>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: C.ink }}>{a}</div>
              <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: c, marginTop: 8 }}>{b}</div>
            </div>
          );
        })}
      </Section>

      <Section t={t} k="b5">
        {variant !== "news" && <div style={{ position: "absolute", left: 0, right: 0, top: 280, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: C.dim }}>TARGET PERTUMBUHAN</div>}
        {variant !== "news" && <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 150, color: C.accent, lineHeight: 1.1 }}>8–10%</div>}
        {variant === "news" ? <NeedleGauge start={Math.round(b5[0] * 30)} accent={C.accent} ink={C.ink} line={C.line} /> : <svg width={620} height={330} style={{ position: "absolute", left: 650, top: 350 }}>
          <path d="M 115 290 A 195 195 0 0 1 505 290" fill="none" stroke={C.line} strokeWidth={14} strokeLinecap="round" />
          <path d="M 115 290 A 195 195 0 0 1 505 290" fill="none" stroke={C.accent} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${0.82 * win(t, b5[0] + 0.2, b5[1], 0.6, 0.3)} 1`} />
        </svg>}
        <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontFamily: SERIF, fontWeight: 600, fontSize: 40, color: C.ink }}>hilirisasi dipercepat · proyek mulai 2027</div>
      </Section>

      <Section t={t} k="b6">
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 76, color: C.ink }}>Mari kita bedah</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 76, color: C.accent }}>satu per satu.</div>
        {variant === "news" && (
          <div style={{ position: "absolute", left: 700, top: 566 }}>
            <MarkerUnderline width={520} color={C.ink} start={Math.round((b6[0] + 0.5) * 30)} />
          </div>
        )}
        <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", justifyContent: "center", gap: 14 }}>
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: i === 0 ? C.accent : C.line }} />
          ))}
        </div>
      </Section>

      <div style={{ position: "absolute", right: 96, top: 960, fontFamily: SANS, fontWeight: 500, fontSize: 18, letterSpacing: 3, color: C.footer }}>SUMBER: DOKUMEN RI–AS · G20 MIAMI 2026</div>
    </div>
  );
};
