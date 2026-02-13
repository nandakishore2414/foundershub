/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#0a66c2", // LinkedIn Blue
        "bg-primary": "#ffffff",
        "bg-secondary": "#f3f2ef", // Light grey background often used by LinkedIn
        "text-primary": "#000000",
        "text-secondary": "#666666", // Muted text
        border: "#e0e0e0",
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'system-ui',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif'
        ],
      }
    },
  },
  plugins: [],
}
