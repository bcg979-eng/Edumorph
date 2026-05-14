import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif"]
      },
      colors: {
        ink: "#08111f",
        aurora: "#4df2d7",
        plasma: "#f45bff",
        solar: "#f8d66d",
        violet: "#7c5cff"
      },
      boxShadow: {
        glow: "0 0 38px rgba(77, 242, 215, 0.22)",
        panel: "0 24px 80px rgba(2, 8, 23, 0.32)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 20% 10%, rgba(77, 242, 215, 0.16), transparent 24rem), radial-gradient(circle at 75% 20%, rgba(244, 91, 255, 0.13), transparent 22rem), linear-gradient(135deg, #07101f 0%, #101528 45%, #08111f 100%)"
      }
    }
  },
  plugins: []
};

export default config;
