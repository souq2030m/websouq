/**
 * Global Souq theme tokens — bright luxury Holst system.
 * Change colors/fonts/backgrounds here (or later via Theme Studio).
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

export const defaultTheme: ThemeTokens = {
  colors: {
    deep: "#063540",
    primary: "#0a4a58",
    mid: "#14808c",
    accent: "#1a9aa3",
    accentSoft: "#3ec4be",
    soft: "#b7e6e0",
    mist: "#f3fbf9",
    gold: "#C8960C",
    goldSoft: "#E8C96A",
    surface: "rgba(255, 255, 255, 0.88)",
    surfaceElevated: "#ffffff",
    text: "#062a32",
    textMuted: "rgba(6, 42, 50, 0.78)",
    border: "rgba(26, 154, 163, 0.28)",
    success: "#0f9f7a",
    danger: "#d64545",
  },
  fonts: {
    displayEn: 'var(--font-outfit), "Segoe UI", system-ui, sans-serif',
    bodyEn: 'var(--font-jakarta), "Segoe UI", system-ui, sans-serif',
    /* Tajawal = clear Arabic UI (Cairo was thick / hard to read) */
    displayAr: 'var(--font-tajawal), "Segoe UI", Tahoma, sans-serif',
    bodyAr: 'var(--font-tajawal), "Segoe UI", Tahoma, sans-serif',
  },
  backgrounds: {
    page:
      "linear-gradient(180deg, #f7fcfb 0%, #eef8f6 48%, #e7f4f1 100%)",
    hero: "transparent",
    sectionAlt: "linear-gradient(180deg, #ffffff 0%, #f2faf8 55%, #eaf6f3 100%)",
    glow: "radial-gradient(circle at center, rgba(62,196,190,0.22), transparent 65%)",
  },
  radii: {
    sm: "10px",
    md: "16px",
    lg: "22px",
    xl: "30px",
  },
};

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
    "--cta-gradient": `linear-gradient(90deg, ${theme.colors.accent}, ${theme.colors.accentSoft})`,
  };
}
