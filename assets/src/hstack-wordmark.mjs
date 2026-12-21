#!/usr/bin/env node
/**
 * Generate crisp, font-independent geometric SVG wordmarks for
 * README.md and README.ko.md (GitHub light & dark themes).
 *
 * Pure Node.js ESM with zero external dependencies.
 * Outputs:
 *   - assets/hstack-wordmark-light.svg
 *   - assets/hstack-wordmark-dark.svg
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = dirname(HERE);

const THEMES = {
  light: {
    ink: "#0F172A",
    accent: "#059669",
  },
  dark: {
    ink: "#F8FAFC",
    accent: "#10B981",
  },
};

function renderWordmark(mode) {
  const { ink, accent } = THEMES[mode];

  // Overall lockup viewBox: 370 x 88 (symmetric 12px left/right margins)
  // Icon mark: 54 x 60 placed at (12, 14) -> x: 12..66, y: 14..74
  // Wordmark ("hstack"): placed starting at x = 90, aligned vertically y: 14..74
  //
  // Typography metrics (stroke-width = 8.4, half = 4.2):
  //   Outer ascender top = 14.0
  //   Outer x-height top = 29.6 (curved letters overshoot optically to 29.1)
  //   Outer baseline     = 74.0 (curved letters overshoot optically to 74.5)
  const sw = 8.4;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="370" height="88" viewBox="0 0 370 88" role="img" aria-label="hstack">
  <title>hstack</title>
  <defs>
    <!-- Clip ascender & baseline flush for straight/diagonal cuts -->
    <clipPath id="k-bounds">
      <rect x="316" y="29.6" width="52" height="44.4"/>
    </clipPath>
  </defs>

  <!-- Geometric 3-layer stacked "h" emblem -->
  <g transform="translate(12, 14)">
    <!-- Layer 1: Single-agent ascender spine -->
    <rect x="0" y="0" width="15" height="16" rx="4" fill="${ink}"/>
    <!-- Layer 2: Selective routing bridge (r=11 top-right shoulder, r=4 elsewhere) -->
    <path d="M 4 21 H 43 A 11 11 0 0 1 54 32 A 4 4 0 0 1 50 36 H 4 A 4 4 0 0 1 0 32 V 25 A 4 4 0 0 1 4 21 Z" fill="${ink}"/>
    <!-- Layer 3a: Primary execution leg -->
    <rect x="0" y="41" width="15" height="19" rx="4" fill="${ink}"/>
    <!-- Layer 3b: Independent cross-family verification leg -->
    <rect x="39" y="41" width="15" height="19" rx="4" fill="${accent}"/>
  </g>

  <!-- Pure-vector geometric wordmark: "hstack" -->
  <g fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="butt" stroke-linejoin="round">
    <!-- h -->
    <line x1="94" y1="14" x2="94" y2="74"/>
    <path d="M 94 49.0 A 15.5 15.5 0 0 1 125 49.0 V 74"/>

    <!-- s (flat terminals matching c & k, optical top/bottom overshoot) -->
    <path d="M 169.8 40.4 C 169.0 35.6 163.8 33.3 157.0 33.3 C 149.4 33.3 144.4 36.6 144.4 41.5 C 144.4 46.7 149.2 48.9 157.8 50.6 C 166.6 52.3 171.6 55.2 171.6 61.1 C 171.6 66.9 165.8 70.3 157.2 70.3 C 149.4 70.3 144.0 67.3 142.8 61.8"/>

    <!-- t -->
    <path d="M 193.5 19.5 V 60.8 A 9 9 0 0 0 202.5 69.8 H 208.5"/>
    <line x1="183.5" y1="33.8" x2="207" y2="33.8"/>

    <!-- a -->
    <circle cx="235.5" cy="51.8" r="18.3"/>
    <line x1="253.8" y1="29.6" x2="253.8" y2="74"/>

    <!-- c -->
    <path d="M 299.2 40.0 A 18.3 18.3 0 1 0 299.2 63.6"/>

    <!-- k -->
    <line x1="319" y1="14" x2="319" y2="74"/>
    <g clip-path="url(#k-bounds)">
      <line x1="354" y1="25.5" x2="319.5" y2="55.8"/>
      <line x1="330.8" y1="45.8" x2="354.5" y2="76.2"/>
    </g>
  </g>
</svg>
`;
}

writeFileSync(join(ASSETS_DIR, "hstack-wordmark-light.svg"), renderWordmark("light"), "utf8");
writeFileSync(join(ASSETS_DIR, "hstack-wordmark-dark.svg"), renderWordmark("dark"), "utf8");
console.log("Generated assets/hstack-wordmark-light.svg and assets/hstack-wordmark-dark.svg");
