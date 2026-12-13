import {
  ArsenalPolicy,
  AttackEntry,
  Attributes,
  Creature,
  EquippedItem,
  ItemCombatImpact,
} from '../types/t20';
import {
  ARMAS_OFICIAIS,
  PERICIAS_LIST,
  TAMANHOS,
  calcT20AverageDamage,
  getHalfND,
  getPatamarTier,
  getStatRow,
  ndToNumeric,
  shiftDamageDice,
} from '../data/tables';
import {
  buildNDArsenal,
  computeRobeArquimagoStats,
  inflectItemModifier,
} from '../data/magicItems';

export function formatShortWeaponName(item: EquippedItem): string {
  const parts = [item.baseName];
  if (item.material) {
    parts.push(`de ${item.material.toLowerCase()}`);
  }
  if (item.encantos.length > 0) {
    parts.push(inflectItemModifier(item.baseName, item.encantos[0]));
  } else if (!item.material && item.melhorias.length > 0) {
    parts.push(inflectItemModifier(item.baseName, item.melhorias[0]));
  }
  return parts.join(' ');
}

function appendToken(existing: string | undefined, addition: string, sep: string): string {
  if (!existing || !existing.trim()) return addition;
  const parts = existing.split(sep).map((s) => s.trim()).filter(Boolean);
  if (parts.includes(addition.trim())) return existing;
  return [...parts, addition.trim()].join(sep);
}

function removeToken(existing: string | undefined, removal: string, sep: string): string | undefined {
  if (!existing) return undefined;
  const toRemove = removal.split(sep).map((s) => s.trim()).filter(Boolean);
  const parts = existing.split(sep).map((s) => s.trim()).filter(Boolean);
  const remaining = [...parts];
  for (const r of toRemove) {
    const idx = remaining.indexOf(r);
    if (idx >= 0) remaining.splice(idx, 1);
  }
  return remaining.length > 0 ? remaining.join(sep) : undefined;
}

function adjustGroundSpeed(deslocamento: string, deltaMeters: number): string {
  return deslocamento.replace(/^(\d+(?:[.,]\d+)?)m\s*\((\d+)q\)/, (_m, mStr, _qStr) => {
    const meters = Math.max(3, parseFloat(mStr.replace(',', '.')) + deltaMeters);
    const squares = Math.max(2, Math.round(meters / 1.5));
    const mLabel = Number.isInteger(meters) ? String(meters) : String(meters).replace('.', ',');
    return `${mLabel}m (${squares}q)`;
  });
}

function applyMovement(deslocamento: string, addMovement: string, sourceTag: string): string {
  if (addMovement.startsWith('+3m')) {
    return adjustGroundSpeed(deslocamento, 3);
  }
  const modeWord = addMovement.split(' ')[0].toLowerCase();
  if (deslocamento.toLowerCase().includes(modeWord)) {
    return deslocamento;
  }
  return `${deslocamento}, ${addMovement} (${sourceTag})`;
}

function revertMovement(deslocamento: string, addMovement: string, sourceTag: string): string {
  if (addMovement.startsWith('+3m')) {
    return adjustGroundSpeed(deslocamento, -3);
  }
  const suffix = `, ${addMovement} (${sourceTag})`;
  if (deslocamento.includes(suffix)) {
    return deslocamento.replace(suffix, '');
  }
  return deslocamento;
}

function applyWeaponImpactToAttack(atk: AttackEntry, item: EquippedItem): AttackEntry {
  const imp = item.impact;
  let next: AttackEntry = {
    ...atk,
    name: formatShortWeaponName(item),
    weaponItemId: item.id,
  };
  if (!imp) return next;

  if (imp.atkBonus) next.bonus += imp.atkBonus;
  if (imp.dmgBonus) next.damageBonus += imp.dmgBonus;

  if (imp.dmgStepShift) {
    const shifted = shiftDamageDice(next.diceCount, next.diceSides, imp.dmgStepShift);
    next.diceCount = shifted.count;
    next.diceSides = shifted.sides;
  }

  // Official T20 order: double threat range first, then add flat threat range boosts
  let margin = next.critMargin;
  if (imp.doubleCritMargin) {
    const span = 21 - margin;
    margin = 21 - span * 2;
  }
  if (imp.critMarginBoost) {
    margin -= imp.critMarginBoost;
  }
  next.critMargin = Math.max(12, Math.min(20, margin));

  if (imp.critMultBoost) {
    next.critMult = Math.min(6, next.critMult + imp.critMultBoost);
  }
  if (imp.critFlatBonus) {
    next.critFlatBonus = Math.max(next.critFlatBonus ?? 0, imp.critFlatBonus);
  }
  if (imp.critMultiplyFlat) {
    next.critMultiplyFlat = true;
  }
  if (imp.critStepBoost) {
    next.critStepBoost = (next.critStepBoost ?? 0) + imp.critStepBoost;
  }
  if (imp.explodingDice) {
    next.explodingDice = true;
  }
  if (imp.overrideDamageType) {
    next.damageType = imp.overrideDamageType;
  }
  if (imp.extraDamage) {
    for (const part of imp.extraDamage.split(' + ')) {
      next.extraDamage = appendToken(next.extraDamage, part, ' + ');
    }
  }
  if (imp.extraEffect) {
    for (const part of imp.extraEffect.split('; ')) {
      next.extraEffect = appendToken(next.extraEffect, part, '; ');
    }
  }

  return next;
}

