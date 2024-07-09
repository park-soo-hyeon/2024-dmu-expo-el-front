/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    
    extend: {
      backgroundImage: {
        Mainpage : 'url("./src/assets/sampleMain1.jpg")',
        "Main-AD" : "url('./src/assets/sampleAD.jpg')",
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

