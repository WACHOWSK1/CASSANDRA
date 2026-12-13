import {
  BiomaKey,
  FuncaoNarrativa,
  NDKey,
  PapelCombate,
  Patamar,
  StatRow,
  TamanhoCriatura,
  TematicaKey,
  TipoCriatura,
  Attributes,
} from '../types/t20';

export const ND_LIST: NDKey[] = [
  '1/4',
  '1/2',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  'S',
  'S+',
];

export function ndToNumeric(nd: NDKey): number {
  if (nd === '1/4') return 0.25;
  if (nd === '1/2') return 0.5;
  if (nd === 'S' || nd === 'S+') return 20;
  return parseInt(nd, 10);
}

export function ndToIndex(nd: NDKey): number {
  return ND_LIST.indexOf(nd);
}

export function shiftND(nd: NDKey, delta: number): NDKey {
  const idx = ndToIndex(nd);
  const clamped = Math.max(0, Math.min(ND_LIST.length - 1, idx + delta));
  return ND_LIST[clamped];
}

export function getPatamar(nd: NDKey): Patamar {
  if (nd === 'S' || nd === 'S+') return 'L+';
  const n = ndToNumeric(nd);
  if (n <= 4) return 'Iniciante';
  if (n <= 10) return 'Veterano';
  if (n <= 16) return 'Campeão';
  return 'Lenda';
}

export function getPatamarTier(patamar: Patamar): number {
  switch (patamar) {
    case 'Iniciante':
      return 1;
    case 'Veterano':
      return 2;
    case 'Campeão':
      return 3;
    case 'Lenda':
      return 4;
    case 'L+':
      return 5;
  }
}

export function getTrainingBonus(nd: NDKey): number {
  const n = Math.max(1, Math.floor(ndToNumeric(nd)));
  if (n >= 15) return 6;
  if (n >= 7) return 4;
  return 2;
}

export function getHalfND(nd: NDKey): number {
  const n = ndToNumeric(nd);
  if (n < 1) return 0;
  return Math.floor(n / 2);
}

export function getXPForND(nd: NDKey): number {
  if (nd === 'S') return 25000;
  if (nd === 'S+') return 30000;
  return Math.round(ndToNumeric(nd) * 1000);
}

// =========================================================================
// TABELA 2-3 A: PARÂMETROS DE CRIATURAS — SOLOS (Ameaças de Arton, p. 382)
// =========================================================================
export const TABELA_SOLO: Record<NDKey, StatRow> = {
  '1/4': { nd: '1/4', ndNumeric: 0.25, patamar: 'Iniciante', ataque: 6, danoMedio: 8, defesa: 11, resForte: 3, resMedia: 0, resFraca: -2, pv: 7, cd: 12 },
  '1/2': { nd: '1/2', ndNumeric: 0.5, patamar: 'Iniciante', ataque: 7, danoMedio: 10, defesa: 14, resForte: 6, resMedia: 3, resFraca: -1, pv: 15, cd: 13 },
  '1': { nd: '1', ndNumeric: 1, patamar: 'Iniciante', ataque: 9, danoMedio: 15, defesa: 16, resForte: 11, resMedia: 5, resFraca: 0, pv: 35, cd: 14 },
  '2': { nd: '2', ndNumeric: 2, patamar: 'Iniciante', ataque: 12, danoMedio: 18, defesa: 19, resForte: 13, resMedia: 7, resFraca: 2, pv: 70, cd: 16 },
  '3': { nd: '3', ndNumeric: 3, patamar: 'Iniciante', ataque: 14, danoMedio: 21, defesa: 21, resForte: 15, resMedia: 9, resFraca: 3, pv: 105, cd: 17 },
  '4': { nd: '4', ndNumeric: 4, patamar: 'Iniciante', ataque: 16, danoMedio: 24, defesa: 23, resForte: 16, resMedia: 10, resFraca: 4, pv: 140, cd: 18 },
  '5': { nd: '5', ndNumeric: 5, patamar: 'Veterano', ataque: 17, danoMedio: 40, defesa: 24, resForte: 17, resMedia: 11, resFraca: 5, pv: 200, cd: 20 },
  '6': { nd: '6', ndNumeric: 6, patamar: 'Veterano', ataque: 20, danoMedio: 56, defesa: 27, resForte: 18, resMedia: 12, resFraca: 6, pv: 240, cd: 22 },
  '7': { nd: '7', ndNumeric: 7, patamar: 'Veterano', ataque: 24, danoMedio: 62, defesa: 31, resForte: 20, resMedia: 14, resFraca: 7, pv: 280, cd: 24 },
  '8': { nd: '8', ndNumeric: 8, patamar: 'Veterano', ataque: 26, danoMedio: 68, defesa: 33, resForte: 21, resMedia: 15, resFraca: 8, pv: 320, cd: 26 },
  '9': { nd: '9', ndNumeric: 9, patamar: 'Veterano', ataque: 27, danoMedio: 74, defesa: 34, resForte: 21, resMedia: 15, resFraca: 9, pv: 360, cd: 28 },
  '10': { nd: '10', ndNumeric: 10, patamar: 'Veterano', ataque: 29, danoMedio: 80, defesa: 36, resForte: 22, resMedia: 16, resFraca: 10, pv: 400, cd: 30 },
  '11': { nd: '11', ndNumeric: 11, patamar: 'Campeão', ataque: 34, danoMedio: 130, defesa: 41, resForte: 24, resMedia: 18, resFraca: 11, pv: 550, cd: 31 },
  '12': { nd: '12', ndNumeric: 12, patamar: 'Campeão', ataque: 36, danoMedio: 144, defesa: 43, resForte: 26, resMedia: 20, resFraca: 12, pv: 600, cd: 33 },
  '13': { nd: '13', ndNumeric: 13, patamar: 'Campeão', ataque: 37, danoMedio: 158, defesa: 44, resForte: 26, resMedia: 20, resFraca: 13, pv: 650, cd: 35 },
  '14': { nd: '14', ndNumeric: 14, patamar: 'Campeão', ataque: 39, danoMedio: 172, defesa: 46, resForte: 28, resMedia: 22, resFraca: 14, pv: 700, cd: 38 },
  '15': { nd: '15', ndNumeric: 15, patamar: 'Campeão', ataque: 43, danoMedio: 186, defesa: 50, resForte: 28, resMedia: 22, resFraca: 15, pv: 750, cd: 40 },
  '16': { nd: '16', ndNumeric: 16, patamar: 'Campeão', ataque: 46, danoMedio: 200, defesa: 53, resForte: 30, resMedia: 24, resFraca: 16, pv: 800, cd: 42 },
  '17': { nd: '17', ndNumeric: 17, patamar: 'Lenda', ataque: 47, danoMedio: 270, defesa: 54, resForte: 30, resMedia: 24, resFraca: 17, pv: 1020, cd: 44 },
  '18': { nd: '18', ndNumeric: 18, patamar: 'Lenda', ataque: 49, danoMedio: 288, defesa: 56, resForte: 32, resMedia: 26, resFraca: 18, pv: 1080, cd: 47 },
  '19': { nd: '19', ndNumeric: 19, patamar: 'Lenda', ataque: 52, danoMedio: 306, defesa: 59, resForte: 32, resMedia: 26, resFraca: 19, pv: 1140, cd: 47 },
  '20': { nd: '20', ndNumeric: 20, patamar: 'Lenda', ataque: 54, danoMedio: 324, defesa: 61, resForte: 34, resMedia: 28, resFraca: 20, pv: 1200, cd: 49 },
  'S': { nd: 'S', ndNumeric: 20, patamar: 'L+', ataque: 58, danoMedio: 360, defesa: 65, resForte: 36, resMedia: 30, resFraca: 22, pv: 2500, cd: 51 },
  'S+': { nd: 'S+', ndNumeric: 20, patamar: 'L+', ataque: 65, danoMedio: 500, defesa: 70, resForte: 38, resMedia: 33, resFraca: 25, pv: 4000, cd: 55 },
};

