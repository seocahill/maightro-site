/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./source/**/*.{html,erb,js,markdown,md,svg}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Archivo", "system-ui", "sans-serif"],
      },
      colors: {
        ink: { DEFAULT: "#0e1116", 2: "#1a1f27", 3: "#2a313b" },
        paper: { DEFAULT: "#f5f4ef", 2: "#ebe9e1" },
        signal: "#e4002b",
        nephin: "#00a05a",
        covey: "#e4002b",
        costello: "#2f6fdf",
        platform: "#ffd600",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")],
};
