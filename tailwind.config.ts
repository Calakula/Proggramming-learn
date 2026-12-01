import type { Config } from "tailwindcss";
const c = (v: string) => `hsl(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { background: c("background"), foreground: c("foreground"), card: c("card"), muted: c("muted"),
      "muted-foreground": c("muted-foreground"), primary: c("primary"), "primary-foreground": c("primary-foreground"),
      accent: c("accent"), border: c("border"), ring: c("ring"), success: c("success"), warning: c("warning"), destructive: c("destructive") },
    borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)" },
  } },
} satisfies Config;
