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
        "customFont-bold": ['Customfont-bold', 'sans-serif']
<<<<<<< HEAD
<<<<<<< Updated upstream
=======
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
      },
      backgroundImage: {
        "Mainpage" : 'url("./src/assets/image/sampleMain1.jpg")',
        "Main-AD" : "url('./src/assets/image/sampleAD.jpg')",
        "Introduction" : "url('./src/assets/image/introduction.jpg')",
        "Intro-BG" : "url('./src/assets/image/handbg.jpg')",
<<<<<<< HEAD
        "Logout" : "url('./src/assets/image/Logout.png')",
        "Search" : "url('./src/assets/image/Search.png')",
        "CheckCircle" :"url(`./src/assets/image/checkCircle.png`)",
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
      },
      width: {
        '650': '650px',
        '600': '600px',
        '1350': '1350px',
      },
      height: {
        '550': '550px',
        '500': '500px',
      },
      scale: {
        '175': '1.75',
<<<<<<< HEAD
>>>>>>> Stashed changes
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
      }
    },
  },
  plugins: [],
}

