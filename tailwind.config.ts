import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { primary: "var(--primary)", secondary: "var(--secondary)" } } },
  plugins: [],
} satisfies Config;
