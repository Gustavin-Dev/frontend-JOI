import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { RolagemService } from '../../services/rolagem';

/**
 * Mensagem holográfica central. Mostra uma frase curta na tela inicial e
 * muda para a frase seguinte quando o usuário entra na configuração.
 */
@Component({
  selector: 'app-holograma-figura',
  templateUrl: './holograma-figura.html',
  styleUrl: './holograma-figura.css',
})
export class HologramaFiguraComponent {
  private readonly rolagem = inject(RolagemService);
  private readonly destroyRef = inject(DestroyRef);

  readonly textoDigitado = signal('');
  readonly fraseAtual = computed(() =>
    this.rolagem.progresso() < 0.35 ? 'You look lonely.' : 'I can fix that.',
  );

  constructor() {
    let indiceAnterior = -1;

    interval(75)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        const frase = this.fraseAtual();
        const indiceAtual = frase === 'You look lonely.' ? 0 : 1;

        if (indiceAtual !== indiceAnterior) {
          indiceAnterior = indiceAtual;
          this.textoDigitado.set('');
          return;
        }

        this.textoDigitado.update((texto) =>
          texto.length < frase.length ? frase.slice(0, texto.length + 1) : texto,
        );
      });
  }
}
