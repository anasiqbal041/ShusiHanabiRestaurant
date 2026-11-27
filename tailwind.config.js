/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1200px", "2xl": "1320px" },
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        jp: ['"Hiragino Mincho ProN"', '"Yu Mincho"', '"YuMincho"', '"Noto Serif JP"', "serif"],
      },
      colors: {
        // Theme-aware semantic tokens (switch with .dark)
        page: token("page"),
        surface: token("surface"),
        raised: token("raised"),
        fg: token("fg"),
        muted: token("muted"),
        line: token("line"),
        // Fixed brand palette
        charcoal: "#151210",
        ivory: "#F5F0E8",
        vermilion: { DEFAULT: "#B91F2B", dark: "#9A1823", light: "#D9434E" },
        gold: { DEFAULT: "#C99A2E", soft: "#E3C98C", deep: "#9C7620" },
        stone: "#6E655E",
        // Legacy aliases kept so older markup still renders on-brand
        brand: {
          crimson: "#B91F2B",
          deep: "#9A1823",
          ink: "#151210",
          gold: "#C99A2E",
          paper: "#F5F0E8",
        },
      },
      letterSpacing: { eyebrow: "0.22em" },
      boxShadow: {
        card: "0 1px 2px rgb(21 18 16 / 0.04), 0 8px 24px -12px rgb(21 18 16 / 0.18)",
        lift: "0 2px 4px rgb(21 18 16 / 0.05), 0 18px 40px -18px rgb(21 18 16 / 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop": {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.25)" },
          "100%": { transform: "scale(1)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(110%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        pop: "pop 0.35s ease-out",
        "slide-up": "slide-up 0.35s cubic-bezier(0.2, 0.7, 0.2, 1) both",
      },
    },
  },
  plugins: [],
};
