/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'devaction-blue': '#2563eb',
        'devaction-purple': '#a855f7',
        'devaction-green': '#10b981',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        devaction: {
          "primary": "#2563eb",
          "secondary": "#a855f7",
          "accent": "#10b981",
          "neutral": "#1f2937",
          "base-100": "#ffffff",
          "info": "#3b82f6",
          "success": "#10b981",
          "warning": "#f59e0b",
          "error": "#ef4444",
        },
      },
    ],
  },
}
