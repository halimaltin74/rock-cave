import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16211f",
        moss: "#526b57",
        clay: "#a85f3d",
        copper: "#c98b5c",
        mist: "#eef3ef",
        pearl: "#fbfaf7",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 24px 70px rgba(22, 33, 31, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
