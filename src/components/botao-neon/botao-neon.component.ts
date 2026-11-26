import { Component, input } from '@angular/core';

/** Botão neon (contorno violeta, texto em caixa alta). Uso: <app-botao-neon rotulo="Avançar" (click)="..." /> */
@Component({
  selector: 'app-botao-neon',
  template: `
    <button
      type="button"
      [disabled]="desabilitado()"
      class="cursor-pointer border border-neon bg-neon/10 px-8 py-4 font-display text-xl font-medium
             uppercase tracking-[0.15em] text-neon shadow-[0_0_18px_rgba(167,139,250,.45)] transition
             hover:bg-neon/20
             disabled:cursor-not-allowed disabled:border-neon/20 disabled:bg-transparent
             disabled:text-neon/30 disabled:shadow-none"
    >
      {{ rotulo() }}
    </button>
  `,
})
export class BotaoNeonComponent {
  rotulo = input.required<string>(); // texto do botão
  desabilitado = input(false); // true = apagado e não clicável
}
