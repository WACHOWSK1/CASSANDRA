import { AttackEntry, DiceRollResult } from '../types/t20';
import { shiftDamageDice } from '../data/tables';

function getSecureRandomUint32(): number {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return buf[0];
  }
  if (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buf);
    return buf[0];
  }
  return Math.floor(Math.random() * 0x100000000);
}

export function rollDie(sides: number): number {
  if (sides <= 1) return 1;
  const maxRange = 0x100000000;
  const limit = maxRange - (maxRange % sides);
  let val: number;
  do {
    val = getSecureRandomUint32();
  } while (val >= limit);
  return (val % sides) + 1;
}

export function rollD20(
  label: string,
  modifier: number,
  critMargin = 20
): DiceRollResult {
  const d20 = rollDie(20);
  const total = d20 + modifier;
  const sign = modifier >= 0 ? `+${modifier}` : `${modifier}`;
  return {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
    label,
    formula: `1d20${sign}`,
    rolls: [d20],
    modifier,
    total,
    isCrit: d20 >= critMargin,
    isFumble: d20 === 1,
    detail:
      d20 >= critMargin
        ? `Ameaça de Crítico! (${d20} no dado)`
        : d20 === 1
          ? 'Falha Crítica! (1 natural)'
          : undefined,
  };
}

// Parse extra damage like "2d6 fogo", "1d8 ácido + 1d6 frio", "2d6+1d6 trevas" or "1d6-1 veneno"
export function parseExtraDamageDice(
  extraDamage?: string
): { count: number; sides: number; bonus: number; label: string }[] {
  if (!extraDamage) return [];
  const results: { count: number; sides: number; bonus: number; label: string }[] = [];
  const regex = /(\d+)d(\d+)(?:\s*([+-])\s*(\d+)(?!\s*d\d))?(?:\s+([a-zA-ZÀ-ÿ]+))?/gi;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(extraDamage)) !== null) {
    const sign = m[3] || '+';
    const rawBonus = m[4] ? parseInt(m[4], 10) : 0;
    results.push({
      count: parseInt(m[1], 10),
      sides: parseInt(m[2], 10),
      bonus: sign === '-' ? -rawBonus : rawBonus,
      label: m[5] || 'extra',
    });
  }
  return results;
}

// Official T20 average for extra damage dice (floor((min + max) / 2) per term)
export function calcExtraDamageAvg(extraDamage?: string): number {
  const parts = parseExtraDamageDice(extraDamage);
  return parts.reduce((acc, p) => {
    const min = p.count + p.bonus;
    const max = p.count * p.sides + p.bonus;
    return acc + Math.floor((min + max) / 2);
  }, 0);
}

