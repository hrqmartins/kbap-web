import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { carregarCardapio } from './lib/cardapio'
import './index.css'

// Começa a buscar o cardápio (preços e janela de encomendas) antes de desenhar a página
carregarCardapio()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
