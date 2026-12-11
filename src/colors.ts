// The studio's neutrals, light and dark: ink on paper, as Spaces uses them
// (Dec 11). A tool copies them into its own CSS variables. The dark set is
// the studio app's dark sign-in (--sign-in-dark-ground, -ink, -field); the
// app's other screens keep their own tokens (src/styles/variables.css).
export const brandColors = {
  light: { ink: "#18181a", paper: "#fcfcfb", surface: "#ffffff" },
  dark: { ink: "#f4f4f2", paper: "#0e0e0f", surface: "#1b1b1d" },
} as const;

export type BrandColorMode = keyof typeof brandColors;