// Official T20 critical hit rule (Ameaças de Arton p. 374):
// Base dice are multiplied by critMult; flat bonuses and extra dice are NOT multiplied
// (unless Lancinante applies, which multiplies damageBonus or adds +10, whichever is better;
// Dilacerante adds +10 on crit; Pena de kraken shifts +2 steps before multiplying;
// Quitina razza explodes base dice rolling max face).
export function rollDamage(
  attack: AttackEntry,
  isCrit = false
): DiceRollResult {
  let effectiveDiceCount = attack.diceCount;
  let effectiveDiceSides = attack.diceSides;

  if (isCrit && attack.critStepBoost && attack.critStepBoost > 0) {
    const shifted = shiftDamageDice(attack.diceCount, attack.diceSides, attack.critStepBoost);
    effectiveDiceCount = shifted.count;
    effectiveDiceSides = shifted.sides;
  }

  const diceCount = isCrit ? effectiveDiceCount * attack.critMult : effectiveDiceCount;
  const rolls: number[] = [];
  let baseSum = 0;
  let explosions = 0;
  const MAX_EXPLOSIONS = 20;

  for (let i = 0; i < diceCount; i++) {
    let r = rollDie(effectiveDiceSides);
    rolls.push(r);
    baseSum += r;
    if (attack.explodingDice) {
      while (r === effectiveDiceSides && explosions < MAX_EXPLOSIONS) {
        explosions += 1;
        r = rollDie(effectiveDiceSides);
        rolls.push(r);
        baseSum += r;
      }
    }
  }

  // Flat damage bonus + Dilacerante / Lancinante on crit
  let effectiveBonus = attack.damageBonus;
  const critNotes: string[] = [];
  if (isCrit) {
    if (attack.critStepBoost && attack.critStepBoost > 0) {
      critNotes.push(`+${attack.critStepBoost} passos (${effectiveDiceCount}d${effectiveDiceSides})`);
    }
    if (attack.critMultiplyFlat) {
      const multiplied = attack.damageBonus * attack.critMult;
      const flatTen = attack.damageBonus + 10;
      if (multiplied >= flatTen) {
        effectiveBonus = multiplied;
        critNotes.push(`Lancinante (bônus x${attack.critMult})`);
      } else {
        effectiveBonus = flatTen;
        critNotes.push('Lancinante (+10)');
      }
    } else if (attack.critFlatBonus && attack.critFlatBonus > 0) {
      effectiveBonus = attack.damageBonus + attack.critFlatBonus;
      critNotes.push(`Dilacerante (+${attack.critFlatBonus})`);
    }
  }
  if (explosions > 0) {
    critNotes.push(`Quitina Razza (+${explosions} explosão${explosions > 1 ? 'ões' : ''})`);
  }

  const baseTotal = Math.max(1, baseSum + effectiveBonus);

  // Roll extra damage dice (not multiplied on crits!)
  const extraParts = parseExtraDamageDice(attack.extraDamage);
  let extraSum = 0;
  const extraDetails: string[] = [];
  const extraFormulas: string[] = [];
  for (const ep of extraParts) {
    const eRolls: number[] = [];
    let s = ep.bonus;
    for (let i = 0; i < ep.count; i++) {
      const r = rollDie(ep.sides);
      eRolls.push(r);
      s += r;
    }
    extraSum += Math.max(0, s);
    const epSign = ep.bonus > 0 ? `+${ep.bonus}` : ep.bonus < 0 ? `${ep.bonus}` : '';
    extraFormulas.push(`${ep.count}d${ep.sides}${epSign}`);
    extraDetails.push(`+${Math.max(0, s)} ${ep.label} [${eRolls.join(', ')}]`);
  }

  const total = baseTotal + extraSum;
  const sign =
    effectiveBonus > 0
      ? `+${effectiveBonus}`
      : effectiveBonus < 0
        ? `${effectiveBonus}`
        : '';

  const formula =
    extraFormulas.length > 0
      ? `${diceCount}d${effectiveDiceSides}${sign} + ${extraFormulas.join(' + ')}`
      : `${diceCount}d${effectiveDiceSides}${sign}`;

  const detailParts = [`${baseTotal} ${attack.damageType}`, ...extraDetails, ...critNotes];

  return {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
    label: `Dano: ${attack.name}${isCrit ? ` (CRÍTICO x${attack.critMult})` : ''}`,
    formula,
    rolls,
    modifier: effectiveBonus,
    total,
    isCrit,
    detail: detailParts.join(' • '),
  };
}

export function rollExpression(label: string, expr: string): DiceRollResult {
  const clean = expr.replace(/\s+/g, '');
  const m = clean.match(/^(\d+)d(\d+)([+-]\d+)?$/i);
  if (!m) {
    return rollD20(label, 0);
  }
  const count = parseInt(m[1], 10);
  const sides = parseInt(m[2], 10);
  const mod = m[3] ? parseInt(m[3], 10) : 0;
  const rolls: number[] = [];
  let sum = 0;
  for (let i = 0; i < count; i++) {
    const r = rollDie(sides);
    rolls.push(r);
    sum += r;
  }
  return {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: Date.now(),
    label,
    formula: clean,
    rolls,
    modifier: mod,
    total: sum + mod,
  };
}
