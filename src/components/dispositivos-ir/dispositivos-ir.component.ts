import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  AcaoDispositivoIr,
  COMANDOS_DISPOSITIVO_IR,
  ComandoDispositivoIr,
  EstadoAprendizadoIr,
  StatusAprendizadoIr,
  TipoDispositivoIr,
  TIPOS_DISPOSITIVO_IR,
} from '../../modelos/dispositivo-ir';
import { URL_API } from '../../config/ambiente';
import { DispositivosIrService } from '../../services/dispositivos-ir';

@Component({
  selector: 'app-dispositivos-ir',
  imports: [RouterLink],
  template: `
    <main class="relative min-h-screen overflow-hidden px-5 py-8 text-white sm:px-8 sm:py-12">
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(167,139,250,.18),transparent_52%)]"></div>
      <div class="relative mx-auto max-w-5xl">
        <a
          routerLink="/home"
          class="inline-flex items-center gap-2 text-sm text-violet-200 transition hover:text-white"
        >
          <span aria-hidden="true">←</span>
          Voltar para Home
        </a>

        <header class="mt-8 max-w-2xl">
          <p class="font-mono text-xs uppercase tracking-[.25em] text-cyan-300">Casa conectada</p>
          <h1 class="mt-3 font-display text-4xl font-semibold sm:text-5xl">
            Dispositivos <span class="text-neon">IR</span>
          </h1>
          <p class="mt-4 text-base leading-relaxed text-slate-300">
            Cadastre seus aparelhos e prepare os comandos para a JOI controlar cada um deles.
          </p>
        </header>

        @if (erroCarregamento()) {
          <p class="mt-8 border border-rose-300/25 bg-rose-300/5 p-4 text-sm text-rose-200" role="alert">
            {{ erroCarregamento() }}
            <button type="button" class="ml-2 underline hover:text-white" (click)="atualizarDispositivos()">
              Tentar novamente
            </button>
          </p>
        }

        @if (dispositivos().length > 0) {
          <section class="mt-10" aria-labelledby="dispositivos-cadastrados">
            <h2 id="dispositivos-cadastrados" class="mb-4 font-display text-2xl font-medium">
              Seus dispositivos
            </h2>
            <div class="grid gap-4 sm:grid-cols-2">
              @for (dispositivo of dispositivos(); track dispositivo.id) {
                <article class="border border-neon/30 bg-void/70 p-5 shadow-[0_0_24px_rgba(167,139,250,.12)] backdrop-blur-sm">
                  <div class="flex items-start gap-4">
                    <span class="flex h-14 w-14 shrink-0 items-center justify-center border border-cyan-300/30 bg-cyan-300/5 text-cyan-200" aria-hidden="true">
                      <svg viewBox="0 0 48 48" class="h-9 w-9" fill="none" stroke="currentColor" stroke-width="1.5">
                        <rect x="11" y="6" width="26" height="36" rx="3" />
                        <path d="M16 12h16M16 17h16M18 34h12M20 38h8" />
                        <circle cx="24" cy="25" r="3" />
                      </svg>
                    </span>
                    <div class="min-w-0 flex-1">
                      <p class="font-display text-xl font-semibold">{{ dispositivo.nome }}</p>
                      <p class="mt-1 text-sm text-slate-400">{{ rotuloTipo(dispositivo.tipo) }}</p>
                      <p class="mt-2 text-xs text-slate-500">ID do dispositivo: {{ dispositivo.id }}</p>
                      <p class="mt-3 text-xs text-cyan-200">
                        {{ dispositivo.comandosCadastrados.length }} de {{ comandosPara(dispositivo.tipo).length }} comandos aprendidos
                      </p>
                    </div>
                  </div>
                  <div class="mt-5 h-1.5 overflow-hidden bg-white/10">
                    <div
                      class="h-full bg-gradient-to-r from-cyan-300 to-neon transition-all"
                      [style.width.%]="dispositivo.comandosCadastrados.length / comandosPara(dispositivo.tipo).length * 100"
                    ></div>
                  </div>
                  <button
                    type="button"
                    class="mt-5 w-full border border-neon/50 bg-neon/10 px-4 py-3 text-sm font-medium transition hover:bg-neon/20"
                    (click)="abrirCadastroComandos(dispositivo.id)"
                  >
                    {{ dispositivo.comandosCadastrados.length === comandosPara(dispositivo.tipo).length ? 'Revisar códigos IR' : 'Cadastrar códigos IR' }}
                  </button>
                </article>
              }
            </div>
          </section>
        } @else if (carregandoDispositivos()) {
          <p class="mt-10 border border-neon/20 bg-void/55 p-5 text-sm text-violet-100/80" role="status">
            Carregando dispositivos cadastrados…
          </p>
        } @else if (!erroCarregamento()) {
          <div class="mt-10 border border-neon/20 bg-void/55 p-5 text-sm text-violet-100/80 backdrop-blur-sm sm:p-6">
            Você ainda não cadastrou nenhum aparelho. Escolha um tipo para começar.
          </div>
        }

        <section class="mt-10" aria-labelledby="catalogo-dispositivos">
          <div class="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="catalogo-dispositivos" class="font-display text-2xl font-medium">
                Escolha um dispositivo
              </h2>
              <p class="mt-1 text-sm text-slate-400">Selecione o tipo e dê um nome ao aparelho.</p>
            </div>
            <span class="border border-cyan-300/25 px-3 py-1 text-xs text-cyan-200">3 disponíveis</span>
          </div>

          <div class="grid gap-4 sm:grid-cols-3">
            @for (tipo of tiposDispositivo; track tipo.tipo) {
              <button
                type="button"
                class="group border border-neon/35 bg-void/65 p-5 text-left transition hover:border-neon hover:bg-neon/[.10] hover:shadow-[0_0_28px_rgba(167,139,250,.18)] backdrop-blur-sm"
                (click)="abrirCadastroDispositivo(tipo.tipo)"
              >
                <span class="flex h-40 items-center justify-center border border-white/5 bg-gradient-to-br from-cyan-400/[.08] to-fuchsia-400/[.08] text-cyan-200 transition group-hover:text-white" aria-hidden="true">
                  @switch (tipo.tipo) {
                    @case ('ar-condicionado') {
                      <svg viewBox="0 0 180 120" class="h-32 w-44" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M27 39h126v47H27z" rx="5" />
                        <path d="M35 48h110v7H35zM45 68h90M45 76h45" opacity=".65" />
                        <circle cx="136" cy="72" r="4" fill="currentColor" stroke="none" />
                        <path d="M50 95h80M59 101h62" stroke="#a78bfa" opacity=".7" />
                        <path d="M68 28c10-8 34-8 44 0M78 20c6-4 18-4 24 0" stroke="#00ffff" opacity=".55" />
                      </svg>
                    }
                    @case ('televisao') {
                      <svg viewBox="0 0 180 120" class="h-32 w-44" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M28 27h124v67H28z" />
                        <path d="M38 37h104v47H38z" stroke="#00ffff" opacity=".7" />
                        <path d="m67 106 9-12m37 12-9-12M63 106h54" stroke="#a78bfa" />
                        <circle cx="146" cy="89" r="2" fill="currentColor" stroke="none" />
                      </svg>
                    }
                    @case ('ventilador') {
                      <svg viewBox="0 0 180 120" class="h-32 w-44" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="90" cy="43" r="35" />
                        <circle cx="90" cy="43" r="5" fill="currentColor" />
                        <path d="M90 38c-2-22 8-24 15-17 8 8-5 17-11 20m-8 3c-20 10-28 2-23-8 5-10 18-3 25 3m6 5c20 10 18 21 7 22-11 1-12-14-11-22M90 78v23m-17 7h34l-7-7H80z" />
                        <path d="M90 101v7" stroke="#a78bfa" />
                      </svg>
                    }
                  }
                </span>
                <span class="mt-5 flex items-center justify-between gap-3">
                  <span>
                    <span class="block font-display text-xl font-semibold">{{ tipo.rotulo }}</span>
                    <span class="mt-1 block text-sm text-slate-400">{{ tipo.descricao }}</span>
                  </span>
                  <span class="text-2xl text-neon transition group-hover:translate-x-1" aria-hidden="true">+</span>
                </span>
              </button>
            }
          </div>
        </section>

        <p class="mt-8 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
          <span class="text-neon" aria-hidden="true">ⓘ</span>
          Os códigos são aprendidos pelo receptor IR e confirmados pelo status da sessão.
        </p>
      </div>

      @if (dialogoNomeAberto()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm" (click)="fecharDialogoNome()">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-cadastro-dispositivo"
            class="w-full max-w-md border border-neon/40 bg-void/95 p-6 shadow-[0_0_48px_rgba(167,139,250,.28)] backdrop-blur-md"
            (click)="$event.stopPropagation()"
          >
            <p class="font-mono text-xs uppercase tracking-[.2em] text-cyan-300">Novo dispositivo</p>
            <h2 id="titulo-cadastro-dispositivo" class="mt-2 font-display text-2xl font-semibold">
              Como vamos chamar seu {{ tipoNovoInfo()?.rotulo?.toLowerCase() }}?
            </h2>
            <p class="mt-2 text-sm text-slate-400">
              Escolha um nome fácil de reconhecer, como “{{ tipoNovoInfo()?.exemplo }}”.
            </p>
            <label for="nome-dispositivo" class="mt-5 block text-sm text-slate-300">Nome do dispositivo</label>
            <input
              id="nome-dispositivo"
              type="text"
              maxlength="40"
              autocomplete="off"
              [placeholder]="'Ex.: ' + tipoNovoInfo()?.exemplo"
              class="mt-2 w-full border border-neon/25 bg-void/80 px-4 py-3 text-white outline-none transition placeholder:text-violet-100/35 focus:border-neon"
              [value]="nomeNovo()"
              (input)="atualizarNome($event)"
              (keydown.enter)="cadastrarDispositivo()"
            />
            @if (erroCadastro()) {
              <p class="mt-3 text-sm text-rose-300" role="alert">{{ erroCadastro() }}</p>
            }
            <div class="mt-6 flex justify-end gap-3">
              <button type="button" class="px-4 py-2 text-sm text-slate-300 hover:text-white disabled:opacity-40" [disabled]="cadastroEmAndamento()" (click)="fecharDialogoNome()">
                Cancelar
              </button>
              <button
                type="button"
                class="border border-neon/60 bg-neon/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-neon/25 disabled:cursor-not-allowed disabled:opacity-40"
                [disabled]="!nomeNovo().trim() || cadastroEmAndamento()"
                (click)="cadastrarDispositivo()"
              >
                {{ cadastroEmAndamento() ? 'Cadastrando…' : 'Cadastrar' }}
              </button>
            </div>
          </section>
        </div>
      }

      @if (dispositivoSelecionado(); as dispositivo) {
        @if (dialogoComandosAberto()) {
          <div class="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm" (click)="fecharDialogoComandos()">
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="titulo-codigos-ir"
              class="max-h-[90vh] w-full max-w-lg overflow-y-auto border border-neon/40 bg-void/95 p-6 shadow-[0_0_48px_rgba(167,139,250,.28)] backdrop-blur-md"
              (click)="$event.stopPropagation()"
            >
              <p class="font-mono text-xs uppercase tracking-[.2em] text-cyan-300">Configuração IR</p>
              <h2 id="titulo-codigos-ir" class="mt-2 font-display text-2xl font-semibold">
                Códigos de {{ dispositivo.nome }}
              </h2>
              <p class="mt-2 text-sm leading-relaxed text-slate-400">
                Selecione uma ação e aponte o controle para o receptor IR. O status será atualizado enquanto o aprendizado estiver em andamento.
              </p>

              <div class="mt-5 space-y-3">
                @for (comando of comandosPara(dispositivo.tipo); track comando.id) {
                  <div class="flex items-center justify-between gap-3 border border-neon/15 bg-neon/[.05] p-3">
                    <div>
                      <p class="text-sm font-medium text-white">{{ comando.rotulo }}</p>
                      @if (dispositivo.comandosCadastrados.includes(comando.id)) {
                        <p class="mt-1 text-xs text-emerald-300">Código IR aprendido</p>
                      } @else if (estadoComando(dispositivo.id, comando.id); as estado) {
                        <p class="mt-1 text-xs" [class]="estado.status === 'COMPLETED' ? 'text-emerald-300' : estado.status === 'FAILED' || estado.status === 'CANCELLED' || estado.status === 'EXPIRED' || estado.error ? 'text-rose-300' : 'text-cyan-200'" role="status">
                          {{ rotuloStatus(estado.status) }}
                        </p>
                        @if (estado.message) {
                          <p class="mt-1 text-xs text-slate-400">{{ estado.message }}</p>
                        }
                        @if (estado.error) {
                          <p class="mt-1 text-xs text-rose-300" role="alert">{{ estado.error }}</p>
                        }
                      } @else {
                        <p class="mt-1 text-xs text-slate-500">Aguardando aprendizado</p>
                      }
                    </div>
                    <button
                      type="button"
                      class="shrink-0 border px-3 py-2 text-xs transition"
                      [class]="dispositivo.comandosCadastrados.includes(comando.id) ? 'border-emerald-400/30 text-emerald-200' : 'border-neon/40 bg-neon/10 text-white hover:bg-neon/20'"
                      [disabled]="dispositivo.comandosCadastrados.includes(comando.id) || aprendizadoEmAndamento(dispositivo.id)"
                      (click)="iniciarAprendizado(dispositivo.id, comando.id)"
                    >
                      {{ rotuloBotaoAprendizado(dispositivo.id, comando.id) }}
                    </button>
                  </div>
                }
              </div>

              @if (dispositivo.comandosCadastrados.length === comandosPara(dispositivo.tipo).length) {
                <p class="mt-5 border border-emerald-400/20 bg-emerald-400/5 p-3 text-sm text-emerald-200" role="status">
                  Todos os códigos IR foram aprendidos. Seu dispositivo está pronto para a próxima etapa!
                </p>
              }

              <div class="mt-6 flex justify-end">
                <button type="button" class="border border-white/20 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/5" (click)="fecharDialogoComandos()">
                  Fechar
                </button>
              </div>
            </section>
          </div>
        }
      }
    </main>
  `,
})
export class DispositivosIrComponent implements OnInit {
  private readonly service = inject(DispositivosIrService);