function revertWeaponImpactFromAttack(atk: AttackEntry, item: EquippedItem): AttackEntry {
  const imp = item.impact;
  const baseDef = ARMAS_OFICIAIS.find((w) => w.name.toLowerCase() === item.baseName.toLowerCase());
  const next: AttackEntry = {
    ...atk,
    name: item.baseName,
    weaponItemId: undefined,
  };
  if (!imp) return next;

  if (imp.atkBonus) next.bonus -= imp.atkBonus;
  if (imp.dmgBonus) next.damageBonus = Math.max(0, next.damageBonus - imp.dmgBonus);

  if (imp.dmgStepShift) {
    const shifted = shiftDamageDice(next.diceCount, next.diceSides, -imp.dmgStepShift);
    next.diceCount = shifted.count;
    next.diceSides = shifted.sides;
  }

  // Exact inverse of critMargin order: undo flat boost first, then undo double
  let margin = next.critMargin;
  if (imp.critMarginBoost) {
    margin += imp.critMarginBoost;
  }
  if (imp.doubleCritMargin) {
    const span = Math.max(1, 21 - margin);
    margin = 21 - Math.max(1, Math.round(span / 2));
  }
  next.critMargin = Math.max(12, Math.min(20, margin));

  if (imp.critMultBoost) {
    next.critMult = Math.max(2, next.critMult - imp.critMultBoost);
  }
  if (imp.critFlatBonus) {
    next.critFlatBonus = undefined;
  }
  if (imp.critMultiplyFlat) {
    next.critMultiplyFlat = undefined;
  }
  if (imp.critStepBoost) {
    const rem = (next.critStepBoost ?? 0) - imp.critStepBoost;
    next.critStepBoost = rem > 0 ? rem : undefined;
  }
  if (imp.explodingDice) {
    next.explodingDice = undefined;
  }
  if (imp.overrideDamageType && baseDef) {
    next.damageType = baseDef.damageType;
  }
  if (imp.extraDamage) {
    next.extraDamage = removeToken(next.extraDamage, imp.extraDamage, ' + ');
  }
  if (imp.extraEffect) {
    next.extraEffect = removeToken(next.extraEffect, imp.extraEffect, '; ');
  }

  return next;
}

function updateAbilityCDs(creature: Creature, oldCD: number, newCD: number): Creature['habilidades'] {
  if (oldCD === newCD) return creature.habilidades;
  const cdRegex = new RegExp(`\\bCD\\s+${oldCD}\\b`, 'g');
  return creature.habilidades.map((h) => ({
    ...h,
    description: h.description.replace(cdRegex, `CD ${newCD}`),
  }));
}

