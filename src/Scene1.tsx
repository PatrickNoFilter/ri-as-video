import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "./components/Background";
import { Subtitles } from "./components/Subtitles";
import { CaptionNews } from "./components/CaptionNews";
import { themes, Variant } from "./theme";

export const Scene1: React.FC<{ variant?: Variant }> = ({ variant = "dark" }) => {
  const C = themes[variant];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // webcam fullscreen for the opening 3 s, then bottom-left PIP for the rest
  const f = interpolate(t, [2.75, 3.05], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const left = 56 * (1 - f);
  const bottom = 56 * (1 - f);
  const width = 360 + (1920 - 360) * f;
  const height = 203 + (1080 - 203) * f;
  const border = 4 * (1 - f);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <Background t={t} variant={variant} />

      <div
        style={{
          position: "absolute",
          left,
          bottom,
          width,
          height,
          borderRadius: 14 * (1 - f),
          overflow: "hidden",
          border: `${border}px solid ${C.camBorder}`,
          boxShadow: f < 0.5 ? "0 18px 50px rgba(0,0,0,0.45)" : "none",
          background: "#000",
        }}
      >
        <OffthreadVideo
          src={staticFile("media/scene1_webcam.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* overlay while the webcam is fullscreen, so the opening still has context */}
      {f > 0.65 && (
        <div style={{ position: "absolute", left: 96, top: 104, fontFamily: "'DejaVu Sans', sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: 6, color: C.accent, textShadow: `0 2px 12px ${C.shadow}` }}>
          G20 MIAMI · DESEMBER 2026
        </div>
      )}

      {variant === "news" ? <CaptionNews t={t} variant={variant} /> : <Subtitles t={t} variant={variant} />}
      <Audio src={staticFile("media/scene1_audio.wav")} />
    </AbsoluteFill>
  );
};
