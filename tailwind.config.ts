import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#006a2d",
        "primary-fixed": "#6bff8f",
        "on-primary-fixed": "#004a1d",
        "secondary-container": "#7afbb7",
        "on-secondary-container": "#005e3a",
        "surface": "#f6f6ff",
        "on-surface": "#272e42",
        "on-surface-variant": "#535b71",
        "inverse-surface": "#060e20",
        "surface-container-low": "#eef0ff",
        "surface-container-high": "#d9e2ff",
        "surface-container-highest": "#d1dcff",
        "surface-container-lowest": "#ffffff",
        "outline-variant": "#a5adc6",
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "2rem",
        xl: "3rem",
      },
      fontFamily: {
        headline: ["var(--font-manrope)"],
        body: ["var(--font-inter)"],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
export default config;