 /** @type {import('tailwindcss').Config} */
export default {
   content: [
  "./*.{html,js}",
  "./src/**/*.{html,js}"   
],
   theme: {
     extend: {
      backgroundImage:{
        "dark":"linear-gradient(180deg, #040918 0%, #091540 100%)",
        "light":"linear-gradient(180deg, #EBF2FC 0%, #EEF8F9 100%)",

      },
       colors: {
        neutral: {
          900: "hsl(227, 75%, 14%)",
          800: "hsl(226, 25%, 17%)",
          700: "hsl(225, 23%, 24%)",
          600: "hsl(226, 11%, 37%)",
          300: "hsl(0, 0%, 78%)",
          200: "hsl(217, 61%, 90%)",
          100: "hsl(0, 0%, 93%)",
          0: "hsl(200, 60%, 99%)",
        },
        
      },
      fontFamily:{
        noto: ["'Noto Sans'", "sans-serif"]
      }
     },
   },
   plugins: [],
   darkMode: 'class',
 }