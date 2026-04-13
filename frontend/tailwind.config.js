/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111216",
        paper: "#f3f4ef",
        accent: "#ff6b2c",
        accent2: "#2ba7ff",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        punch: "0 20px 60px rgba(17,18,22,0.22)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: 0, transform: "translateY(18px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise .65s ease-out forwards",
      },
    },
  },
  plugins: [],
};
