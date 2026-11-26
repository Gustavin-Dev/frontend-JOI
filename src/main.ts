// Ponto de entrada: inicia o Angular com o componente raiz e a configuração global.
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { configuracaoApp } from './app.config';

bootstrapApplication(App, configuracaoApp).catch(console.error);
