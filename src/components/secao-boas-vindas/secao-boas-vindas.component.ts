import { AfterViewInit, Component, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RolagemService } from '../../services/rolagem';
import { PosicaoHologramaService } from '../../services/posicao-holograma';
import { BotaoNeonComponent } from '../botao-neon/botao-neon.component';

/**
 * Primeira tela, em três faixas verticais:
 *  1. título no topo
 *  2. espaço vazio no meio (o holograma fixo se encaixa aqui)
 *  3. texto, botão "Começar" e dica de rolagem embaixo
 */
@Component({
  selector: 'app-secao-boas-vindas',
  imports: [BotaoNeonComponent, RouterLink],
  template: `
    <section
      class="relative z-10 flex min-h-screen flex-col items-center px-6 pb-10 pt-[5vh] text-center"
    >
      <nav class="absolute right-6 top-6 sm:right-10" aria-label="Navegação principal">
        <a
          routerLink="/sobre-nos"
          class="inline-flex min-h-11 items-center border border-neon/40 px-4 text-sm text-violet-100 transition hover:border-neon hover:bg-neon/10"
        >
          Sobre nós
        </a>
      </nav>

      <h1 class="titulo font-display font-medium">Bem-vindo ao sistema JOI</h1>

      <!-- faixa do meio: fica vazia, só reserva o lugar do holograma -->
      <div #espaco class="min-h-56 w-full flex-1"></div>

      <div class="flex flex-col items-center">
        <p class="max-w-[560px] text-[1.15rem] leading-[1.7] text-violet-100/90">
          Olá! Eu sou a JOI. Antes de começarmos, vamos ajustar do seu jeito como eu falo e me
          comporto. Leva só um minutinho.
        </p>
        <div class="mt-8">
          <app-botao-neon rotulo="Começar" (click)="rolagem.irParaConfiguracao()" />
        </div>
        <p class="indicador-rolagem mt-5 font-mono text-sm text-[#7c9aa3]">
          <span aria-hidden="true">↓</span> ou role pra configurar
        </p>
      </div>
    </section>
  `,
  styles: `
    /* Largo, espaçado, com brilho rosado; encolhe em telas baixas (12vh) para não tomar o espaço do holograma */
    .titulo {
      font-size: clamp(2.5rem, min(6.6vw, 12vh), 6rem);
      letter-spacing: 0.08em;
      line-height: 1.1;
      text-shadow: 0 0 28px rgba(244, 114, 182, 0.55);
    }

    .indicador-rolagem {
      animation: indicar-rolagem 1.8s ease-in-out infinite;
    }

    @keyframes indicar-rolagem {
      0%,
      100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-7px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .indicador-rolagem {
        animation: none;
      }
    }
  `,
})
export class SecaoBoasVindasComponent implements AfterViewInit {
  rolagem = inject(RolagemService);
  private posicao = inject(PosicaoHologramaService);
  private espaco = viewChild.required<ElementRef<HTMLElement>>('espaco');

  /** Depois que a tela existe, avisa o holograma onde fica o espaço reservado. */
  ngAfterViewInit() {
    this.posicao.observar(this.espaco().nativeElement);
  }
}
