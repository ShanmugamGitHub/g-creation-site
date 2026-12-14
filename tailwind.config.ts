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
          DEFAULT: "#0D2A4C",
          700: "#11315A",
          900: "#081D37",
          950: "#051224",
        },
        brand: {
          DEFAULT: "#0B4DA3",
          400: "#4F95FF",
          500: "#1F6FEB",
          600: "#0A4593",
          700: "#083B7E",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#F7FAFE",
          tint: "#E8F1FC",
        },
        slate: {
          DEFAULT: "#425266",
          light: "#64748B",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        prose: "68ch",
      },
      letterSpacing: {
        widest2: "0.18em",
      },
      boxShadow: {
        card: "0 1px 2px rgba(8, 29, 55, 0.05), 0 12px 32px -12px rgba(8, 29, 55, 0.10)",
        "card-hover":
          "0 4px 12px rgba(8, 29, 55, 0.07), 0 24px 48px -16px rgba(11, 77, 163, 0.18)",
        glow: "0 0 0 1px rgba(79, 149, 255, 0.25), 0 24px 64px -16px rgba(11, 77, 163, 0.42)",
      },
    },
  },
  plugins: [],
};
export default config;
