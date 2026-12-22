import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--color-paper-rgb) / <alpha-value>)",
        stone: "rgb(var(--color-stone-rgb) / <alpha-value>)",
        carbon: {
          DEFAULT: "rgb(var(--color-carbon-rgb) / <alpha-value>)",
          elevated: "rgb(var(--color-carbon-elevated-rgb) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--color-ink-rgb) / <alpha-value>)",
          light: "rgb(var(--color-ink-light-rgb) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "rgb(var(--color-muted-rgb) / <alpha-value>)",
          light: "rgb(var(--color-muted-light-rgb) / <alpha-value>)",
        },
        brand: {
          DEFAULT: "rgb(var(--color-brand-rgb) / <alpha-value>)",
          hover: "rgb(var(--color-brand-hover-rgb) / <alpha-value>)",
          tint: "rgb(var(--color-brand-tint-rgb) / <alpha-value>)",
        },
        "border-strong": "rgb(var(--color-border-strong-rgb) / <alpha-value>)",
        error: "rgb(var(--color-error-rgb) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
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
        eyebrow: "0.12em",
      },
      boxShadow: {
        overlay: "0 18px 44px -12px rgba(18, 19, 22, 0.22)",
        dialog: "0 32px 80px -16px rgba(18, 19, 22, 0.42)",
        cinema: "0 24px 64px -16px rgba(18, 19, 22, 0.36)",
      },
    },
  },
  plugins: [],
};
export default config;
