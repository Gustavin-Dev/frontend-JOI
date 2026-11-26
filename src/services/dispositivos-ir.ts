import { Injectable, signal } from '@angular/core';
import {
  ComandoArCondicionadoId,
  DispositivoIr,
} from '../modelos/dispositivo-ir';

@Injectable({ providedIn: 'root' })
export class DispositivosIrService {
  readonly dispositivos = signal<DispositivoIr[]>([]);

  cadastrarDispositivo(nome: string): DispositivoIr {
    const dispositivo: DispositivoIr = {
      id: crypto.randomUUID(),
      tipo: 'ar-condicionado',
      nome,
      comandosCadastrados: [],
    };

    // TODO backend: substituir esta inclusão local pela chamada à rota de cadastro do dispositivo IR.
    this.dispositivos.update((atuais) => [...atuais, dispositivo]);
    return dispositivo;
  }

  cadastrarComando(dispositivoId: string, comando: ComandoArCondicionadoId): void {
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
}
