/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0B0E17',
          2: '#13182A',
          3: '#1A2035',
          4: '#212840',
        },
        border: {
          DEFAULT: '#2A3250',
          2: '#374066',
        },
        sv: {
          gold: '#F0B429',
          'gold-dim': '#E09B1A',
          violet: '#7C6FFF',
          teal: '#00C9A7',
          red: '#FF5A70',
          blue: '#4A9EFF',
          orange: '#FF8C42',
        },
        text: {
          primary: '#E8ECF8',
          secondary: '#A0ABCC',
          muted: '#5C6A8A',
        },
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
      },
      animation: {
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease forwards',
        'slide-up': 'slideUp 0.3s ease forwards',
        'slide-in': 'slideIn 0.25s ease forwards',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        slideIn: { from: { opacity: 0, transform: 'translateX(-8px)' }, to: { opacity: 1, transform: 'translateX(0)' } },
      },
    },
  },
  plugins: [],
}
