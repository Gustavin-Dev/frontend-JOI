export const COMANDOS_AR_CONDICIONADO = [
  { id: 'power', rotulo: 'Ligar / desligar' },
  { id: 'temperatura-mais', rotulo: 'Aumentar temperatura' },
  { id: 'temperatura-menos', rotulo: 'Diminuir temperatura' },
  { id: 'modo', rotulo: 'Alterar modo' },
  { id: 'ventilador', rotulo: 'Velocidade do ventilador' },
] as const;

export type ComandoArCondicionadoId = (typeof COMANDOS_AR_CONDICIONADO)[number]['id'];

export interface DispositivoIr {
  id: string;
  tipo: 'ar-condicionado';
  nome: string;
  comandosCadastrados: ComandoArCondicionadoId[];
}
