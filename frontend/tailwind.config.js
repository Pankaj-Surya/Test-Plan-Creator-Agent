/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        surface: '#12121c',
        primary: '#00f7ff',
        primaryDim: 'rgba(0, 247, 255, 0.15)',
        accent: '#9d00ff',
        textMain: '#e2e8f0',
        textMuted: '#94a3b8',
        borderDim: '#1e293b'
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
