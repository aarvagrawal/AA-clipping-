import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg:               "#F6FAFF",
        surface:          "#FFFFFF",
        primary:          "#4DA6FF",
        "primary-dark":   "#1E7FE0",
        "primary-soft":   "#E6F2FF",
        accent:           "#FFC93C",
        "accent-soft":    "#FFF4D6",
        text:             "#0B2545",
        "text-soft":      "#4A5D75",
        border:           "#DCE7F5",
        success:          "#10B981",
        warning:          "#F59E0B",
        danger:           "#EF4444"
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        "3xl": "20px"
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,37,69,0.04), 0 4px 16px rgba(11,37,69,0.05)",
        lift: "0 8px 24px rgba(11,37,69,0.10)",
        glow: "0 8px 32px rgba(77,166,255,0.35)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
