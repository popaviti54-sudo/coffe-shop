/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F3EC',
        latte: '#EBE0D2',
        mocha: {
          light: '#C9AE8C',
          DEFAULT: '#A67C52',
          dark: '#6F4E37',
        },
        espresso: '#2B211B',
        cocoa: '#4B3830',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
