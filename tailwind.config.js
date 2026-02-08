/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#CCFF00',
          hover: '#b8e600',
        },
      },
      fontFamily: {
        sans: ['"Geist"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      dropShadow: {
        glow: '0 0 20px rgba(204, 255, 0, 0.35)',
        'glow-lg': '0 0 30px rgba(204, 255, 0, 0.55)',
      },
      boxShadow: {
        'accent-glow': '0 0 40px rgba(204, 255, 0, 0.1)',
        'accent-glow-lg': '0 0 60px rgba(204, 255, 0, 0.15)',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
};
