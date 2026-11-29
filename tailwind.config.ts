import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { night: "#070b14", panel: "#101722", line: "#202b39", muted: "#8c99aa", electric: "#86f7d2" }, boxShadow: { glow: "0 0 32px rgba(134,247,210,.08)" } } },
  plugins: [],
};
export default config;
