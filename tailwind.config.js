const withOpacityValue = (variable) => {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variable}), ${opacityValue})`;
    }
    return `rgb(var(${variable}))`;
  };
};

/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        primary: withOpacityValue('--colorPrimary'),
        colorBgLayout: withOpacityValue('--colorBgLayout'),
        colorBgContainer: withOpacityValue('--colorBgContainer'),
      },
      textColor: {
        primary: withOpacityValue('--colorPrimary'),
      },
      borderColor: {
        primary: withOpacityValue('--colorPrimary'),
      }
    },
  },
  plugins: [],
}
