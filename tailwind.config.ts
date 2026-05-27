import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05060A",
          900: "#0A0B12",
          800: "#10131C",
          700: "#161B27",
          600: "#222838",
          500: "#2E3548",
          400: "#3F485F",
        },
        brand: {
          50: "#E6F0FF",
          100: "#BFD7FF",
          200: "#80B0FF",
          300: "#4D8FFF",
          400: "#2E78FF",
          500: "#1C66FF", // primary
          600: "#0050E6",
          700: "#003FB8",
        },
        sky: {
          DEFAULT: "#1DC1FF",
          400: "#3DD2FF",
          500: "#1DC1FF",
          600: "#00A3E6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["64px", { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-md": ["36px", { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "600" }],
      },
      maxWidth: {
        container: "1280px",
        wide: "1440px",
      },
      boxShadow: {
        glow: "0 0 80px 0 rgba(28, 102, 255, 0.55)",
        "glow-sm": "0 0 40px 0 rgba(28, 102, 255, 0.4)",
        card: "0 8px 32px 0 rgba(0, 0, 0, 0.32)",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(60% 50% at 70% 40%, rgba(29, 193, 255, 0.35) 0%, rgba(28, 102, 255, 0.18) 35%, rgba(0, 0, 0, 0) 70%)",
        "card-gradient":
          "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
        grid: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "fade-up": "fade-up 0.7s ease-out forwards",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
