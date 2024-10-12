/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {      
      colors: {
        "side-bar":'#e9e9e9',
        "button-color" : "#535bf2",
        "gray1": "#f3f2f2",
        "gray2": "#e9e9e9"
      },
      fontFamily: {
        "customFont": ['Customfont', 'sans-serif'],
        "customFont-bold": ['Customfont-bold', 'sans-serif'],
      },
      backgroundImage: {
        "Mainpage" : 'url("./src/assets/image/sampleMain1.jpg")',
        "Main-AD" : "url('./src/assets/image/sampleAD.jpg')",
        "Introduction" : "url('./src/assets/image/introduction.jpg')",
        "Logout" : "url('./src/assets/image/Logout.png')",
        "Search" : "url('./src/assets/image/Search.png')",
        "Intro-BG" : "url('./src/assets/image/handbg.jpg')",
        "CheckIcon" : "url('./src/assets/image/checkCircle.png')",
        "LOGO" : "url('./src/assets/image/logo_web.png')",
      },
      width: {
        '650': '650px',
        '600': '600px',
        '1350': '1350px',
        '300': '300px',
        '390p' : "390px"
      },
      height: {
        '550': '550px',
        '500': '500px',
        '250': '250px',
      },
      scale: {
        '175': '1.75',
      }
    },
  },
  plugins: [],
}

