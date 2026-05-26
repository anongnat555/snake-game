import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        rosewater: "#fff4f5",
        petal: "#f8cdd1",
        berry: "#a83e55",
        fig: "#44263a",
        sage: "#7b9b88",
        mist: "#edf7f3",
        ink: "#241b24"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(68, 38, 58, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
