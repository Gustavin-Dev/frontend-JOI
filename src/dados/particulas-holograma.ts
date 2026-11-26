/** Partícula flutuante: posição no SVG (x, y), raio, atraso da animação (s) e cor opcional. */
export interface ParticulaHolograma {
  x: number;
  y: number;
  r: number;
  delay: number;
  cor?: string;
}

export const PARTICULAS_HOLOGRAMA: ParticulaHolograma[] = [
  { x: 40, y: 230, r: 1.8, delay: 0, cor: '#f472b6' },
  { x: 200, y: 200, r: 1.8, delay: 1.1, cor: '#a78bfa' },
  { x: 62, y: 120, r: 1.8, delay: 2.2, cor: '#00ffff' },
  { x: 188, y: 100, r: 1.8, delay: 3, cor: '#f472b6' },
  { x: 120, y: 250, r: 1.8, delay: 4, cor: '#f9a8d4' },
  { x: 150, y: 40, r: 1.8, delay: 1.8, cor: '#00ffff' },
];
