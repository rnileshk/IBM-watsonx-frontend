/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ibm: {
          blue: "#0f62fe",
          dark: "#161616",
          gray: "#f4f4f4",
          border: "#e0e0e0",
          text: "#262626",
        },
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};