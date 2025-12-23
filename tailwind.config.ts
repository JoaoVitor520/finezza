import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#6CC3C0",     // Teal Finezza
                "primary-dark": "#5aa3a0",
                secondary: "#707070",   // Cinza Texto
                urgency: "#EF4444",     // Vermelho
                background: "#F8FAFC",  // Fundo
                "background-light": "#f6f7f7",
                "background-dark": "#151d1d",
                surface: "#FFFFFF",     // Branco
                "surface-light": "#ffffff",
                "surface-dark": "#1e2828",
                "text-main": "#131616",
                "text-main-light": "#111418",
                "text-main-dark": "#e0e6ed",
                "text-secondary": "#6c7f7e",
                "text-sec-light": "#637588",
                "text-sec-dark": "#94a3b8",
                "border-light": "#dce0e5",
                "border-dark": "#303c4b",
            },
            fontFamily: {
                "display": ["var(--font-geist-sans)", "sans-serif"],
                "body": ["var(--font-geist-sans)", "sans-serif"]
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                'soft': '0 4px 20px rgba(0,0,0,0.03)',
                'glow': '0 0 15px rgba(107, 194, 191, 0.3)'
            }
        },
    },
    plugins: [],
};
export default config;