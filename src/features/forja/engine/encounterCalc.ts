import { NDKey } from '../types/t20';
import { getXPForND, ndToNumeric } from '../data/tables';

export interface EncounterThreat {
  id: string;
  name: string;
  nd: NDKey;
  quantity: number;
  source?: string;
}

export interface EncounterAnalysis {
  encounterND: number;
  encounterNDLabel: string;
  totalXP: number;
  effectiveXP: number;
  xpPerPlayer: number;
  irrelevantCount: number;
  difficultyLabel: string;
  difficultyTone: 'easy' | 'balanced' | 'hard' | 'deadly' | 'epic';
  breakdown: string[];
}

// Official T20 multi-threat encounter ND rules (Ameaças de Arton, pp. 9-10):
// 1) Threats with ND < 1: combine fractionally (ND * qty); if total sub-1 sum > 1, treat as equivalent ND 1 units (+2 per doubling above 1).
// 2) Threats with ND >= 1 of identical ND: ND + 2 * floor(log2(qty)) (e.g. 2->+2, 4->+4, 8->+6).
// 3) Repeat grouping if resulting groups share the same ND.
// 4) Different NDs: highest ND is base; each lower group adds:
//    diff <= 1 -> +1; diff <= 2 -> +0.5; diff <= 3 -> +0.25; diff >= 4 -> +0.
//    Floor final ND when >= 1.
function combineSameND(ndVal: number, qty: number): number {
  if (qty <= 1) return ndVal;
  if (ndVal < 1) {
    const prod = ndVal * qty;
    if (prod <= 1) return prod;
    return 1 + Math.floor(2 * Math.log2(prod));
  }
  return ndVal + Math.floor(2 * Math.log2(qty));
}

function formatNDValue(val: number): string {
  if (val === 0.25) return '1/4';
  if (val === 0.5) return '1/2';
  if (val === 0.75) return '3/4';
  if (val < 1) return val.toFixed(2);
  if (val >= 22) return 'S+';
  if (val >= 21) return 'S';
  return String(Math.floor(val));
}

export function calculateEncounter(
  threats: EncounterThreat[],
  partySize: number,
  partyLevel: number
): EncounterAnalysis {
  const valid = threats.filter((t) => t.quantity > 0);
  if (valid.length === 0) {
    return {
      encounterND: 0,
      encounterNDLabel: '—',
      totalXP: 0,
      effectiveXP: 0,
      xpPerPlayer: 0,
      irrelevantCount: 0,
      difficultyLabel: 'Sem ameaças',
      difficultyTone: 'easy',
      breakdown: [],
    };
  }

  // XP per individual threat + Desafios Irrelevantes (Livro Básico p. 326: ND <= partyLevel - 5 gives 0 XP)
  let totalXP = 0;
  let effectiveXP = 0;
  let irrelevantCount = 0;
  let hasS = false;
  let hasSPlus = false;

  for (const t of valid) {
    if (t.nd === 'S') hasS = true;
    if (t.nd === 'S+') hasSPlus = true;
    const raw = getXPForND(t.nd) * t.quantity;
    totalXP += raw;
    const ndNum = t.nd === 'S' || t.nd === 'S+' ? 20 : ndToNumeric(t.nd);
    if (partyLevel - ndNum >= 5) {
      irrelevantCount += t.quantity;
    } else {
      effectiveXP += raw;
    }
  }

  // Separate sub-1 threats so fractional threats (e.g. 1/2 + 1/4 = 3/4) combine fractionally!
  const subOneList: EncounterThreat[] = [];
  const byND = new Map<number, number>();

  for (const t of valid) {
    const val = t.nd === 'S+' ? 22 : t.nd === 'S' ? 21 : ndToNumeric(t.nd);
    if (val < 1) {
      subOneList.push(t);
    } else {
      byND.set(val, (byND.get(val) || 0) + t.quantity);
    }
  }

  const breakdown: string[] = [];
  let groupValues: number[] = [];

  if (subOneList.length > 0) {
    const subSum = subOneList.reduce((acc, t) => acc + ndToNumeric(t.nd) * t.quantity, 0);
    const subCombined = subSum <= 1 ? subSum : 1 + Math.floor(2 * Math.log2(subSum));
    const subLabel = subOneList.map((t) => `${t.quantity}× ND ${t.nd}`).join(' + ');
    breakdown.push(`${subLabel} → ND ${formatNDValue(subCombined)}`);
    groupValues.push(subCombined);
  }

  byND.forEach((qty, ndVal) => {
    const combined = combineSameND(ndVal, qty);
    if (qty > 1) {
      breakdown.push(`${qty}× ND ${formatNDValue(ndVal)} → grupo ND ${formatNDValue(combined)}`);
    } else {
      breakdown.push(`1× ND ${formatNDValue(ndVal)}`);
    }
    groupValues.push(combined);
  });

  // Collapse duplicate group values (e.g. two groups that both became ND 3 -> ND 5)
  let changed = true;
  while (changed && groupValues.length > 1) {
    changed = false;
    const counts = new Map<number, number>();
    for (const v of groupValues) counts.set(v, (counts.get(v) || 0) + 1);
    const next: number[] = [];
    counts.forEach((c, v) => {
      if (c > 1) {
        changed = true;
        next.push(combineSameND(v, c));
      } else {
        next.push(v);
      }
    });
    groupValues = next;
  }

  // Combine different NDs
  groupValues.sort((a, b) => b - a);
  let finalND = groupValues[0];
  for (let i = 1; i < groupValues.length; i++) {
    const diff = groupValues[0] - groupValues[i];
    if (diff <= 1) {
      finalND += 1;
    } else if (diff <= 2) {
      finalND += 0.5;
    } else if (diff <= 3) {
      finalND += 0.25;
    }
  }

  if (finalND >= 1) {
    finalND = Math.floor(finalND);
  }

  let encounterNDLabel = formatNDValue(finalND);
  if (hasSPlus && finalND >= 22) encounterNDLabel = 'S+';
  else if (hasS && finalND >= 21) encounterNDLabel = 'S';

  // Difficulty relative to party (baseline 4 players)
  const effectivePartyLevel = partyLevel + Math.round((partySize - 4) * 0.5);
  const delta = finalND - effectivePartyLevel;

  let difficultyLabel = 'Equilibrado';
  let difficultyTone: EncounterAnalysis['difficultyTone'] = 'balanced';
  if (delta <= -3) {
    difficultyLabel = 'Trivial / Fácil';
    difficultyTone = 'easy';
  } else if (delta <= -1) {
    difficultyLabel = 'Fácil';
    difficultyTone = 'easy';
  } else if (delta <= 1) {
    difficultyLabel = 'Equilibrado (Padrão T20)';
    difficultyTone = 'balanced';
  } else if (delta <= 2) {
    difficultyLabel = 'Desafiador';
    difficultyTone = 'hard';
  } else if (delta <= 4) {
    difficultyLabel = 'Mortal';
    difficultyTone = 'deadly';
  } else {
    difficultyLabel = 'Épico / Letal';
    difficultyTone = 'epic';
  }

  return {
    encounterND: finalND,
    encounterNDLabel,
    totalXP,
    effectiveXP,
    xpPerPlayer: Math.round(effectiveXP / Math.max(1, partySize)),
    irrelevantCount,
    difficultyLabel,
    difficultyTone,
    breakdown,
  };
}
