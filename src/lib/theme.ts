/**
 * Global Souq Point theme tokens — crafted from the 4 official Souq Point logo colors:
 * 1. Deep Navy (#112E4D)
 * 2. Soft Aqua Teal (#7CC8CE)
 * 3. Warm Champagne Gold (#C5A86E)
 * 4. Crisp Pure White / Ice Surface (#FFFFFF / #F6FAFB)
 */
export type ThemeTokens = {
  colors: {
    deep: string;
    primary: string;
    mid: string;
    accent: string;
    accentSoft: string;
    soft: string;
    mist: string;
    gold: string;
    goldSoft: string;
    surface: string;
    surfaceElevated: string;
    text: string;
    textMuted: string;
    border: string;
    success: string;
    danger: string;
  };
  fonts: {
    displayEn: string;
    bodyEn: string;
    displayAr: string;
    bodyAr: string;
  };
  backgrounds: {
    page: string;
    hero: string;
    sectionAlt: string;
    glow: string;
  };
  radii: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
};

export type FourColorPalette = {
  primary: string; // Deep Navy (#112E4D)
  accent: string; // Soft Aqua (#7CC8CE)
  gold: string; // Champagne Gold (#C5A86E)
  surface: string; // Crisp Light Canvas (#F6FAFB)
};

export const OFFICIAL_SOUQ_POINT_COLORS: FourColorPalette = {
  primary: "#112E4D",
  accent: "#7CC8CE",
  gold: "#C5A86E",
  surface: "#FFFFFF",
};

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean.padEnd(6, "0").slice(0, 6);
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return [17, 46, 77];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex(r1 + (r2 - r1) * w, g1 + (g2 - g1) * w, b1 + (b2 - b1) * w);
}

function rgbaFromHex(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildThemeFromPalette(
  palette: FourColorPalette = OFFICIAL_SOUQ_POINT_COLORS,
  radiusStyle: "sharp" | "modern" | "soft" = "modern",
): ThemeTokens {
  const deep = mixHex(palette.primary, "#071321", 0.35);
  const primary = palette.primary;
  const mid = mixHex(palette.primary, palette.accent, 0.36);
  const accent = palette.accent;
  const accentSoft = mixHex(palette.accent, "#ffffff", 0.12);
  const soft = mixHex(palette.accent, "#ffffff", 0.78);
  const mist = palette.surface || "#FFFFFF";
  const gold = palette.gold;
  const goldSoft = mixHex(palette.gold, "#ffffff", 0.28);

  const radiiMap = {
    sharp: { sm: "8px", md: "12px", lg: "16px", xl: "22px" },
    modern: { sm: "12px", md: "18px", lg: "24px", xl: "32px" },
    soft: { sm: "16px", md: "24px", lg: "32px", xl: "42px" },
  }[radiusStyle];

  return {
    colors: {
      deep,
      primary,
      mid,
      accent,
      accentSoft,
      soft,
      mist,
      gold,
      goldSoft,
      surface: "#FFFFFF",
      surfaceElevated: "#FFFFFF",
      text: "#0B1F35",
      textMuted: "#263F59",
      border: "#E2E8F0",
      success: "#15803D",
      danger: "#DC2626",
    },
    fonts: {
      displayEn: 'var(--font-outfit), "Segoe UI", system-ui, sans-serif',
      bodyEn: 'var(--font-jakarta), "Segoe UI", system-ui, sans-serif',
      displayAr: 'var(--font-tajawal), "Segoe UI", Tahoma, sans-serif',
      bodyAr: 'var(--font-tajawal), "Segoe UI", Tahoma, sans-serif',
    },
    backgrounds: {
      page: "#FFFFFF",
      hero: "transparent",
      sectionAlt: "#FFFFFF",
      glow: `radial-gradient(circle at center, ${rgbaFromHex(palette.accent, 0.14)}, transparent 68%)`,
    },
    radii: radiiMap,
  };
}

export const defaultTheme: ThemeTokens = buildThemeFromPalette(
  OFFICIAL_SOUQ_POINT_COLORS,
  "modern",
);

export function themeToCssVars(theme: ThemeTokens = defaultTheme): Record<string, string> {
  return {
    "--souq-deep": theme.colors.deep,
    "--souq-primary": theme.colors.primary,
    "--souq-mid": theme.colors.mid,
    "--souq-accent": theme.colors.accent,
    "--souq-accent-soft": theme.colors.accentSoft,
    "--souq-soft": theme.colors.soft,
    "--souq-mist": theme.colors.mist,
    "--souq-gold": theme.colors.gold,
    "--souq-gold-soft": theme.colors.goldSoft,
    "--souq-surface": theme.colors.surface,
    "--souq-surface-elevated": theme.colors.surfaceElevated,
    "--souq-text": theme.colors.text,
    "--souq-text-muted": theme.colors.textMuted,
    "--souq-border": theme.colors.border,
    "--souq-success": theme.colors.success,
    "--souq-danger": theme.colors.danger,
    "--font-display-en": theme.fonts.displayEn,
    "--font-body-en": theme.fonts.bodyEn,
    "--font-display-ar": theme.fonts.displayAr,
    "--font-body-ar": theme.fonts.bodyAr,
    "--bg-page": theme.backgrounds.page,
    "--bg-hero": theme.backgrounds.hero,
    "--bg-section-alt": theme.backgrounds.sectionAlt,
    "--bg-glow": theme.backgrounds.glow,
    "--radius-sm": theme.radii.sm,
    "--radius-md": theme.radii.md,
    "--radius-lg": theme.radii.lg,
    "--radius-xl": theme.radii.xl,
    "--cta-gradient": `linear-gradient(108deg, ${theme.colors.deep} 0%, ${theme.colors.primary} 62%, ${theme.colors.mid} 100%)`,
  };
}
