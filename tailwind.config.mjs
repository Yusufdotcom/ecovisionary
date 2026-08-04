/**
 * EcoVisionary design tokens.
 * Semantic colors and the active theme live in src/app/globals.css (@theme / :root).
 * This config documents brand scales, spacing, and font families for Tailwind utilities.
 */
/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#3E6606",
        "primary-dark": "#2A4604",
        secondary: "#6B4423",
        accent: "#D9A441",
        background: "#F4F6EE",
        text: "#1F2E0D",
        forest: {
          50: "#F4F6EE",
          100: "#E4EBD8",
          200: "#C5D4A8",
          300: "#9BB56E",
          400: "#6A8F2E",
          500: "#4F7A10",
          600: "#3E6606",
          700: "#2A4604",
          800: "#243C04",
          900: "#1F2E0D",
        },
        earth: {
          50: "#F7F0E8",
          100: "#EBDCCB",
          200: "#D4B896",
          300: "#B89164",
          400: "#926B3D",
          500: "#6B4423",
          600: "#5A391D",
          700: "#492E17",
          800: "#382312",
          900: "#28180D",
        },
        sun: {
          50: "#FBF6EB",
          100: "#F5E9C9",
          200: "#EED59A",
          300: "#E6C46F",
          400: "#E0B453",
          500: "#D9A441",
          600: "#B8872E",
          700: "#916A22",
          800: "#6B4E19",
          900: "#463312",
        },
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        gutter: "1.5rem",
        section: "6rem",
        "section-sm": "3.5rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
};

export default config;
