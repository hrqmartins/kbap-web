/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#A41A16',    // Vermelho K-BAP
          navy: '#193256',   // Azul Marinho
          cream: '#FDF5E7',  // Fundo Creme
          dark: '#202020',   // Texto/Cinza Escuro
        }
      },
      backgroundImage: {
        'asian-waves': "url('/src/assets/Fundo.png')",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Recomendo adicionar uma fonte limpa no index.html
      }
    },
  },
  plugins: [],
}