// =========================================================================
// TABELA 2-3 B: PARÂMETROS DE CRIATURAS — LACAIOS (Ameaças de Arton, p. 383)
// =========================================================================
export const TABELA_LACAIO: Record<NDKey, StatRow> = {
  '1/4': { nd: '1/4', ndNumeric: 0.25, patamar: 'Iniciante', ataque: 7, danoMedio: 9, defesa: 10, resForte: 2, resMedia: 0, resFraca: -1, pv: 4, cd: 12 },
  '1/2': { nd: '1/2', ndNumeric: 0.5, patamar: 'Iniciante', ataque: 9, danoMedio: 11, defesa: 13, resForte: 5, resMedia: 3, resFraca: 0, pv: 6, cd: 13 },
  '1': { nd: '1', ndNumeric: 1, patamar: 'Iniciante', ataque: 11, danoMedio: 17, defesa: 15, resForte: 10, resMedia: 5, resFraca: 1, pv: 9, cd: 14 },
  '2': { nd: '2', ndNumeric: 2, patamar: 'Iniciante', ataque: 14, danoMedio: 21, defesa: 18, resForte: 12, resMedia: 7, resFraca: 3, pv: 14, cd: 16 },
  '3': { nd: '3', ndNumeric: 3, patamar: 'Iniciante', ataque: 16, danoMedio: 24, defesa: 20, resForte: 14, resMedia: 9, resFraca: 4, pv: 21, cd: 17 },
  '4': { nd: '4', ndNumeric: 4, patamar: 'Iniciante', ataque: 17, danoMedio: 32, defesa: 22, resForte: 15, resMedia: 10, resFraca: 5, pv: 28, cd: 18 },
  '5': { nd: '5', ndNumeric: 5, patamar: 'Veterano', ataque: 20, danoMedio: 56, defesa: 23, resForte: 16, resMedia: 11, resFraca: 6, pv: 40, cd: 20 },
  '6': { nd: '6', ndNumeric: 6, patamar: 'Veterano', ataque: 24, danoMedio: 62, defesa: 26, resForte: 17, resMedia: 12, resFraca: 7, pv: 48, cd: 22 },
  '7': { nd: '7', ndNumeric: 7, patamar: 'Veterano', ataque: 26, danoMedio: 68, defesa: 30, resForte: 19, resMedia: 14, resFraca: 8, pv: 56, cd: 24 },
  '8': { nd: '8', ndNumeric: 8, patamar: 'Veterano', ataque: 27, danoMedio: 74, defesa: 32, resForte: 20, resMedia: 15, resFraca: 9, pv: 64, cd: 26 },
  '9': { nd: '9', ndNumeric: 9, patamar: 'Veterano', ataque: 29, danoMedio: 80, defesa: 33, resForte: 20, resMedia: 15, resFraca: 10, pv: 72, cd: 28 },
  '10': { nd: '10', ndNumeric: 10, patamar: 'Veterano', ataque: 34, danoMedio: 105, defesa: 35, resForte: 21, resMedia: 16, resFraca: 11, pv: 80, cd: 30 },
  '11': { nd: '11', ndNumeric: 11, patamar: 'Campeão', ataque: 36, danoMedio: 144, defesa: 40, resForte: 23, resMedia: 18, resFraca: 12, pv: 110, cd: 31 },
  '12': { nd: '12', ndNumeric: 12, patamar: 'Campeão', ataque: 37, danoMedio: 158, defesa: 42, resForte: 25, resMedia: 20, resFraca: 13, pv: 120, cd: 33 },
  '13': { nd: '13', ndNumeric: 13, patamar: 'Campeão', ataque: 39, danoMedio: 172, defesa: 43, resForte: 25, resMedia: 20, resFraca: 14, pv: 130, cd: 35 },
  '14': { nd: '14', ndNumeric: 14, patamar: 'Campeão', ataque: 43, danoMedio: 186, defesa: 45, resForte: 27, resMedia: 22, resFraca: 15, pv: 140, cd: 38 },
  '15': { nd: '15', ndNumeric: 15, patamar: 'Campeão', ataque: 46, danoMedio: 200, defesa: 49, resForte: 27, resMedia: 22, resFraca: 16, pv: 150, cd: 40 },
  '16': { nd: '16', ndNumeric: 16, patamar: 'Campeão', ataque: 47, danoMedio: 235, defesa: 52, resForte: 29, resMedia: 24, resFraca: 17, pv: 160, cd: 42 },
  '17': { nd: '17', ndNumeric: 17, patamar: 'Lenda', ataque: 49, danoMedio: 288, defesa: 53, resForte: 29, resMedia: 24, resFraca: 18, pv: 204, cd: 44 },
  '18': { nd: '18', ndNumeric: 18, patamar: 'Lenda', ataque: 52, danoMedio: 306, defesa: 55, resForte: 31, resMedia: 26, resFraca: 19, pv: 216, cd: 47 },
  '19': { nd: '19', ndNumeric: 19, patamar: 'Lenda', ataque: 54, danoMedio: 324, defesa: 58, resForte: 31, resMedia: 26, resFraca: 20, pv: 228, cd: 47 },
  '20': { nd: '20', ndNumeric: 20, patamar: 'Lenda', ataque: 56, danoMedio: 344, defesa: 60, resForte: 33, resMedia: 28, resFraca: 21, pv: 240, cd: 49 },
  'S': { nd: 'S', ndNumeric: 20, patamar: 'L+', ataque: 60, danoMedio: 385, defesa: 64, resForte: 35, resMedia: 30, resFraca: 23, pv: 500, cd: 51 },
  'S+': { nd: 'S+', ndNumeric: 20, patamar: 'L+', ataque: 67, danoMedio: 540, defesa: 69, resForte: 37, resMedia: 33, resFraca: 26, pv: 800, cd: 55 },
};

