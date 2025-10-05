/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
  extend: {
    transitionProperty: {
      'background': 'background-color, border-color, color, fill, stroke',
    },
  },
},
  plugins: [],
}

