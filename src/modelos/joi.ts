/** Corpo do POST /api/v1/JOI (no backend: JOICreateDto). */
export interface JoiCriarDto {
  name: string;
  language: string;
  personality: string;
}

/** Resposta do backend (JOIResponseDto). Completar com os campos reais. */
export interface JoiRespostaDto {
  id: string;
  [campo: string]: unknown;
}

/** Uma opção exibida num cartão de escolha (idioma ou personalidade). */
export interface Opcao {
  valor: string;      // o que é enviado ao backend
  rotulo: string;     // o que o usuário lê
  descricao?: string; // texto de apoio opcional
}
