/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f2fbfb",
          100: "#d5f2f2",
          200: "#aee3e4",
          300: "#7ed0d4",
          400: "#49b3be",
          500: "#2995a3",
          600: "#217885",
          700: "#206069",
          800: "#214f56",
          900: "#214349",
        },
      },
      boxShadow: {
        soft: "0 24px 60px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(41, 149, 163, 0.2), transparent 35%), radial-gradient(circle at 80% 20%, rgba(244, 114, 182, 0.14), transparent 25%), linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(2, 6, 23, 0.95))",
      },
    },
  },
  plugins: [],
};
