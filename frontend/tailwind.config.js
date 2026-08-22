/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#080c14",
        surface: "#0f172a",
        card: "#111c33",
        border: "#1e293b",
        primary: {
          50: "#e0f2fe",
          500: "#0284c7",
          600: "#0284c7",
          700: "#0369a1",
        },
        risk: {
          low: "#10b981",      // Green
          moderate: "#f59e0b", // Yellow
          high: "#f97316",     // Orange
          critical: "#ef4444"  // Red
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      }
    },
  },
  plugins: [],
}
