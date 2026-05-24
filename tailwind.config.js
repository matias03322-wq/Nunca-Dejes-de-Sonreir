/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'luxury-dark': '#0f0412',
        'luxury-plum': '#2a0826',
        'luxury-magenta': '#5c1042',
        'luxury-gold': '#d4af37',
        'luxury-cream': '#fdfbf7',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-glow-gold': 'pulse-glow-gold 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-glow-pink': 'pulse-glow-pink 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' },
        },
        'pulse-glow-gold': {
          '0%, 100%': { opacity: 1, filter: 'drop-shadow(0 0 15px rgba(212,175,55,0.6))' },
          '50%': { opacity: .7, filter: 'drop-shadow(0 0 5px rgba(212,175,55,0.2))' },
        },
        'pulse-glow-pink': {
          '0%, 100%': { opacity: 1, filter: 'drop-shadow(0 0 20px rgba(236,72,153,0.8))' },
          '50%': { opacity: .6, filter: 'drop-shadow(0 0 8px rgba(236,72,153,0.3))' },
        }
      }
    },
  },
  plugins: [],
}
