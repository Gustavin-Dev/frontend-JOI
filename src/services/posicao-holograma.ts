import { Injectable, signal } from '@angular/core';

/** Retângulo (em px) que sobra no meio da tela de boas-vindas para o holograma. */
export interface EspacoHolograma {
  centroY: number; // distância do topo da página até o centro do espaço
  altura: number; // altura livre entre o título e o texto de baixo
}

/**
 * Mede o espaço reservado ao holograma na tela de boas-vindas.
 * A seção de boas-vindas registra o elemento vazio do meio; o holograma (fixo) lê as medidas
 * e se encaixa ali, sem cobrir o título nem o texto. Remede sozinho quando a janela muda de tamanho.
 */
@Injectable({ providedIn: 'root' })
export class PosicaoHologramaService {
  readonly espaco = signal<EspacoHolograma | null>(null);
  readonly alturaJanela = signal(window.innerHeight);

  /** Começa a acompanhar o elemento que reserva o espaço do holograma. */
  observar(elemento: HTMLElement) {
    const medir = () => {
      const r = elemento.getBoundingClientRect();
      this.alturaJanela.set(window.innerHeight);
      this.espaco.set({ centroY: r.top + window.scrollY + r.height / 2, altura: r.height });
    };
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(medir).observe(elemento);
    }
    window.addEventListener('resize', medir);
    medir();
  }
}
