import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { timer } from 'rxjs';
import { JoiCriarDto } from '../modelos/joi';
import { NOME_PADRAO_JOI, URL_API } from '../config/ambiente';
import { OPCOES_IDIOMA } from '../dados/opcoes-idioma';
import { OPCOES_PERSONALIDADE } from '../dados/opcoes-personalidade';
import { JoiApiService } from './joi-api';

/**
 * Estado do wizard: etapa atual, escolhas feitas e resultado da criação da JOI.
 * Compartilhado por todos os componentes de etapa (equivale ao useState/hook do React).
 */
@Injectable({ providedIn: 'root' })
export class AssistenteConfigService {
  private api = inject(JoiApiService);

  /** 0 = idioma, 1 = personalidade, 2 = resumo/criar */
  readonly ULTIMA_ETAPA = 2;
  readonly etapaAtual = signal(0);
  readonly idioma = signal(OPCOES_IDIOMA[0].valor);
  readonly personalidade = signal(OPCOES_PERSONALIDADE[0].valor);
  readonly modoConexao = signal<'real' | 'simulada'>('simulada');

  /** Andamento do envio ao backend (mostrado na etapa de resumo). */
  readonly estadoCriacao = signal<'ocioso' | 'enviando' | 'sucesso' | 'erro'>('ocioso');

  /** JSON enviado ao backend, sempre calculado a partir das escolhas atuais. */
  readonly payload = computed<JoiCriarDto>(() => ({
    name: NOME_PADRAO_JOI,
    language: this.idioma(),
    personality: this.personalidade(),
  }));

  avancar() {
    this.etapaAtual.update((e) => Math.min(e + 1, this.ULTIMA_ETAPA));
  }
  voltar() {
    this.etapaAtual.update((e) => Math.max(e - 1, 0));
  }

  /** Envia o payload ao backend (POST /api/v1/JOI) e atualiza `estadoCriacao`. */
  criarJoi() {
    if (this.estadoCriacao() === 'enviando') return;
    this.estadoCriacao.set('enviando');

    if (this.modoConexao() === 'simulada') {
      timer(800).subscribe(() => this.estadoCriacao.set('sucesso'));
      return;
    }

    // Chamada real do backend: POST /api/v1/JOI (implementada em JoiApiService).
    this.api.criarJoi(this.payload()).subscribe({
      next: () => this.estadoCriacao.set('sucesso'),
      error: (erro: unknown) => {
        console.error('Falha ao criar a JOI no backend.', {
          endpoint: `${URL_API}/api/v1/JOI`,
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
        this.estadoCriacao.set('erro');
      },
    });
  }
}
