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

export const COMANDOS_DISPOSITIVO_IR = {
  'ar-condicionado': [
    { id: 'turn_on', rotulo: 'Ligar' },
    { id: 'turn_off', rotulo: 'Desligar' },
    { id: 'temperature_up', rotulo: 'Aumentar temperatura' },
    { id: 'temperature_down', rotulo: 'Diminuir temperatura' },
  ],
  televisao: [
    { id: 'turn_on', rotulo: 'Ligar' },
    { id: 'turn_off', rotulo: 'Desligar' },
    { id: 'volume_up', rotulo: 'Aumentar volume' },
    { id: 'volume_down', rotulo: 'Diminuir volume' },
  ],
  ventilador: [
    { id: 'turn_on', rotulo: 'Ligar' },
    { id: 'turn_off', rotulo: 'Desligar' },
    { id: 'fan_speed_up', rotulo: 'Aumentar velocidade' },
    { id: 'fan_speed_down', rotulo: 'Diminuir velocidade' },
  ],
} as const;

export type AcaoDispositivoIr =
  (typeof COMANDOS_DISPOSITIVO_IR)[keyof typeof COMANDOS_DISPOSITIVO_IR][number]['id'];

export type ComandoDispositivoIr = {
  id: AcaoDispositivoIr;
  rotulo: string;
};

export const STATUS_APRENDIZADO_IR = [
  'PENDING',
  'LISTENING',
  'COMPLETED',
  'FAILED',
  'CANCELLED',
  'EXPIRED',
] as const;

export type StatusAprendizadoIr = (typeof STATUS_APRENDIZADO_IR)[number];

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

export interface AprendizadoIrCriarDto {
  action: AcaoDispositivoIr;
}

export interface AprendizadoIrRespostaDto {
  sessionId: string;
  deviceId: number;
  action: AcaoDispositivoIr;
  status: StatusAprendizadoIr;
  signalId: number | null;
  message: string;
}

export interface EstadoAprendizadoIr {
  sessionId: string | null;
  deviceId: number;
  action: AcaoDispositivoIr;
  status: StatusAprendizadoIr | null;
  signalId: number | null;
  message: string;
  isPolling: boolean;
  error: string | null;
}

export interface DispositivoIr {
  id: number;
  joiId: number;
  tipo: TipoDispositivoIr;
  nome: string;
  comandosCadastrados: AcaoDispositivoIr[];
}
