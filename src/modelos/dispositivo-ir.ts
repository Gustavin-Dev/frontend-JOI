export const COMANDOS_AR_CONDICIONADO = [
  { id: 'power', rotulo: 'Ligar / desligar' },
  { id: 'temperatura-mais', rotulo: 'Aumentar temperatura' },
  { id: 'temperatura-menos', rotulo: 'Diminuir temperatura' },
  { id: 'modo', rotulo: 'Alterar modo' },
  { id: 'ventilador', rotulo: 'Velocidade do ventilador' },
] as const;

export type ComandoArCondicionadoId = (typeof COMANDOS_AR_CONDICIONADO)[number]['id'];

export const TIPOS_DISPOSITIVO_IR = [
  {
    tipo: 'ar-condicionado',
    deviceType: 'AC',
    rotulo: 'Ar-condicionado',
    descricao: 'Controle temperatura, modo e ventilação',
    exemplo: 'Ar do quarto',
  },
  {
    tipo: 'televisao',
    deviceType: 'TV',
    rotulo: 'Televisão',
    descricao: 'Ligue, desligue e controle sua televisão',
    exemplo: 'TV da sala',
  },
  {
    tipo: 'ventilador',
    deviceType: 'VT',
    rotulo: 'Ventilador',
    descricao: 'Ligue, desligue e controle seu ventilador',
    exemplo: 'Ventilador do quarto',
  },
] as const;

export type TipoDispositivoIr = (typeof TIPOS_DISPOSITIVO_IR)[number]['tipo'];
export type DeviceTypeIr = (typeof TIPOS_DISPOSITIVO_IR)[number]['deviceType'];

export interface DispositivoIrCriarDto {
  name: string;
  deviceType: DeviceTypeIr;
  connectionType: 'IR';
  mqttTopic: null;
}

export interface DispositivoIrRespostaDto extends DispositivoIrCriarDto {
  id: number;
  joiId: number;
}

export interface DispositivoIr {
  id: number;
  joiId: number;
  tipo: TipoDispositivoIr;
  nome: string;
  comandosCadastrados: ComandoArCondicionadoId[];
}
