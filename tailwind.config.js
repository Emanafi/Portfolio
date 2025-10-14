/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'editor-bg': '#1a1d23',
        'editor-surface': '#252932',
        'editor-accent': '#3b82f6',
        'editor-secondary': '#8b5cf6',
        'editor-success': '#10b981',
        'editor-text': '#e5e7eb',
        'editor-text-secondary': '#9ca3af',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}

