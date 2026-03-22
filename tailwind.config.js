/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-slate': '#0d1117',
        'charcoal': '#1f2937',
        'blue-accent': '#0078d4',
        'navy': {
          950: '#030a14',
          900: '#080f1e',
          800: '#0d1f3c',
          700: '#122447',
          600: '#1a3a6b',
          500: '#1e4fa0',
        },
        'electric-blue': '#0057ff',
        'cyan-glow': '#00cfff',
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      boxShadow: {
        'sm': '0 1px 3px 0 rgba(0, 0, 0, 0.06)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'enterprise': '0 2px 20px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)',
        'enterprise-hover': '0 10px 40px rgba(0,0,0,0.14), 0 4px 12px rgba(0,0,0,0.08)',
        'glow-blue': '0 0 24px rgba(0,100,255,0.35), 0 0 48px rgba(0,100,255,0.15)',
        'glow-cyan': '0 0 24px rgba(0,207,255,0.4), 0 0 48px rgba(0,207,255,0.15)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
