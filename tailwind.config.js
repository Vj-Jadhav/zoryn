/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: 'var(--card)',
        cardForeground: 'var(--card-foreground)',
        border: 'var(--border)',
        accent: 'var(--accent)',
        accentForeground: 'var(--accent-foreground)',
        success: 'var(--success)',
        danger: 'var(--danger)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(99, 102, 241, 0.15)',
        'card': '0 4px 24px -1px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