function applyCreatureWideImpact(
  creature: Creature,
  item: EquippedItem,
  hasArmorAfterAdd: boolean,
  direction: 1 | -1
): Creature {
  const imp: ItemCombatImpact | undefined = item.impact;
  if (!imp) return creature;

  let next = { ...creature };

  if (imp.defBonus) {
    next.defesa = Math.max(5, next.defesa + imp.defBonus * direction);
  }
  if (imp.unarmoredDefBonus && !hasArmorAfterAdd) {
    next.defesa = Math.max(5, next.defesa + imp.unarmoredDefBonus * direction);
  }
  if (imp.resBonus) {
    next.fortitude += imp.resBonus * direction;
    next.reflexos += imp.resBonus * direction;
    next.vontade += imp.resBonus * direction;
  }
  if (imp.cdBonus) {
    const oldCD = next.cd;
    const newCD = Math.max(10, next.cd + imp.cdBonus * direction);
    next.cd = newCD;
    next.habilidades = updateAbilityCDs(next, oldCD, newCD);
    if (next.conjuradorInfo) {
      next.conjuradorInfo = {
        ...next.conjuradorInfo,
        cd: Math.max(10, next.conjuradorInfo.cd + imp.cdBonus * direction),
      };
    }
  }
  if (imp.limitePMBonus && next.conjuradorInfo) {
    next.conjuradorInfo = {
      ...next.conjuradorInfo,
      limitePM: Math.max(1, next.conjuradorInfo.limitePM + imp.limitePMBonus * direction),
    };
  }
  if (imp.pvBonus) {
    const delta = imp.pvBonus * direction;
    next.pv = Math.max(1, next.pv + delta);
    next.pvAtual = Math.max(0, (next.pvAtual ?? creature.pv) + delta);
  }
  if (imp.pmBonus) {
    const delta = imp.pmBonus * direction;
    if (direction === 1) {
      if (next.pm === null) {
        next.pm = imp.pmBonus;
        next.pmAtual = imp.pmBonus;
      } else {
        next.pm += delta;
        next.pmAtual = (next.pmAtual ?? creature.pm ?? 0) + delta;
      }
    } else if (next.pm !== null) {
      const updated = next.pm + delta;
      if (updated <= 0 && !next.conjuradorInfo) {
        next.pm = null;
        next.pmAtual = undefined;
      } else {
        next.pm = Math.max(1, updated);
        next.pmAtual = Math.max(0, Math.min(next.pm, (next.pmAtual ?? next.pm) + delta));
      }
    }
  }
  if (imp.percepcaoBonus) {
    next.percepcao += imp.percepcaoBonus * direction;
  }
  if (imp.attrBonus) {
    const attrs: Attributes = { ...next.atributos };
    let skills = [...next.pericias];
    for (const [k, v] of Object.entries(imp.attrBonus)) {
      const key = k as keyof Attributes;
      if (v && attrs[key] !== null) {
        const delta = v * direction;
        attrs[key] = (attrs[key] as number) + delta;
        // Keep derived checks consistent with modified attributes
        if (key === 'des') next.iniciativa += delta;
        if (key === 'sab') next.percepcao += delta;
        skills = skills.map((s) => (s.attr === key ? { ...s, bonus: s.bonus + delta } : s));
      }
    }
    next.atributos = attrs;
    next.pericias = skills;
  }
  if (imp.skillBonus) {
    let skills = [...next.pericias];
    for (const [sName, sVal] of Object.entries(imp.skillBonus)) {
      const idx = skills.findIndex((s) => s.name === sName);
      if (direction === 1) {
        if (idx >= 0) {
          skills[idx] = { ...skills[idx], bonus: skills[idx].bonus + sVal };
        } else {
          const def = PERICIAS_LIST.find((p) => p.name === sName);
          if (def && next.atributos[def.attr] !== null) {
            const base = getHalfND(next.nd) + (next.atributos[def.attr] ?? 0);
            const sz = sName === 'Furtividade' ? TAMANHOS[next.tamanho].furtividade : 0;
            skills.push({
              name: sName,
              bonus: base + sz + sVal,
              attr: def.attr,
              extraNote: `item:${item.id}`,
            });
          }
        }
      } else if (idx >= 0) {
        if (skills[idx].extraNote === `item:${item.id}`) {
          skills.splice(idx, 1);
        } else {
          skills[idx] = { ...skills[idx], bonus: skills[idx].bonus - sVal };
        }
      }
    }
    skills.sort((a, b) => a.name.localeCompare(b.name));
    next.pericias = skills;
  }

  // Ranged or natural attack boosts from accessories (e.g. Braçadeiras do Arqueiro, Faixas do Pugilista)
  if (imp.rangedDmgBonus) {
    next.ataques = next.ataques.map((a) =>
      a.category === 'À Distância'
        ? { ...a, damageBonus: Math.max(0, a.damageBonus + imp.rangedDmgBonus! * direction) }
        : a
    );
  }
  if (imp.naturalAtkBonus || imp.naturalDmgBonus) {
    next.ataques = next.ataques.map((a) =>
      a.isNatural
        ? {
            ...a,
            bonus: a.bonus + (imp.naturalAtkBonus ?? 0) * direction,
            damageBonus: Math.max(0, a.damageBonus + (imp.naturalDmgBonus ?? 0) * direction),
          }
        : a
    );
  }

  // Special defenses
  if (imp.addDefesas && imp.addDefesas.length > 0) {
    if (direction === 1) {
      const defs = [...next.defesasEspeciais];
      for (const d of imp.addDefesas) {
        if (!defs.includes(d)) defs.push(d);
      }
      next.defesasEspeciais = defs;
    } else {
      next.defesasEspeciais = next.defesasEspeciais.filter((d) => !imp.addDefesas!.includes(d));
    }
  }

  // Movement
  if (imp.addMovement) {
    const tag = item.material && item.slot !== 'acessorio' ? item.material.toLowerCase() : item.baseName;
    next.deslocamento =
      direction === 1
        ? applyMovement(next.deslocamento, imp.addMovement, tag)
        : revertMovement(next.deslocamento, imp.addMovement, tag);
  }

  return next;
}

