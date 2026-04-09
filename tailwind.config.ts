import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#1A1A1A",
        burger: "#E8401C",
        crust: "#F5A623",
        cream: "#F9F4EE",
        lettuce: "#2C5F2E",
        patty: "#3D2B1F",
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)'],
        display: ['var(--font-bebas-neue)'],
      },
      spacing: {
        11: "2.75rem", // 44px for touch targets per UI-UX Pro Max
      }
    },
  },
  plugins: [],
};
export default config;
