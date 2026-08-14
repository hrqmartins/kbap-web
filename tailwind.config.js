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
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        // Cartões "flutuantes" sobre o fundo de ondas
        'float': '0 10px 30px -12px rgba(32,32,32,0.35), 0 2px 8px -4px rgba(32,32,32,0.20)',
        'float-lg': '0 22px 48px -16px rgba(32,32,32,0.45), 0 4px 12px -6px rgba(32,32,32,0.25)',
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
          '50%': { transform: 'translate3d(0, -6px, 0)' },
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
        // Halo do item ativo da navegação
        'glow-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(164,26,22,0.45)' },
          '50%': { boxShadow: '0 0 0 6px rgba(164,26,22,0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 400ms ease-out both',
        'fade-in-up': 'fade-in-up 620ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in-down': 'fade-in-down 500ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'zoom-in': 'zoom-in 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'float-soft': 'float-soft 5s ease-in-out infinite',
        'cta-heartbeat': 'cta-heartbeat 5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'sheen': 'sheen 5s ease-in-out infinite',
        'glow-ring': 'glow-ring 2.4s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
