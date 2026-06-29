import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "warm-white": "#FAF8F5",
        "light-cream": "#F3F0EB",
        "espresso": "#1E1B18",
        "espresso-light": "#2C2824",
        "coffee-brown": "#5B4636",
        "coffee-light": "#7D6150",
        "muted-olive": "#6E7B52",
        "border-soft": "#E6E1DA",
        "text-primary": "#222222",
        "text-secondary": "#666666",
        "text-muted": "#999999",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Helvetica Neue", "sans-serif"],
      },
      fontSize: {
        "display": ["clamp(40px,6vw,72px)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "hero": ["clamp(32px,5vw,56px)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "h1": ["clamp(28px,4vw,48px)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "h2": ["clamp(24px,3.5vw,40px)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "h3": ["clamp(20px,2.5vw,32px)", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        "h4": ["clamp(18px,2vw,24px)", { lineHeight: "1.4" }],
        "h5": ["clamp(16px,1.5vw,20px)", { lineHeight: "1.5" }],
        "body-lg": ["18px", { lineHeight: "1.7" }],
        "body": ["16px", { lineHeight: "1.7" }],
        "small": ["14px", { lineHeight: "1.6" }],
        "caption": ["12px", { lineHeight: "1.5", letterSpacing: "0.06em" }],
      },
      boxShadow: {
        "luxury": "0 8px 30px rgba(0,0,0,0.08)",
        "luxury-lg": "0 20px 60px rgba(0,0,0,0.12)",
        "luxury-dark": "0 8px 30px rgba(0,0,0,0.3)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(0) scaleX(1)" },
          "50%": { opacity: "0.6", transform: "translateY(-20px) scaleX(1.2)" },
          "100%": { opacity: "0", transform: "translateY(-40px) scaleX(0.8)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "steam": "steam 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
