/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#021526",
        grey:"#EEEDEB",
        blue:"#7B00FF",
        purple:"#9C27B0"
        },
    },
  },
  plugins: [],
}
