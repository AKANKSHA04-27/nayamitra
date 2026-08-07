import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        parchment: {
          DEFAULT: "#FBF7EF",
          dim: "#F3ECDD",
          line: "#E7DCC3",
        },
        ink: {
          DEFAULT: "#16213A",
          soft: "#324066",
          faint: "#5A6786",
        },
        night: {
          DEFAULT: "#0E1420",
          card: "#161D2E",
          line: "#26304A",
        },
        marigold: {
          DEFAULT: "#E2A63B",
          dark: "#C0821E",
          light: "#F2C878",
        },
        seal: {
          DEFAULT: "#B23A2E",
          dark: "#8C2A21",
        },
        banyan: {
          DEFAULT: "#2F7A5B",
          dark: "#215B43",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        telugu: ["var(--font-telugu)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 2px 20px -4px rgba(22,33,58,0.10)",
        "soft-lg": "0 12px 40px -8px rgba(22,33,58,0.16)",
        seal: "0 1px 0 rgba(22,33,58,0.04), 0 8px 24px -8px rgba(178,58,46,0.25)",
      },
      backgroundImage: {
        "stitch-line":
          "repeating-linear-gradient(90deg, currentColor 0 6px, transparent 6px 14px)",
      },
      keyframes: {
        "wave-bar": {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "wave-bar": "wave-bar 1s ease-in-out infinite",
        "spin-slow": "spin-slow 12s linear infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
