/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class", // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3b82f6", // Blue
          dark: "#60a5fa",
        },
        secondary: {
          DEFAULT: "#ec4899", // Pink
          dark: "#f472b6",
        },
        background: {
          light: "#ffffff", // White
          dark: "#111827", // Dark Gray for dark mode
        },
        foreground: {
          light: "#1f2937",
          dark: "#f9fafb",
        },
        card: {
          light: "#f9fafb",
          dark: "#1f2937",
        },
      },
    },
  },
  plugins: [],
};
