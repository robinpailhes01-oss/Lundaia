import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F7F2EA",
        sand: "#DDD0B8",
        terra: "#C26348",
        "terra-deep": "#9B4A34",
        gold: "#B8892A",
        sage: "#7D8F6E",
        brown: "#7A5C3E",
        charcoal: "#2C2420",
        warm: "#FBF8F3",
        muted: "#9B8070",
        ink: "#1A1208",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        label: ['"Cinzel"', "serif"],
        body: ['"Jost"', "sans-serif"],
      },
      maxWidth: {
        luxury: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
