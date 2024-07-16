/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {      
      colors: {
        "side-bar":'#e9e9e9',
        "button-color" : "#535bf2"
      },
      fontFamily: {
        "customFont": ['Customfont', 'sans-serif'],
        "customFont-bold": ['Customfont-bold', 'sans-serif']
      },
      backgroundImage: {
        "Mainpage" : 'url("./src/assets/image/sampleMain1.jpg")',
        "Main-AD" : "url('./src/assets/image/sampleAD.jpg')",
      },
    },
  },
  plugins: [],
}

