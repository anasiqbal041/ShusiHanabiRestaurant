/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Outfit"', "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          crimson: "#c1121f",
          deep: "#9b0e18",
          ink: "#1a1512",
          gold: "#d4a017",
          paper: "#f7f3ee",
        },
      },
      keyframes: {
        "hero-fade": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        "soft-rise": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float-y": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        "hero-fade": "hero-fade 0.9s ease forwards",
        "ken-burns": "ken-burns 14s ease-out forwards",
        "soft-rise": "soft-rise 0.7s ease forwards",
        "float-y": "float-y 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
