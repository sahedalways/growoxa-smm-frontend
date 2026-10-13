/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './404.html',
    './about/**/*.html',
    './services/**/*.html',
    './services/**/*.js',
    './blog/**/*.html',
    './contact/**/*.html',
    './login/**/*.html',
    './register/**/*.html',
    './forgot-password/**/*.html',
    './privacy-policy/**/*.html',
    './api/**/*.html',
    './app.js',
    './api.js',
    './about.js',
    './form-ui.js',
    './page-forms.js',
    './reading.js',
    './blog/*.js',
  ],
  theme: {
    extend: {
      screens: {
        nav: '991px',
      },
      colors: {
        night: '#07110d',
        forest: '#0b1711',
        panel: '#0e1c15',
        line: '#1d3227',
        muted: '#91a49a',
        lime: '#bdff4a',
        mint: '#47dfa0',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 70px rgba(91, 229, 151, .12)',
        card: '0 24px 80px rgba(0, 0, 0, .24)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at 76% 42%, rgba(45, 183, 112, .16), transparent 32%), radial-gradient(circle at 11% 12%, rgba(189, 255, 74, .07), transparent 24%)',
      },
    },
  },
  plugins: [],
};
