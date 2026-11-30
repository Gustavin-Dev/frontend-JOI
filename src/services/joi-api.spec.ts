import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import {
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
});