// =========================================================================
// TABELA 2-3 C: PARÂMETROS DE CRIATURAS — ESPECIAIS (Ameaças de Arton, p. 384)
// =========================================================================
export const TABELA_ESPECIAL: Record<NDKey, StatRow> = {
  '1/4': { nd: '1/4', ndNumeric: 0.25, patamar: 'Iniciante', ataque: 4, danoMedio: 8, defesa: 11, resForte: 3, resMedia: 0, resFraca: -2, pv: 5, cd: 14 },
  '1/2': { nd: '1/2', ndNumeric: 0.5, patamar: 'Iniciante', ataque: 5, danoMedio: 10, defesa: 12, resForte: 6, resMedia: 3, resFraca: -1, pv: 11, cd: 15 },
  '1': { nd: '1', ndNumeric: 1, patamar: 'Iniciante', ataque: 7, danoMedio: 15, defesa: 14, resForte: 11, resMedia: 5, resFraca: 0, pv: 25, cd: 16 },
  '2': { nd: '2', ndNumeric: 2, patamar: 'Iniciante', ataque: 10, danoMedio: 18, defesa: 17, resForte: 13, resMedia: 7, resFraca: 2, pv: 49, cd: 18 },
  '3': { nd: '3', ndNumeric: 3, patamar: 'Iniciante', ataque: 12, danoMedio: 21, defesa: 19, resForte: 15, resMedia: 9, resFraca: 3, pv: 74, cd: 19 },
  '4': { nd: '4', ndNumeric: 4, patamar: 'Iniciante', ataque: 14, danoMedio: 24, defesa: 21, resForte: 16, resMedia: 10, resFraca: 4, pv: 98, cd: 20 },
  '5': { nd: '5', ndNumeric: 5, patamar: 'Veterano', ataque: 15, danoMedio: 40, defesa: 22, resForte: 17, resMedia: 11, resFraca: 5, pv: 140, cd: 22 },
  '6': { nd: '6', ndNumeric: 6, patamar: 'Veterano', ataque: 18, danoMedio: 56, defesa: 25, resForte: 18, resMedia: 12, resFraca: 6, pv: 168, cd: 24 },
  '7': { nd: '7', ndNumeric: 7, patamar: 'Veterano', ataque: 22, danoMedio: 62, defesa: 29, resForte: 20, resMedia: 14, resFraca: 7, pv: 196, cd: 26 },
  '8': { nd: '8', ndNumeric: 8, patamar: 'Veterano', ataque: 24, danoMedio: 68, defesa: 31, resForte: 21, resMedia: 15, resFraca: 8, pv: 224, cd: 28 },
  '9': { nd: '9', ndNumeric: 9, patamar: 'Veterano', ataque: 25, danoMedio: 74, defesa: 32, resForte: 21, resMedia: 15, resFraca: 9, pv: 252, cd: 30 },
  '10': { nd: '10', ndNumeric: 10, patamar: 'Veterano', ataque: 27, danoMedio: 80, defesa: 34, resForte: 22, resMedia: 16, resFraca: 10, pv: 280, cd: 32 },
  '11': { nd: '11', ndNumeric: 11, patamar: 'Campeão', ataque: 32, danoMedio: 130, defesa: 39, resForte: 24, resMedia: 18, resFraca: 11, pv: 385, cd: 33 },
  '12': { nd: '12', ndNumeric: 12, patamar: 'Campeão', ataque: 34, danoMedio: 144, defesa: 41, resForte: 26, resMedia: 20, resFraca: 12, pv: 420, cd: 35 },
  '13': { nd: '13', ndNumeric: 13, patamar: 'Campeão', ataque: 35, danoMedio: 158, defesa: 42, resForte: 26, resMedia: 20, resFraca: 13, pv: 455, cd: 37 },
  '14': { nd: '14', ndNumeric: 14, patamar: 'Campeão', ataque: 37, danoMedio: 172, defesa: 44, resForte: 28, resMedia: 22, resFraca: 14, pv: 490, cd: 40 },
  '15': { nd: '15', ndNumeric: 15, patamar: 'Campeão', ataque: 41, danoMedio: 186, defesa: 48, resForte: 28, resMedia: 22, resFraca: 15, pv: 525, cd: 42 },
  '16': { nd: '16', ndNumeric: 16, patamar: 'Campeão', ataque: 44, danoMedio: 200, defesa: 51, resForte: 30, resMedia: 24, resFraca: 16, pv: 560, cd: 44 },
  '17': { nd: '17', ndNumeric: 17, patamar: 'Lenda', ataque: 45, danoMedio: 270, defesa: 52, resForte: 30, resMedia: 24, resFraca: 17, pv: 714, cd: 46 },
  '18': { nd: '18', ndNumeric: 18, patamar: 'Lenda', ataque: 47, danoMedio: 288, defesa: 54, resForte: 32, resMedia: 26, resFraca: 18, pv: 756, cd: 49 },
  '19': { nd: '19', ndNumeric: 19, patamar: 'Lenda', ataque: 50, danoMedio: 306, defesa: 57, resForte: 32, resMedia: 26, resFraca: 19, pv: 798, cd: 49 },
  '20': { nd: '20', ndNumeric: 20, patamar: 'Lenda', ataque: 52, danoMedio: 324, defesa: 59, resForte: 34, resMedia: 28, resFraca: 20, pv: 840, cd: 51 },
  'S': { nd: 'S', ndNumeric: 20, patamar: 'L+', ataque: 55, danoMedio: 360, defesa: 63, resForte: 36, resMedia: 30, resFraca: 22, pv: 1750, cd: 55 },
  'S+': { nd: 'S+', ndNumeric: 20, patamar: 'L+', ataque: 60, danoMedio: 500, defesa: 67, resForte: 38, resMedia: 33, resFraca: 25, pv: 2800, cd: 60 },
};

