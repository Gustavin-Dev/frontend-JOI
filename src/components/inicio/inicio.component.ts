import { Component } from '@angular/core';
import { AssistenteConfigComponent } from '../assistente-config/assistente-config.component';
import { HologramaJoiComponent } from '../holograma-joi/holograma-joi.component';
import { SecaoBoasVindasComponent } from '../secao-boas-vindas/secao-boas-vindas.component';

@Component({
  selector: 'app-inicio',
  imports: [
    HologramaJoiComponent,
    SecaoBoasVindasComponent,
    AssistenteConfigComponent,
  ],
  template: `
    <app-holograma-joi />
    <app-secao-boas-vindas />
    <app-assistente-config />
  `,
})
export class InicioComponent {}
