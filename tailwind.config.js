/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#05060F',
          surface: '#0B0D1A',
          card: 'rgba(255, 255, 255, 0.03)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        violet: {
          accent: '#7C5CFF',
          glow: 'rgba(124, 92, 255, 0.35)',
        },
        cyan: {
          accent: '#22D3EE',
          glow: 'rgba(34, 211, 238, 0.35)',
        },
        amber: {
          accent: '#FFB86B',
          glow: 'rgba(255, 184, 107, 0.35)',
        },
        textColor: {
          primary: '#E8EAF6',
          muted: '#8B90A7',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'aurora-gradient': 'linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)',
        'aurora-glow': 'radial-gradient(ellipse at 50% 0%, rgba(124, 92, 255, 0.15) 0%, rgba(34, 211, 238, 0.05) 50%, transparent 80%)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