export function getStatTable(papel: PapelCombate): Record<NDKey, StatRow> {
  if (papel === 'Lacaio') return TABELA_LACAIO;
  if (papel === 'Especial') return TABELA_ESPECIAL;
  return TABELA_SOLO;
}

export function getStatRow(papel: PapelCombate, nd: NDKey): StatRow {
  return getStatTable(papel)[nd];
}

// =========================================================================
// TABELA 1-1: TAMANHOS DE CRIATURAS (Ameaças de Arton, p. 13)
// =========================================================================
export interface SizeInfo {
  name: TamanhoCriatura;
  examples: string;
  spaceReach: string;
  furtividade: number;
  manobras: number;
  damageStepShift: number;
  resourceQty: number;
}

export const TAMANHOS: Record<TamanhoCriatura, SizeInfo> = {
  Minúsculo: { name: 'Minúsculo', examples: 'Falcão, rato, sílfide', spaceReach: '1,5m', furtividade: 5, manobras: -5, damageStepShift: -1, resourceQty: 0 },
  Pequeno: { name: 'Pequeno', examples: 'Cão, goblin, hynne', spaceReach: '1,5m', furtividade: 2, manobras: -2, damageStepShift: 0, resourceQty: 1 },
  Médio: { name: 'Médio', examples: 'Humano, anão, elfo', spaceReach: '1,5m', furtividade: 0, manobras: 0, damageStepShift: 0, resourceQty: 1 },
  Grande: { name: 'Grande', examples: 'Cavalo, ogro, serpe', spaceReach: '3m', furtividade: -2, manobras: 2, damageStepShift: 1, resourceQty: 2 },
  Enorme: { name: 'Enorme', examples: 'Ente, gigante, hidra', spaceReach: '4,5m', furtividade: -5, manobras: 5, damageStepShift: 1, resourceQty: 2 },
  Colossal: { name: 'Colossal', examples: 'Colosso, dragão, kraken', spaceReach: '9m', furtividade: -10, manobras: 10, damageStepShift: 2, resourceQty: 5 },
};

export const TAMANHO_ORDER: TamanhoCriatura[] = [
  'Minúsculo',
  'Pequeno',
  'Médio',
  'Grande',
  'Enorme',
  'Colossal',
];

export function bumpSize(size: TamanhoCriatura, steps: number): TamanhoCriatura {
  const idx = TAMANHO_ORDER.indexOf(size);
  return TAMANHO_ORDER[Math.max(0, Math.min(TAMANHO_ORDER.length - 1, idx + steps))];
}

// =========================================================================
// TABELA 3-2: PASSOS DE DANO (Tormenta20 JdA, p. 143)
// =========================================================================
export interface DiceStep {
  count: number;
  sides: number;
  label: string;
}

