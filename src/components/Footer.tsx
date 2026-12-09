import { useSearchParams } from 'react-router-dom';
import { LINK_PRIVACIDADE } from '../config/contact';
import { agendaVisivel, contatosVisiveis, useCardapio } from '../lib/cardapio';
import { aosDias, faixaHorario, horaCurta, noDia, nomeDia } from '../lib/formatos';
import Icone from './Icone';

const ANO = new Date().getFullYear();

export default function Footer() {
  const [searchParams] = useSearchParams();
  // QR code do food truck: /?origem=truck
  const isFoodTruck = searchParams.get('origem') === 'truck';
  const estado = useCardapio();
  const agenda = agendaVisivel(estado);
  const contatos = contatosVisiveis(estado);
  const area = estado.fase === 'pronto' ? estado.cardapio.loja.area_entrega : 'Freguesia do Ó e região';

  const link =
    'inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';

  return (
    <footer id="rodape" className="relative z-30 w-full bg-brand-navy text-brand-cream">
      <div className="bg-brand-red px-4 py-3 text-center font-marca text-[0.8rem] font-extrabold uppercase tracking-[0.14em] text-white shadow-md">
        {isFoodTruck ? (
          <p className="animate-pulse">Faça seu pedido diretamente no caixa ou pelo WhatsApp</p>
        ) : (
          <p>Somente por encomenda · entregas {aosDias(agenda.dia_entrega)}</p>
        )}
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 text-sm md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
          <span className="rounded-2xl bg-brand-cream p-3 shadow-float">
            <img src="/marca/logo.png" alt="K-BAP Korean Fried Chicken" width={188} height={158} loading="lazy" className="h-20 w-auto" />
          </span>
          <p className="max-w-xs leading-relaxed text-brand-cream/85">
            O verdadeiro frango frito coreano, com marinada asiática e dupla fritura. Feito por encomenda na
            Freguesia do Ó, em São Paulo.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start">
          <h3 className="mb-2 border-b-2 border-brand-red pb-1 font-marca text-base font-extrabold uppercase tracking-[0.1em]">Contato</h3>
          <a href={contatos.whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>
            <Icone nome="whatsapp" className="h-5 w-5 shrink-0" />
            {contatos.whatsappVisivel}
          </a>
          <a href={contatos.instagramUrl} target="_blank" rel="noopener noreferrer" className={link}>
            <Icone nome="instagram" className="h-5 w-5 shrink-0" />@{contatos.instagram}
          </a>
        </div>

        <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
          <h3 className="mb-2 border-b-2 border-brand-red pb-1 font-marca text-base font-extrabold uppercase tracking-[0.1em]">Funcionamento</h3>
          {!isFoodTruck && (
            <p className="leading-relaxed text-brand-cream/90">
              Encomendas até {nomeDia(agenda.dia_limite)} às {horaCurta(agenda.hora_limite)}
              <br />
              Entregas {noDia(agenda.dia_entrega)} {faixaHorario(agenda.entrega_inicio, agenda.entrega_fim)}
            </p>
          )}
          <p className="mt-2 rounded-md bg-brand-cream px-2.5 py-1 font-semibold text-brand-red">{area}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-brand-cream/70 sm:flex-row">
          <p>© {ANO} K-BAP Korean Fried Chicken</p>
          {LINK_PRIVACIDADE && (
            <a href={LINK_PRIVACIDADE} className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white">
              Política de privacidade
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
