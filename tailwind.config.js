/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cream': '#e9e8e4'
      },
      spacing: {
        '9': '4rem',
        '10': '6rem'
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
