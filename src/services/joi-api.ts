import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { URL_API } from '../config/ambiente';
import {
  AprendizadoIrCriarDto,
  AprendizadoIrRespostaDto,
  DispositivoIrCriarDto,
  DispositivoIrRespostaDto,
} from '../modelos/dispositivo-ir';
import { JoiCriarDto, JoiRespostaDto } from '../modelos/joi';

/** Único lugar que fala com o backend (equivale à pasta api/joiApi do React). */
@Injectable({ providedIn: 'root' })
export class JoiApiService {
  private http = inject(HttpClient);

  /** POST /api/v1/JOI: cria a JOI com nome, idioma e personalidade. */
  criarJoi(dados: JoiCriarDto): Observable<JoiRespostaDto> {
    return this.http.post<JoiRespostaDto>(`${URL_API}/api/v1/JOI`, dados);
  }

  /** POST /api/v1/devices/1: cadastra um dispositivo IR para a JOI 1. */
  criarDispositivoIr(dados: DispositivoIrCriarDto): Observable<DispositivoIrRespostaDto> {
    return this.http.post<DispositivoIrRespostaDto>(`${URL_API}/api/v1/devices/1`, dados);
  }

  /** GET /api/v1/devices/1: lista os dispositivos IR cadastrados para a JOI 1. */
  listarDispositivosIr(): Observable<DispositivoIrRespostaDto[]> {
    return this.http.get<DispositivoIrRespostaDto[]>(`${URL_API}/api/v1/devices/1`);
  }

  iniciarAprendizadoIr(
    dispositivoId: number,
    dados: AprendizadoIrCriarDto,
  ): Observable<AprendizadoIrRespostaDto> {
    return this.http.post<AprendizadoIrRespostaDto>(
      `${URL_API}/api/v1/devices/${dispositivoId}/ir-learning`,
      dados,
    );
  }

  consultarAprendizadoIr(sessionId: string): Observable<AprendizadoIrRespostaDto> {
    return this.http.get<AprendizadoIrRespostaDto>(
      `${URL_API}/api/v1/ir-learning/${sessionId}`,
    );
  }
}
