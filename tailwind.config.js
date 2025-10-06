/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        tripy: {
          sand: "#E3C9A8",
          coral: "#FF7F50",
          turquoise: "#40E0D0",
          sky: "#AFE4F8",
          night: "#0B1A2A"
        }
      },
      borderRadius: { '2xl': '1.25rem' }
    },
  },
  plugins: [],
};
