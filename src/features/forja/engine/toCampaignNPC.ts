import { Creature } from '../types/t20';
import { NPCStats, NPCAttack, NPCMagia, NPCHabilidade } from '@/types/adventure';

const CIRCLE_PM_COST: Record<number, number> = {
  1: 1,
  2: 3,
  3: 6,
  4: 10,
  5: 15,
};

function modToScore(mod: number | null): number {
  if (mod === null || Number.isNaN(mod)) return 10;
  return 10 + mod * 2;
}

function extractRD(defesasEspeciais: string[]): string | number {
  const rdEntries = defesasEspeciais
    .filter((d) => /\bRD\b|redu[çc][ãa]o\s+de\s+/i.test(d))
    .map((d) =>
      d
        .replace(/^redu[çc][ãa]o\s+de\s+dano\s*/i, '')
        .replace(/^redu[çc][ãa]o\s+de\s+/i, '')
        .replace(/^RD\s*/i, '')
        .trim()
    )
    .filter(Boolean);
  if (rdEntries.length === 0) return 0;
  return rdEntries.join(' • ');
}

function formatAttackDamage(atk: Creature['ataques'][number]): string {
  const bonusStr =
    atk.damageBonus > 0
      ? `+${atk.damageBonus}`
      : atk.damageBonus < 0
      ? `${atk.damageBonus}`
      : '';
  const base = `${atk.diceCount}d${atk.diceSides}${bonusStr} ${atk.damageType}`;
  return atk.extraDamage ? `${base} + ${atk.extraDamage}` : base;
}

export function getForjaNPCId(creatureId: string): string {
  return `forja_${creatureId}`;
}

