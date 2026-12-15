import React from "react";
import { interpolate } from "remotion";
import { Globe3D } from "./Globe3D";
import beats from "../data/scene1_beats.json";

const B = beats as Record<string, any>;
const SANS = "'DejaVu Sans', sans-serif";
const SERIF = "'DejaVu Serif', serif";
const INK = "#F4F1EA", GOLD = "#E8B04B", TEAL = "#5FD3A6", RED = "#E0603F", DIM = "#8A8F98";

const win = (t: number, a: number, b: number, fi = 0.4, fo = 0.4) =>
  interpolate(t, [a, a + fi, b - fo, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const ease = (p: number) => 1 - Math.pow(1 - p, 3);
const span = (k: string) => B[k] as [number, number];

const Section: React.FC<{ t: number; k: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ t, k, children, style }) => {
  const [a, b] = span(k);
  const p = win(t, a, b);
  if (p <= 0) return null;
  return <div style={{ position: "absolute", inset: 0, opacity: p, ...style }}>{children}</div>;
};

const CubeScale: React.FC<{ p: number }> = ({ p }) => {
  const n = Math.round(34 * p);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 730, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(17, 22px)", gap: 6 }}>
        {Array.from({ length: 34 }, (_, i) => (
          <div key={i} style={{ width: 22, height: 22, borderRadius: 3, background: i < n ? GOLD : "#23272E", opacity: i < n ? 1 : 0.5 }} />
        ))}
      </div>
      <div style={{ fontFamily: SANS, fontSize: 22, letterSpacing: 4, color: DIM }}>34 × USD 100 JUTA</div>
    </div>
  );
};

