import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      borderRadius: { DEFAULT: "0.75rem" },
      colors: {
        asphalt: "#0f172a",
        ink: "#090e1a",
        chalk: "#f8fafc",
        surface: "#ffffff",
        signal: "#1d4ed8",
        "signal-deep": "#1e40af",
        "signal-light": "#60a5fa",
        sign: "#2563eb",
        line: "#e2e8f0",
        mute: "#475569",
        ok: "#15803d",
        danger: "#b91c1c",
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        cond: ['"IBM Plex Sans Condensed"', '"IBM Plex Sans"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(15,23,42,0.06), 0 8px 24px -12px rgba(15,23,42,0.14)",
        lift: "0 4px 10px rgba(15,23,42,0.08), 0 20px 44px -16px rgba(29,78,216,0.22)",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
