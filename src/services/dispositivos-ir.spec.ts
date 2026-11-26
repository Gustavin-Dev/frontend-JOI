import { COMANDOS_AR_CONDICIONADO } from '../modelos/dispositivo-ir';
import { DispositivosIrService } from './dispositivos-ir';

describe('DispositivosIrService', () => {
  it('adds a named air conditioner with no commands registered', () => {
    const service = new DispositivosIrService();

    const device = service.cadastrarDispositivo('Ar do quarto');

    expect(device.nome).toBe('Ar do quarto');
    expect(device.tipo).toBe('ar-condicionado');
    expect(device.comandosCadastrados).toEqual([]);
    expect(service.dispositivos()).toEqual([device]);
  });

  it('registers each simulated command only once', () => {
    const service = new DispositivosIrService();
    const device = service.cadastrarDispositivo('Ar da sala');
    const command = COMANDOS_AR_CONDICIONADO[0].id;

    service.cadastrarComando(device.id, command);
    service.cadastrarComando(device.id, command);

    expect(service.dispositivos()[0].comandosCadastrados).toEqual([command]);
  });
});
