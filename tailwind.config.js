/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        primary: '#1668DC',
      },
      textColor: {
        primary: '#1668DC',
      },
      transitionproperty: {
        height: 'height'
      }
    },
  },
  plugins: [],
}
