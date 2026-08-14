import { useEffect, useRef, useState } from 'react';

/**
 * Revela um elemento quando ele entra na viewport (uma única vez).
 *
 * Uso:
 *   const { ref, isVisible } = useReveal();
 *   <div ref={ref} className={isVisible ? 'animate-fade-in-up' : 'reveal-hidden'} />
 *
 * Sem dependências externas: IntersectionObserver nativo.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(options?: {
  /** Fração do elemento visível para disparar. Padrão: 0.15 */
  threshold?: number;
  /** Margem de antecipação. Padrão: dispara 80px antes de entrar na tela */
  rootMargin?: string;
}) {
  const ref = useRef<T | null>(null);
  // Sem IntersectionObserver, nasce visível — nunca escondemos conteúdo.
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Sem suporte: já nasceu visível no estado inicial, nada a observar.
    if (typeof IntersectionObserver === 'undefined') return;

    // Rede de segurança: se por qualquer motivo o observer não disparar
    // (aba em segundo plano, throttling, WebView exótica de leitor de QR),
    // o conteúdo aparece assim mesmo. Cardápio invisível nunca é opção.
    const failSafe = window.setTimeout(() => setIsVisible(true), 1500);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.clearTimeout(failSafe);
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: options?.threshold ?? 0.15,
        rootMargin: options?.rootMargin ?? '0px 0px -80px 0px',
      }
    );

    observer.observe(element);
    return () => {
      window.clearTimeout(failSafe);
      observer.disconnect();
    };
  }, [options?.threshold, options?.rootMargin]);

  return { ref, isVisible };
}

/**
 * Scrollspy: retorna o id da seção atualmente em foco na viewport.
 * Usado pela CategoryNav para destacar a pílula ativa.
 */
export function useActiveSection(sectionIds: string[], offset = 140) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const handleScroll = () => {
      let current = sectionIds[0] ?? '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - offset <= 0) {
          current = id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