export const DAMAGE_STEPS: DiceStep[] = [
  { count: 1, sides: 2, label: '1d2' },
  { count: 1, sides: 3, label: '1d3' },
  { count: 1, sides: 4, label: '1d4' },
  { count: 1, sides: 6, label: '1d6' },
  { count: 1, sides: 8, label: '1d8' },
  { count: 1, sides: 10, label: '1d10' },
  { count: 1, sides: 12, label: '1d12' },
  { count: 3, sides: 6, label: '3d6' },
  { count: 4, sides: 6, label: '4d6' },
  { count: 4, sides: 8, label: '4d8' },
  { count: 4, sides: 10, label: '4d10' },
  { count: 4, sides: 12, label: '4d12' },
];

export function shiftDamageDice(count: number, sides: number, steps: number): DiceStep {
  const avg = (count * (1 + sides)) / 2;
  let bestIdx = 3; // 1d6
  let bestDiff = Infinity;
  DAMAGE_STEPS.forEach((st, idx) => {
    const stAvg = (st.count * (1 + st.sides)) / 2;
    const diff = Math.abs(stAvg - avg);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = idx;
    }
  });
  const target = Math.max(0, Math.min(DAMAGE_STEPS.length - 1, bestIdx + steps));
  return DAMAGE_STEPS[target];
}

// Official T20 average damage formula (Ameaças de Arton p. 381):
// floor((min + max) / 2)
export function calcT20AverageDamage(
  diceCount: number,
  diceSides: number,
  bonus: number
): number {
  const min = diceCount + bonus;
  const max = diceCount * diceSides + bonus;
  return Math.floor((min + max) / 2);
}

// =========================================================================
// TABELA 2-1: ARMAS NATURAIS (Ameaças de Arton, p. 374)
// =========================================================================
export interface NaturalWeaponDef {
  name: string;
  damageType: 'corte' | 'impacto' | 'perfuração';
  plural: string;
}

export const ARMAS_NATURAIS: NaturalWeaponDef[] = [
  { name: 'Mordida', damageType: 'perfuração', plural: 'mordidas' },
  { name: 'Garra', damageType: 'corte', plural: 'garras' },
  { name: 'Pancada', damageType: 'impacto', plural: 'pancadas' },
  { name: 'Chifres', damageType: 'perfuração', plural: 'chifres' },
  { name: 'Cauda', damageType: 'impacto', plural: 'caudas' },
  { name: 'Ferrão', damageType: 'perfuração', plural: 'ferrões' },
  { name: 'Tentáculo', damageType: 'impacto', plural: 'tentáculos' },
  { name: 'Pinça', damageType: 'corte', plural: 'pinças' },
  { name: 'Cascos', damageType: 'impacto', plural: 'cascos' },
  { name: 'Marrada', damageType: 'impacto', plural: 'marradas' },
  { name: 'Presas', damageType: 'perfuração', plural: 'presas' },
  { name: 'Tromba', damageType: 'impacto', plural: 'trombas' },
];

// =========================================================================
// TABELA 3-3: ARMAS EMPUNHADAS (Tormenta20 JdA, pp. 144-145)
// =========================================================================
export interface WeaponDef {
  name: string;
  category: 'Corpo a Corpo' | 'À Distância';
  diceCount: number;
  diceSides: number;
  critMargin: number;
  critMult: number;
  damageType: string;
  range?: string;
  tags: string[];
}

