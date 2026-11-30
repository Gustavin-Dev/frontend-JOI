import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import {
  AprendizadoIrCriarDto,
  AprendizadoIrRespostaDto,
  DispositivoIrCriarDto,
  DispositivoIrRespostaDto,
} from '../modelos/dispositivo-ir';
import { URL_API } from '../config/ambiente';
import { JoiApiService } from './joi-api';

describe('JoiApiService', () => {
  let service: JoiApiService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), JoiApiService],
    });
    service = TestBed.inject(JoiApiService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('posts the IR device payload to the JOI 1 devices endpoint', () => {
    const dados: DispositivoIrCriarDto = {
      name: 'Televisão',
      deviceType: 'TV',
      connectionType: 'IR',
      mqttTopic: null,
    };
    const resposta: DispositivoIrRespostaDto = {
      id: 8,
      ...dados,
      joiId: 1,
    };

    service.criarDispositivoIr(dados).subscribe((resultado) => {
      expect(resultado).toEqual(resposta);
    });

    const requisicao = httpTesting.expectOne(`${URL_API}/api/v1/devices/1`);
    expect(requisicao.request.method).toBe('POST');
    expect(requisicao.request.body).toEqual(dados);
    requisicao.flush(resposta);
  });

  it('gets the registered devices from the JOI 1 devices endpoint', () => {
    const resposta: DispositivoIrRespostaDto[] = [
      {
        id: 4,
        name: 'Ar da sala',
        deviceType: 'AC',
        connectionType: 'IR',
        mqttTopic: null,
        joiId: 1,
      },
    ];

    service.listarDispositivosIr().subscribe((resultado) => {
      expect(resultado).toEqual(resposta);
    });

    const requisicao = httpTesting.expectOne(`${URL_API}/api/v1/devices/1`);
    expect(requisicao.request.method).toBe('GET');
    requisicao.flush(resposta);
  });

  it('posts the selected action to the device IR learning endpoint', () => {
    const dados: AprendizadoIrCriarDto = { action: 'turn_on' };
    const resposta: AprendizadoIrRespostaDto = {
      sessionId: 'session-123',
      deviceId: 8,
      action: 'turn_on',
      status: 'PENDING',
      signalId: null,
      message: 'Solicitação de aprendizado enviada ao ESP32.',
    };

    service.iniciarAprendizadoIr(8, dados).subscribe((resultado) => {
      expect(resultado).toEqual(resposta);
    });

    const requisicao = httpTesting.expectOne(
      `${URL_API}/api/v1/devices/8/ir-learning`,
    );
    expect(requisicao.request.method).toBe('POST');
    expect(requisicao.request.body).toEqual(dados);
    requisicao.flush(resposta);
  });

  it('polls the IR learning session by its session ID', () => {
    const resposta: AprendizadoIrRespostaDto = {
      sessionId: 'session-123',
      deviceId: 8,
      action: 'turn_on',
      status: 'LISTENING',
      signalId: null,
      message: 'Aguardando sinal IR.',
    };

    service.consultarAprendizadoIr('session-123').subscribe((resultado) => {
      expect(resultado).toEqual(resposta);
    });

    const requisicao = httpTesting.expectOne(
      `${URL_API}/api/v1/ir-learning/session-123`,
    );
    expect(requisicao.request.method).toBe('GET');
    requisicao.flush(resposta);
  });
});
