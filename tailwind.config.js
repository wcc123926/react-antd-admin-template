/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        primary: '#3554D1',
        secondary: '#13357B',
        customBlue: "#0D2857",
        hover: "#0A58CA",
        paleBlue: "#F5F6FD"
      },
      textColor: {
        primary: '#4318BF',
        secondary: "#051036",
        hover: "#0A58CA",
        customGray: "#878787"
      },
      borderColor: {
        primary: '#3554D1',
        secondary: '#4318BF',
      },
      gradientColorStops: {
        navyBlueFrom: 'rgba(12, 22, 64, 0.8)',
        navyBlueTo: 'rgba(12, 22, 64, 0.4)',
      },
      transitionproperty: {
        height: 'height'
      }
    },
  },
  plugins: [],
}

