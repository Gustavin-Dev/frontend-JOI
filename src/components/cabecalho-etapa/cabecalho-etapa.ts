import { Component, input } from '@angular/core';

/** Título grande + subtítulo cinza que abrem cada etapa do wizard (ex.: "Idioma / Em que língua…"). */
@Component({
  selector: 'app-cabecalho-etapa',
  template: `
    <h2 class="mt-8 font-display text-4xl font-medium text-white">{{ titulo() }}</h2>
    <p class="mt-2 text-base text-slate-400">{{ subtitulo() }}</p>
  `,
})
export class CabecalhoEtapaComponent {
  titulo = input.required<string>();
  subtitulo = input.required<string>();
}
