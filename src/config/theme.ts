export const defaultTheme = {
  background: "#FDF6E9",
  surface: "#FFFCF8",
  secondary: "#EDE4D8",
  muted: "#C4B5A3",
  primary: "#4A3728",
  foreground: "#4A3728",
  mutedForeground: "#7A6B5E",
  border: "#E2D6C8",
  success: "#5C7352",
  error: "#B5443A",
  navigation: "#FDF6E9",
} as const;

export const themeCssVariables = (colors: import("@/types/business").BusinessConfig["colors"]) => ({
  "--background": colors.background,
  "--surface": colors.surface,
  "--secondary": colors.secondary,
  "--muted": colors.muted,
  "--primary": colors.primary,
  "--foreground": colors.foreground,
  "--muted-foreground": colors.mutedForeground,
  "--border": colors.border,
  "--success": colors.success,
  "--error": colors.error,
  "--navigation": colors.navigation,
}) as React.CSSProperties;
