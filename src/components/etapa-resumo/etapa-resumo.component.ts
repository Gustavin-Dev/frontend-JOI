import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AssistenteConfigService } from '../../services/assistente-config';
import { OPCOES_IDIOMA } from '../../dados/opcoes-idioma';
import { OPCOES_PERSONALIDADE } from '../../dados/opcoes-personalidade';
import { CabecalhoEtapaComponent } from '../cabecalho-etapa/cabecalho-etapa';

/** Etapa 3: apresenta as escolhas de configuração antes de criar a JOI. */
@Component({
  selector: 'app-etapa-resumo',
  imports: [CabecalhoEtapaComponent, RouterLink],
  template: `
    <app-cabecalho-etapa
      titulo="Sua JOI está quase pronta"
      subtitulo="Confira como ela vai conversar com você."
    />

    <div class="mt-6 border border-neon/30 bg-void/45 p-5 shadow-[0_0_30px_rgba(167,139,250,.1)]">
      <div class="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
        <span
          class="flex h-11 w-11 items-center justify-center rounded-full border border-neon/40 bg-neon/10 text-neon"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Z" />
            <path d="M3.3 12h17.4M12 2.9c2.3 2.5 3.4 5.5 3.4 9.1s-1.1 6.6-3.4 9.1C9.7 18.6 8.6 15.6 8.6 12s1.1-6.6 3.4-9.1Z" />
          </svg>
        </span>
        <div>
          <p class="font-display text-xl font-semibold text-white">Joi</p>
          <p class="text-sm text-slate-400">Sua assistente pessoal</p>
        </div>
      </div>

      <dl class="space-y-4">
        <div class="flex items-start justify-between gap-4">
          <dt class="text-sm text-slate-400">Idioma</dt>
          <dd class="text-right font-medium text-white">
            {{ idiomaSelecionado()?.rotulo ?? config.idioma() }}
          </dd>
        </div>
        <div class="flex items-start justify-between gap-4">
          <dt class="text-sm text-slate-400">Personalidade</dt>
          <dd class="text-right">
            <span class="block font-medium text-white">
              {{ personalidadeSelecionada()?.rotulo ?? config.personalidade() }}
            </span>
            @if (personalidadeSelecionada()?.descricao; as descricao) {
              <span class="mt-1 block max-w-56 text-sm text-slate-400">{{ descricao }}</span>
            }
          </dd>
        </div>
      </dl>

      <p class="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-violet-100/80">
        Tudo certo? Ao criar, suas escolhas serão usadas para preparar a JOI para você.
      </p>
    </div>

    <fieldset class="mt-5 space-y-3">
      <legend class="mb-3 text-sm font-medium text-white">Como deseja continuar?</legend>
      <button
        type="button"
        class="w-full border px-4 py-3 text-left transition disabled:cursor-not-allowed disabled:opacity-70"
        [class]="config.modoConexao() === 'simulada' ? 'border-neon bg-neon/10' : 'border-white/15 bg-void/30 hover:border-neon/50'"
        [attr.aria-pressed]="config.modoConexao() === 'simulada'"
        [disabled]="config.estadoCriacao() === 'enviando' || config.estadoCriacao() === 'sucesso'"
        (click)="config.modoConexao.set('simulada')"
      >
        <span class="block text-sm font-medium text-white">Simular conexão</span>
        <span class="mt-1 block text-xs text-slate-400">
          Demonstra o fluxo sem enviar uma solicitação ao servidor.
        </span>
      </button>
      <button
        type="button"
        class="w-full border px-4 py-3 text-left transition disabled:cursor-not-allowed disabled:opacity-70"
        [class]="config.modoConexao() === 'real' ? 'border-neon bg-neon/10' : 'border-white/15 bg-void/30 hover:border-neon/50'"
        [attr.aria-pressed]="config.modoConexao() === 'real'"
        [disabled]="config.estadoCriacao() === 'enviando' || config.estadoCriacao() === 'sucesso'"
        (click)="config.modoConexao.set('real')"
      >
        <span class="block text-sm font-medium text-white">Tentar conexão real</span>
        <span class="mt-1 block text-xs text-slate-400">
          Envia os dados para o backend configurado.
        </span>
      </button>
    </fieldset>

    @switch (config.estadoCriacao()) {
      @case ('enviando') {
        <p class="mt-4 flex items-center gap-2 text-sm text-slate-300" role="status">
          <span class="h-2 w-2 animate-pulse rounded-full bg-neon"></span>
          {{ config.modoConexao() === 'simulada' ? 'Simulando a criação da JOI...' : 'Conectando ao servidor...' }}
        </p>
      }
      @case ('sucesso') {
        <p class="mt-4 text-sm text-emerald-300" role="status">
          {{
            config.modoConexao() === 'simulada'
              ? 'Simulação concluída! A configuração visual está pronta.'
              : 'Sua JOI foi criada. Está tudo pronto!'
          }}
        </p>
        <a
          routerLink="/home"
          class="mt-4 inline-flex items-center gap-2 border border-neon/50 bg-neon/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-neon/20"
        >
          Ir para Home
          <span aria-hidden="true">→</span>
        </a>
      }
      @case ('erro') {
        <p class="mt-4 text-sm text-rose-300" role="alert">
          Não foi possível criar sua JOI agora. Verifique sua conexão e tente novamente.
        </p>
      }
    }
  `,
})
export class EtapaResumoComponent {
  readonly config = inject(AssistenteConfigService);
  readonly idiomaSelecionado = computed(() =>
    OPCOES_IDIOMA.find((opcao) => opcao.valor === this.config.idioma()),
  );
  readonly personalidadeSelecionada = computed(() =>
    OPCOES_PERSONALIDADE.find((opcao) => opcao.valor === this.config.personalidade()),
  );
}
