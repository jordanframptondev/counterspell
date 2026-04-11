/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        surface: '#F5F5F5',
        border: '#E0E0E0',
        primary: '#1A1A1A',
        secondary: '#888888',
        action: '#2A2A2A',
        accent: {
          blue: '#4A6B8A',
          brown: '#8A7A5A',
          green: '#5A7A5A',
        },
        danger: '#8B4A4A',
        player: {
          1: '#6B3A3A',
          2: '#3A4A6B',
          3: '#3A5A3A',
          4: '#5A3A6B',
          5: '#6B5A3A',
          6: '#4A5A5A',
        },
      },
    },
  },
  plugins: [],
};
