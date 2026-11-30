import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, tap } from 'rxjs';
import { vi } from 'vitest';
import {
  COMANDOS_AR_CONDICIONADO,
  DispositivoIrCriarDto,
  DispositivoIrRespostaDto,
} from '../modelos/dispositivo-ir';
import { JoiApiService } from './joi-api';
import { DispositivosIrService } from './dispositivos-ir';

describe('DispositivosIrService', () => {
  let service: DispositivosIrService;
  let api: Pick<JoiApiService, 'criarDispositivoIr' | 'listarDispositivosIr'>;
  let respostas: DispositivoIrRespostaDto[];

  beforeEach(() => {
    respostas = [];
    api = {
      criarDispositivoIr: (dados: DispositivoIrCriarDto) =>
        of<DispositivoIrRespostaDto>({ ...dados, id: 21, joiId: 1 }).pipe(
          tap((resposta) => respostas.push(resposta)),
        ),
      listarDispositivosIr: () => of(respostas),
    };
    vi.spyOn(api, 'criarDispositivoIr');
    vi.spyOn(api, 'listarDispositivosIr');
    TestBed.configureTestingModule({
      providers: [
        DispositivosIrService,
        { provide: JoiApiService, useValue: api },
      ],
    });
    service = TestBed.inject(DispositivosIrService);
  });

  afterEach(() => TestBed.resetTestingModule());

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

  it('registers each simulated command only once', async () => {
    await firstValueFrom(
      service.cadastrarDispositivo('Ar da sala', 'ar-condicionado'),
    );
    const [device] = await firstValueFrom(service.listarDispositivos());
    const command = COMANDOS_AR_CONDICIONADO[0].id;

    service.cadastrarComando(device.id, command);
    service.cadastrarComando(device.id, command);

    expect(service.dispositivos()[0].comandosCadastrados).toEqual([command]);
  });
});
