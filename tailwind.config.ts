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
        brand: {
          50: "#eafbf4",
          100: "#d0f6e7",
          200: "#a4ecd1",
          300: "#34e0a1",
          400: "#17c988",
          500: "#00aa6c",
          600: "#008a57",
          700: "#006b43",
          800: "#004f32",
          900: "#002b11",
        },
        trip: {
          mint: "#34E0A1",
          mintHover: "#22CE8E",
          green: "#00AA6C",
          dark: "#004F32",
          forest: "#002B11",
          sand: "#F2F1EC",
          mist: "#EAFBF4",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "2xs": "0 1px 2px 0 rgba(0, 0, 0, 0.03)",
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
