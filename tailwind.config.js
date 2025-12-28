const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#242C3B',
        surface: '#353F54',
        primary: '#4B4CED',
        secondary: '#37B6E9',
        text: '#FFFFFF',
        textLight: '#A0A5B1',
        border: '#2C3545',
        success: '#00B894',
        danger: '#FF4757',
        backgroundDark: '#1E232E',
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
      fontFamily: {
        poppins: ['Poppins-Regular'],
        'poppins-medium': ['Poppins-Medium'],
        'poppins-bold': ['Poppins-Bold'],
      },
    },
  },
  plugins: [],
}

