/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#e9e8e4',
        'green-1': '#455545',
        'blue-1': '#4c92a3'
      },
      spacing: {
        '44-1': '10.4rem',
        '9': '4rem',
      },
      borderColor: {
        'gray-1': '#707070',

      },
      width: {
        'sidebar': '29.7%',
      },

    },
  },
  plugins: [],
}
