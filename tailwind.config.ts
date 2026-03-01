import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#fff8ed',
          100: '#fff0d4',
          200: '#ffdca8',
          300: '#ffc271',
          400: '#ff9f38',
          500: '#ff8511',
          600: '#f06a07',
          700: '#c75008',
          800: '#9e3f0f',
          900: '#7f3510',
        },
        cream: {
          50: '#fefdf8',
          100: '#fdf9ed',
          200: '#faf3db',
          300: '#f5e8bf',
          400: '#edd89a',
        },
        spiritual: {
          50: '#faf7f2',
          100: '#f3ece0',
          200: '#e6d7bf',
          300: '#d5bc96',
          400: '#c49e6d',
          500: '#b88752',
          600: '#a87345',
          700: '#8c5c3a',
          800: '#724b34',
          900: '#5e3f2d',
        },
      },
      fontFamily: {
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        serif: ['Noto Serif', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
