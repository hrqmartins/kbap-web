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
          red: '#A41A16',         // Vermelho K-BAP (botões, preços)
          'red-dark': '#84140F',  // vermelho pressionado / hover
          navy: '#193256',        // Azul-marinho (herói, títulos)
          'navy-dark': '#12243F',
          cream: '#FDF5E7',       // Fundo creme
          'cream-2': '#FFFAF1',
          line: '#EFE3CF',        // linhas finas sobre o creme
          dark: '#202020',        // Texto (grafite)
        }
      },
      backgroundImage: {
        // Estampa seigaiha (ondas) em creme, servida de /public
        'asian-waves': "url('/marca/fundo-ondas.png')",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // Títulos de marca: Montserrat em negrito, maiúsculas e espaçamento largo
        marca: ['Montserrat', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        // Cartões "flutuantes" sobre o fundo de ondas
        'float': '0 10px 30px -12px rgba(32,32,32,0.35), 0 2px 8px -4px rgba(32,32,32,0.20)',
        'float-lg': '0 22px 48px -16px rgba(32,32,32,0.45), 0 4px 12px -6px rgba(32,32,32,0.25)',
        // Cartão branco do K-BAP: linha fina e sombra suave
        'cartao': '0 1px 2px rgba(32,32,32,0.06), 0 8px 24px -12px rgba(32,32,32,0.18)',
        // Brilho de marca para o CTA
        'glow-red': '0 0 0 0 rgba(164,26,22,0.55)',
        'inset-cream': 'inset 0 1px 0 0 rgba(253,245,231,0.55)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translate3d(0, 28px, 0) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translate3d(0, -16px, 0)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0)' },
        },
        'zoom-in': {
          '0%': { opacity: '0', transform: 'scale(0.88)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        // Bobbing sutil das imagens dos baldes
        'float-soft': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -8px, 0)' },
        },
        // Batimento de conversão do CTA: pulsa e descansa (ciclo de 5s)
        'cta-heartbeat': {
          '0%, 72%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(164,26,22,0.55)' },
          '80%': { transform: 'scale(1.035)', boxShadow: '0 0 0 10px rgba(164,26,22,0)' },
          '88%': { transform: 'scale(1)', boxShadow: '0 0 0 18px rgba(164,26,22,0)' },
        },
        // Varredura de brilho atravessando o CTA
        'sheen': {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '60%, 100%': { transform: 'translateX(240%) skewX(-18deg)' },
        },
        // Faixa vermelha com as frases da marca, rolando devagar
        'faixa': {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        // Selo "dupla fritura" girando de leve
        'balanco': {
          '0%, 100%': { transform: 'rotate(-10deg)' },
          '50%': { transform: 'rotate(-4deg)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 400ms ease-out both',
        'fade-in-up': 'fade-in-up 620ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in-down': 'fade-in-down 500ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'zoom-in': 'zoom-in 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'float-soft': 'float-soft 6s ease-in-out infinite',
        'cta-heartbeat': 'cta-heartbeat 5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'sheen': 'sheen 5s ease-in-out infinite',
        'faixa': 'faixa 40s linear infinite',
        'balanco': 'balanco 6s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
