import { Component, inject } from '@angular/core';
import { AssistenteConfigService } from '../../services/assistente-config';
import { OPCOES_IDIOMA } from '../../dados/opcoes-idioma';
import { CabecalhoEtapaComponent } from '../cabecalho-etapa/cabecalho-etapa';
import { CartaoOpcaoComponent } from '../cartao-opcao/cartao-opcao.component';

/** Etapa 1: escolher o idioma (cartões gerados a partir de dados/opcoes-idioma.ts). */
@Component({
  selector: 'app-etapa-idioma',
  imports: [CabecalhoEtapaComponent, CartaoOpcaoComponent],
  template: `
    <app-cabecalho-etapa titulo="Idioma" subtitulo="Em que língua a JOI vai falar com você?" />
    <div class="mt-7 flex flex-col gap-4">
      @for (o of opcoes; track o.valor) {
        <app-cartao-opcao
          [opcao]="o"
          [selecionada]="config.idioma() === o.valor"
          (escolhida)="config.idioma.set($event)"
        />
      }
    </div>
  `,
})
export class EtapaIdiomaComponent {
  config = inject(AssistenteConfigService);
  opcoes = OPCOES_IDIOMA;
}
