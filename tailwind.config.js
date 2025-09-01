/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: { center: true, padding: "1rem", screens: { xl: "1120px" } },
    extend: {
      colors: {
        brand: {
          50:  "#f7f9ff",
          100: "#eef2ff",
          200: "#dfe7ff",
          300: "#bfd1ff",
          400: "#8daeff",
          500: "#5b86ff",  // primaire
          600: "#3f63e6",
          700: "#2f4cc0",
          800: "#253d99",
          900: "#223575"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,.06)",
        card: "0 6px 20px rgba(0,0,0,.07)"
      },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
      animation: {
        "fade-in": "fade .4s ease-out both",
        "slide-up": "slideUp .5s ease-out both"
      },
      keyframes: {
        fade: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(8px)"}, to: { opacity: 1, transform: "translateY(0)" } }
      }
    }
  },
  plugins: [],
};



