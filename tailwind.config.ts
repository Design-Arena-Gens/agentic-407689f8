import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import lineClamp from "@tailwindcss/line-clamp";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/layouts/**/*.{js,ts,jsx,tsx}",
    "./src/context/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0f172a",
        accent: "#6366f1",
        muted: "#94a3b8",
      },
    },
  },
  plugins: [forms, lineClamp],
};

export default config;