export const ARMAS_OFICIAIS: WeaponDef[] = [
  { name: 'Adaga', category: 'Corpo a Corpo', diceCount: 1, diceSides: 4, critMargin: 19, critMult: 2, damageType: 'perfuração', range: 'Curto', tags: ['leve', 'furtivo', 'conjurador'] },
  { name: 'Espada curta', category: 'Corpo a Corpo', diceCount: 1, diceSides: 6, critMargin: 19, critMult: 2, damageType: 'perfuração', tags: ['leve', 'furtivo', 'marcial'] },
  { name: 'Foice', category: 'Corpo a Corpo', diceCount: 1, diceSides: 6, critMargin: 20, critMult: 3, damageType: 'corte', tags: ['leve', 'selvagem', 'trevas'] },
  { name: 'Clava', category: 'Corpo a Corpo', diceCount: 1, diceSides: 6, critMargin: 20, critMult: 2, damageType: 'impacto', tags: ['simples', 'selvagem'] },
  { name: 'Lança', category: 'Corpo a Corpo', diceCount: 1, diceSides: 6, critMargin: 20, critMult: 2, damageType: 'perfuração', range: 'Curto', tags: ['simples', 'marcial', 'selvagem'] },
  { name: 'Maça', category: 'Corpo a Corpo', diceCount: 1, diceSides: 8, critMargin: 20, critMult: 2, damageType: 'impacto', tags: ['divino', 'simples'] },
  { name: 'Bordão', category: 'Corpo a Corpo', diceCount: 1, diceSides: 6, critMargin: 20, critMult: 2, damageType: 'impacto', tags: ['conjurador', 'simples'] },
  { name: 'Tacape', category: 'Corpo a Corpo', diceCount: 1, diceSides: 10, critMargin: 20, critMult: 2, damageType: 'impacto', tags: ['bruto', 'selvagem'] },
  { name: 'Cimitarra', category: 'Corpo a Corpo', diceCount: 1, diceSides: 6, critMargin: 18, critMult: 2, damageType: 'corte', tags: ['agil', 'furtivo', 'marinho'] },
  { name: 'Espada longa', category: 'Corpo a Corpo', diceCount: 1, diceSides: 8, critMargin: 19, critMult: 2, damageType: 'corte', tags: ['marcial', 'guerra', 'purista'] },
  { name: 'Florete', category: 'Corpo a Corpo', diceCount: 1, diceSides: 6, critMargin: 18, critMult: 2, damageType: 'perfuração', tags: ['agil', 'furtivo', 'urbano'] },
  { name: 'Machado de batalha', category: 'Corpo a Corpo', diceCount: 1, diceSides: 8, critMargin: 20, critMult: 3, damageType: 'corte', tags: ['marcial', 'guerra'] },
  { name: 'Martelo de guerra', category: 'Corpo a Corpo', diceCount: 1, diceSides: 8, critMargin: 20, critMult: 3, damageType: 'impacto', tags: ['marcial', 'divino', 'guerra'] },
  { name: 'Mangual', category: 'Corpo a Corpo', diceCount: 1, diceSides: 8, critMargin: 20, critMult: 2, damageType: 'impacto', tags: ['marcial', 'divino'] },
  { name: 'Tridente', category: 'Corpo a Corpo', diceCount: 1, diceSides: 8, critMargin: 20, critMult: 2, damageType: 'perfuração', range: 'Curto', tags: ['marinho', 'marcial'] },
  { name: 'Alabarda', category: 'Corpo a Corpo', diceCount: 1, diceSides: 10, critMargin: 20, critMult: 3, damageType: 'corte', tags: ['marcial', 'guerra', 'purista'] },
  { name: 'Gadanho', category: 'Corpo a Corpo', diceCount: 2, diceSides: 4, critMargin: 20, critMult: 4, damageType: 'corte', tags: ['trevas', 'marcial'] },
  { name: 'Machado de guerra', category: 'Corpo a Corpo', diceCount: 1, diceSides: 12, critMargin: 20, critMult: 3, damageType: 'corte', tags: ['bruto', 'guerra'] },
  { name: 'Montante', category: 'Corpo a Corpo', diceCount: 2, diceSides: 6, critMargin: 19, critMult: 2, damageType: 'corte', tags: ['bruto', 'guerra', 'purista'] },
  { name: 'Katana', category: 'Corpo a Corpo', diceCount: 1, diceSides: 10, critMargin: 19, critMult: 2, damageType: 'corte', tags: ['agil', 'marcial', 'exotica'] },
  { name: 'Espada bastarda', category: 'Corpo a Corpo', diceCount: 1, diceSides: 12, critMargin: 19, critMult: 2, damageType: 'corte', tags: ['marcial', 'guerra'] },
  { name: 'Machado táurico', category: 'Corpo a Corpo', diceCount: 2, diceSides: 8, critMargin: 20, critMult: 3, damageType: 'corte', tags: ['bruto', 'tauron'] },
  { name: 'Corrente de espinhos', category: 'Corpo a Corpo', diceCount: 2, diceSides: 4, critMargin: 19, critMult: 2, damageType: 'corte', tags: ['exotica', 'trevas', 'tormenta'] },
  { name: 'Azagaia', category: 'À Distância', diceCount: 1, diceSides: 6, critMargin: 20, critMult: 2, damageType: 'perfuração', range: 'Médio', tags: ['simples', 'selvagem', 'marinho'] },
  { name: 'Arco curto', category: 'À Distância', diceCount: 1, diceSides: 6, critMargin: 20, critMult: 3, damageType: 'perfuração', range: 'Médio', tags: ['simples', 'furtivo', 'selvagem'] },
  { name: 'Arco longo', category: 'À Distância', diceCount: 1, diceSides: 8, critMargin: 20, critMult: 3, damageType: 'perfuração', range: 'Médio', tags: ['marcial', 'floresta', 'guerra'] },
  { name: 'Besta leve', category: 'À Distância', diceCount: 1, diceSides: 8, critMargin: 19, critMult: 2, damageType: 'perfuração', range: 'Médio', tags: ['simples', 'urbano', 'furtivo'] },
  { name: 'Besta pesada', category: 'À Distância', diceCount: 1, diceSides: 12, critMargin: 19, critMult: 2, damageType: 'perfuração', range: 'Médio', tags: ['marcial', 'purista', 'guerra'] },
  { name: 'Pistola', category: 'À Distância', diceCount: 2, diceSides: 6, critMargin: 19, critMult: 3, damageType: 'perfuração', range: 'Curto', tags: ['fogo', 'urbano', 'marinho'] },
  { name: 'Mosquete', category: 'À Distância', diceCount: 2, diceSides: 8, critMargin: 19, critMult: 3, damageType: 'perfuração', range: 'Médio', tags: ['fogo', 'purista', 'guerra'] },
];

// =========================================================================
// TIPOS DE CRIATURAS E CARACTERÍSTICAS INERENTES (Ameaças de Arton, pp. 13-14)
// =========================================================================
export interface TipoInfo {
  name: TipoCriatura;
  summary: string;
  inherentSenses: string[];
  inherentDefenses: string[];
  inherentNote?: string;
  subtypes: string[];
}

