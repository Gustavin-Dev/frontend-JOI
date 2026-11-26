/** Endereço do backend Spring. Troque pelo IP do notebook do colega (mesma rede Wi-Fi). */
export const URL_API = 'http://172.20.10.4:8080';

/** Endpoint que deverá iniciar o fluxo OAuth do Spotify no backend da JOI. */
export const URL_API_SPOTIFY_CONNECT = `${URL_API}/api/spotify/connect`;

/** Nome enviado ao backend (por enquanto fixo; o usuário não escolhe o nome). */
export const NOME_PADRAO_JOI = 'Joi';
