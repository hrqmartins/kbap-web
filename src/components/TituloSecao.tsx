import { useReveal } from '../hooks/useReveal';

interface Props {
  id: string;
  chapeu: string;
  titulo: string;
  /** Sobre o azul-marinho */
  claro?: boolean;
  alinhamento?: 'centro' | 'esquerda';
}

/** Título de seção com a marca: chapéu pequeno, título em Montserrat e o traço vermelho. */
export default function TituloSecao({ id, chapeu, titulo, claro = false, alinhamento = 'centro' }: Props) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const centro = alinhamento === 'centro';

  return (
    <div ref={ref} className={[isVisible ? 'animate-fade-in-up' : 'reveal-hidden', centro ? 'text-center' : ''].join(' ')}>
      <p className={`text-xs font-bold uppercase tracking-[0.3em] ${claro ? 'text-white/75' : 'text-brand-red'}`}>{chapeu}</p>
      <h2
        id={id}
        className={`mt-3 font-marca text-[1.85rem] font-black uppercase leading-[1.1] tracking-[0.05em] sm:text-4xl ${claro ? 'text-white' : 'text-brand-navy'}`}
      >
        {titulo}
      </h2>
      <span aria-hidden="true" className={`mt-4 block h-1 w-12 rounded-full bg-brand-red ${centro ? 'mx-auto' : ''}`} />
    </div>
  );
}
