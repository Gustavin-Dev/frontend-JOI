import { TestBed } from '@angular/core/testing';
import { firstValueFrom, lastValueFrom, of, tap } from 'rxjs';
import { vi } from 'vitest';
import {
  AcaoDispositivoIr,
  AprendizadoIrRespostaDto,
  DispositivoIrCriarDto,
  DispositivoIrRespostaDto,
  StatusAprendizadoIr,
} from '../modelos/dispositivo-ir';
import { JoiApiService } from './joi-api';
import { DispositivosIrService } from './dispositivos-ir';

const respostaAprendizado = (
  deviceId: number,
  action: AcaoDispositivoIr,
  status: StatusAprendizadoIr,
  sessionId = 'session-123',
): AprendizadoIrRespostaDto => ({
  sessionId,
  deviceId,
  action,
  status,
  signalId: null,
  message: `Status ${status}`,
});

describe('DispositivosIrService', () => {
  let service: DispositivosIrService;
  let api: Pick<
    JoiApiService,
    | 'criarDispositivoIr'
    | 'listarDispositivosIr'
    | 'iniciarAprendizadoIr'
    | 'consultarAprendizadoIr'
  >;
  let respostas: DispositivoIrRespostaDto[];

  beforeEach(() => {
    respostas = [];
    api = {
      criarDispositivoIr: (dados: DispositivoIrCriarDto) =>
        of<DispositivoIrRespostaDto>({ ...dados, id: 21, joiId: 1 }).pipe(
          tap((resposta) => respostas.push(resposta)),
        ),
      listarDispositivosIr: () => of(respostas),
      iniciarAprendizadoIr: (deviceId, dados) =>
        of(respostaAprendizado(deviceId, dados.action, 'PENDING')),
      consultarAprendizadoIr: (sessionId) =>
        of(respostaAprendizado(21, 'turn_on', 'COMPLETED', sessionId)),
    };
    vi.spyOn(api, 'criarDispositivoIr');
    vi.spyOn(api, 'listarDispositivosIr');
    vi.spyOn(api, 'iniciarAprendizadoIr');
    vi.spyOn(api, 'consultarAprendizadoIr');
    TestBed.configureTestingModule({
      providers: [
        DispositivosIrService,
        { provide: JoiApiService, useValue: api },
      ],
    });
    service = TestBed.inject(DispositivosIrService);
  });

  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });

  it.each([
    ['ar-condicionado', 'AC', 'Ar do quarto'],
    ['televisao', 'TV', 'TV da sala'],
    ['ventilador', 'VT', 'Ventilador do quarto'],
  ] as const)(
    'sends %s with the backend device type %s and stores its response ID',
    async (tipo, deviceType, nome) => {
      const resposta = await firstValueFrom(service.cadastrarDispositivo(nome, tipo));

      expect(api.criarDispositivoIr).toHaveBeenCalledWith({
        name: nome,
        deviceType,
        connectionType: 'IR',
        mqttTopic: null,
      });
      expect(resposta.id).toBe(21);
      expect(resposta.joiId).toBe(1);

      const dispositivos = await firstValueFrom(service.listarDispositivos());
      expect(api.listarDispositivosIr).toHaveBeenCalledOnce();
      expect(dispositivos).toEqual([
        {
          id: 21,
          joiId: 1,
          tipo,
          nome,
          comandosCadastrados: [],
        },
      ]);
      expect(service.dispositivos()).toEqual(dispositivos);
    },
  );

  it('polls the session and registers the action only after COMPLETED', async () => {
    vi.useFakeTimers();
    await firstValueFrom(service.cadastrarDispositivo('Ar do quarto', 'ar-condicionado'));
    const [device] = await firstValueFrom(service.listarDispositivos());
    const statuses: StatusAprendizadoIr[] = ['PENDING', 'LISTENING', 'COMPLETED'];

    vi.spyOn(api, 'consultarAprendizadoIr').mockImplementation((sessionId) => {
      const status = statuses.shift() ?? 'COMPLETED';
      return of(respostaAprendizado(device.id, 'turn_on', status, sessionId));
    });

    const aprendizado = lastValueFrom(
      service.iniciarAprendizado(device.id, 'turn_on'),
    );
    await vi.advanceTimersByTimeAsync(4000);
    const resultado = await aprendizado;

    expect(api.iniciarAprendizadoIr).toHaveBeenCalledWith(device.id, {
      action: 'turn_on',
    });
    expect(api.consultarAprendizadoIr).toHaveBeenCalledTimes(3);
    expect(resultado.status).toBe('COMPLETED');
    expect(service.dispositivos()[0].comandosCadastrados).toEqual(['turn_on']);
    expect(service.aprendizados()[device.id]).toMatchObject({
      sessionId: 'session-123',
      status: 'COMPLETED',
      isPolling: false,
    });
  });

  it('does not register an action when the learning session fails', async () => {
    vi.useFakeTimers();
    await firstValueFrom(service.cadastrarDispositivo('Ar do quarto', 'ar-condicionado'));
    const [device] = await firstValueFrom(service.listarDispositivos());
    vi.spyOn(api, 'consultarAprendizadoIr').mockReturnValue(
      of(respostaAprendizado(device.id, 'turn_on', 'FAILED')),
    );

    const aprendizado = lastValueFrom(
      service.iniciarAprendizado(device.id, 'turn_on'),
    );
    await vi.advanceTimersByTimeAsync(0);
    const resultado = await aprendizado;

    expect(resultado.status).toBe('FAILED');
    expect(service.dispositivos()[0].comandosCadastrados).toEqual([]);
    expect(service.aprendizados()[device.id]).toMatchObject({
      sessionId: 'session-123',
      status: 'FAILED',
      isPolling: false,
    });
  });
});
