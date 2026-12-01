/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0B0D10",
        surface: "#15181E",
        line: "#262B33",
        accent: "#EF4444",
        accentHover: "#DC2626",
        accentSoft: "#FF7777",
        ink: "#F8FAFC",
        muted: "#9CA3AF",
        success: "#4ADE80",
        onAccent: "#0B0D10",
      },
      fontFamily: {
        heading: ['"Space Grotesk Variable"', '"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "SFMono-Regular", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
