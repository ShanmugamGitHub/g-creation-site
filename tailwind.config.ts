import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "rgb(var(--color-ink-rgb) / <alpha-value>)",
          elevated: "rgb(var(--color-ink-elevated-rgb) / <alpha-value>)",
        },
        ivory: {
          DEFAULT: "rgb(var(--color-ivory-rgb) / <alpha-value>)",
          paper: "rgb(var(--color-ivory-paper-rgb) / <alpha-value>)",
          stone: "rgb(var(--color-ivory-stone-rgb) / <alpha-value>)",
        },
        brand: {
          DEFAULT: "rgb(var(--color-brand-rgb) / <alpha-value>)",
          hover: "rgb(var(--color-brand-hover-rgb) / <alpha-value>)",
        },
        electric: {
          DEFAULT: "rgb(var(--color-electric-rgb) / <alpha-value>)",
          light: "rgb(var(--color-electric-light-rgb) / <alpha-value>)",
        },
        graphite: "rgb(var(--color-graphite-rgb) / <alpha-value>)",
        muted: {
          DEFAULT: "rgb(var(--color-muted-rgb) / <alpha-value>)",
          dark: "rgb(var(--color-muted-dark-rgb) / <alpha-value>)",
        },
        silver: "rgb(var(--color-silver-rgb) / <alpha-value>)",
        "border-strong": "rgb(var(--color-border-strong-rgb) / <alpha-value>)",
        error: "rgb(var(--color-error-rgb) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "82.5rem",
        prose: "64ch",
      },
      borderRadius: {
        control: "0.75rem",
        media: "1.25rem",
      },
      letterSpacing: {
        eyebrow: "0.14em",
      },
      boxShadow: {
        overlay: "0 18px 44px -12px rgba(8, 26, 43, 0.22)",
        dialog: "0 32px 80px -16px rgba(8, 26, 43, 0.42)",
      },
    },
  },
  plugins: [],
};
export default config;
