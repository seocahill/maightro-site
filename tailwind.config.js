/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;
module.exports = {
  darkMode: "class",
  content: ["./source/**/*.{html,erb,js,markdown,md,svg}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Public Sans", "system-ui", "sans-serif"] },
      colors: {
        bg: v("bg"), band: v("band"), card: v("card"), field: v("field"), fg: v("fg"), mute: v("mute"),
        rule: v("rule"), accent: v("accent"), onaccent: v("onaccent"), newbg: v("newbg"), newfg: v("newfg"), hoop: v("hoop"),
        nephin: v("nephin"), covey: v("covey"), costello: v("costello"),
      },
      boxShadow: { lift: "0 8px 28px rgb(10 30 20 / 0.10)" },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")],
};
