import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "./components/Background";
import { Subtitles } from "./components/Subtitles";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // webcam: fullscreen on key narration, otherwise bottom-left PIP
  const f = interpolate(t, [21.46, 21.76, 28.56, 28.86], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const left = 56 * (1 - f);
  const bottom = 56 * (1 - f);
  const width = 360 + (1920 - 360) * f;
  const height = 203 + (1080 - 203) * f;
  const border = 4 * (1 - f);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0B0D" }}>
      <Background t={t} />

      <div
        style={{
          position: "absolute",
          left,
          bottom,
          width,
          height,
          borderRadius: 14 * (1 - f),
          overflow: "hidden",
          border: `${border}px solid rgba(244,241,234,0.9)`,
          boxShadow: f < 0.5 ? "0 18px 50px rgba(0,0,0,0.55)" : "none",
          background: "#000",
        }}
      >
        <OffthreadVideo
          src={staticFile("media/scene1_webcam.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Manim number card (rendered from manim/deal_numbers.py) */}
      <Sequence from={522} durationInFrames={192}>
        <OffthreadVideo
          src={staticFile("media/deal-numbers.mp4")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </Sequence>

      <Subtitles t={t} />
      <Audio src={staticFile("media/scene1_audio.wav")} />
    </AbsoluteFill>
  );
};
