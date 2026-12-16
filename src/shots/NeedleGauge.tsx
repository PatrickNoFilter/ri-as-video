import React from "react";
import { spring, useCurrentFrame } from "remotion";

// Adapted from video-shotcraft shot card: data/gauge-readout-moves (needle-sweep-selftest)
const CX = 350, CY = 300, R = 180;
const polar = (deg: number, r: number): [number, number] => [
  CX + r * Math.cos((deg * Math.PI) / 180),
  CY + r * Math.sin((deg * Math.PI) / 180),
];
const arcPath = (d0: number, d1: number, r: number) => {
  const [x0, y0] = polar(135 + d0, r);
  const [x1, y1] = polar(135 + Math.max(d0 + 0.01, d1), r);
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${d1 - d0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
};
const STIFF = 120;
const dampingFor = (target: number) => {
  const p = Math.min(0.5, 8 / (270 - target));
  const lp = Math.log(p);
  return 2 * (-lp / Math.sqrt(Math.PI * Math.PI + lp * lp)) * Math.sqrt(STIFF);
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export const NeedleGauge: React.FC<{ target?: number; value?: string; label?: string; start?: number; accent?: string; ink?: string; line?: string }> = ({
  target = 221, value = "8–10%", label = "TARGET PERTUMBUHAN", start = 0, accent = "#E8A400", ink = "#0E0E0C", line = "#D8D0C2",
}) => {
  const frame = useCurrentFrame();
  let d: number;
  if (frame <= start) d = 0;
  else if (frame <= start + 12) d = 270 * (1 - Math.pow(1 - clamp01((frame - start) / 12), 3));
  else if (frame >= start + 46) d = target;
  else d = mix(270, target, spring({ frame: frame - (start + 12), fps: 30, config: { stiffness: STIFF, damping: dampingFor(target), mass: 1 } }));

  const swept = frame <= start + 12 ? d : 270;
  const calm = clamp01((frame - (start + 12)) / 24);
  const settle = start + 32;
  const pop = clamp01((frame - settle) / 9);
  const ticks: React.ReactNode[] = [];
  for (let k = 0; k <= 30; k++) {
    const dd = k * 9;
    const major = k % 3 === 0;
    const [x0, y0] = polar(135 + dd, R - 10);
    const [x1, y1] = polar(135 + dd, R - (major ? 30 : 20));
    const lit = swept >= dd - 0.5 ? 1 - calm : 0;
    const red = dd >= 225;
    ticks.push(
      <line key={k} x1={x0} y1={y0} x2={x1} y2={y1}
        stroke={red ? "#E0453A" : ink}
        strokeOpacity={(red ? 0.55 : 0.22) + (red ? 0.4 : 0.6) * lit}
        strokeWidth={major ? 3 : 1.6} strokeLinecap="round" />
    );
  }
  const [nx, ny] = polar(135 + d, R - 40);
  return (
    <div style={{ position: "absolute", left: 610, top: 300, width: 700, textAlign: "center" }}>
      <svg width={700} height={400} viewBox="0 0 700 400">
        <path d={arcPath(0, 270, R)} fill="none" stroke={line} strokeWidth={3} />
        <path d={arcPath(0, Math.min(270, d), R)} fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" opacity={0.9} />
        {ticks}
        <line x1={CX} y1={CY} x2={nx} y2={ny} stroke={accent} strokeWidth={6} strokeLinecap="round" />
        <circle cx={CX} cy={CY} r={13} fill={ink} />
        <circle cx={CX} cy={CY} r={6} fill={accent} />
      </svg>
      <div style={{ marginTop: -40, fontFamily: "'DejaVu Sans', sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: 6, color: ink, opacity: 0.65 }}>{label}</div>
      <div style={{ fontFamily: "'DejaVu Sans', sans-serif", fontWeight: 800, fontSize: 64, color: accent, transform: `scale(${0.9 + 0.1 * pop})`, opacity: pop }}>
        {value}
      </div>
    </div>
  );
};