export function convertForjaCreatureToNPC(creature: Creature): NPCStats {
  const ataques: NPCAttack[] = creature.ataques.map((atk) => {
    const sign = atk.bonus >= 0 ? `+${atk.bonus}` : `${atk.bonus}`;
    const critStr =
      atk.critMargin < 20
        ? `${atk.critMargin}/x${atk.critMult}`
        : `20/x${atk.critMult}`;
    const specials: string[] = [];
    if (atk.count > 1) specials.push(`${atk.count}× ataques por ação`);
    if (atk.extraEffect) specials.push(atk.extraEffect);
    if (atk.explodingDice) specials.push('Quitina Razza (dados explodem no máximo)');
    if (atk.critFlatBonus) specials.push(`Dilacerante (+${atk.critFlatBonus} no crítico)`);
    if (atk.critMultiplyFlat) specials.push('Lancinante (multiplica bônus no crítico)');

    return {
      nome: atk.count > 1 ? `${atk.name} (${atk.count}×)` : atk.name,
      teste: `${atk.category} ${sign}`,
      mod: atk.bonus,
      dano: formatAttackDamage(atk),
      tipo: atk.damageType,
      alcance: atk.range || atk.category,
      critico: critStr,
      especial: specials.length > 0 ? specials.join(' • ') : undefined,
    };
  });

  const magias: NPCMagia[] = (creature.conjuradorInfo?.magias || []).map((sp) => ({
    nome: `${sp.name} (${sp.circle}º círculo)`,
    custoPM: creature.conjuradorInfo?.semCusto ? 0 : (CIRCLE_PM_COST[sp.circle] ?? sp.circle),
    cd: creature.conjuradorInfo?.cd ?? creature.cd,
    escola: `${sp.tradition} • ${sp.school}`,
    desc: sp.summary,
  }));

  const habilidades: NPCHabilidade[] = creature.habilidades.map((hab) => ({
    nome: hab.name,
    tipoAcao: [
      hab.action,
      hab.recharge ? `Recarga: ${hab.recharge}` : null,
    ]
      .filter(Boolean)
      .join(' • '),
    custoPM: hab.pmCost,
    desc: hab.description,
  }));

  // Perícias base + perícias extras sem duplicar
  const skillsMap = new Map<string, number>();
  skillsMap.set('Iniciativa', creature.iniciativa);
  skillsMap.set('Percepção', creature.percepcao);
  skillsMap.set('Fortitude', creature.fortitude);
  skillsMap.set('Reflexos', creature.reflexos);
  skillsMap.set('Vontade', creature.vontade);
  for (const sk of creature.pericias) {
    if (!skillsMap.has(sk.name)) {
      skillsMap.set(sk.name, sk.bonus);
    }
  }
  const pericias = Array.from(skillsMap.entries()).map(([nome, mod]) => ({ nome, mod }));

  const equipamentos = [
    ...creature.equipamento,
    ...(creature.arsenal || []).map(
      (item) => `${item.name}${item.combatEffect ? ` — ${item.combatEffect}` : ''}`
    ),
  ];

  const roleParts: string[] = [creature.funcao, creature.papel];
  if (creature.chefeFinal) roleParts.push('Chefe Final');
  if (creature.bando) roleParts.push('Bando');

  const fortSign = creature.fortitude >= 0 ? `+${creature.fortitude}` : `${creature.fortitude}`;
  const refSign = creature.reflexos >= 0 ? `+${creature.reflexos}` : `${creature.reflexos}`;
  const vonSign = creature.vontade >= 0 ? `+${creature.vontade}` : `${creature.vontade}`;

  return {
    id: getForjaNPCId(creature.id),
    name: creature.name,
    role: roleParts.join(' • '),
    category: creature.chefeFinal || creature.funcao === 'Chefão' ? 'antagonista' : 'ameaca',
    nd: creature.nd,
    tipo: creature.subtipo ? `${creature.tipo} (${creature.subtipo})` : creature.tipo,
    tamanho: creature.tamanho,
    deslocamento: creature.deslocamento,
    aventura: 'Forja de Ameaças',
    description:
      creature.concept ||
      `${creature.tipo} (${creature.papel} • ${creature.funcao}) criado na Forja de Ameaças. Patamar ${creature.patamar}, Bioma ${creature.bioma}, Temática ${creature.tematica}.`,
    atributos: {
      for: modToScore(creature.atributos.for),
      des: modToScore(creature.atributos.des),
      con: modToScore(creature.atributos.con),
      int: modToScore(creature.atributos.int),
      sab: modToScore(creature.atributos.sab),
      car: modToScore(creature.atributos.car),
    },
    pericias,
    combatStats: {
      pv: creature.pv,
      pm: creature.pm ?? 0,
      defesa: creature.defesa,
      iniciativa: creature.iniciativa,
      rd: extractRD(creature.defesasEspeciais),
      sentidos: creature.sentidos.length > 0 ? creature.sentidos.join(', ') : undefined,
      resistencias: [
        `Fort ${fortSign}, Ref ${refSign}, Von ${vonSign}`,
        `CD de Habilidades: ${creature.cd}`,
        ...creature.defesasEspeciais,
      ],
      ataques,
      magias: magias.length > 0 ? magias : undefined,
      habilidades,
      equipamento: equipamentos,
    },
    equipamentos,
    taticas: [
      `Papel em combate: ${creature.papel} (${creature.funcao}, ND ${creature.nd}, CD ${creature.cd}).`,
      creature.bando && creature.bandoDesc ? `Bando: ${creature.bandoDesc}` : null,
      creature.conjuradorInfo
        ? `Conjurador ${creature.conjuradorInfo.tradition} (Nível ${creature.conjuradorInfo.nivel}, CD ${creature.conjuradorInfo.cd}, Limite ${creature.conjuradorInfo.limitePM} PM).`
        : null,
    ]
      .filter(Boolean)
      .join(' '),
    roleplay: {
      personalidade: `Criatura forjada sob a temática ${creature.tematica} (${creature.bioma}).`,
      notasMestre: [
        `XP: ${creature.xp.toLocaleString('pt-BR')} • Tesouro: ${creature.tesouro}.`,
        creature.recursoNatural
          ? `Recurso Natural: ${creature.recursoNatural.quantity}× ${creature.recursoNatural.type} (Extração CD ${creature.recursoNatural.extractCD}, ${creature.recursoNatural.valueLabel}).`
          : null,
      ]
        .filter(Boolean)
        .join(' '),
    },
  };
}
