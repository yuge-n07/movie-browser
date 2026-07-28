/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        panel: "#0f1117",
        panel2: "#171a23",
        edge: "#262a36",
        accent: "#01b4e4", // TMDB's own teal accent
        gold: "#ffd23f",
      },
    },
  },
  plugins: [],
};
