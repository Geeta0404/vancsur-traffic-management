/**
 * Theme palette definitions for the Color Palette Selector.
 *
 * Semantic roles (consistent across every palette):
 * - primary: main CTA / brand color (safety orange in most palettes)
 * - secondary: header/footer + secondary-button color (charcoal/navy tones)
 * - accent: badge/highlight color (amber, used for "24/7", tags, icon chips)
 * - warm: secondary accent for hover states / gradient details
 */

export type PaletteMode = "light" | "dark";

export type PaletteColors = {
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  popover: string;
  popoverForeground: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  border: string;
  input: string;
  ring: string;
  warm: string;
  warmForeground: string;
};

export type Palette = {
  id: string;
  name: string;
  mode: PaletteMode;
  swatch: [string, string, string];
  colors: PaletteColors;
};

export const palettes: Palette[] = [
  // ---------------- LIGHT ----------------
  {
    id: "signature-safety-orange",
    name: "Signature Safety Orange",
    mode: "light",
    swatch: ["oklch(0.98 0.006 60)", "oklch(0.68 0.19 45)", "oklch(0.8 0.16 85)"],
    colors: {
      background: "oklch(0.98 0.006 60)",
      foreground: "oklch(0.22 0.02 250)",
      card: "oklch(0.995 0.004 60)",
      cardForeground: "oklch(0.22 0.02 250)",
      popover: "oklch(0.995 0.004 60)",
      popoverForeground: "oklch(0.22 0.02 250)",
      primary: "oklch(0.68 0.19 45)",
      primaryForeground: "oklch(0.99 0.005 60)",
      secondary: "oklch(0.27 0.05 250)",
      secondaryForeground: "oklch(0.98 0.005 60)",
      muted: "oklch(0.94 0.01 60)",
      mutedForeground: "oklch(0.45 0.02 250)",
      accent: "oklch(0.8 0.16 85)",
      accentForeground: "oklch(0.2 0.02 85)",
      border: "oklch(0.9 0.012 60)",
      input: "oklch(0.9 0.012 60)",
      ring: "oklch(0.68 0.19 45)",
      warm: "oklch(0.62 0.2 35)",
      warmForeground: "oklch(0.98 0.005 60)",
    },
  },
  {
    id: "steel-blue",
    name: "Steel Blue",
    mode: "light",
    swatch: ["oklch(0.97 0.008 230)", "oklch(0.52 0.11 235)", "oklch(0.68 0.19 45)"],
    colors: {
      background: "oklch(0.97 0.008 230)",
      foreground: "oklch(0.24 0.02 240)",
      card: "oklch(0.995 0.005 230)",
      cardForeground: "oklch(0.24 0.02 240)",
      popover: "oklch(0.995 0.005 230)",
      popoverForeground: "oklch(0.24 0.02 240)",
      primary: "oklch(0.52 0.11 235)",
      primaryForeground: "oklch(0.99 0.005 230)",
      secondary: "oklch(0.26 0.04 245)",
      secondaryForeground: "oklch(0.98 0.005 230)",
      muted: "oklch(0.93 0.012 230)",
      mutedForeground: "oklch(0.46 0.02 235)",
      accent: "oklch(0.68 0.19 45)",
      accentForeground: "oklch(0.99 0.005 45)",
      border: "oklch(0.89 0.014 230)",
      input: "oklch(0.89 0.014 230)",
      ring: "oklch(0.52 0.11 235)",
      warm: "oklch(0.68 0.19 45)",
      warmForeground: "oklch(0.99 0.005 45)",
    },
  },
  {
    id: "slate-graphite",
    name: "Slate Graphite",
    mode: "light",
    swatch: ["oklch(0.97 0.003 250)", "oklch(0.32 0.01 250)", "oklch(0.66 0.18 45)"],
    colors: {
      background: "oklch(0.97 0.003 250)",
      foreground: "oklch(0.2 0.005 250)",
      card: "oklch(0.995 0.002 250)",
      cardForeground: "oklch(0.2 0.005 250)",
      popover: "oklch(0.995 0.002 250)",
      popoverForeground: "oklch(0.2 0.005 250)",
      primary: "oklch(0.32 0.01 250)",
      primaryForeground: "oklch(0.98 0.003 250)",
      secondary: "oklch(0.42 0.01 250)",
      secondaryForeground: "oklch(0.98 0.003 250)",
      muted: "oklch(0.92 0.004 250)",
      mutedForeground: "oklch(0.46 0.006 250)",
      accent: "oklch(0.66 0.18 45)",
      accentForeground: "oklch(0.99 0.005 45)",
      border: "oklch(0.88 0.005 250)",
      input: "oklch(0.88 0.005 250)",
      ring: "oklch(0.32 0.01 250)",
      warm: "oklch(0.66 0.18 45)",
      warmForeground: "oklch(0.99 0.005 45)",
    },
  },
  {
    id: "amber-caution",
    name: "Amber Caution",
    mode: "light",
    swatch: ["oklch(0.97 0.02 85)", "oklch(0.72 0.16 80)", "oklch(0.58 0.2 30)"],
    colors: {
      background: "oklch(0.97 0.02 85)",
      foreground: "oklch(0.25 0.03 50)",
      card: "oklch(0.99 0.012 85)",
      cardForeground: "oklch(0.25 0.03 50)",
      popover: "oklch(0.99 0.012 85)",
      popoverForeground: "oklch(0.25 0.03 50)",
      primary: "oklch(0.72 0.16 80)",
      primaryForeground: "oklch(0.2 0.03 80)",
      secondary: "oklch(0.24 0.03 40)",
      secondaryForeground: "oklch(0.98 0.01 80)",
      muted: "oklch(0.92 0.02 80)",
      mutedForeground: "oklch(0.47 0.03 60)",
      accent: "oklch(0.58 0.2 30)",
      accentForeground: "oklch(0.98 0.01 30)",
      border: "oklch(0.88 0.02 80)",
      input: "oklch(0.88 0.02 80)",
      ring: "oklch(0.72 0.16 80)",
      warm: "oklch(0.58 0.2 30)",
      warmForeground: "oklch(0.98 0.01 30)",
    },
  },
  {
    id: "forest-signal",
    name: "Forest Signal",
    mode: "light",
    swatch: ["oklch(0.97 0.012 145)", "oklch(0.45 0.1 150)", "oklch(0.68 0.19 45)"],
    colors: {
      background: "oklch(0.97 0.012 145)",
      foreground: "oklch(0.22 0.02 150)",
      card: "oklch(0.99 0.008 145)",
      cardForeground: "oklch(0.22 0.02 150)",
      popover: "oklch(0.99 0.008 145)",
      popoverForeground: "oklch(0.22 0.02 150)",
      primary: "oklch(0.45 0.1 150)",
      primaryForeground: "oklch(0.98 0.008 145)",
      secondary: "oklch(0.26 0.03 155)",
      secondaryForeground: "oklch(0.98 0.008 145)",
      muted: "oklch(0.93 0.014 145)",
      mutedForeground: "oklch(0.46 0.02 150)",
      accent: "oklch(0.68 0.19 45)",
      accentForeground: "oklch(0.99 0.005 45)",
      border: "oklch(0.87 0.016 145)",
      input: "oklch(0.87 0.016 145)",
      ring: "oklch(0.45 0.1 150)",
      warm: "oklch(0.68 0.19 45)",
      warmForeground: "oklch(0.99 0.005 45)",
    },
  },
  // ---------------- DARK (traffic-management industry palette) ----------------
  {
    id: "midnight-orange",
    name: "Midnight Safety Orange",
    mode: "dark",
    swatch: ["oklch(0.19 0.025 255)", "oklch(0.72 0.18 45)", "oklch(0.8 0.15 85)"],
    colors: {
      background: "oklch(0.19 0.025 255)",
      foreground: "oklch(0.94 0.01 60)",
      card: "oklch(0.24 0.03 255)",
      cardForeground: "oklch(0.94 0.01 60)",
      popover: "oklch(0.24 0.03 255)",
      popoverForeground: "oklch(0.94 0.01 60)",
      primary: "oklch(0.72 0.18 45)",
      primaryForeground: "oklch(0.18 0.02 45)",
      secondary: "oklch(0.32 0.035 255)",
      secondaryForeground: "oklch(0.94 0.01 60)",
      muted: "oklch(0.28 0.03 255)",
      mutedForeground: "oklch(0.7 0.015 60)",
      accent: "oklch(0.8 0.15 85)",
      accentForeground: "oklch(0.2 0.02 85)",
      border: "oklch(1 0 0 / 12%)",
      input: "oklch(1 0 0 / 16%)",
      ring: "oklch(0.72 0.18 45)",
      warm: "oklch(0.65 0.2 35)",
      warmForeground: "oklch(0.97 0.01 60)",
    },
  },
  {
    id: "hivis-vest-night",
    name: "Hi-Vis Vest Night",
    mode: "dark",
    swatch: ["oklch(0.15 0.012 250)", "oklch(0.85 0.19 125)", "oklch(0.7 0.19 45)"],
    colors: {
      background: "oklch(0.15 0.012 250)",
      foreground: "oklch(0.95 0.008 120)",
      card: "oklch(0.2 0.015 250)",
      cardForeground: "oklch(0.95 0.008 120)",
      popover: "oklch(0.2 0.015 250)",
      popoverForeground: "oklch(0.95 0.008 120)",
      primary: "oklch(0.85 0.19 125)",
      primaryForeground: "oklch(0.18 0.03 125)",
      secondary: "oklch(0.29 0.015 250)",
      secondaryForeground: "oklch(0.95 0.008 120)",
      muted: "oklch(0.25 0.014 250)",
      mutedForeground: "oklch(0.7 0.01 120)",
      accent: "oklch(0.7 0.19 45)",
      accentForeground: "oklch(0.17 0.02 45)",
      border: "oklch(1 0 0 / 12%)",
      input: "oklch(1 0 0 / 16%)",
      ring: "oklch(0.85 0.19 125)",
      warm: "oklch(0.68 0.2 40)",
      warmForeground: "oklch(0.97 0.01 60)",
    },
  },
  {
    id: "steel-barricade-dark",
    name: "Steel Barricade Night",
    mode: "dark",
    swatch: ["oklch(0.16 0.014 235)", "oklch(0.66 0.09 225)", "oklch(0.72 0.18 45)"],
    colors: {
      background: "oklch(0.16 0.014 235)",
      foreground: "oklch(0.93 0.006 230)",
      card: "oklch(0.21 0.018 235)",
      cardForeground: "oklch(0.93 0.006 230)",
      popover: "oklch(0.21 0.018 235)",
      popoverForeground: "oklch(0.93 0.006 230)",
      primary: "oklch(0.66 0.09 225)",
      primaryForeground: "oklch(0.15 0.015 225)",
      secondary: "oklch(0.3 0.02 235)",
      secondaryForeground: "oklch(0.93 0.006 230)",
      muted: "oklch(0.26 0.018 235)",
      mutedForeground: "oklch(0.68 0.01 230)",
      accent: "oklch(0.72 0.18 45)",
      accentForeground: "oklch(0.16 0.02 45)",
      border: "oklch(1 0 0 / 10%)",
      input: "oklch(1 0 0 / 15%)",
      ring: "oklch(0.66 0.09 225)",
      warm: "oklch(0.72 0.18 45)",
      warmForeground: "oklch(0.16 0.02 45)",
    },
  },
  {
    id: "asphalt-noir",
    name: "Asphalt Noir",
    mode: "dark",
    swatch: ["oklch(0.14 0.002 250)", "oklch(0.88 0.004 250)", "oklch(0.72 0.19 45)"],
    colors: {
      background: "oklch(0.14 0.002 250)",
      foreground: "oklch(0.95 0.002 250)",
      card: "oklch(0.19 0.003 250)",
      cardForeground: "oklch(0.95 0.002 250)",
      popover: "oklch(0.19 0.003 250)",
      popoverForeground: "oklch(0.95 0.002 250)",
      primary: "oklch(0.88 0.004 250)",
      primaryForeground: "oklch(0.14 0.002 250)",
      secondary: "oklch(0.3 0.004 250)",
      secondaryForeground: "oklch(0.95 0.002 250)",
      muted: "oklch(0.24 0.003 250)",
      mutedForeground: "oklch(0.68 0.004 250)",
      accent: "oklch(0.72 0.19 45)",
      accentForeground: "oklch(0.15 0.02 45)",
      border: "oklch(1 0 0 / 10%)",
      input: "oklch(1 0 0 / 14%)",
      ring: "oklch(0.72 0.19 45)",
      warm: "oklch(0.72 0.19 45)",
      warmForeground: "oklch(0.15 0.02 45)",
    },
  },
  {
    id: "work-zone-amber",
    name: "Work Zone Amber",
    mode: "dark",
    swatch: ["oklch(0.16 0.02 50)", "oklch(0.78 0.15 75)", "oklch(0.62 0.19 30)"],
    colors: {
      background: "oklch(0.16 0.02 50)",
      foreground: "oklch(0.94 0.015 70)",
      card: "oklch(0.21 0.025 50)",
      cardForeground: "oklch(0.94 0.015 70)",
      popover: "oklch(0.21 0.025 50)",
      popoverForeground: "oklch(0.94 0.015 70)",
      primary: "oklch(0.78 0.15 75)",
      primaryForeground: "oklch(0.18 0.02 75)",
      secondary: "oklch(0.29 0.03 50)",
      secondaryForeground: "oklch(0.94 0.015 70)",
      muted: "oklch(0.26 0.025 50)",
      mutedForeground: "oklch(0.7 0.02 60)",
      accent: "oklch(0.62 0.19 30)",
      accentForeground: "oklch(0.97 0.01 30)",
      border: "oklch(1 0 0 / 10%)",
      input: "oklch(1 0 0 / 15%)",
      ring: "oklch(0.78 0.15 75)",
      warm: "oklch(0.62 0.19 30)",
      warmForeground: "oklch(0.97 0.01 30)",
    },
  },
];

export const defaultPaletteId = "signature-safety-orange";
