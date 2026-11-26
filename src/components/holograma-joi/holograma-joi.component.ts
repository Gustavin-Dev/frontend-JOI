import { Component, computed, inject } from '@angular/core';
import { RolagemService } from '../../services/rolagem';
import { PosicaoHologramaService } from '../../services/posicao-holograma';
import { HologramaFiguraComponent } from '../holograma-figura/holograma-figura';

/**
 * Posiciona o holograma (fixo na tela) conforme a rolagem:
 *  - boas-vindas: se ajusta ao espaço livre do meio da tela (sem cobrir título nem texto)
 *  - wizard: menor, no centro da coluna esquerda
 */
@Component({
  selector: 'app-holograma-joi',
  imports: [HologramaFiguraComponent],
  templateUrl: './holograma-joi.component.html',
  styleUrl: './holograma-joi.component.css',
})
export class HologramaJoiComponent {
  private rolagem = inject(RolagemService);
  private posicao = inject(PosicaoHologramaService);

  private readonly ESCALA_MAX_BOAS_VINDAS = 1.3; // 340px × 1,3 ≈ 440px nas boas-vindas
  private readonly ESCALA_WIZARD = 0.94; // ≈ 320px no wizard
  private readonly ALTURA_DO_DESENHO = 360; // px da figura (escala 1) que realmente têm desenho

  transformacao = computed(() => {
    const p = this.rolagem.progresso(); // 0 = boas-vindas, 1 = wizard
    const espaco = this.posicao.espaco();
    const alturaJanela = this.posicao.alturaJanela();

    // Boas-vindas: escala que faz o desenho caber no espaço livre; vai até o centro desse espaço
    const escalaInicial = espaco
      ? Math.min(this.ESCALA_MAX_BOAS_VINDAS, Math.max(0.6, espaco.altura / this.ALTURA_DO_DESENHO))
      : this.ESCALA_MAX_BOAS_VINDAS;
    const deslocamentoInicialY = espaco ? espaco.centroY - alturaJanela / 2 : 0;

    // Interpola entre as duas telas conforme a rolagem
    const escala = escalaInicial + (this.ESCALA_WIZARD - escalaInicial) * p;
    const y = deslocamentoInicialY * (1 - p);
    const x = `calc(${-25 * p}vw - ${12 * p}px)`; // centro da coluna esquerda do wizard

    return `translate(${x}, ${y}px) scale(${escala})`;
  });
}
