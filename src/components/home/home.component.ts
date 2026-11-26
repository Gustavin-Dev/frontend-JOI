import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { URL_API_SPOTIFY_CONNECT } from '../../config/ambiente';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <main class="relative min-h-screen overflow-hidden px-5 py-8 text-white sm:px-8 sm:py-12">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(167,139,250,.18),transparent_52%)]"></div>

      <div class="relative z-10 mx-auto max-w-5xl">
        <header class="max-w-2xl">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-cyan-300">Central JOI</p>
          <h1 class="mt-3 font-display text-4xl font-semibold sm:text-5xl">Sua Home</h1>
          <p class="mt-4 text-base leading-relaxed text-slate-300">
            Sua JOI está pronta. Escolha um recurso para continuar.
          </p>
        </header>

        <section class="mt-10 grid gap-5 md:grid-cols-2" aria-label="Recursos da JOI">
          <a
            routerLink="/dispositivos-ir"
            class="group order-1 flex h-[18rem] flex-col border border-neon/30 bg-void/70 p-6 shadow-[0_0_24px_rgba(167,139,250,.12)] backdrop-blur-sm transition hover:border-neon/70 hover:bg-void/85"
          >
            <span class="flex h-14 w-14 items-center justify-center border border-cyan-300/30 bg-cyan-300/5 text-cyan-200" aria-hidden="true">
              <svg viewBox="0 0 48 48" class="h-9 w-9" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="11" y="6" width="26" height="36" rx="3" />
                <path d="M16 12h16M16 17h16M18 34h12M20 38h8" />
                <circle cx="24" cy="25" r="3" />
              </svg>
            </span>
            <h2 class="mt-5 font-display text-2xl font-semibold">Dispositivos IR</h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">
              Cadastre seus aparelhos e configure os comandos infravermelhos.
            </p>
            <span class="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-cyan-200">
              Acessar dispositivos <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span>
            </span>
          </a>

          <a
            [href]="urlApiSpotifyConnect"
            target="_blank"
            rel="noopener noreferrer"
            class="group order-3 flex h-[18rem] flex-col border border-emerald-300/30 bg-void/70 p-6 shadow-[0_0_24px_rgba(52,211,153,.08)] backdrop-blur-sm transition hover:border-emerald-300/60 hover:bg-void/85 md:order-2"
          >
            <span class="flex h-14 w-14 items-center justify-center border border-emerald-300/30 bg-emerald-300/5 text-emerald-200" aria-hidden="true">
              <svg viewBox="0 0 24 24" class="h-8 w-8" fill="currentColor">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.59 14.42a.75.75 0 0 1-1.03.25c-2.83-1.73-6.39-2.12-10.58-1.17a.75.75 0 1 1-.33-1.46c4.59-1.05 8.53-.59 11.69 1.35.35.22.46.68.25 1.03Zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.24-1.99-8.19-2.57-12.03-1.41a.94.94 0 1 1-.54-1.8c4.39-1.33 9.84-.68 13.55 1.6.44.27.58.85.31 1.3Zm.13-3.4c-3.89-2.31-10.31-2.53-14.03-1.4a1.13 1.13 0 1 1-.66-2.16c4.27-1.3 11.36-1.05 15.84 1.61a1.13 1.13 0 0 1-1.15 1.95Z" />
              </svg>
            </span>
            <h2 class="mt-5 font-display text-2xl font-semibold">Spotify</h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">
              Conecte sua conta para preparar a integração de música com a JOI.
            </p>
            <span class="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-emerald-200">
              Conectar Spotify <span aria-hidden="true" class="transition group-hover:translate-x-1">→</span>
            </span>
          </a>

          <a
            routerLink="/minha-joi"
            class="order-2 inline-flex items-center gap-3 border border-neon/50 bg-neon/10 px-5 py-4 text-sm font-medium text-white transition hover:bg-neon/20 md:order-3 md:col-start-1"
          >
            <span aria-hidden="true" class="text-lg text-neon">←</span>
            Minha JOI e configurações
          </a>

        </section>
      </div>
    </main>
  `,
})
export class HomeComponent {
  readonly urlApiSpotifyConnect = URL_API_SPOTIFY_CONNECT;
}
