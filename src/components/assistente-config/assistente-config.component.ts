import { Component, inject } from '@angular/core';
import { AssistenteConfigService } from '../../services/assistente-config';
import { EtapaIdiomaComponent } from '../etapa-idioma/etapa-idioma.component';
import { EtapaPersonalidadeComponent } from '../etapa-personalidade/etapa-personalidade.component';
import { EtapaResumoComponent } from '../etapa-resumo/etapa-resumo.component';
import { BotaoNeonComponent } from '../botao-neon/botao-neon.component';

/**
 * Segunda tela. Desenha a barra de progresso (3 segmentos), a etapa atual e a linha
 * Voltar / Avançar (na última etapa, "Criar JOI"). O holograma fixo fica na coluna esquerda.
 */
@Component({
  selector: 'app-assistente-config',
  imports: [
    EtapaIdiomaComponent,
    EtapaPersonalidadeComponent,
    EtapaResumoComponent,
    BotaoNeonComponent,
  ],
  templateUrl: './assistente-config.component.html',
})
export class AssistenteConfigComponent {
  config = inject(AssistenteConfigService);
  segmentos = [0, 1, 2]; // um por etapa
}
