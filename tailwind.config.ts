import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F2",
        charcoal: "#24201C",
        gold: "#B58A3A",
        "gold-light": "#D4AF6A",
        "pink-accent": "#C97B8C",
        "marble-white": "#FFFFFF",
        "marble-gray": "#F5F2ED",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;