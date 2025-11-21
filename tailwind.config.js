/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#1f2937',
        bru: {
          bg: '#F4F7FF',
          blue: '#6aa6ff',
          purple: '#8b6cff',
          border: '#9cc3ff',
        }
      },
      boxShadow: {
        bru: '4px 4px 0 0 rgba(108,160,255,0.35)',
      },
        borderRadius: {
          bru: '6px'
        },
        fontFamily: {
          display: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif']
        },
        backgroundImage: {
          grid: 'linear-gradient(#e5edff 1px, transparent 1px), linear-gradient(90deg, #e5edff 1px, transparent 1px)'
        },
        backgroundSize: {
          grid: '24px 24px'
        }
    },
  },
  plugins: [],
}
