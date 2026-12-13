/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
module.exports = {
  darkMode: "class",
  content: ["./source/**/*.{html,erb,js,markdown,md,svg}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"], serif: ["Spectral", "Georgia", "serif"] },
      colors: {
        bg: v("bg"), field: v("field"), fg: v("fg"), mute: v("mute"), rule: v("rule"),
        accent: v("accent"), onaccent: v("onaccent"), green: v("green"), blue: v("blue"), today: v("today"),
        nephin: v("nephin"), covey: v("covey"), costello: v("costello"),
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")],
};
