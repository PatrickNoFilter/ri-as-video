import React from "react";
import data from "../data/scene1_words.json";
import { themes, Variant } from "../theme";

// Style layer adapted from Lemo-Opuscar style: 01 Edit & Documentary / caption-news
type Word = { text: string; start: number; end: number };
type Event = { start: number; end: number; lines: Word[][] };
const events = (data as { events: Event[] }).events;

export const CaptionNews: React.FC<{ t: number; variant?: Variant }> = ({ t, variant = "news" }) => {
  const C = themes[variant];
  const ev = events.find((e) => t >= e.start && t <= e.end);
  if (!ev) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 460,
        right: 160,
        bottom: 96,
        fontFamily: "'DejaVu Sans', sans-serif",
        fontWeight: 900,
        fontSize: 64,
        lineHeight: 1.16,
        color: C.ink,
        letterSpacing: -1,
        textShadow: `0 3px 16px ${C.shadow}`,
        maxWidth: 1280,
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
                  display: "inline-block",
                  marginRight: "0.24em",
                  padding: current ? "0 8px" : "0",
                  background: current ? C.accent : "transparent",
                  color: current ? C.accentInk : spoken ? C.ink : C.unspoken,
                  transform: current ? "translateY(-2px)" : "none",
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
