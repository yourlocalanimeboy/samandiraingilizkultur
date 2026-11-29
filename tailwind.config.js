/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Same "max-width" variants (-sm:, -lg:) as the original template.
    screens: {
      '-sm': { max: '639px' },
      '-lg': { max: '1023px' },
      sm: '640px',
      lg: '1024px',
    },
    container: {
      screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    },
    extend: {
      colors: {
        // Red / blue / white palette, taken from the Samandıra İngiliz Kültür logo.
        navy: '#0C1B4D', // dark sections, text on light sections
        royal: '#1F4BD1', // bright blue sections
        flag: '#E00010', // red (logo red)
        paper: '#F3F6FD', // very light blue-white sections
        blush: '#FF8F98', // light red: readable error text on dark blue
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        marquee: 'marquee 60s linear infinite',
      },
    },
  },
  plugins: [],
};
