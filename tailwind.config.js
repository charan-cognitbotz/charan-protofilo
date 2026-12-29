/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1C1D20',
          deep: '#141517',
          soft: '#2B2C30',
        },
        stonecanvas: {
          DEFAULT: '#F4F4F1',
          line: '#D4D4CE',
        },
        cobalt: {
          DEFAULT: '#455CE9',
          dark: '#334BD3',
        },
        ink: {
          dark: '#1C1D20',
          muted: '#66676D',
          light: '#A1A2A9',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