  readonly dispositivos = this.service.dispositivos;
  readonly aprendizados = this.service.aprendizados;
  readonly tiposDispositivo = TIPOS_DISPOSITIVO_IR;
  readonly dialogoNomeAberto = signal(false);
  readonly dialogoComandosAberto = signal(false);
  readonly cadastroEmAndamento = signal(false);
  readonly carregandoDispositivos = signal(false);
  readonly erroCadastro = signal<string | null>(null);
  readonly erroCarregamento = signal<string | null>(null);
  readonly nomeNovo = signal('');
  private readonly tipoNovo = signal<TipoDispositivoIr>('ar-condicionado');
  readonly tipoNovoInfo = computed(() =>
    this.tiposDispositivo.find((tipo) => tipo.tipo === this.tipoNovo()),
  );
  private readonly idDispositivoSelecionado = signal<number | null>(null);
  readonly dispositivoSelecionado = computed(() => {
    const id = this.idDispositivoSelecionado();
    return id !== null
      ? this.dispositivos().find((dispositivo) => dispositivo.id === id)
      : undefined;
  });

  ngOnInit(): void {
    this.atualizarDispositivos();
  }

  atualizarDispositivos(): void {
    this.carregandoDispositivos.set(true);
    this.erroCarregamento.set(null);
    this.service.listarDispositivos().subscribe({
      next: () => this.carregandoDispositivos.set(false),
      error: (erro: unknown) => {
        this.registrarFalhaApi('listar dispositivos IR', erro);
        this.erroCarregamento.set('Não foi possível carregar os dispositivos cadastrados.');
        this.carregandoDispositivos.set(false);
      },
    });
  }

