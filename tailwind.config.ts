import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a1229", navy: "#12264d", brand: "#163d83", green: "#229e66",
        mint: "#70cf98", lime: "#cae34b", offwhite: "#fafff5", offblue: "#f4f7fd",
        muted: "#677489", line: "#e4e9f2", plum: "#5547a5",
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        mona: ['"Mona Sans"', '"DM Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