export function applyArsenalItemToCreature(
  creature: Creature,
  rawItem: EquippedItem,
  options?: { createAttackIfMissing?: boolean }
): Creature {
  const existingArsenal = creature.arsenal ?? [];
  const hadArmor = existingArsenal.some((i) => i.slot === 'armadura');
  let item = { ...rawItem };
  let next: Creature = { ...creature };

  // Dynamic official rule for Robe do Arquimago (JdA p. 345):
  // +5 + highest spell circle the caster can cast on Defesa, and half that bonus on Resistências
  if (item.baseName === 'Robe do Arquimago') {
    const casterLvl = next.conjuradorInfo?.nivel ?? Math.max(1, Math.floor(ndToNumeric(next.nd)));
    const levelCircle =
      casterLvl >= 17 ? 5 : casterLvl >= 13 ? 4 : casterLvl >= 9 ? 3 : casterLvl >= 5 ? 2 : 1;
    const listCircle = next.conjuradorInfo?.magias.length
      ? Math.max(...next.conjuradorInfo.magias.map((m) => m.circle))
      : 1;
    const maxCircle = Math.max(levelCircle, listCircle);
    const robe = computeRobeArquimagoStats(maxCircle);
    item = {
      ...item,
      combatEffect: robe.summary,
      impact: { defBonus: robe.defBonus, resBonus: robe.resBonus },
    };
  }

  // If adding armor while creature already had unarmored Bracelets, remove unarmored bonus
  if (item.slot === 'armadura' && !hadArmor) {
    for (const prev of existingArsenal) {
      if (prev.impact?.unarmoredDefBonus) {
        next.defesa = Math.max(5, next.defesa - prev.impact.unarmoredDefBonus);
      }
    }
  }

  const hasArmorNow = hadArmor || item.slot === 'armadura';

  // Weapon linking / attack creation
  if (item.slot === 'arma') {
    const matchIdx = item.linkedAttackId
      ? next.ataques.findIndex((a) => a.id === item.linkedAttackId)
      : -1;

    if (matchIdx >= 0) {
      next.ataques = next.ataques.map((a, idx) =>
        idx === matchIdx ? applyWeaponImpactToAttack(a, item) : a
      );
    } else if (options?.createAttackIfMissing) {
      const baseDef = ARMAS_OFICIAIS.find(
        (w) => w.name.toLowerCase() === item.baseName.toLowerCase()
      );
      const refRow = getStatRow(next.papel, next.nd);
      const baseSize = next.baseTamanho ?? next.tamanho;
      const sizeShift = TAMANHOS[baseSize].damageStepShift;
      const patamarBoost = getPatamarTier(next.patamar) >= 3 ? 1 : 0;
      const baseDice = shiftDamageDice(
        baseDef?.diceCount ?? 1,
        baseDef?.diceSides ?? 8,
        sizeShift + patamarBoost
      );
      const diceAvg = calcT20AverageDamage(baseDice.count, baseDice.sides, 0);
      const newAtkId = `atk_w_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
      const freshAtk: AttackEntry = {
        id: newAtkId,
        category: baseDef?.category ?? 'Corpo a Corpo',
        name: item.baseName,
        count: 1,
        bonus: refRow.ataque,
        diceCount: baseDice.count,
        diceSides: baseDice.sides,
        damageBonus: Math.max(0, refRow.danoMedio - diceAvg),
        damageType: baseDef?.damageType ?? 'corte',
        critMargin: baseDef?.critMargin ?? 20,
        critMult: baseDef?.critMult ?? 2,
        range: baseDef?.range,
        isNatural: false,
      };
      item.linkedAttackId = newAtkId;
      next.ataques = [...next.ataques, applyWeaponImpactToAttack(freshAtk, item)];
    }
  }

  next = applyCreatureWideImpact(next, item, hasArmorNow, 1);

  const nextArsenal = [...existingArsenal, item];
  next.arsenal = nextArsenal;
  next.equipamento = nextArsenal.map((i) => i.name);

  return next;
}

export function removeArsenalItemFromCreature(
  creature: Creature,
  itemId: string,
  options?: { keepAttack?: boolean }
): Creature {
  const existingArsenal = creature.arsenal ?? [];
  const item = existingArsenal.find((i) => i.id === itemId);
  if (!item) return creature;

  const hadArmor = existingArsenal.some((i) => i.slot === 'armadura');
  const nextArsenal = existingArsenal.filter((i) => i.id !== itemId);
  const hasArmorAfter = nextArsenal.some((i) => i.slot === 'armadura');

  let next: Creature = { ...creature };

  // Revert creature-wide effects
  next = applyCreatureWideImpact(next, item, hadArmor, -1);

  // If last armor was removed, re-enable any unarmored Bracelets bonus
  if (hadArmor && !hasArmorAfter) {
    for (const rem of nextArsenal) {
      if (rem.impact?.unarmoredDefBonus) {
        next.defesa += rem.impact.unarmoredDefBonus;
      }
    }
  }

  // Revert or remove linked weapon attack
  if (item.slot === 'arma') {
    const atkIdx = next.ataques.findIndex(
      (a) => a.id === item.linkedAttackId || a.weaponItemId === item.id
    );
    if (atkIdx >= 0) {
      if (!options?.keepAttack && next.ataques.length > 1 && next.ataques[atkIdx].id.startsWith('atk_w_')) {
        next.ataques = next.ataques.filter((_, idx) => idx !== atkIdx);
      } else {
        next.ataques = next.ataques.map((a, idx) =>
          idx === atkIdx ? revertWeaponImpactFromAttack(a, item) : a
        );
      }
    }
  }

  next.arsenal = nextArsenal;
  next.equipamento = nextArsenal.map((i) => i.name);
  return next;
}

export function stripAllArsenalImpacts(creature: Creature): Creature {
  if (!creature.arsenal || creature.arsenal.length === 0) return creature;
  let stripped = creature;
  for (let i = creature.arsenal.length - 1; i >= 0; i--) {
    stripped = removeArsenalItemFromCreature(stripped, creature.arsenal[i].id, {
      keepAttack: true,
    });
  }
  return stripped;
}

export function applyFullArsenal(creature: Creature, items: EquippedItem[]): Creature {
  let current: Creature = { ...creature, arsenal: [], equipamento: [] };
  for (const item of items) {
    current = applyArsenalItemToCreature(current, item, { createAttackIfMissing: false });
  }
  return current;
}

export function reEquipCreatureForND(
  creature: Creature,
  policyOverride?: ArsenalPolicy
): Creature {
  const policy: ArsenalPolicy = policyOverride ?? creature.arsenalNivel ?? 'Automático';
  const base = stripAllArsenalImpacts(creature);
  const isIncorporeal =
    base.defesasEspeciais.some((d) => d.toLowerCase().includes('incorpóreo')) ||
    base.habilidades.some((h) => h.name === 'Incorpóreo');
  const hasIntelligence = base.atributos.int !== null && base.atributos.int >= -3;

  const newItems = buildNDArsenal({
    nd: base.nd,
    papel: base.papel,
    tipo: base.tipo,
    funcao: base.funcao,
    bioma: base.bioma,
    tematica: base.tematica,
    defesaBase: base.defesa,
    chefeFinal: base.chefeFinal,
    isIncorporeal,
    hasIntelligence,
    hasMana: base.pm !== null,
    policy,
    weapons: base.ataques.map((a) => ({
      attackId: a.id,
      baseName: a.name,
      category: a.category,
      damageType: a.damageType,
      isNatural: Boolean(a.isNatural),
    })),
  });

  const equipped = applyFullArsenal(base, newItems);
  return {
    ...equipped,
    arsenalNivel: policy,
  };
}
