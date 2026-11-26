import { Injectable, signal } from '@angular/core';

/**
 * Acompanha a rolagem da página. `progresso` vai de 0 (boas-vindas) a 1 (wizard);
 * o holograma usa isso para se mover entre as duas telas.
 */
@Injectable({ providedIn: 'root' })
export class RolagemService {
  readonly progresso = signal(0);

  constructor() {
    const atualizar = () =>
      this.progresso.set(Math.min(1, Math.max(0, window.scrollY / window.innerHeight)));
    window.addEventListener('scroll', atualizar, { passive: true });
    atualizar();
  }

  /** Rola suavemente até a seção do wizard (id="configuracao"). */
  irParaConfiguracao() {
    document.getElementById('configuracao')?.scrollIntoView({ behavior: 'smooth' });
  }
}
