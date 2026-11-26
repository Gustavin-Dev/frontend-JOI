import { Component, inject } from '@angular/core';
import { AssistenteConfigService } from '../../services/assistente-config';
import { OPCOES_PERSONALIDADE } from '../../dados/opcoes-personalidade';
import { CabecalhoEtapaComponent } from '../cabecalho-etapa/cabecalho-etapa';
import { CartaoOpcaoComponent } from '../cartao-opcao/cartao-opcao.component';

/** Etapa 2: escolher a personalidade. Mesma estrutura da etapa de idioma. */
@Component({
  selector: 'app-etapa-personalidade',
  imports: [CabecalhoEtapaComponent, CartaoOpcaoComponent],
  template: `
    <app-cabecalho-etapa
      titulo="Personalidade"
      subtitulo="Como a JOI deve se comportar com você?"
    />
    <div class="mt-7 flex flex-col gap-4">
      @for (o of opcoes; track o.valor) {
        <app-cartao-opcao
          [opcao]="o"
          [selecionada]="config.personalidade() === o.valor"
          (escolhida)="config.personalidade.set($event)"
        />
      }
    </div>
  `,
})
export class EtapaPersonalidadeComponent {
  config = inject(AssistenteConfigService);
  opcoes = OPCOES_PERSONALIDADE;
}
