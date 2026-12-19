import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        canvas: "#08090A",
        surface: "#0F1115",
        surfaceHover: "#151820",
        line: "rgba(255, 255, 255, 0.08)",
        lineStrong: "rgba(255, 255, 255, 0.16)",
        ink: "#F4F4F5",
        inkMuted: "#A1A1AA",
        inkSubtle: "#71717A",
        accent: "#34D399",
        accentSoft: "rgba(52, 211, 153, 0.12)",
      },
      backgroundImage: {
        "radial-vignette":
          "radial-gradient(ellipse 80% 50% at 50% -15%, rgba(52, 211, 153, 0.09), transparent 65%)",
      },
      animation: {
        "pulse-slow": "pulse 3.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
