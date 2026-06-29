import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{astro,html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#b9ff57",
        surface: "#18181b",
      },
      fontFamily: {
        display: ["Space Grotesk", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        section: "9rem",
      },
    },
  },
} satisfies Config;
