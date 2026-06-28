/**
 * Design tokens extracted from https://www.orynth.dev/ via GAMETA
 */
export const orynthBrand = {
  source: "https://www.orynth.dev/",
  fonts: {
    sans: '"Inter", system-ui, sans-serif',
    heading: '"Outfit", system-ui, sans-serif',
  },
  light: {
    background: "#ffffff",
    foreground: "#0a0a0a",
    primary: "#c4339c",
    primaryForeground: "#ffffff",
    secondary: "#f5f5f5",
    muted: "#f5f5f5",
    mutedForeground: "#737373",
    accent: "#c4339c",
    border: "#e5e5e5",
    sidebar: "#fafafa",
    sidebarAccent: "#fdf2fa",
  },
  dark: {
    background: "#1a1a1a",
    foreground: "#fafafa",
    card: "#1f1f1f",
    primary: "#c4339c",
    primaryForeground: "#ffffff",
    secondary: "#262626",
    muted: "#262626",
    mutedForeground: "#a3a3a3",
    accent: "#c4339c",
    border: "#262626",
    sidebar: "#1a1a1a",
    sidebarAccent: "#292929",
  },
  charts: ["#c4339c", "#d926a6", "#99337c", "#af57db", "#e23670"],
  gradients: {
    hero: "linear-gradient(135deg, #18181b 0%, #09090b 100%)",
    heroAlt: "linear-gradient(135deg, #18181b 0%, #050506 100%)",
    glow: "linear-gradient(120deg, rgba(196, 59, 180, 0.16) 0%, transparent 60%)",
    accentLine:
      "linear-gradient(90deg, rgba(196, 51, 156, 0.07) 0%, transparent 100%)",
    fuchsiaWash:
      "linear-gradient(180deg, rgba(217, 70, 239, 0.05) 0%, transparent 100%)",
    mesh: [
      "radial-gradient(ellipse 80% 50% at 20% -10%, rgba(196, 51, 156, 0.18), transparent)",
      "radial-gradient(ellipse 60% 40% at 80% 0%, rgba(217, 70, 239, 0.12), transparent)",
      "radial-gradient(ellipse 50% 30% at 50% 100%, rgba(153, 51, 124, 0.1), transparent)",
    ].join(", "),
  },
  radius: "0.6rem",
} as const;

export { docSections, MASCOT_TWITTER, type DocSectionId } from "./docs";
export { ASSISTANT_NAME, systemPrompt } from "./knowledge";
