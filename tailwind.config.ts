/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {
      backgroundImage: {
        "Main-page" : "url('./src/assets/main_visual2.jpg')",
        "Main-AD" : "url('./src/assets/ADsample.png')",
      },
      colors: {
        "side-bar":'#e9e9e9'
      },
      fontFamily: {
        "customFont": ['Customfont', 'sans-serif'],
        "customFont-bold": ['Customfont-bold', 'sans-serif']
      }
    },
  },
  plugins: [],
}

