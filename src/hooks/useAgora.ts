import { useEffect, useState } from 'react';

/** Relógio que anda sozinho (para a contagem até o fechamento das encomendas). */
export function useAgora(intervaloMs = 1000): Date {
  const [agora, setAgora] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setAgora(new Date()), intervaloMs);
    // Ao voltar para a aba, atualiza na hora (o navegador segura o relógio em segundo plano)
    const aoVoltar = () => {
      if (document.visibilityState === 'visible') setAgora(new Date());
    };
    document.addEventListener('visibilitychange', aoVoltar);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', aoVoltar);
    };
  }, [intervaloMs]);

  return agora;
}
