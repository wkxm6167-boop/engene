/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        cream: '#F3EDE3',
        sand: '#E8DFD3',
        taupe: '#9C8C7E',
        espresso: '#2C211C',
        cocoa: '#4A362D',
        burgundy: '#5C1E28',
        cherry: '#7A2331',
        blush: '#EBD3D5',
        ink: '#1A1614',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -15px rgba(44, 33, 28, 0.08)',
        card: '0 18px 45px -20px rgba(44, 33, 28, 0.14)',
        float: '0 24px 60px -18px rgba(26, 22, 20, 0.22)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
