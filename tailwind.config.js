/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0E16',
        panel: '#0F1524',
        panel2: '#141B2D',
        line: '#22304A',
        linesoft: '#1A2438',
        ink: '#E7ECF5',
        inkdim: '#8B98B3',
        b1: '#CFE0FF',
        b2: '#5B8DEF',
        b3: '#2F5CDE',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      keyframes: {
        kfblink: { '50%': { opacity: 0 } },
        kfpulse: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.4 } },
        kftermin: { to: { opacity: 1, transform: 'translateY(0)' } },
        kfmarquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        kfflame: { from: { height: '22px', opacity: 0.85 }, to: { height: '32px', opacity: 1 } },
        kfskipin: { to: { opacity: 1 } },
        kfrocket: {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '8%': { transform: 'translateY(-2px) rotate(-1deg)' },
          '14%': { transform: 'translateY(0px) rotate(1deg)' },
          '20%': { transform: 'translateY(-3px) rotate(-1deg)' },
          '30%': { transform: 'translateY(6px) rotate(0.5deg)' },
          '45%': { transform: 'translateY(-40vh) rotate(-1deg)' },
          '100%': { transform: 'translateY(-140vh) rotate(0deg)' },
        },
        kfpuff: {
          '0%': { transform: 'translate(0,0) scale(0.3)', opacity: 0.6 },
          '100%': { transform: 'translate(var(--px, 0), 12px) scale(1.6)', opacity: 0 },
        },
      },
      animation: {
        kfblink: 'kfblink 1s step-start infinite',
        kfpulse: 'kfpulse 2s ease-in-out infinite',
        kftermin: 'kftermin .6s ease forwards',
        'kftermin-delayed': 'kftermin .6s ease .15s forwards',
        kfmarquee: 'kfmarquee 34s linear infinite',
        kfflame: 'kfflame .12s ease-in-out infinite alternate',
        kfskipin: 'kfskipin .4s ease .6s forwards',
        kfrocket: 'kfrocket 2.6s cubic-bezier(.55,0,.85,.4) forwards',
        kfpuff: 'kfpuff 1.4s ease-out forwards',
      },
    },
  },
  plugins: [],
};
