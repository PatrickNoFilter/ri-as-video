export type Variant = "dark" | "light";

export const themes = {
  dark: {
    bg: "#0A0B0D",
    ink: "#F4F1EA",
    accent: "#E8B04B",
    accent2: "#5FD3A6",
    accent3: "#E0603F",
    dim: "#8A8F98",
    card: "#14161A",
    line: "#3A3F47",
    grid: "#F4F1EA",
    glow: "rgba(232,176,75,0.10)",
    footer: "#5A6068",
    accentInk: "#0A0B0D",
    shadow: "rgba(0,0,0,0.9)",
    unspoken: "#6B7078",
    camBorder: "rgba(244,241,234,0.9)",
  },
  light: {
    bg: "#F4F1EA",
    ink: "#121418",
    accent: "#D93A2B",
    accent2: "#1F5FBF",
    accent3: "#0E7C66",
    dim: "#6B6257",
    card: "#FFFFFF",
    line: "#CFC6B6",
    grid: "#121418",
    glow: "rgba(217,58,43,0.08)",
    footer: "#8A8175",
    accentInk: "#FFFFFF",
    shadow: "rgba(255,255,255,0.9)",
    unspoken: "#B4A997",
    camBorder: "rgba(18,20,24,0.9)",
  },
};

export type Theme = typeof themes["dark"];
