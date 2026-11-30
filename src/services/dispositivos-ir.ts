import { Injectable, inject, signal } from '@angular/core';
import { Observable, map } from 'rxjs';
import {
  ComandoArCondicionadoId,
  DispositivoIrCriarDto,
  DispositivoIr,
  DispositivoIrRespostaDto,
  TipoDispositivoIr,
  TIPOS_DISPOSITIVO_IR,
} from '../modelos/dispositivo-ir';
import { JoiApiService } from './joi-api';

@Injectable({ providedIn: 'root' })
export class DispositivosIrService {
  private readonly api = inject(JoiApiService);
  readonly dispositivos = signal<DispositivoIr[]>([]);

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

  cadastrarComando(dispositivoId: number, comando: ComandoArCondicionadoId): void {
    // TODO backend: enviar o comando IR capturado para a rota de associação definida pelo backend.
    this.dispositivos.update((atuais) =>
      atuais.map((dispositivo) => {
        if (
          dispositivo.id !== dispositivoId ||
          dispositivo.comandosCadastrados.includes(comando)
        ) {
          return dispositivo;
        }

        return {
          ...dispositivo,
          comandosCadastrados: [...dispositivo.comandosCadastrados, comando],
        };
      }),
    );
  }

  private converterResposta(
    resposta: DispositivoIrRespostaDto,
    comandosCadastrados: ComandoArCondicionadoId[],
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
}
