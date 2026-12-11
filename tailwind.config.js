export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
      colors: {
        school: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          400: "#34d399",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22",
        },
        ivory: {
          50: "#fdfcf9",
          100: "#faf6ec",
          200: "#f5edda",
        },
        gold: {
          DEFAULT: "#eabf45",
          light: "#fde68a",
          bright: "#f5c443",
          deep: "#b8860b",
        },
      },
      boxShadow: {
        emerald: "0 20px 50px -15px rgba(2, 44, 34, 0.22)",
        "gold-glow": "0 12px 32px -8px rgba(212, 160, 36, 0.38)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmerLine: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(200%)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 5s ease-in-out infinite",
        "shimmer-line": "shimmerLine 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