export const TIPOS_CRIATURA: Record<TipoCriatura, TipoInfo> = {
  Animal: {
    name: 'Animal',
    summary: 'Bestas e feras irracionais (Int –5 ou –4), sem poderes mágicos.',
    inherentSenses: ['visão na penumbra', 'faro'],
    inherentDefenses: [],
    subtypes: ['Fera', 'Predador', 'Besta Gigante', 'Lagarto-Trovão', 'Inseto Gigante', 'Ave de Rapina', 'Aquático'],
  },
  Construto: {
    name: 'Construto',
    summary: 'Objetos animados ou criaturas artificiais forjadas por magia ou ciência.',
    inherentSenses: ['visão no escuro'],
    inherentDefenses: ['imunidade a cansaço, efeitos de metabolismo e veneno'],
    inherentNote: 'Não recupera PV por descanso nem efeitos de cura (Ofício [artesão] no lugar de Cura).',
    subtypes: ['Golem', 'Autômato', 'Estátua Animada', 'Construto Arcano', 'Máquina de Guerra', 'Kishin'],
  },
  Espírito: {
    name: 'Espírito',
    summary: 'Seres nativos de outros Planos, ligados aos elementos ou forças divinas.',
    inherentSenses: ['visão no escuro'],
    inherentDefenses: [],
    subtypes: ['Abissal', 'Celestial', 'Elemental', 'Fada', 'Gênio', 'Aspecto Divino'],
  },
  Humanoide: {
    name: 'Humanoide',
    summary: 'Seres racionais com culturas próprias e anatomia bípede.',
    inherentSenses: [],
    inherentDefenses: [],
    subtypes: [
      'Humano',
      'Anão',
      'Elfo',
      'Goblin',
      'Hobgoblin',
      'Bugbear',
      'Orc',
      'Minotauro',
      'Gnoll',
      'Kobold',
      'Trog',
      'Finntroll',
      'Nagah',
      'Moreau',
      'Lefou',
      'Kallyanach',
      'Elfo-do-mar',
      'Gigante',
      'Ogro',
      'Centauro',
      'Sahuagin',
    ],
  },
  Monstro: {
    name: 'Monstro',
    summary: 'Criaturas de anatomia estranha ou dotadas de habilidades sobrenaturais.',
    inherentSenses: ['visão no escuro'],
    inherentDefenses: [],
    subtypes: ['Aberração', 'Lefeu', 'Dragão', 'Limo', 'Planta Monstruosa', 'Fera Mágica', 'Serpe', 'Kaiju', 'Troll'],
  },
  'Morto-vivo': {
    name: 'Morto-vivo',
    summary: 'Cadáveres ou espíritos animados por energia negativa.',
    inherentSenses: ['visão no escuro'],
    inherentDefenses: ['imunidade a cansaço, efeitos de metabolismo, trevas e veneno'],
    inherentNote: 'Sofre dano por efeitos mágicos de cura de luz (Von reduz à metade) e recupera PV com dano de trevas.',
    subtypes: ['Esqueleto', 'Zumbi', 'Carniçal', 'Fantasma', 'Vampiro', 'Múmia', 'Lich', 'Necrodraco', 'Osteon'],
  },
};

export const FUNCOES_NARRATIVAS: { id: FuncaoNarrativa; label: string; desc: string; recommendedPapel: PapelCombate }[] = [
  { id: 'Combatente', label: 'Combatente', desc: 'Dano físico e resistência direta em batalha.', recommendedPapel: 'Solo' },
  { id: 'Conjurador Arcano', label: 'Conjurador Arcano', desc: 'Magias arcanas em área, controle e CD alta.', recommendedPapel: 'Especial' },
  { id: 'Conjurador Divino', label: 'Conjurador Divino', desc: 'Milagres, cura, bênçãos e maldições divinas.', recommendedPapel: 'Especial' },
  { id: 'Trapaceiro', label: 'Trapaceiro', desc: 'Furtividade, emboscadas, venenos e intriga.', recommendedPapel: 'Especial' },
  { id: 'Assecla', label: 'Assecla', desc: 'Simples e letal em grandes quantidades.', recommendedPapel: 'Lacaio' },
  { id: 'Capitão', label: 'Capitão', desc: 'Líder tático que comanda e fortalece aliados.', recommendedPapel: 'Especial' },
  { id: 'Chefão', label: 'Chefão', desc: 'Ameaça memorável feita para enfrentar o grupo todo.', recommendedPapel: 'Solo' },
];

export const BIOMAS_ARTON: { id: BiomaKey; label: string; regionHint: string }[] = [
  { id: 'Qualquer', label: 'Qualquer Região', regionHint: 'Arton Geral' },
  { id: 'Masmorra', label: 'Masmorra / Subterrâneo', regionHint: 'Leverick, Doherimm, Esgotos' },
  { id: 'Floresta', label: 'Floresta / Selva', regionHint: 'Galrasia, Tollon, Pondsmânia' },
  { id: 'Ermos', label: 'Ermos / Planície', regionHint: 'Estradas do Reinado, Namalkah' },
  { id: 'Montanha', label: 'Montanha / Colinas', regionHint: 'Sanguinárias, Zakharov' },
  { id: 'Artico', label: 'Ártico / Gelo', regionHint: 'Montanhas Uivantes' },
  { id: 'Deserto', label: 'Deserto / Árido', regionHint: 'Halak-Tûr, Deserto da Perdição' },
  { id: 'Pantano', label: 'Pântano / Charco', regionHint: 'Pântano dos Juncos, Salistick' },
  { id: 'Aquatico', label: 'Aquático / Costeiro', regionHint: 'Os Três Mares, Khubar, Sob as Ondas' },
  { id: 'Urbano', label: 'Urbano / Corte', regionHint: 'Valkaria, Vectora, Ahlen, Smokestone' },
  { id: 'Tormenta', label: 'Área de Tormenta', regionHint: 'Trebuck, Corrupção Rubra' },
  { id: 'Aslothia', label: 'Reino dos Mortos', regionHint: 'Aslothia, Ermos Púrpuras' },
  { id: 'Tauron', label: 'Império de Tauron', regionHint: 'Tapista, Arenas Táuricas' },
  { id: 'Purista', label: 'Supremacia Purista', regionHint: 'Yuden, Conflagração do Aço' },
  { id: 'Planar', label: 'Planos Divinos / Éter', regionHint: 'Reinos dos Deuses' },
];

