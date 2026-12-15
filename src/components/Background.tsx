import React from "react";
import { interpolate } from "remotion";
import manifest from "../data/manifest.json";
import { Globe3D } from "./Globe3D";

const BEATS: number[] = (manifest as any).narration.beats;
const beatPulse = (t: number) => {
  const d = BEATS.reduce((best, b) => Math.min(best, Math.abs(t - b)), 9);
  return Math.exp(-Math.pow(d / 0.16, 2));
};

export const win = (t: number, a: number, b: number, fi = 0.5, fo = 0.5) =>
  interpolate(t, [a, a + fi, b - fo, b], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const ease = (p: number) => p * p * (3 - 2 * p);
const fract = (x: number) => x - Math.floor(x);
const stars = Array.from({ length: 90 }, (_, i) => {
  const u = fract(Math.sin(i * 12.9898) * 43758.5453);
  const v = fract(Math.sin(i * 78.233) * 12345.6789);
  const s = fract(Math.sin(i * 3.7) * 9876.5432);
  return [u, v, s] as const;
});

const Globe: React.FC<{ t: number; opacity: number }> = ({ t, opacity }) => {
  const p = Math.min(1, t / 2.4);
  const cx = 200, cy = 200, r = 170;
  const mx = cx - r * 0.42, my = cy - r * 0.28;
  const jx = cx + r * 0.55, jy = cy + r * 0.3;
  return (
    <svg width="400" height="400" viewBox="0 0 400 400" style={{ opacity }}>
      <g stroke="#3A3F47" strokeWidth={1.5} fill="none">
        <circle cx={cx} cy={cy} r={r} />
        {[1, 2, 3].map((i) => (
          <ellipse key={`h${i}`} cx={cx} cy={cy} rx={r} ry={r * Math.cos((i * Math.PI) / 8)} />
        ))}
        {[1, 2, 3].map((i) => (
          <ellipse key={`v${i}`} cx={cx} cy={cy} rx={r * Math.cos((i * Math.PI) / 8)} ry={r} />
        ))}
      </g>
      <path
        d={`M ${mx} ${my} Q ${cx + r * 0.1} ${cy - r * 0.9} ${mx + (jx - mx) * p} ${my + (jy - my) * p}`}
        stroke="#E8B04B"
        strokeWidth={2.5}
        fill="none"
        strokeDasharray="6 8"
      />
      {[
        [mx, my, "MIAMI", 1],
        [jx, jy, "JAKARTA", -1],
      ].map(([x, y, label, dir]: any, i) => (
        <g key={i} opacity={i === 0 || p > 0.95 ? 1 : 0}>
          <circle cx={x} cy={y} r={5} fill="#E8B04B" />
          <text
            x={x + dir * 12}
            y={y + 5}
            fill="#8A8F98"
            fontSize={16}
            fontWeight={600}
            textAnchor={dir > 0 ? "start" : "end"}
            fontFamily="'DejaVu Sans', sans-serif"
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
};

const Card: React.FC<{ i: number; p: number }> = ({ i, p }) => {
  const q = ease(Math.min(1, Math.max(0, (p - i * 0.06) / 0.5)));
  const labels = ["ENERGI", "ENERGI", "MIGAS", "MIGAS", "DEF", "CYBER", "RISET"];
  return (
    <div
      style={{
        width: 180,
        height: 220,
        borderRadius: 12,
        border: `2px solid ${i === 0 ? "#E8B04B" : "#3A3F47"}`,
        background: i === 0 ? "#E8B04B" : "#14161A",
        color: i === 0 ? "#0A0B0D" : "#F4F1EA",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        opacity: q,
        transform: `translateY(${(1 - q) * 40 + (i % 2) * 14}px)`,
        boxShadow: i === 0 ? "0 20px 60px rgba(232,176,75,0.25)" : "none",
      }}
    >
      <div style={{ fontSize: 54, fontWeight: 800 }}>{String(i + 1).padStart(2, "0")}</div>
      <div style={{ fontSize: 17, fontWeight: 600, opacity: i === 0 ? 0.8 : 0.6 }}>{labels[i]}</div>
    </div>
  );
};

export const Background: React.FC<{ t: number }> = ({ t }) => {
  const headline = win(t, 3.8, 10.8);
  const cards = win(t, 10.2, 17.4, 0.45, 0.45);
  const big = win(t, 17.2, 26.0, 0.45, 0.45);
  const sectors = win(t, 26.2, 32.6, 0.4, 0.4);
  const close = win(t, 32.6, 39.82, 0.4, 0.5);

  const bigEase = ease(Math.min(1, Math.max(0, (big - 0.1) / 0.9)));
  const val = (3.4 * bigEase).toFixed(1).replace(".", ",");

  const SANS = "'DejaVu Sans', sans-serif";
  const SERIF = "'DejaVu Serif', serif";

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0A0B0D" }}>
      {/* glow */}
      <div
        style={{
          position: "absolute",
          width: 1600,
          height: 1600,
          left: 500,
          top: -400,
          background: `radial-gradient(circle, rgba(232,176,75,${0.10 + 0.08 * beatPulse(t)}), rgba(232,176,75,0) 62%)`,
        }}
      />
      {/* grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.06,
          backgroundImage:
            "linear-gradient(#F4F1EA 1px, transparent 1px), linear-gradient(90deg, #F4F1EA 1px, transparent 1px)",
          backgroundSize: "96px 96px",
        }}
      />
      {/* stars */}
      {stars.map(([u, v, s], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: u * 1920,
            top: v * 1080,
            width: 2,
            height: 2,
            background: `rgba(244,241,234,${0.05 + 0.12 * s})`,
          }}
        />
      ))}

      {/* globe */}
      <div
        style={{
          position: "absolute",
          left: 1286,
          top: 74,
          opacity: Math.min(1, Math.max(0, (18 - t) / 1.5)),
          transform: `scale(${1 + 0.012 * beatPulse(t)})`,
          transformOrigin: "220px 220px",
        }}
      >
        <Globe3D size={440} />
      </div>

      {/* kicker / brand */}
      <div style={{ position: "absolute", left: 96, top: 104, color: "#E8B04B", fontFamily: SANS, fontWeight: 700, fontSize: 24, letterSpacing: 6 }}>
        G20 MIAMI · DESEMBER 2026
      </div>
      <div style={{ position: "absolute", right: 96, top: 106, color: "#8A8F98", fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 4 }}>
        RI–AS · 7 KESEPAKATAN
      </div>

      {/* A headline */}
      <div style={{ position: "absolute", left: 110, top: 292, opacity: headline, transform: `translateY(${(1 - headline) * 36}px)` }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 132, lineHeight: 1, color: "#F4F1EA", letterSpacing: -3 }}>
          SEJARAH BARU
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 76, color: "#E8B04B", marginTop: 26, letterSpacing: 2 }}>
          DIPLOMASI EKONOMI
        </div>
        <div style={{ width: 420, height: 5, background: "#E8B04B", marginTop: 18 }} />
      </div>

      {/* B seven MoU cards */}
      <div style={{ position: "absolute", inset: 0, opacity: 1 }}>
        <div style={{ position: "absolute", left: 110, top: 250, opacity: cards, fontFamily: SANS, fontWeight: 800, fontSize: 54, letterSpacing: 3, color: "#F4F1EA" }}>
          7 NOTA KESEPAHAMAN
        </div>
        <div style={{ position: "absolute", left: 112, top: 322, opacity: cards, fontFamily: SANS, fontWeight: 500, fontSize: 28, color: "#8A8F98" }}>
          energi · migas · pertahanan · siber/AI · riset
        </div>
        <div style={{ position: "absolute", left: 270, top: 540, display: "flex", gap: 20 }}>
          {Array.from({ length: 7 }, (_, i) => (
            <Card key={i} i={i} p={cards} />
          ))}
        </div>
      </div>

      {/* C big number */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", opacity: big }}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: "#E8B04B" }}>
          NILAI KOMITMEN BISNIS
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 156, color: "#F4F1EA", marginTop: 18, letterSpacing: -2 }}>
          USD {val} MILIAR
        </div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 62, color: "#E8B04B", marginTop: 12 }}>
          ≈ Rp 62,56 TRILIUN
        </div>
      </div>

      {/* D sector split */}
      <div style={{ opacity: sectors }}>
        <div style={{ position: "absolute", left: 110, top: 270, fontFamily: SANS, fontWeight: 800, fontSize: 50, color: "#F4F1EA" }}>
          KE MANA UANGNYA?
        </div>
        {[
          ["ENERGI", "97%", "#E8B04B"],
          ["TEKNOLOGI", "AI · CLOUD", "#5FD3A6"],
          ["PERTAHANAN", "TKDN", "#E0603F"],
        ].map(([a, b, c], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 110 + i * 560,
              top: 420,
              width: 500,
              height: 220,
              borderRadius: 16,
              border: `2px solid ${c}`,
              background: "#121418",
              opacity: ease(Math.min(1, Math.max(0, (sectors - i * 0.1) / 0.6))),
            }}
          >
            <div style={{ position: "absolute", left: 0, top: 0, width: 8, height: 220, background: c }} />
            <div style={{ padding: "44px 40px" }}>
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: "#F4F1EA" }}>{a}</div>
              <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: c, marginTop: 18 }}>{b}</div>
            </div>
          </div>
        ))}
      </div>

      {/* E growth target */}
      <div style={{ opacity: close }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: "#8A8F98" }}>
          TARGET PERTUMBUHAN
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", fontFamily: SANS, fontWeight: 800, fontSize: 150, color: "#E8B04B", lineHeight: 1.1 }}>
          8–10%
        </div>
        <svg width={600} height={320} style={{ position: "absolute", left: 660, top: 360 }}>
          <path d="M 110 280 A 190 190 0 0 1 490 280" fill="none" stroke="#23272E" strokeWidth={14} strokeLinecap="round" />
          <path
            d="M 110 280 A 190 190 0 0 1 490 280"
            fill="none"
            stroke="#E8B04B"
            strokeWidth={14}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={`${0.82 * ease(close)} 1`}
          />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontFamily: SERIF, fontWeight: 600, fontSize: 38, color: "#F4F1EA" }}>
          Mari kita bedah satu per satu.
        </div>
      </div>

      {/* footer */}
      <div style={{ position: "absolute", right: 96, top: 960, fontFamily: SANS, fontWeight: 500, fontSize: 18, letterSpacing: 3, color: "#5A6068" }}>
        SUMBER: DOKUMEN RI–AS · G20 MIAMI 2026
      </div>
    </div>
  );
};
