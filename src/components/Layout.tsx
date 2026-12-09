import { Outlet } from 'react-router-dom';
import BarraPedido from './BarraPedido';
import Cabecalho from './Cabecalho';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-cream text-brand-dark">
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-brand-navy px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" className="grow">
        <Outlet />
      </main>
      <Footer />
      <BarraPedido />
    </div>
  );
}
