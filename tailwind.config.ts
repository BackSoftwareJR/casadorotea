import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#4A6741",
          50: "#e8f0e6",
          100: "#c5d9be",
          200: "#9fc093",
          300: "#79a768",
          400: "#5c934d",
          500: "#4A6741",
          600: "#3d5738",
          700: "#30462e",
          800: "#243524",
          900: "#182419",
        },
        cream: {
          DEFAULT: "#F5F5DC",
          50: "#fefefd",
          100: "#F5F5DC",
          200: "#ebe9d4",
          300: "#ddd9c4",
        },
        gold: {
          DEFAULT: "#C5A059",
          50: "#f8f4eb",
          100: "#efe6d4",
          200: "#dfccaa",
          300: "#cfb280",
          400: "#C5A059",
          500: "#b08d45",
          600: "#5C451C",
        },
        charcoal: {
          DEFAULT: "#2C3E50",
          50: "#e8eaed",
          100: "#c5ccd4",
          200: "#9eaab7",
          300: "#77889a",
          400: "#5a6d82",
          500: "#2C3E50",
          600: "#273847",
          700: "#1f2d3a",
          800: "#18232d",
          900: "#111920",
        },
      },
      fontSize: {
        sm: ["1rem", { lineHeight: "1.5" }],
        base: ["1.0625rem", { lineHeight: "1.65" }],
        lg: ["1.1875rem", { lineHeight: "1.6" }],
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        signature: ["var(--font-signature)", "cursive"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(44, 62, 80, 0.08)",
        luxury: "0 8px 32px rgba(44, 62, 80, 0.12)",
        gold: "0 4px 14px rgba(197, 160, 89, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
