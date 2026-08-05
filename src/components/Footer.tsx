import { useSearchParams } from 'react-router-dom';
import logoKbap from '../assets/Logotipo.png'; 

export default function Footer() {
  const [searchParams] = useSearchParams();
  const origem = searchParams.get('origem');
  const isFoodTruck = origem === 'truck';

  return (
    <footer className="bg-brand-navy text-brand-cream w-full mb-20 sm:mb-0 relative z-30">
      
      <div className="bg-brand-red text-center py-3 px-4 font-bold tracking-wide shadow-md">
        {isFoodTruck ? (
          <p className="animate-pulse">Faça seu pedido diretamente no caixa ou pelo WhatsApp</p>
        ) : (
          <p>SOMENTE POR ENCOMENDAS - ENTREGAS SÁBADO</p>
        )}
      </div>

      <div className="max-w-md mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 py-8 px-6 text-sm">
        
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
          <img src={logoKbap} alt="K-BAP Logo" className="w-24 drop-shadow-lg bg-brand-cream rounded-full p-2" />
          <p className="opacity-90 leading-relaxed">
            O autêntico e crocante Frango Frito Coreano (K-Chicken). Feito com paixão e técnica tradicional.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start space-y-2">
          <h3 className="font-bold text-lg mb-1 border-b border-brand-red inline-block">Contato</h3>
          <a href="#" className="hover:text-brand-red transition-colors">
            (11) 97579-6541
          </a>
          <a href="#" className="hover:text-brand-red transition-colors">
            @kbapchicken
          </a>
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <h3 className="font-bold text-lg mb-1 border-b border-brand-red inline-block">Funcionamento</h3>
          {!isFoodTruck && (
            <p className="opacity-90">Encomendas até Sexta às 19h<br/>Entregas Sábado das 18h às 19h</p>
          )}
          <p className="opacity-90 mt-2 text-brand-red font-semibold bg-brand-cream px-2 py-1 rounded">
            Freguesia do Ó e Região
          </p>
        </div>
        
      </div>
    </footer>
  );
}