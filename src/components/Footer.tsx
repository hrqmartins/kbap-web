import { useSearchParams } from 'react-router-dom';
import logoKbap from '../assets/Logotipo.png';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from '../config/contact';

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

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center gap-2 transition-colors hover:text-brand-red"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.25 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.79.97-.14.16-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
            </svg>
            {WHATSAPP_DISPLAY}
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center gap-2 transition-colors hover:text-brand-red"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
              <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.12 1.39C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.39 2.12.66.66 1.33 1.08 2.12 1.39.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.12-1.39.66-.66 1.08-1.33 1.39-2.12.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.72-1.46-1.39-2.12C21.32 1.35 20.65.93 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32A6.16 6.16 0 0 0 12 5.84Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
            </svg>
            @{INSTAGRAM_HANDLE}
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