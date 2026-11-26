import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { URL_API } from '../config/ambiente';
import { JoiCriarDto, JoiRespostaDto } from '../modelos/joi';

/** Único lugar que fala com o backend (equivale à pasta api/joiApi do React). */
@Injectable({ providedIn: 'root' })
export class JoiApiService {
  private http = inject(HttpClient);

  /** POST /api/v1/JOI: cria a JOI com nome, idioma e personalidade. */
  criarJoi(dados: JoiCriarDto): Observable<JoiRespostaDto> {
    return this.http.post<JoiRespostaDto>(`${URL_API}/api/v1/JOI`, dados);
  }
}
