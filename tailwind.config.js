/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#EEF0EF",
        ink: "#1C2B2E",
        muted: "#55666A",
        line: "#CDD4D3",
        forest: "#1F3D36",
        celadon: "#7FA99B",
        fibre: "#C8B080",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Arial", "sans-serif"],
        body: ["var(--font-body)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 18px 55px rgba(28,43,46,.08)",
      },
    },
  },
  plugins: [],
};