export const Background: React.FC<{ t: number }> = ({ t }) => {
  const b1 = span("b1"), b2 = span("b2"), b3 = span("b3"), b4 = span("b4"), b5 = span("b5"), b6 = span("b6");
  const p3 = interpolate(t, [b3[0], b3[0] + (b3[1] - b3[0]) * 0.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const val = (3.4 * ease(p3)).toFixed(1).replace(".", ",");

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0A0B0D" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: "linear-gradient(#F4F1EA 1px, transparent 1px), linear-gradient(90deg, #F4F1EA 1px, transparent 1px)", backgroundSize: "96px 96px" }} />
      <div style={{ position: "absolute", width: 1500, height: 1500, left: 600, top: -500, background: "radial-gradient(circle, rgba(232,176,75,0.10), rgba(232,176,75,0) 62%)" }} />

      {/* common chrome */}
      <div style={{ position: "absolute", left: 96, top: 104, fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: GOLD }}>G20 MIAMI · DESEMBER 2026</div>
      <div style={{ position: "absolute", right: 96, top: 106, fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 4, color: DIM }}>RI–AS · 7 KESEPAKATAN</div>

      {/* BEAT 1 · globe + intro */}
      <Section t={t} k="b1">
        {t < b1[1] + 0.6 && (
          <div style={{ position: "absolute", left: 1286, top: 74, opacity: Math.min(1, Math.max(0, (b1[1] + 0.2 - t) / 1.2)) }}>
            <Globe3D size={440} />
          </div>
        )}
        <div style={{ position: "absolute", left: 110, top: 300 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 104, lineHeight: 1.02, color: INK, letterSpacing: -2 }}>INDONESIA</div>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 104, lineHeight: 1.02, color: GOLD, letterSpacing: -2 }}>BERTEMU AS</div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, color: DIM, marginTop: 26, letterSpacing: 2 }}>di sela KTT G20 · Miami, Florida</div>
        </div>
      </Section>

      {/* BEAT 2 · seven MoU + stamp */}
      <Section t={t} k="b2">
        <div style={{ position: "absolute", left: 110, top: 230, fontFamily: SANS, fontWeight: 800, fontSize: 58, letterSpacing: 1, color: INK }}>7 NOTA KESEPAHAMAN</div>
        <div style={{ position: "absolute", left: 112, top: 310, fontFamily: SANS, fontWeight: 500, fontSize: 28, color: DIM }}>energi · migas · pertahanan · siber/AI · riset</div>
        <div style={{ position: "absolute", left: 180, top: 400, display: "flex", gap: 16 }}>
          {Array.from({ length: 7 }, (_, i) => {
            const q = win(t, b2[0] + i * 0.08, b2[1], 0.35, 0.3);
            return (
              <div key={i} style={{ width: 190, height: 250, borderRadius: 10, border: `2px solid ${i === 0 ? GOLD : "#3A3F47"}`, background: i === 0 ? GOLD : "#14161A", color: i === 0 ? "#0A0B0D" : INK, opacity: q, transform: `translateY(${(1 - q) * 30 + (i % 2) * 12}px)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22 }}>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 58 }}>{String(i + 1).padStart(2, "0")}</div>
                <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 17, opacity: 0.7 }}>{["ENERGI", "ENERGI", "MIGAS", "MIGAS", "DEF", "CYBER", "RISET"][i]}</div>
              </div>
            );
          })}
        </div>
        {(() => {
          const q = win(t, b2[0] + 3.4, b2[1], 0.25, 0.35);
          return (
            <div style={{ position: "absolute", left: 1250, top: 170, width: 470, height: 190, border: `5px solid ${RED}`, borderRadius: 12, transform: `rotate(-8deg) scale(${0.9 + 0.1 * q})`, opacity: q, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: RED, fontFamily: SANS }}>
              <div style={{ fontWeight: 800, fontSize: 64, letterSpacing: 2 }}>USD 3,4 M</div>
              <div style={{ fontWeight: 700, fontSize: 26, letterSpacing: 6 }}>7 DEAL · MIAMI</div>
            </div>
          );
        })()}
      </Section>

      {/* BEAT 3 · number + scale cubes */}
      <Section t={t} k="b3">
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GOLD }}>NILAI KOMITMEN BISNIS</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 168, color: INK, letterSpacing: -3 }}>USD {val} MILIAR</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 600, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 64, color: GOLD }}>≈ Rp 62,56 TRILIUN</div>
        <CubeScale p={p3} />
      </Section>

      {/* BEAT 4 · where the money goes */}
      <Section t={t} k="b4">
        <div style={{ position: "absolute", left: 110, top: 250, fontFamily: SANS, fontWeight: 800, fontSize: 66, color: INK }}>KE MANA UANGNYA?</div>
        <div style={{ position: "absolute", left: 960, top: 330, transform: "translateX(-50%)", width: 220, height: 220, borderRadius: "50%", border: `3px solid ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: 800, fontSize: 44, color: GOLD }}>USD 3,4 M</div>
        {[["ENERGI", "97%", GOLD, 300, 620], ["SIBER & AI", "USD 100 jt", TEAL, 760, 620], ["PERTAHANAN", "USD 163 jt", RED, 1220, 620]].map(([a, b, c, x, y]: any, i) => {
          const q = win(t, b4[0] + 0.15 + i * 0.25, b4[1] + 0.6, 0.3, 0.3);
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, width: 400, height: 150, borderRadius: 14, border: `2px solid ${c}`, background: "#121418", opacity: q, transform: `translateY(${(1 - q) * 24}px)`, padding: "22px 26px" }}>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: INK }}>{a}</div>
              <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: c, marginTop: 8 }}>{b}</div>
            </div>
          );
        })}
      </Section>

      {/* BEAT 5 · growth gauge */}
      <Section t={t} k="b5">
        <div style={{ position: "absolute", left: 0, right: 0, top: 280, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: DIM }}>TARGET PERTUMBUHAN</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 150, color: GOLD, lineHeight: 1.1 }}>8–10%</div>
        <svg width={620} height={330} style={{ position: "absolute", left: 650, top: 350 }}>
          <path d="M 115 290 A 195 195 0 0 1 505 290" fill="none" stroke="#23272E" strokeWidth={14} strokeLinecap="round" />
          <path d="M 115 290 A 195 195 0 0 1 505 290" fill="none" stroke={GOLD} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${0.82 * win(t, b5[0] + 0.2, b5[1], 0.6, 0.3)} 1`} />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", fontFamily: SERIF, fontWeight: 600, fontSize: 40, color: INK }}>hilirisasi dipercepat · proyek mulai 2027</div>
      </Section>

      {/* BEAT 6 · closing */}
      <Section t={t} k="b6">
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 76, color: INK }}>Mari kita bedah</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: SERIF, fontWeight: 700, fontSize: 76, color: GOLD }}>satu per satu.</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", justifyContent: "center", gap: 14 }}>
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: i === 0 ? GOLD : "#3A3F47" }} />
          ))}
        </div>
      </Section>

      <div style={{ position: "absolute", right: 96, top: 960, fontFamily: SANS, fontWeight: 500, fontSize: 18, letterSpacing: 3, color: "#5A6068" }}>SUMBER: DOKUMEN RI–AS · G20 MIAMI 2026</div>
    </div>
  );
};
