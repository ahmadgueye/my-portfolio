"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "./ThemeProvider";

// One contrast icon for both themes: its filled half turns to the other side on toggle
// (rotation driven by html.dark in globals.css, so it matches the theme before hydration).
// The new theme then grows in a circle from this button (see ThemeProvider).
const ThemeToggle = () => {
  const t = useTranslations("Theme");
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = !mounted || theme === "dark";

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={isDark ? t("toLight") : t("toDark")}
      className="icon-btn theme-toggle"
    >
      <svg viewBox="0 0 20 20" className="theme-toggle__icon" aria-hidden>
        <circle cx="10" cy="10" r="7.2" />
        <path className="theme-toggle__half" d="M10 2.8a7.2 7.2 0 0 1 0 14.4Z" />
      </svg>
    </button>
  );
};

export default ThemeToggle;
