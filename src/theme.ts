/**
 * Season One — the brand, written once.
 *
 * One `defineTheme()` serves all four roots: the release email, the show
 * page, the episode notes and the cover card. Near-black ink, a single
 * lime signal colour and off-white paper; Space Grotesk for display
 * type, Inter for body, Space Mono for timestamps and labels.
 *
 * The hex palette lives in `palette` so the drawn Svg waveform uses
 * exactly the same colours as the theme tokens.
 */
import { defineTheme } from "@hyper-elements/react";

export const palette = {
  ink: "#101010",
  inkSoft: "#1C1C1C",
  inkCard: "#242424",
  lime: "#C8F169",
  limeDeep: "#5F7A1E",
  paper: "#F4F4EF",
  paperDeep: "#E7E7DC",
  card: "#FFFFFF",
  muted: "#5C5C54",
  mutedOnDark: "#A9A99C",
  border: "#D9D9CC",
  borderOnDark: "#3A3A3A",
  white: "#FFFFFF",
} as const;

export const fontStacks = {
  display: "'Space Grotesk', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  body: "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif",
  mono: "'Space Mono', SFMono-Regular, Menlo, Consolas, monospace",
} as const;

/**
 * Web fonts for the HTML roots (email, page, print HTML). The latin
 * subsets only — the templates are English. The PDF and the cover card
 * do not fetch these; `src/fonts.ts` hands them the same families as
 * local WOFF files from the @fontsource packages. Space Grotesk is a
 * variable font on Google Fonts, so one file covers weights 300–700.
 */
export const webFonts = [
  {
    family: "Space Grotesk",
    src: "https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqU.woff2",
    format: "woff2" as const,
    weight: "300 700" as const,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 400,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuI6fAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 500,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuGKYAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 600,
  },
  {
    family: "Inter",
    src: "https://fonts.gstatic.com/s/inter/v20/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuFuYAZ9hiA.woff2",
    format: "woff2" as const,
    weight: 700,
  },
  {
    family: "Space Mono",
    src: "https://fonts.gstatic.com/s/spacemono/v17/i7dPIFZifjKcF5UAWdDRYEF8RQ.woff2",
    format: "woff2" as const,
    weight: 400,
  },
  {
    family: "Space Mono",
    src: "https://fonts.gstatic.com/s/spacemono/v17/i7dMIFZifjKcF5UAWdDRaPpZUFWaHg.woff2",
    format: "woff2" as const,
    weight: 700,
  },
];

export const seasonTheme = defineTheme({
  colors: {
    background: palette.paper,
    foreground: palette.ink,
    primary: palette.ink,
    primaryForeground: palette.lime,
    muted: palette.muted,
    border: palette.border,
    accent: palette.lime,
    accentForeground: palette.ink,
    ink: palette.ink,
    inkSoft: palette.inkSoft,
    lime: palette.lime,
    paper: palette.paper,
    card: palette.card,
  },
  fonts: {
    body: fontStacks.body,
    heading: fontStacks.display,
    mono: fontStacks.mono,
  },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.6 },
  radii: { card: 12, pill: 999 },
  elements: {
    Heading: {
      by: {
        level: {
          1: { fontSize: 40, lineHeight: 1.05, fontWeight: 700, letterSpacing: -0.5, mobile: { fontSize: 30 } },
          2: { fontSize: 26, lineHeight: 1.2, fontWeight: 700, letterSpacing: -0.3, mobile: { fontSize: 22 } },
          3: { fontSize: 18, lineHeight: 1.3, fontWeight: 700 },
        },
      },
    },
    Button: {
      backgroundColor: "{colors.primary}",
      color: "{colors.primaryForeground}",
      fontSize: 16,
      fontWeight: 600,
      padding: [14, 28],
      borderRadius: 999,
      hover: { backgroundColor: "{colors.inkSoft}" },
      variants: {
        lime: {
          backgroundColor: "{colors.accent}",
          color: "{colors.accentForeground}",
          hover: { backgroundColor: "{colors.paper}" },
        },
        light: {
          backgroundColor: "{colors.paper}",
          color: "{colors.ink}",
          hover: { backgroundColor: "{colors.accent}" },
        },
      },
    },
    Link: {
      color: "{colors.primary}",
      fontWeight: 600,
    },
  },
  styles: {
    /** A white panel on the paper ground. */
    panel: {
      backgroundColor: "{colors.card}",
      border: { width: 1, style: "solid", color: "{colors.border}" },
      borderRadius: 12,
      padding: 28,
      gap: 16,
    },
    /** A near-black panel: the player console and the sign-off band. */
    inkPanel: {
      backgroundColor: "{colors.ink}",
      color: palette.paper,
      borderRadius: 12,
      padding: 28,
      gap: 16,
    },
    /** A mono cue line, like a label printed on a tape box. */
    cue: {
      fontFamily: "{fonts.mono}",
      fontSize: 11,
      fontWeight: 400,
      letterSpacing: 2.2,
      textTransform: "uppercase",
      lineHeight: 1.4,
    },
    /** A tiny mono label over a value (a stamp, a date, a duration). */
    stampLabel: {
      fontFamily: "{fonts.mono}",
      fontSize: 10,
      fontWeight: 400,
      letterSpacing: 1.6,
      textTransform: "uppercase",
      lineHeight: 1.4,
      color: "{colors.muted}",
    },
    /** A lime chip, e.g. the episode code on the cover. */
    chip: {
      backgroundColor: "{colors.accent}",
      color: "{colors.accentForeground}",
      fontFamily: "{fonts.mono}",
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: 1.2,
      padding: [8, 16],
      borderRadius: 999,
    },
  },
  formats: {
    email: {
      elements: {
        Heading: {
          by: {
            level: {
              1: { fontSize: 36, mobile: { fontSize: 28 } },
              2: { fontSize: 24, mobile: { fontSize: 20 } },
            },
          },
        },
      },
    },
  },
});

/** Type every token name in templates. */
declare module "@hyper-elements/react" {
  interface Register {
    theme: typeof seasonTheme;
  }
}
