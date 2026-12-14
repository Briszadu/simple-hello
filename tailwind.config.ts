import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#030205",
        night: "#08060D",
        wine: { DEFAULT: "#C8102E", dark: "#7A0018", light: "#FF3B5C" },
        gold: { DEFAULT: "#C9912A", light: "#F5C842" },
        cream: "#FAF6FF",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Montserrat", "system-ui", "sans-serif"],
      },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(14px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        gain: { "0%": { opacity: "0", transform: "translateY(6px) scale(.8)" }, "20%": { opacity: "1", transform: "translateY(-4px) scale(1.1)" }, "100%": { opacity: "0", transform: "translateY(-34px) scale(1)" } },
        glow: { "0%,100%": { boxShadow: "0 10px 36px rgba(200,16,46,.45)" }, "50%": { boxShadow: "0 14px 50px rgba(200,16,46,.7)" } },
        spin: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        "fade-up": "fadeUp .5s cubic-bezier(.16,1,.3,1) both",
        gain: "gain 1.1s ease-out forwards",
        glow: "glow 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