export const TEMATICAS: { id: TematicaKey; label: string; deityHint?: string }[] = [
  { id: 'Natural', label: 'Natural / Mundano' },
  { id: 'Tormenta', label: 'Tormenta / Rubro', deityHint: 'Aharadak' },
  { id: 'Fogo', label: 'Fogo / Dracônico', deityHint: 'Kallyadranoch / Azgher' },
  { id: 'Frio', label: 'Frio / Glacial', deityHint: 'Beluhga / Uivantes' },
  { id: 'Acido', label: 'Ácido / Peçonha', deityHint: 'Sszzaas' },
  { id: 'Eletricidade', label: 'Eletricidade / Trovão', deityHint: 'Hydora' },
  { id: 'Trevas', label: 'Trevas / Necromancia', deityHint: 'Tenebra' },
  { id: 'Luz', label: 'Luz / Celestial', deityHint: 'Khalmyr / Azgher / Thyatis' },
  { id: 'Selvagem', label: 'Selvagem / Primal', deityHint: 'Megalokk / Allihanna' },
  { id: 'Guerra', label: 'Guerra / Marcial', deityHint: 'Arsenal / Thwor' },
  { id: 'Caos', label: 'Caos / Trapaça', deityHint: 'Nimb / Hyninn' },
  { id: 'Arcano', label: 'Arcano / Rúnico', deityHint: 'Wynna / Tanna-Toh' },
  { id: 'Marinho', label: 'Marinho / Abissal', deityHint: 'Oceano' },
];

// =========================================================================
// TABELA 2-1 (Livro Básico p. 115): PERÍCIAS
// =========================================================================
export const PERICIAS_LIST: { name: string; attr: keyof Attributes; trainedOnly?: boolean }[] = [
  { name: 'Acrobacia', attr: 'des' },
  { name: 'Adestramento', attr: 'car', trainedOnly: true },
  { name: 'Atletismo', attr: 'for' },
  { name: 'Atuação', attr: 'car', trainedOnly: true },
  { name: 'Cavalgar', attr: 'des' },
  { name: 'Conhecimento', attr: 'int', trainedOnly: true },
  { name: 'Cura', attr: 'sab' },
  { name: 'Diplomacia', attr: 'car' },
  { name: 'Enganação', attr: 'car' },
  { name: 'Furtividade', attr: 'des' },
  { name: 'Guerra', attr: 'int', trainedOnly: true },
  { name: 'Intimidação', attr: 'car' },
  { name: 'Intuição', attr: 'sab' },
  { name: 'Investigação', attr: 'int' },
  { name: 'Jogatina', attr: 'car', trainedOnly: true },
  { name: 'Ladinagem', attr: 'des', trainedOnly: true },
  { name: 'Misticismo', attr: 'int', trainedOnly: true },
  { name: 'Nobreza', attr: 'int', trainedOnly: true },
  { name: 'Ofício (alquimia)', attr: 'int', trainedOnly: true },
  { name: 'Ofício (armeiro)', attr: 'int', trainedOnly: true },
  { name: 'Pilotagem', attr: 'des', trainedOnly: true },
  { name: 'Religião', attr: 'sab', trainedOnly: true },
  { name: 'Sobrevivência', attr: 'sab' },
];

// =========================================================================
// TABELA 3-5 & 3-6: RECURSOS NATURAIS (Ameaças de Arton, pp. 401-402)
// =========================================================================
export const RECURSOS_POR_TIPO: Record<TipoCriatura, string[]> = {
  Animal: ['Carapaça', 'Couro', 'Couro', 'Mantimento', 'Mantimento', 'Osso'],
  Construto: ['Carapaça', 'Carapaça', 'Fonte', 'Sucata', 'Sucata', 'Sucata'],
  Espírito: ['Fonte', 'Fonte', 'Fonte', 'Ingrediente', 'Ingrediente', 'Ingrediente'],
  Humanoide: ['Carapaça', 'Couro', 'Fonte', 'Mantimento', 'Osso', 'Osso'],
  Monstro: ['Carapaça', 'Couro', 'Fonte', 'Ingrediente', 'Mantimento', 'Osso'],
  'Morto-vivo': ['Carapaça', 'Fonte', 'Fonte', 'Osso', 'Osso', 'Osso'],
};

export const RECURSO_DESCRICOES: Record<string, string> = {
  Carapaça: 'Matéria-prima para armaduras pesadas, couraças e escudos pesados (itens naturais).',
  Couro: 'Matéria-prima para armaduras leves, gibões de peles e escudos leves.',
  Fonte: 'Fagulha mística usada como matéria-prima de itens esotéricos e acessórios mágicos.',
  Ingrediente: 'Substância para fabricação de itens alquímicos e poções mágicas.',
  Mantimento: 'Carne ou componente comestível (cada porção alimenta 4 pessoas; prato especial em Veterano+).',
  Osso: 'Matéria-prima para armas; em Veterano+ serve para melhorias espinhoso ou macabro.',
  Sucata: 'Matéria-prima de engenhocas e itens de metal (+2/+5/+10 em Ofício para engenhocas).',
};

export const RECURSO_VALOR_PATAMAR: Record<Patamar, string> = {
  Iniciante: 'T$ 20 (itens normais)',
  Veterano: 'T$ 100 (itens superiores)',
  Campeão: 'T$ 500 (itens mágicos)',
  Lenda: 'T$ 2.500 (itens mágicos)',
  'L+': 'T$ 2.500+ (itens mágicos épicos)',
};
