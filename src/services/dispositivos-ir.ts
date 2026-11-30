import { Injectable, inject, signal } from '@angular/core';
import {
  EMPTY,
  Observable,
  catchError,
  exhaustMap,
  finalize,
  map,
  of,
  switchMap,
  takeWhile,
  tap,
  throwError,
  timer,
} from 'rxjs';
import {
  AcaoDispositivoIr,
  AprendizadoIrRespostaDto,
  DispositivoIrCriarDto,
  DispositivoIr,
  DispositivoIrRespostaDto,
  EstadoAprendizadoIr,
  StatusAprendizadoIr,
  TipoDispositivoIr,
  TIPOS_DISPOSITIVO_IR,
} from '../modelos/dispositivo-ir';
import { JoiApiService } from './joi-api';

@Injectable({ providedIn: 'root' })
export class DispositivosIrService {
  private readonly api = inject(JoiApiService);
  readonly dispositivos = signal<DispositivoIr[]>([]);
  readonly aprendizados = signal<Record<number, EstadoAprendizadoIr>>({});

  listarDispositivos(): Observable<DispositivoIr[]> {
    return this.api.listarDispositivosIr().pipe(
      map((respostas) => {
        const comandosExistentes = new Map(
          this.dispositivos().map((dispositivo) => [
            dispositivo.id,
            dispositivo.comandosCadastrados,
          ]),
        );
        const dispositivos = respostas.map((resposta) =>
          this.converterResposta(resposta, comandosExistentes.get(resposta.id) ?? []),
        );
        this.dispositivos.set(dispositivos);
        return dispositivos;
      }),
    );
  }

  cadastrarDispositivo(
    nome: string,
    tipo: TipoDispositivoIr,
  ): Observable<DispositivoIrRespostaDto> {
    const tipoConfigurado = TIPOS_DISPOSITIVO_IR.find((opcao) => opcao.tipo === tipo);
    if (!tipoConfigurado) {
      throw new Error(`Tipo de dispositivo IR não suportado: ${tipo}`);
    }

    const dados: DispositivoIrCriarDto = {
      name: nome,
      deviceType: tipoConfigurado.deviceType,
      connectionType: 'IR',
      mqttTopic: null,
    };

    return this.api.criarDispositivoIr(dados);
  }

  iniciarAprendizado(
    dispositivoId: number,
    action: AcaoDispositivoIr,
  ): Observable<AprendizadoIrRespostaDto> {
    if (this.aprendizados()[dispositivoId]?.isPolling) {
      return EMPTY;
    }

    this.aprendizados.update((atuais) => ({
      ...atuais,
      [dispositivoId]: {
        sessionId: null,
        deviceId: dispositivoId,
        action,
        status: null,
        signalId: null,
        message: 'Solicitando aprendizado do comando IR…',
        isPolling: true,
        error: null,
      },
    }));

    return this.api
      .iniciarAprendizadoIr(dispositivoId, { action })
      .pipe(
        tap((resposta) => this.registrarRespostaAprendizado(resposta)),
        switchMap((respostaInicial) => {
          if (!this.statusEmAndamento(respostaInicial.status)) {
            return of(respostaInicial);
          }

          return timer(0, 2000).pipe(
            exhaustMap(() => this.api.consultarAprendizadoIr(respostaInicial.sessionId)),
            takeWhile((resposta) => this.statusEmAndamento(resposta.status), true),
            tap((resposta) => this.registrarRespostaAprendizado(resposta)),
          );
        }),
        catchError((erro: unknown) => {
          this.atualizarEstadoAprendizado(dispositivoId, {
            error: 'Não foi possível acompanhar o aprendizado. Tente novamente.',
          });
          return throwError(() => erro);
        }),
        finalize(() =>
          this.atualizarEstadoAprendizado(dispositivoId, { isPolling: false }),
        ),
      );
  }

  private registrarRespostaAprendizado(resposta: AprendizadoIrRespostaDto): void {
    this.atualizarEstadoAprendizado(resposta.deviceId, {
      sessionId: resposta.sessionId,
      action: resposta.action,
      status: resposta.status,
      signalId: resposta.signalId,
      message: resposta.message,
      error: null,
    });

    if (resposta.status === 'COMPLETED') {
      this.registrarComandoConcluido(resposta.deviceId, resposta.action);
    }
  }

  private atualizarEstadoAprendizado(
    dispositivoId: number,
    alteracoes: Partial<EstadoAprendizadoIr>,
  ): void {
    this.aprendizados.update((atuais) => {
      const estado = atuais[dispositivoId];
      if (!estado) return atuais;

      return {
        ...atuais,
        [dispositivoId]: { ...estado, ...alteracoes },
      };
    });
  }

  private statusEmAndamento(status: StatusAprendizadoIr): boolean {
    return status === 'PENDING' || status === 'LISTENING';
  }

  private converterResposta(
    resposta: DispositivoIrRespostaDto,
    comandosCadastrados: AcaoDispositivoIr[],
  ): DispositivoIr {
    const tipo = TIPOS_DISPOSITIVO_IR.find(
      (opcao) => opcao.deviceType === resposta.deviceType,
    );
    if (!tipo) {
      throw new Error(`Tipo de dispositivo IR recebido não suportado: ${resposta.deviceType}`);
    }

    return {
      id: resposta.id,
      joiId: resposta.joiId,
      tipo: tipo.tipo,
      nome: resposta.name,
      comandosCadastrados,
    };
  }

  private registrarComandoConcluido(dispositivoId: number, action: AcaoDispositivoIr): void {
    this.dispositivos.update((atuais) =>
      atuais.map((dispositivo) => {
        if (
          dispositivo.id !== dispositivoId ||
          dispositivo.comandosCadastrados.includes(action)
        ) {
          return dispositivo;
        }

        return {
          ...dispositivo,
          comandosCadastrados: [...dispositivo.comandosCadastrados, action],
        };
      }),
    );
  }

}
