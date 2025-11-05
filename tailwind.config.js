/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Dark Theme
        'dark-bg': '#171823',
        'dark-item': '#25273D',
        'dark-text': '#C8CBE7',
        'dark-text-muted': '#5B5E7E',
        'dark-border': '#393A4B',
        'dark-input-border': '#767992',
        'dark-completed': '#4D5067',
        
        // Light Theme
        'light-bg': '#FAFAFA',
        'light-item': '#FFFFFF',
        'light-text': '#494C6B',
        'light-text-muted': '#9495A5',
        'light-border': '#E3E4F1',
        'light-input-border': '#D1D2DA',
        'light-completed': '#D1D2DA',
        
        // Accent
        'primary': '#3A7CFD',
        'gradient-start': '#55DDFF',
        'gradient-end': '#C058F3',
      },
      fontFamily: {
        'josefin': ['JosefinSans-Regular'],
        'josefin-bold': ['JosefinSans-Bold'],
      },
    },
  },
  plugins: [],
};