  abrirCadastroDispositivo(tipo: TipoDispositivoIr): void {
    this.tipoNovo.set(tipo);
    this.nomeNovo.set('');
    this.erroCadastro.set(null);
    this.dialogoNomeAberto.set(true);
  }

  fecharDialogoNome(): void {
    if (this.cadastroEmAndamento()) return;
    this.dialogoNomeAberto.set(false);
  }

  atualizarNome(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.nomeNovo.set(event.target.value);
    }
  }

  cadastrarDispositivo(): void {
    const nome = this.nomeNovo().trim();
    if (!nome || this.cadastroEmAndamento()) return;

    this.cadastroEmAndamento.set(true);
    this.erroCadastro.set(null);
    this.service.cadastrarDispositivo(nome, this.tipoNovo()).subscribe({
      next: () => {
        this.cadastroEmAndamento.set(false);
        this.dialogoNomeAberto.set(false);
        this.atualizarDispositivos();
      },
      error: (erro: unknown) => {
        this.registrarFalhaApi('cadastrar dispositivo IR', erro);
        this.erroCadastro.set('Não foi possível cadastrar o dispositivo. Tente novamente.');
        this.cadastroEmAndamento.set(false);
      },
    });
  }

  rotuloTipo(tipo: TipoDispositivoIr): string {
    return this.tiposDispositivo.find((opcao) => opcao.tipo === tipo)?.rotulo ?? tipo;
  }

  abrirCadastroComandos(dispositivoId: number): void {
    this.idDispositivoSelecionado.set(dispositivoId);
    this.dialogoComandosAberto.set(true);
  }

  fecharDialogoComandos(): void {
    this.dialogoComandosAberto.set(false);
    this.idDispositivoSelecionado.set(null);
  }

  comandosPara(tipo: TipoDispositivoIr): readonly ComandoDispositivoIr[] {
    return COMANDOS_DISPOSITIVO_IR[tipo];
  }

  estadoComando(
    dispositivoId: number,
    action: AcaoDispositivoIr,
  ): EstadoAprendizadoIr | undefined {
    const estado = this.aprendizados()[dispositivoId];
    return estado?.action === action ? estado : undefined;
  }

  aprendizadoEmAndamento(dispositivoId: number): boolean {
    return this.aprendizados()[dispositivoId]?.isPolling ?? false;
  }

  rotuloBotaoAprendizado(dispositivoId: number, action: AcaoDispositivoIr): string {
    if (this.dispositivos().find((dispositivo) => dispositivo.id === dispositivoId)
      ?.comandosCadastrados.includes(action)) {
      return 'Concluído ✓';
    }

    if (this.aprendizadoEmAndamento(dispositivoId)) return 'Aguardando…';

    const estado = this.estadoComando(dispositivoId, action);
    if (
      estado?.error ||
      estado?.status === 'FAILED' ||
      estado?.status === 'CANCELLED' ||
      estado?.status === 'EXPIRED'
    ) {
      return 'Tentar novamente';
    }

    return 'Iniciar aprendizado';
  }

  rotuloStatus(status: StatusAprendizadoIr | null): string {
    switch (status) {
      case 'PENDING':
        return 'Solicitação pendente.';
      case 'LISTENING':
        return 'Aponte o controle para o receptor IR.';
      case 'COMPLETED':
        return 'Aprendizado concluído.';
      case 'FAILED':
        return 'O aprendizado falhou.';
      case 'CANCELLED':
        return 'O aprendizado foi cancelado.';
      case 'EXPIRED':
        return 'A sessão de aprendizado expirou.';
      default:
        return 'Solicitando aprendizado…';
    }
  }

  iniciarAprendizado(dispositivoId: number, action: AcaoDispositivoIr): void {
    this.service.iniciarAprendizado(dispositivoId, action).subscribe({
      error: (erro: unknown) => {
        const sessionId = this.aprendizados()[dispositivoId]?.sessionId;
        const endpoint = sessionId
          ? `${URL_API}/api/v1/ir-learning/${sessionId}`
          : `${URL_API}/api/v1/devices/${dispositivoId}/ir-learning`;
        this.registrarFalhaApi(
          'acompanhar o aprendizado IR',
          erro,
          endpoint,
        );
      },
    });
  }

  private registrarFalhaApi(
    operacao: string,
    erro: unknown,
    endpoint = `${URL_API}/api/v1/devices/1`,
  ): void {
    console.error(`Falha ao ${operacao} no backend.`, {
      endpoint,
      status: erro instanceof HttpErrorResponse ? erro.status : undefined,
      statusText: erro instanceof HttpErrorResponse ? erro.statusText : undefined,
      message:
        erro instanceof HttpErrorResponse
          ? erro.message
          : erro instanceof Error
            ? erro.message
            : String(erro),
      resposta: erro instanceof HttpErrorResponse ? erro.error : undefined,
    });
  }
}
