/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {
      backgroundImage: {
        "Main-page" : "url('./src/assets/sampleMain1.jpg')",
        "Main-AD" : "url('./src/assets/sampleAD.jpg')",
      },
      colors: {
        "side-bar":'#e9e9e9'
      },
      fontFamily: {
        "customFont": ['Customfont', 'sans-serif'],
        "customFont-bold": ['Customfont-bold', 'sans-serif']
<<<<<<< Updated upstream
=======
      },
      backgroundImage: {
        "Mainpage" : 'url("./src/assets/image/sampleMain1.jpg")',
        "Main-AD" : "url('./src/assets/image/sampleAD.jpg')",
        "Introduction" : "url('./src/assets/image/introduction.jpg')",
        "Intro-BG" : "url('./src/assets/image/handbg.jpg')",
        "Logout" : "url('./src/assets/image/Logout.png')",
        "Search" : "url('./src/assets/image/Search.png')",
        "CheckCircle" :"url(`./src/assets/image/checkCircle.png`)",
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
>>>>>>> Stashed changes
      }
    },
  },
  plugins: [],
}

