// filepath: e:\Projects\mytodo\tailwind.config.js
module.exports = {
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
    darkMode: 'class', // Enable class-based dark mode
    theme: {
      extend: {
        animation: {
          fadeIn: 'fadeIn 1s ease-in-out',
          cursorMove: 'cursorMove 2s infinite',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: 0 },
            '100%': { opacity: 1 },
          },
          cursorMove: {
            '0%, 100%': { transform: 'translateX(0)' },
            '50%': { transform: 'translateX(10px)' },
          },
        },
      },
    },
    plugins: [],
  };