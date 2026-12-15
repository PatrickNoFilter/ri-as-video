import React from "react";
import data from "../data/scene1_words.json";
import { themes, Variant } from "../theme";

type Word = { text: string; start: number; end: number };
type Event = { start: number; end: number; lines: Word[][] };
const events = (data as { events: Event[] }).events;

export const Subtitles: React.FC<{ t: number; variant?: Variant }> = ({ t, variant = "dark" }) => {
  const C = themes[variant];
  const ev = events.find((e) => t >= e.start && t <= e.end);
  if (!ev) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 460,
        right: 160,
        bottom: 100,
        fontFamily: "'DejaVu Sans', sans-serif",
        fontWeight: 700,
        fontSize: 56,
        lineHeight: 1.24,
        color: C.ink,
        textShadow: `0 3px 18px ${C.shadow}, 0 0 2px ${C.shadow}`,
        letterSpacing: -0.5,
      }}
    >
      {ev.lines.map((line, li) => (
        <div key={li}>
          {line.map((w, wi) => {
            const spoken = t >= w.start;
            const current = t >= w.start && t <= w.end;
            return (
              <span
                key={wi}
                style={{
                  color: current ? C.accent : spoken ? C.ink : C.unspoken,
                  transition: "none",
                  display: "inline-block",
                  transform: current ? "translateY(-1px) scale(1.03)" : "none",
                  marginRight: "0.28em",
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
