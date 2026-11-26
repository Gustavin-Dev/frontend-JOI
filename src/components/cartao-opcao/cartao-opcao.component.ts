import { Component, input, output } from '@angular/core';
import { Opcao } from '../../modelos/joi';

/**
 * Cartão de escolha (largura total). Selecionado = borda violeta forte, fundo violeta e brilho;
 * não selecionado = borda suave. Emite `escolhida` com o valor da opção ao ser clicado.
 */
@Component({
  selector: 'app-cartao-opcao',
  template: `
    <button
      type="button"
      (click)="escolhida.emit(opcao().valor)"
      class="block w-full cursor-pointer border px-5 py-6 text-left font-display text-2xl font-medium
             tracking-wide text-white transition"
      [class]="
        selecionada()
          ? 'border-neon bg-neon/15 shadow-[0_0_24px_rgba(167,139,250,.35)]'
          : 'border-neon/30 bg-void/30 hover:border-neon/60'
      "
    >
      {{ opcao().rotulo }}
      @if (opcao().descricao) {
        <span class="mt-1 block text-sm font-normal opacity-70">{{ opcao().descricao }}</span>
      }
    </button>
  `,
})
export class CartaoOpcaoComponent {
  opcao = input.required<Opcao>(); // dados do cartão
  selecionada = input(false); // destaca o cartão escolhido
  escolhida = output<string>(); // emite o `valor` da opção clicada
}
