/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./trips/*.html", "./archive/*.html", "./assets/js/*.js"],
  darkMode: 'media',
  theme: {
    extend:
    {
      fontFamily: {
        'nothingyoucoulddo': ['Nothing You Could Do', 'cursive'],
        'signika': ['Signika', 'sans-serif'],
        'serif': ['Newsreader', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        'pine': {
          DEFAULT: '#2F4A3C',
          light: '#3F5F4E',
          dark: '#1E2F26',
        },
      },
    },
  },
  plugins: [],
}
