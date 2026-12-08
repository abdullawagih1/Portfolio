import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Brand tokens. Navy and green come from the CV; the "primary" scale is
        // a CSS variable so the whole accent can switch with the Engineer /
        // Instructor mode (see globals.css, html[data-mode]).
        canvas: {
          DEFAULT: "#F5F7FB",
          alt: "#EBEFF6",
          dark: "#0D1729",
          "dark-alt": "#111E35",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          dark: "#142038",
        },
        ink: {
          DEFAULT: "#1B2A4A",
          soft: "#4A5A78",
          faint: "#8592AA",
          inverse: "#E9EEF6",
        },
        line: {
          DEFAULT: "#D8DEEA",
          dark: "#24365A",
        },
        primary: Object.fromEntries(
          [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((k) => [
            k,
            `rgb(var(--primary-${k}) / <alpha-value>)`,
          ])
        ),
        accent: {
          50: "#EEF3FB",
          100: "#DCE6F6",
          200: "#B9CBEA",
          300: "#8FA9D9",
          400: "#6788C4",
          500: "#4A6BAA",
          600: "#3B568C",
          700: "#304670",
          800: "#273958",
          900: "#1F2D45",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1240px",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, var(--tw-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--tw-grid-line) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
