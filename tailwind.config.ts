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
          forest: {
            dark: '#0F2D16',
            medium: '#1A3E2F',
            light: '#2C5F3D',
          },
          neutral: {
            lightest: '#F1F5F9',
            lighter: '#E2E8F0',
            light: '#CBD5E1',
          },
          accent: {
            mint: '#34D399',
            emerald: '#10B981',
          }
        },
        animation: {
            ripple: 'ripple 1s linear forwards',
             bubble: 'bubble 3s infinite ease-in-out',
             float: 'float 5s infinite ease-in-out',
           },
           keyframes: {
             ripple: {
               '0%': { transform: 'scale(0)', opacity: '1' },
               '100%': { transform: 'scale(5)', opacity: '0' },
             },
             bubble: {
               '0%': { transform: 'translateY(0) translateX(0) scale(1)' },
               '50%': { transform: 'translateY(-20px) translateX(10px) scale(1.1)' },
               '100%': { transform: 'translateY(0) translateX(0) scale(1)' },
             },
             float: {
               '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0' },
               '10%': { opacity: '1' },
               '90%': { opacity: '0.7' },
               '100%': { transform: 'translateY(-100px) rotate(360deg)', opacity: '0' },
             }
           },
         },
       },
     
        
  plugins: [require("tailwindcss-animate")],
};
export default config;
