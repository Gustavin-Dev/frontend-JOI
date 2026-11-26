import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

/** Configuração global. `provideHttpClient` habilita o HttpClient usado pelo JoiApiService. */
export const configuracaoApp: ApplicationConfig = {
  providers: [provideHttpClient(), provideRouter(routes)],
};
