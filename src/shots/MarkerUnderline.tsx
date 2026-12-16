import React, { useId, useMemo } from "react";
import { interpolate, useCurrentFrame } from "remotion";

// Adapted from video-shotcraft shot card: typography/marker-underline-title
const mulberry32 = (a: number) => () => {
  let t = (a += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const buildStroke = (len: number, seed: number) => {
  const rand = mulberry32(seed);
  const N = 40;
  const top: string[] = [];
  const bot: string[] = [];
  const wob = Array.from({ length: N + 1 }, () => rand() - 0.5);
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = t * len;
    const mid = 19 - t * 9 + Math.sin(t * Math.PI * 1.6 + 0.4) * 2.6 + wob[i] * 1.6;
    const wBase = 14 + Math.sin(t * Math.PI) * 6 - Math.max(0, t - 0.86) * 46 - Math.max(0, 0.06 - t) * 70;
    const w = Math.max(2.2, wBase + wob[i] * 3);
    top.push(`${x.toFixed(1)},${(mid - w / 2).toFixed(1)}`);
    bot.push(`${x.toFixed(1)},${(mid + w / 2).toFixed(1)}`);
  }
  return `M${top.join("L")}L${bot.reverse().join("L")}Z`;
};

export const MarkerUnderline: React.FC<{ width?: number; color?: string; start?: number; drawFrames?: number; style?: React.CSSProperties }> = ({
  width = 520, color = "#1b1916", start = 0, drawFrames = 10, style,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const path = useMemo(() => buildStroke(width, 77), [width]);
  const draw = interpolate(frame, [start, start + drawFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const drawE = 1 - Math.pow(1 - draw, 2.2);
  const revealId = `reveal-${uid}`;
  const dryId = `dry-${uid}`;
  return (
    <svg width={width} height={44} viewBox={`0 0 ${width} 44`} style={{ overflow: "visible", mixBlendMode: "multiply", ...style }}>
      <defs>
        <clipPath id={revealId}>
          <rect x={0} y={-20} width={drawE * (width + 6)} height={60} />
        </clipPath>
        <filter id={dryId} x="-5%" y="-40%" width="110%" height="180%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.09 0.5" numOctaves={2} seed={7} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale={1.8} xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.9" numOctaves={2} seed={19} result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -16 11.4" result="holes" />
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
      </defs>
      {draw > 0 && (
        <g clipPath={`url(#${revealId})`}>
          <path d={path} fill={color} fillOpacity={0.94} filter={`url(#${dryId})`} />
        </g>
      )}
    </svg>
  );
};
