import { Opcao } from '../modelos/joi';

/** Personalidades disponíveis. TODO: completar com a lista do React. */
export const OPCOES_PERSONALIDADE: Opcao[] = [
  { valor: 'JOI', rotulo: 'JOI', descricao: 'Voz suave, respostas curtas' },
  { valor: 'JARVIS', rotulo: 'JARVIS', descricao: 'Bem-humorada e informal' },
  { valor: 'CASUAL', rotulo: 'CASUAL', descricao: 'Objetiva e profissional' },
  { valor: 'PROFESSIONAL', rotulo: 'PROFESSIONAL', descricao: 'Formal e objetiva' },
  { valor: 'SARCASTIC', rotulo: 'Sarcástica', descricao: 'Criticamente humorosa' },
  { valor: 'GEEK', rotulo: 'Geek', descricao: 'Técnica e entusiasta' },
  { valor: 'MINIMALIST', rotulo: 'Minimalista', descricao: 'Concisa e direta' },
];
