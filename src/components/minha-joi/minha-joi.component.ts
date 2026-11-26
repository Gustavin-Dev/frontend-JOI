import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OPCOES_IDIOMA } from '../../dados/opcoes-idioma';
import { OPCOES_PERSONALIDADE } from '../../dados/opcoes-personalidade';
import { AssistenteConfigService } from '../../services/assistente-config';

@Component({
  selector: 'app-minha-joi',
  imports: [RouterLink],
  template: `
    <main class="relative min-h-screen overflow-hidden px-5 py-8 text-white sm:px-8 sm:py-12">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(167,139,250,.18),transparent_52%)]"></div>

      <div class="relative z-10 mx-auto max-w-3xl">
        <a
          routerLink="/home"
          class="inline-flex items-center gap-2 text-sm text-violet-200 transition hover:text-white"
        >
          <span aria-hidden="true">←</span>
          Voltar para Home
        </a>

        <header class="mt-8">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-cyan-300">Perfil da assistente</p>
          <h1 class="mt-3 font-display text-4xl font-semibold sm:text-5xl">Minha JOI</h1>
          <p class="mt-4 text-base leading-relaxed text-slate-300">
            Confira o status e as configurações escolhidas para sua assistente.
          </p>
        </header>

        <section class="mt-8 border border-neon/30 bg-void/70 p-6 shadow-[0_0_30px_rgba(167,139,250,.1)] backdrop-blur-sm">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <p class="font-display text-2xl font-semibold">{{ config.payload().name }}</p>
              <p class="mt-1 text-sm text-slate-400">Assistente pessoal JOI</p>
            </div>
            @if (config.estadoCriacao() === 'sucesso') {
              <span class="border border-emerald-300/30 bg-emerald-300/10 px-3 py-2 text-sm text-emerald-200" role="status">
                JOI criada
              </span>
            } @else {
              <span class="border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-sm text-amber-100" role="status">
                Configuração ainda não concluída
              </span>
            }
          </div>

          <dl class="mt-5 space-y-5">
            <div class="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
              <dt class="text-sm text-slate-400">Idioma</dt>
              <dd class="font-medium text-white sm:text-right">{{ idiomaSelecionado()?.rotulo ?? config.idioma() }}</dd>
            </div>
            <div class="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
              <dt class="text-sm text-slate-400">Personalidade</dt>
              <dd class="sm:text-right">
                <span class="block font-medium text-white">
                  {{ personalidadeSelecionada()?.rotulo ?? config.personalidade() }}
                </span>
                @if (personalidadeSelecionada()?.descricao; as descricao) {
                  <span class="mt-1 block text-sm text-slate-400">{{ descricao }}</span>
                }
              </dd>
            </div>
          </dl>

          @if (config.estadoCriacao() !== 'sucesso') {
            <p class="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
              Finalize a configuração para criar sua JOI.
              <a routerLink="/" class="ml-1 text-neon underline underline-offset-4">Ir para configuração</a>
            </p>
          }
        </section>
      </div>
    </main>
  `,
})
export class MinhaJoiComponent {
  readonly config = inject(AssistenteConfigService);
  readonly idiomaSelecionado = computed(() =>
    OPCOES_IDIOMA.find((opcao) => opcao.valor === this.config.idioma()),
  );
  readonly personalidadeSelecionada = computed(() =>
    OPCOES_PERSONALIDADE.find((opcao) => opcao.valor === this.config.personalidade()),
  );
}
