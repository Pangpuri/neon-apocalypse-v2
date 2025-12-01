/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonGreen: "#39FF14",
        neonPink: "#FF00FF",
        neonBlue: "#00FFFF",
        glass: "rgba(255, 255, 255, 0.05)",
      },
      boxShadow: {
        neon: "0 0 20px rgba(57, 255, 20, 0.8)",
        glow: "0 0 25px rgba(255, 0, 255, 0.6)",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        pulseSlow: "pulse 3s ease-in-out infinite",
        fadeInOut: "fadeInOut 2s ease-in-out",
      },
      keyframes: {
        fadeInOut: {
          "0%": { opacity: 0 },
          "50%": { opacity: 1 },
          "100%": { opacity: 0 },
        },
      },
    },
  },
  plugins: [],
};