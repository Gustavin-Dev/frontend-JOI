import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';
import { vi } from 'vitest';
import { JoiApiService } from './joi-api';
import { AssistenteConfigService } from './assistente-config';
import { URL_API } from '../config/ambiente';

describe('AssistenteConfigService', () => {
  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });

  it('simulates JOI creation without calling the backend', async () => {
    vi.useFakeTimers();
    const api = { criarJoi: vi.fn() };
    TestBed.configureTestingModule({
      providers: [{ provide: JoiApiService, useValue: api }],
    });
    const service = TestBed.inject(AssistenteConfigService);

    service.criarJoi();
    expect(service.estadoCriacao()).toBe('enviando');

    await vi.advanceTimersByTimeAsync(800);

    expect(service.estadoCriacao()).toBe('sucesso');
    expect(api.criarJoi).not.toHaveBeenCalled();
  });

  it('logs backend error details and marks JOI creation as failed', () => {
    const erro = new HttpErrorResponse({
      status: 0,
      statusText: 'Unknown Error',
      url: `${URL_API}/api/v1/JOI`,
    });
    const api = { criarJoi: vi.fn(() => throwError(() => erro)) };
    const logErro = vi.spyOn(console, 'error').mockImplementation(() => {});
    TestBed.configureTestingModule({
      providers: [{ provide: JoiApiService, useValue: api }],
    });
    const service = TestBed.inject(AssistenteConfigService);
    service.modoConexao.set('real');

    service.criarJoi();

    expect(service.estadoCriacao()).toBe('erro');
    expect(logErro).toHaveBeenCalledWith('Falha ao criar a JOI no backend.', {
      endpoint: `${URL_API}/api/v1/JOI`,
      status: 0,
      statusText: 'Unknown Error',
      message: erro.message,
      resposta: erro.error,
    });
    logErro.mockRestore();
  });
});
