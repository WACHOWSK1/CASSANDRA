import {
  AbilityEntry,
  AttackEntry,
  Attributes,
  BiomaKey,
  BossData,
  Creature,
  FuncaoNarrativa,
  GeneratorFilters,
  NDKey,
  NaturalResource,
  PapelCombate,
  Patamar,
  ResistKey,
  SkillEntry,
  SpellItem,
  StatOffsets,
  TamanhoCriatura,
  TematicaKey,
  TipoCriatura,
  TreasureCategory,
} from '../types/t20';
import {
  ARMAS_NATURAIS,
  ARMAS_OFICIAIS,
  PERICIAS_LIST,
  RECURSO_DESCRICOES,
  RECURSO_VALOR_PATAMAR,
  RECURSOS_POR_TIPO,
  TAMANHOS,
  TIPOS_CRIATURA,
  bumpSize,
  calcT20AverageDamage,
  getHalfND,
  getPatamar,
  getPatamarTier,
  getStatRow,
  getTrainingBonus,
  getXPForND,
  ndToNumeric,
  shiftDamageDice,
  shiftND,
} from '../data/tables';
import { ABILITY_TEMPLATES, AbilityContext, instantiateAbility } from '../data/abilities';
import { ARENAS_OFICIAIS, RECURSOS_ARENA_OFICIAIS, getBossRD } from '../data/bosses';
import { buildNDArsenal } from '../data/magicItems';
import {
  applyFullArsenal,
  reEquipCreatureForND,
  stripAllArsenalImpacts,
} from './arsenalEffects';
import { calcExtraDamageAvg } from './dice';
import spellsData from '../data/generated/spells.json';

const ALL_SPELLS = spellsData as SpellItem[];

export const DEFAULT_OFFSETS: StatOffsets = {
  ataque: 0,
  dano: 0,
  defesa: 0,
  pv: 0,
  resistencias: 0,
  cd: 0,
};

export const DEFAULT_FILTERS: GeneratorFilters = {
  nd: '5',
  papel: 'Solo',
  tipo: 'Humanoide',
  subtipo: '',
  tamanho: 'Automático',
  funcao: 'Combatente',
  bioma: 'Masmorra',
  tematica: 'Natural',
  bando: false,
  chefeFinal: false,
  offsets: { ...DEFAULT_OFFSETS },
  resistOrder: ['Fort', 'Ref', 'Von'],
  numAttacks: 2,
  attackStyle: 'Automático',
  includeSecondaryAttack: false,
  hasMana: 'Automático',
  tesouro: 'Automático',
  includeNaturalResource: true,
  arsenalNivel: 'Automático',
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function uid(): string {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

// =========================================================================
// FLAVOR & NAMING TABLES (Authentic Arton / Tormenta20 flavor)
// =========================================================================
const NAME_CORES: Record<TipoCriatura, Record<FuncaoNarrativa, string[]>> = {
  Animal: {
    Combatente: ['Predador', 'Fera', 'Lobo Atroz', 'Gorlogg', 'Carcaju Gigante', 'Presa-Sangrenta'],
    'Conjurador Arcano': ['Fera Mística', 'Coruja Astral', 'Serpente Rúnica'],
    'Conjurador Divino': ['Guardião Selvagem', 'Cervo de Allihanna', 'Fera Totêmica'],
    Trapaceiro: ['Pantera Sombria', 'Víbora Espreitadora', 'Chacal Ligeiro'],
    Assecla: ['Cão Selvagem', 'Lobo da Alcateia', 'Rato Atroz', 'Lagarto Caçador'],
    Capitão: ['Macho Alfa', 'Matriarca da Alcateia', 'Rei da Manada'],
    Chefão: ['Besta Ancestral', 'Fera Primordial', 'Tirano das Selvas'],
  },
  Construto: {
    Combatente: ['Golem de Guerra', 'Colosso Blindado', 'Guardião de Pedra', 'Autômato Pesado'],
    'Conjurador Arcano': ['Golem Rúnico', 'Autômato Arcano', 'Sentinela de Cristal'],
    'Conjurador Divino': ['Instrumento Divino', 'Estátua Consagrada', 'Forjado Litúrgico'],
    Trapaceiro: ['Gárgula Espreitadora', 'Autômato Sombrio', 'Mímico Mecânico'],
    Assecla: ['Soldado Mecânico', 'Drono de Bronze', 'Autômato Sentinela'],
    Capitão: ['Comandante de Ferro', 'Arconte Mecânico', 'Kishin Tático'],
    Chefão: ['Colosso Supremo', 'Golem Ancestral', 'Baluarte Imortal'],
  },
  Espírito: {
    Combatente: ['Carvarel', 'Guardião Planar', 'Elemental Furioso', 'Cavaleiro Etéreo'],
    'Conjurador Arcano': ['Gênio Arcano', 'Fada Encantadora', 'Tecelão Planar'],
    'Conjurador Divino': ['Arauto Celestial', 'Emissário Divino', 'Anjo Vingador'],
    Trapaceiro: ['Diabrete Astuto', 'Aucharai', 'Fada Travessa', 'Súcubo Sombria'],
    Assecla: ['Diabrete Menor', 'Fagulha Elemental', 'Servo Planar'],
    Capitão: ['General Abissal', 'Comandante Celestial', 'Soberano Elemental'],
    Chefão: ['Lorde Planar', 'Aspecto Primordial', 'Arqui-Elemental'],
  },
  Humanoide: {
    Combatente: ['Gladiador', 'Espadachim', 'Saqueador', 'Caçador', 'Mercenário', 'Campeão'],
    'Conjurador Arcano': ['Arcanista', 'Bruxo', 'Mago de Batalha', 'Feiticeiro', 'Alquimista'],
    'Conjurador Divino': ['Clérigo', 'Sacerdote', 'Inquisidor', 'Xamã', 'Capelão de Guerra'],
    Trapaceiro: ['Assassino', 'Gatuno', 'Espião', 'Pistoleiro', 'Corsário', 'Charlatão'],
    Assecla: ['Bandido', 'Capanga', 'Soldado', 'Recruta', 'Salteador', 'Patrulheiro'],
    Capitão: ['Capitão', 'Centurião', 'Líder de Bando', 'Comandante', 'Chefe de Guerra'],
    Chefão: ['Senhor da Guerra', 'Grão-Mestre', 'Tirano', 'Lorde Renegado'],
  },
  Monstro: {
    Combatente: ['Devorador', 'Mantícora', 'Troll Brutal', 'Quimera', 'Serpe', 'Hidra'],
    'Conjurador Arcano': ['Dragão Arcano', 'Aberração Psíquica', 'Nagah Mística'],
    'Conjurador Divino': ['Dragão Profano', 'Totem Vivo', 'Besta Consagrada'],
    Trapaceiro: ['Mímico', 'Tigre-de-Hyninn', 'Predador Camaleônico', 'Aranha Tecelã'],
    Assecla: ['Cria Aberrante', 'Limo Voraz', 'Verme Rastejante', 'Estirge'],
    Capitão: ['Matriarca', 'Rainha da Ninhada', 'Alfa Monstruoso'],
    Chefão: ['Dragão Ancestral', 'Kaiju Desperto', 'Terror Primordial', 'Rei-Tirano'],
  },
  'Morto-vivo': {
    Combatente: ['Cavaleiro Tumular', 'Carniçal Voraz', 'Múmia Guardiã', 'Ogro Esqueleto'],
    'Conjurador Arcano': ['Lich', 'Necromante Imortal', 'Fantasma Arcano'],
    'Conjurador Divino': ['Sacerdote de Tenebra', 'Bispo Cadavérico', 'Profeta das Cinzas'],
    Trapaceiro: ['Aparição', 'Mortalha', 'Vampiro Espreitador', 'Sombra Fúnebre'],
    Assecla: ['Esqueleto', 'Zumbi', 'Garra-Zumbi', 'Carniçal Menor'],
    Capitão: ['Senhor das Múmias', 'Lorde Vampiro', 'General Esqueleto'],
    Chefão: ['Arquilich', 'Necrodraco', 'Cemitério Vivo', 'Soberano dos Mortos'],
  },
};

const THEME_EPITHETS: Record<TematicaKey, string[]> = {
  Natural: ['', 'das Profundezas', 'Selvagem', 'Veterano', 'de Elite', 'Ancestral'],
  Tormenta: ['da Tormenta', 'Rubro', 'Corrompido', 'de Aharadak', 'Lefeu'],
  Fogo: ['das Chamas', 'Incandescente', 'de Sckhar', 'Ígneo', 'da Forja'],
  Frio: ['das Uivantes', 'Glacial', 'de Beluhga', 'do Gelo Eterno', 'Invernal'],
  Acido: ['Peçonhento', 'Cáustico', 'de Sszzaas', 'Corrosivo', 'Víbora'],
  Eletricidade: ['da Tempestade', 'Voltaico', 'do Trovão', 'de Hydora', 'Fulgurante'],
  Trevas: ['de Tenebra', 'Sombrio', 'da Meia-Noite', 'Profano', 'de Aslothia'],
  Luz: ['Radiante', 'de Azgher', 'Celestial', 'da Alvorada', 'Consagrado'],
  Selvagem: ['de Megalokk', 'Indomável', 'Primal', 'de Galrasia', 'Voraz'],
  Guerra: ['de Arsenal', 'de Thwor', 'Blindado', 'Sanguinário', 'Implacável'],
  Caos: ['de Nimb', 'de Hyninn', 'Inconstante', 'Ilusório', 'Insano'],
  Arcano: ['de Wynna', 'Rúnico', 'do Éter', 'Hermético', 'de Vectora'],
  Marinho: ['do Oceano', 'Abissal', 'dos Recifes', 'da Maré', 'das Profundezas'],
};

const BIOME_EPITHETS: Partial<Record<BiomaKey, string>> = {
  Masmorra: 'das Catacumbas',
  Floresta: 'da Selva',
  Ermos: 'dos Ermos',
  Montanha: 'das Sanguinárias',
  Artico: 'das Uivantes',
  Deserto: 'de Halak-Tûr',
  Pantano: 'do Charco',
  Aquatico: 'dos Três Mares',
  Urbano: 'de Valkaria',
  Tormenta: 'da Tempestade Rubra',
  Aslothia: 'de Aslothia',
  Tauron: 'de Tapista',
  Purista: 'da Supremacia',
  Planar: 'do Éter Divino',
};

// Returns both individual baseSize (for weapons/resources per p. 388!) and effectiveSize (bumped for Bando)
function chooseSizes(
  filterSize: TamanhoCriatura | 'Automático',
  tipo: TipoCriatura,
  subtipo: string,
  ndNum: number,
  chefeFinal: boolean,
  bando: boolean
): { baseSize: TamanhoCriatura; effectiveSize: TamanhoCriatura } {
  let baseSize: TamanhoCriatura;
  if (filterSize !== 'Automático') {
    baseSize = filterSize;
  } else {
    const lowSub = subtipo.toLowerCase();
    if (['goblin', 'kobold', 'hynne', 'diabrete', 'sílfide'].some((s) => lowSub.includes(s))) {
      baseSize = 'Pequeno';
    } else if (['ogro', 'gigante', 'centauro', 'troll', 'dragão', 'kaiju'].some((s) => lowSub.includes(s))) {
      baseSize = ndNum >= 15 ? 'Colossal' : ndNum >= 9 ? 'Enorme' : 'Grande';
    } else if (tipo === 'Humanoide') {
      baseSize = 'Médio';
    } else if (tipo === 'Monstro' || tipo === 'Construto') {
      if (ndNum >= 17) baseSize = 'Colossal';
      else if (ndNum >= 11) baseSize = 'Enorme';
      else if (ndNum >= 5) baseSize = 'Grande';
      else baseSize = 'Médio';
    } else if (tipo === 'Animal') {
      baseSize = ndNum >= 7 ? 'Enorme' : ndNum >= 3 ? 'Grande' : 'Médio';
    } else {
      baseSize = chefeFinal && ndNum >= 10 ? 'Grande' : 'Médio';
    }
  }
  const effectiveSize = bando ? bumpSize(baseSize, 1) : baseSize;
  return { baseSize, effectiveSize };
}

function buildMovement(
  tipo: TipoCriatura,
  size: TamanhoCriatura,
  funcao: FuncaoNarrativa,
  bioma: BiomaKey,
  tematica: TematicaKey,
  isIncorporeal: boolean
): string {
  if (isIncorporeal) {
    const fly = size === 'Minúsculo' || size === 'Pequeno' ? 12 : 9;
    return `voo ${fly}m (${Math.round(fly / 1.5)}q)`;
  }

  const isFast = funcao === 'Trapaceiro' || tipo === 'Animal' || tematica === 'Eletricidade';
  const isSlow = tipo === 'Construto' || tipo === 'Morto-vivo';

  let base = 9;
  if (size === 'Minúsculo' || size === 'Pequeno') base = isFast ? 9 : 6;
  else if (size === 'Médio') base = isFast ? 12 : isSlow ? 6 : 9;
  else base = isFast ? 15 : isSlow ? 9 : 12;

  if (tipo === 'Animal') base = Math.min(18, base + 3);

  const parts: string[] = [`${base}m (${Math.round(base / 1.5)}q)`];

  if (bioma === 'Aquatico' || tematica === 'Marinho') {
    const swim = Math.max(12, base + 3);
    parts.push(`natação ${swim}m (${Math.round(swim / 1.5)}q)`);
  }
  if (
    bioma === 'Planar' ||
    tipo === 'Espírito' ||
    tematica === 'Luz' ||
    (tipo === 'Monstro' && (tematica === 'Fogo' || tematica === 'Eletricidade'))
  ) {
    const fly = Math.min(36, Math.max(12, base + 6));
    parts.push(`voo ${fly}m (${Math.round(fly / 1.5)}q)`);
  } else if (bioma === 'Floresta' || bioma === 'Montanha' || bioma === 'Masmorra') {
    if (tipo === 'Animal' || tipo === 'Monstro' || funcao === 'Trapaceiro') {
      const climb = Math.max(6, base - 3);
      parts.push(`escalada ${climb}m (${Math.round(climb / 1.5)}q)`);
    }
  } else if (bioma === 'Deserto' && (tipo === 'Monstro' || tipo === 'Animal')) {
    parts.push(`escavação 6m (4q)`);
  }

  return parts.join(', ');
}

function buildAttributes(
  tipo: TipoCriatura,
  funcao: FuncaoNarrativa,
  baseSize: TamanhoCriatura,
  ndNum: number,
  isIncorporeal: boolean
): Attributes {
  const scale = Math.min(6, Math.floor(ndNum / 4));
  const sizeStrBonus =
    baseSize === 'Colossal' ? 6 : baseSize === 'Enorme' ? 4 : baseSize === 'Grande' ? 2 : baseSize === 'Minúsculo' ? -2 : 0;
  const sizeDexBonus =
    baseSize === 'Colossal' ? -2 : baseSize === 'Enorme' ? -1 : baseSize === 'Pequeno' ? 1 : baseSize === 'Minúsculo' ? 2 : 0;

  const attrs: Attributes = {
    for: 2 + scale + sizeStrBonus,
    des: 1 + Math.floor(scale / 2) + sizeDexBonus,
    con: 2 + scale + Math.floor(sizeStrBonus / 2),
    int: 0,
    sab: 1 + Math.floor(scale / 3),
    car: 0,
  };

  if (funcao === 'Combatente' || funcao === 'Chefão') {
    attrs.for = (attrs.for ?? 0) + 2;
    attrs.con = (attrs.con ?? 0) + 2;
  } else if (funcao === 'Conjurador Arcano') {
    attrs.for = Math.max(-1, 0 + sizeStrBonus);
    attrs.int = 3 + scale;
    attrs.car = 2 + Math.floor(scale / 2);
    attrs.sab = 1 + Math.floor(scale / 2);
  } else if (funcao === 'Conjurador Divino') {
    attrs.sab = 3 + scale;
    attrs.car = 2 + Math.floor(scale / 2);
    attrs.con = (attrs.con ?? 0) + 1;
  } else if (funcao === 'Trapaceiro') {
    attrs.des = (attrs.des ?? 0) + 3;
    attrs.int = 2 + Math.floor(scale / 2);
    attrs.car = 2 + Math.floor(scale / 2);
    attrs.for = Math.max(0, 1 + sizeStrBonus);
  } else if (funcao === 'Capitão') {
    attrs.car = 3 + scale;
    attrs.int = 2 + Math.floor(scale / 2);
    attrs.for = (attrs.for ?? 0) + 1;
  }

  // Official Type rules (Ameaças de Arton pp. 13-14)
  if (tipo === 'Animal') {
    if (funcao !== 'Conjurador Arcano' && funcao !== 'Conjurador Divino') {
      attrs.int = -4;
      attrs.car = -2;
    }
  } else if (tipo === 'Construto') {
    if (funcao !== 'Conjurador Arcano' && funcao !== 'Capitão') {
      attrs.int = null;
    }
    attrs.car = -5;
  } else if (tipo === 'Morto-vivo' && funcao === 'Assecla') {
    attrs.int = null;
    attrs.car = -3;
  } else if (tipo === 'Monstro' && funcao === 'Assecla') {
    attrs.int = -4;
    attrs.car = -3;
  }

  // Official Incorpóreo rule (Ameaças de Arton p. 16): Força nula
  if (isIncorporeal) {
    attrs.for = null;
    attrs.des = Math.max(2, (attrs.des ?? 1) + 2);
  }

  return attrs;
}

// Compute dice + bonus matching the official Table 2-3 Dano Médio!
// IMPORTANT: Uses baseSize (NOT Bando bumped size) per Ameaças de Arton p. 388!
function buildAttacks(
  filters: GeneratorFilters,
  tipo: TipoCriatura,
  baseSize: TamanhoCriatura,
  ataqueBonus: number,
  targetDanoMedio: number,
  patamar: Patamar,
  papel: PapelCombate,
  nd: NDKey,
  isIncorporeal: boolean
): { attacks: AttackEntry[]; weaponNames: string[] } {
  const numAttacks = filters.numAttacks;
  const perAttackTarget = Math.max(3, Math.round(targetDanoMedio / numAttacks));
  const useNatural =
    isIncorporeal ||
    tipo === 'Animal' ||
    tipo === 'Monstro' ||
    (tipo === 'Construto' && filters.funcao !== 'Capitão') ||
    (tipo === 'Morto-vivo' && filters.funcao === 'Assecla');

  const sizeInfo = TAMANHOS[baseSize];
  const patamarStepBoost = Math.max(0, getPatamarTier(patamar) - 1);
  const attacks: AttackEntry[] = [];
  const weaponNames: string[] = [];

  const elementalTypeMap: Partial<Record<TematicaKey, string>> = {
    Tormenta: 'ácido',
    Fogo: 'fogo',
    Frio: 'frio',
    Acido: 'ácido',
    Eletricidade: 'eletricidade',
    Trevas: 'trevas',
    Luz: 'luz',
    Arcano: 'essência',
  };
  const elemDmg = elementalTypeMap[filters.tematica];

  const style =
    filters.attackStyle !== 'Automático'
      ? filters.attackStyle
      : filters.funcao === 'Trapaceiro' && tipo === 'Humanoide'
        ? 'Misto'
        : 'Corpo a Corpo';

  const primaryCategory: 'Corpo a Corpo' | 'À Distância' =
    style === 'À Distância' ? 'À Distância' : 'Corpo a Corpo';

  if (isIncorporeal && primaryCategory === 'Corpo a Corpo') {
    const baseDice = shiftDamageDice(1, 6, Math.min(2, patamarStepBoost));
    const diceAvg = calcT20AverageDamage(baseDice.count, baseDice.sides, 0);
    const dmgType = elemDmg || 'trevas';
    const dmgBonus = Math.max(0, perAttackTarget - diceAvg);
    attacks.push({
      id: uid(),
      category: 'Corpo a Corpo',
      name: dmgType === 'trevas' ? 'Toque espectral' : `Toque de ${dmgType}`,
      count: numAttacks,
      bonus: ataqueBonus,
      diceCount: baseDice.count,
      diceSides: baseDice.sides,
      damageBonus: dmgBonus,
      damageType: dmgType,
      critMargin: 20,
      critMult: 2,
      isNatural: true,
    });
  } else if (useNatural && primaryCategory === 'Corpo a Corpo') {
    const preferredNat =
      tipo === 'Construto'
        ? ARMAS_NATURAIS.filter((w) => ['Pancada', 'Marrada'].includes(w.name))
        : filters.tematica === 'Acido' || filters.tematica === 'Tormenta'
          ? ARMAS_NATURAIS.filter((w) => ['Mordida', 'Ferrão', 'Garra', 'Tentáculo'].includes(w.name))
          : filters.tematica === 'Marinho'
            ? ARMAS_NATURAIS.filter((w) => ['Mordida', 'Tentáculo', 'Pinça', 'Cauda'].includes(w.name))
            : ARMAS_NATURAIS.filter((w) => ['Mordida', 'Garra', 'Chifres', 'Cauda', 'Pancada'].includes(w.name));

    const chosen = pickRandom(preferredNat);
    const baseDice = shiftDamageDice(1, 6, sizeInfo.damageStepShift + Math.min(2, patamarStepBoost));
    const diceAvg = calcT20AverageDamage(baseDice.count, baseDice.sides, 0);

    let extraDmgStr: string | undefined;
    let extraAvg = 0;
    if (elemDmg && perAttackTarget >= 16) {
      const elemCount = getPatamarTier(patamar) >= 3 ? 2 : 1;
      extraDmgStr = `${elemCount}d6 ${elemDmg}`;
      extraAvg = calcExtraDamageAvg(extraDmgStr);
    }

    const dmgBonus = Math.max(0, perAttackTarget - diceAvg - extraAvg);
    attacks.push({
      id: uid(),
      category: 'Corpo a Corpo',
      name: numAttacks > 1 ? chosen.plural.charAt(0).toUpperCase() + chosen.plural.slice(1) : chosen.name,
      count: numAttacks,
      bonus: ataqueBonus,
      diceCount: baseDice.count,
      diceSides: baseDice.sides,
      damageBonus: dmgBonus,
      damageType: chosen.damageType,
      critMargin: 20,
      critMult: 2,
      extraDamage: extraDmgStr,
      isNatural: true,
    });
  } else {
    let pool = ARMAS_OFICIAIS.filter((w) => w.category === primaryCategory);
    if (filters.funcao === 'Conjurador Arcano') {
      const cPool = pool.filter((w) => w.tags.includes('conjurador') || w.tags.includes('leve'));
      if (cPool.length) pool = cPool;
    } else if (filters.funcao === 'Conjurador Divino') {
      const dPool = pool.filter((w) => w.tags.includes('divino') || w.tags.includes('marcial'));
      if (dPool.length) pool = dPool;
    } else if (filters.funcao === 'Trapaceiro') {
      const tPool = pool.filter((w) => w.tags.includes('furtivo') || w.tags.includes('agil') || w.tags.includes('fogo'));
      if (tPool.length) pool = tPool;
    } else if (filters.bioma === 'Purista') {
      const pPool = pool.filter((w) => w.tags.includes('purista') || w.tags.includes('guerra'));
      if (pPool.length) pool = pPool;
    } else if (filters.bioma === 'Tauron') {
      const mPool = pool.filter((w) => w.tags.includes('tauron') || w.tags.includes('marcial'));
      if (mPool.length) pool = mPool;
    }

    const weapon = pickRandom(pool);
    weaponNames.push(weapon.name);
    const shifted = shiftDamageDice(
      weapon.diceCount,
      weapon.diceSides,
      sizeInfo.damageStepShift + (getPatamarTier(patamar) >= 3 ? 1 : 0)
    );
    const diceAvg = calcT20AverageDamage(shifted.count, shifted.sides, 0);

    let extraDmgStr: string | undefined;
    let extraAvg = 0;
    // Forged weapons at ND 9+ with Superior/Magic arsenal get authentic elemental damage from
    // enchantments/materials (Flamejante, Congelante, Tumular, Matéria vermelha, etc.) instead of generic extra dice.
    const weaponGetsMagicEnchants =
      (filters.arsenalNivel ?? 'Automático') !== 'Comum' &&
      ((filters.arsenalNivel ?? 'Automático') === 'Mágico' || ndToNumeric(nd) >= 9);
    if (elemDmg && perAttackTarget >= 18 && !weaponGetsMagicEnchants) {
      const elemCount = getPatamarTier(patamar) >= 3 ? 2 : 1;
      extraDmgStr = `${elemCount}d6 ${elemDmg}`;
      extraAvg = calcExtraDamageAvg(extraDmgStr);
    }

    const dmgBonus = Math.max(0, perAttackTarget - diceAvg - extraAvg);
    attacks.push({
      id: uid(),
      category: weapon.category,
      name: weapon.name,
      count: numAttacks,
      bonus: ataqueBonus,
      diceCount: shifted.count,
      diceSides: shifted.sides,
      damageBonus: dmgBonus,
      damageType: weapon.damageType,
      critMargin: weapon.critMargin,
      critMult: weapon.critMult,
      range: weapon.range,
      extraDamage: extraDmgStr,
      isNatural: false,
    });
  }

  // Secondary complementary attack (Passo 4: 2 NDs below)
  if (filters.includeSecondaryAttack || style === 'Misto') {
    const secND = shiftND(nd, -2);
    const secRow = getStatRow(papel, secND);
    const secCat: 'Corpo a Corpo' | 'À Distância' =
      primaryCategory === 'Corpo a Corpo' ? 'À Distância' : 'Corpo a Corpo';

    if (useNatural && secCat === 'À Distância') {
      const dice = shiftDamageDice(1, 6, Math.min(2, patamarStepBoost));
      const dAvg = calcT20AverageDamage(dice.count, dice.sides, 0);
      attacks.push({
        id: uid(),
        category: 'À Distância',
        name: elemDmg ? `Disparo de ${elemDmg}` : 'Espinhos / Projétil Natural',
        count: 1,
        bonus: secRow.ataque,
        diceCount: dice.count,
        diceSides: dice.sides,
        damageBonus: Math.max(0, secRow.danoMedio - dAvg),
        damageType: elemDmg || 'perfuração',
        critMargin: 20,
        critMult: 2,
        range: 'Médio',
        isNatural: true,
      });
    } else {
      const secPool = ARMAS_OFICIAIS.filter((w) => w.category === secCat);
      const secWeapon = pickRandom(secPool);
      weaponNames.push(secWeapon.name);
      const shifted = shiftDamageDice(secWeapon.diceCount, secWeapon.diceSides, sizeInfo.damageStepShift);
      const dAvg = calcT20AverageDamage(shifted.count, shifted.sides, 0);
      attacks.push({
        id: uid(),
        category: secWeapon.category,
        name: secWeapon.name,
        count: 1,
        bonus: secRow.ataque,
        diceCount: shifted.count,
        diceSides: shifted.sides,
        damageBonus: Math.max(0, secRow.danoMedio - dAvg),
        damageType: secWeapon.damageType,
        critMargin: secWeapon.critMargin,
        critMult: secWeapon.critMult,
        range: secWeapon.range,
        isNatural: false,
      });
    }
  }

  return { attacks, weaponNames };
}

function selectSpells(
  tradition: 'Arcana' | 'Divina',
  ndNum: number,
  tematica: TematicaKey
): SpellItem[] {
  const maxCircle =
    ndNum >= 17 ? 5 : ndNum >= 13 ? 4 : ndNum >= 9 ? 3 : ndNum >= 5 ? 2 : 1;
  const totalCount = Math.min(8, Math.max(3, maxCircle + 2));

  const eligible = ALL_SPELLS.filter(
    (s) =>
      s.circle <= maxCircle &&
      (s.tradition === tradition || s.tradition === 'Universal')
  );

  const preferredKeywords: Record<TematicaKey, string[]> = {
    Natural: ['Escudo', 'Curar', 'Bola', 'Seta', 'Névoa', 'Armadura', 'Velocidade'],
    Tormenta: ['Rubro', 'Tormenta', 'Amedrontar', 'Desespero', 'Ácid', 'Trevas', 'Mente'],
    Fogo: ['Fogo', 'Chama', 'Ígnea', 'Meteoro', 'Solar', 'Açoite'],
    Frio: ['Gélido', 'Glacial', 'Polar', 'Uivantes', 'Neve', 'Muralha'],
    Acido: ['Ácid', 'Corrosivo', 'Miasma', 'Enxame', 'Teia', 'Podridão'],
    Eletricidade: ['Chocante', 'Relâmpago', 'Tempestade', 'Voo', 'Velocidade'],
    Trevas: ['Trevas', 'Mortos', 'Vampírico', 'Crânio', 'Escuridão', 'Profanar', 'Morte', 'Sombras'],
    Luz: ['Luz', 'Solar', 'Curar', 'Consagrar', 'Azgher', 'Bênção', 'Oração', 'Salvação'],
    Selvagem: ['Animal', 'Plantas', 'Natureza', 'Físico', 'Terremoto', 'Potência'],
    Guerra: ['Arsenal', 'Arma', 'Heroísmo', 'Guerra', 'Escudo', 'Oração', 'Velocidade'],
    Caos: ['Ilusão', 'Confus', 'Espelhada', 'Invisibilidade', 'Sussurros', 'Disfarce', 'Caleidoscópica'],
    Arcano: ['Dissipar', 'Mana', 'Campo', 'Seta', 'Teletransporte', 'Desintegrar', 'Antimagia'],
    Marinho: ['Água', 'Névoa', 'Tempestade', 'Clima', 'Gélido', 'Suporte'],
  };

  const kws = preferredKeywords[tematica] || [];
  const scored = eligible.map((sp) => {
    let score = Math.random() * 2;
    if (sp.circle === maxCircle) score += 2.5;
    if (sp.circle === maxCircle - 1) score += 1.5;
    if (
      kws.some(
        (k) =>
          sp.name.toLowerCase().includes(k.toLowerCase()) ||
          sp.summary.toLowerCase().includes(k.toLowerCase())
      )
    ) {
      score += 4;
    }
    return { sp, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const picked = scored.slice(0, totalCount).map((x) => x.sp);
  // Guarantee at least 1 signature spell of the caster's highest available circle
  if (maxCircle > 1 && !picked.some((s) => s.circle === maxCircle)) {
    const topMax = scored.find((x) => x.sp.circle === maxCircle)?.sp;
    if (topMax && picked.length > 0) {
      picked[picked.length - 1] = topMax;
    }
  }
  return picked.sort((a, b) => a.circle - b.circle || a.name.localeCompare(b.name));
}

function selectAbilities(
  filters: GeneratorFilters,
  tipo: TipoCriatura,
  size: TamanhoCriatura,
  ctx: AbilityContext,
  forceIncorporeal: boolean,
  combatProfile: {
    hasMelee: boolean;
    hasRanged: boolean;
    usesNaturalMelee: boolean;
  }
): { abilities: AbilityEntry[]; isIncorporeal: boolean } {
  const tier = getPatamarTier(ctx.patamar);
  let targetCount =
    filters.papel === 'Especial'
      ? Math.min(7, tier * 2 + 1)
      : filters.papel === 'Lacaio'
        ? Math.min(4, Math.max(1, tier))
        : Math.min(6, Math.max(2, tier + 1));

  if (filters.funcao === 'Conjurador Arcano' || filters.funcao === 'Conjurador Divino') {
    targetCount = Math.max(1, Math.min(3, tier));
  }

  const sizeIdx = ['Minúsculo', 'Pequeno', 'Médio', 'Grande', 'Enorme', 'Colossal'].indexOf(size);

  const candidates = ABILITY_TEMPLATES.filter((tpl) => {
    if (tpl.id === 'maior_que_morte') return false;
    if (tpl.id === 'incorporeo') {
      if (forceIncorporeal) return false; // added explicitly below
      if (tipo !== 'Morto-vivo' && tipo !== 'Espírito') return false;
    }
    // Filter abilities strictly by actual attack profile & Bando rules
    if (tpl.id === 'disparo_preciso' && !combatProfile.hasRanged) return false;
    if (tpl.id === 'agarrar_aprimorado' && (!combatProfile.usesNaturalMelee || filters.bando)) return false;
    if (tpl.id === 'engolir' && (!combatProfile.hasMelee || filters.bando)) return false;
    if (
      !combatProfile.hasMelee &&
      ['derrubar_livre', 'investida_brutal', 'drenar_vida', 'golpe_quebrar', 'golpe_varredura'].includes(tpl.id)
    ) {
      return false;
    }
    if (forceIncorporeal && ['agarrar_aprimorado', 'derrubar_livre', 'engolir', 'investida_brutal'].includes(tpl.id)) {
      return false;
    }
    if (tpl.minSize) {
      const reqIdx = ['Minúsculo', 'Pequeno', 'Médio', 'Grande', 'Enorme', 'Colossal'].indexOf(tpl.minSize);
      if (sizeIdx < reqIdx) return false;
    }
    return true;
  });

  const scored = candidates.map((tpl) => {
    let score = Math.random() * 1.5;
    if (tpl.tematicas?.includes(filters.tematica)) score += 6;
    if (tpl.funcoes?.includes(filters.funcao)) score += 4;
    if (tpl.tipos?.includes(tipo)) score += 2.5;
    if (filters.tematica === 'Natural' && tpl.category === 'Temática') score -= 4;
    if (tpl.tematicas && !tpl.tematicas.includes(filters.tematica)) score -= 5;
    return { tpl, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const chosen: AbilityEntry[] = [];
  if (forceIncorporeal) {
    const incTpl = ABILITY_TEMPLATES.find((t) => t.id === 'incorporeo');
    if (incTpl) chosen.push(instantiateAbility(incTpl, ctx));
  }

  for (const item of scored) {
    if (chosen.length >= targetCount) break;
    if (item.score < 0 && chosen.length >= 1) break;
    // Prevent combining physical grappling with incorporeal
    const alreadyIncorp = chosen.some((c) => c.name === 'Incorpóreo');
    if (alreadyIncorp && ['agarrar_aprimorado', 'derrubar_livre', 'engolir', 'investida_brutal'].includes(item.tpl.id)) {
      continue;
    }
    if (item.tpl.id === 'incorporeo' && chosen.some((c) => ['Agarrar Aprimorado', 'Derrubar', 'Engolir', 'Investida Brutal'].includes(c.name))) {
      continue;
    }
    chosen.push(instantiateAbility(item.tpl, ctx));
  }

  const isIncorporeal = chosen.some((c) => c.name === 'Incorpóreo');

  if (filters.bando) {
    chosen.unshift({
      id: `bando_${uid()}`,
      name: 'Bando',
      action: 'Passiva',
      category: 'Geral',
      description:
        'Se um ataque do bando exceder a Defesa do alvo por 10+, causa o dobro de dano; se errar, ainda causa metade do dano. Imune a manobras de combate e efeitos de alvo único que não causam dano, mas possui vulnerabilidade a dano de área.',
    });
  }

  if (filters.chefeFinal || filters.nd === 'S' || filters.nd === 'S+') {
    chosen.unshift({
      id: `maior_morte_${uid()}`,
      name: 'Maior que a Morte',
      action: 'Passiva',
      category: 'Geral',
      description:
        'Enquanto tiver pelo menos metade de seus PV, é imune a efeitos de morte instantânea (como Assassino Fantasmagórico, Roubar a Alma e Buraco Negro).',
    });
  }

  return { abilities: chosen, isIncorporeal };
}

function buildSpecialDefenses(
  tipo: TipoCriatura,
  tematica: TematicaKey,
  patamar: Patamar,
  nd: NDKey,
  chefeFinal: boolean,
  bando: boolean,
  isIncorporeal: boolean
): string[] {
  const defs: string[] = [...TIPOS_CRIATURA[tipo].inherentDefenses];
  const tier = getPatamarTier(patamar);

  if (isIncorporeal) {
    defs.push('incorpóreo');
  }

  const rdMap: Record<TematicaKey, string | null> = {
    Natural: null,
    Tormenta: `redução de dano ${tier * 5}/aço-rubi ou mágico`,
    Fogo: tier >= 3 ? 'imunidade a fogo' : `redução de fogo ${tier * 10}`,
    Frio: tier >= 3 ? 'imunidade a frio' : `redução de frio ${tier * 10}`,
    Acido: tier >= 3 ? 'imunidade a ácido e veneno' : `redução de ácido ${tier * 10}`,
    Eletricidade: tier >= 3 ? 'imunidade a eletricidade' : `redução de eletricidade ${tier * 10}`,
    Trevas: tipo === 'Morto-vivo' ? `redução de frio ${tier * 5}` : `redução de trevas ${tier * 10}`,
    Luz: `imunidade a luz, resistência a magia +${tier >= 3 ? 5 : 2}`,
    Selvagem: tier >= 2 ? `redução de dano ${tier * 3}` : null,
    Guerra: `redução de dano ${tier * 5}`,
    Caos: `resistência a magia +${tier >= 3 ? 5 : 2}`,
    Arcano: `resistência a magia +${tier >= 3 ? 5 : 2}`,
    Marinho: `redução de frio ${tier * 5}`,
  };

  const tDef = rdMap[tematica];
  if (tDef) defs.push(tDef);

  if (tipo === 'Construto' && !defs.some((d) => d.includes('redução de dano'))) {
    defs.push(`redução de dano ${Math.max(5, tier * 5)}`);
  }

  if (chefeFinal) {
    const bossRD = getBossRD(patamar);
    if (bossRD > 0) {
      defs.push(`redução de dano ${bossRD} (Chefe Final)`);
    }
  }

  if (chefeFinal || nd === 'S' || nd === 'S+') {
    if (!defs.includes('maior que a morte')) {
      defs.push('maior que a morte');
    }
  }

  if (bando) {
    defs.push('vulnerabilidade a dano de área');
  }

  return defs;
}

function buildSkills(
  nd: NDKey,
  tipo: TipoCriatura,
  funcao: FuncaoNarrativa,
  bioma: BiomaKey,
  effectiveSize: TamanhoCriatura,
  attrs: Attributes
): {
  iniciativa: number;
  iniciativaTreinada: boolean;
  percepcao: number;
  percepcaoTreinada: boolean;
  pericias: SkillEntry[];
} {
  const half = getHalfND(nd);
  const train = getTrainingBonus(nd);
  const sizeInfo = TAMANHOS[effectiveSize];
  const getAttr = (k: keyof Attributes) => attrs[k] ?? 0;

  const iniciativaTreinada = funcao !== 'Assecla' || tipo === 'Animal';
  const percepcaoTreinada =
    tipo === 'Animal' || funcao === 'Trapaceiro' || funcao === 'Chefão' || ndToNumeric(nd) >= 5;

  const iniciativa =
    half + getAttr('des') + (iniciativaTreinada ? train : 0) + (funcao === 'Trapaceiro' ? 2 : 0);
  const percepcao =
    half + getAttr('sab') + (percepcaoTreinada ? train : 0) + (tipo === 'Animal' ? 2 : 0);

  const chosenNames = new Set<string>();
  if (funcao === 'Combatente' || funcao === 'Chefão') {
    if (attrs.for !== null) chosenNames.add('Atletismo');
    chosenNames.add('Intimidação');
  }
  if (funcao === 'Conjurador Arcano') {
    chosenNames.add('Misticismo');
    chosenNames.add('Conhecimento');
  }
  if (funcao === 'Conjurador Divino') {
    chosenNames.add('Religião');
    chosenNames.add('Intuição');
  }
  if (funcao === 'Trapaceiro') {
    chosenNames.add('Furtividade');
    chosenNames.add('Enganação');
    chosenNames.add('Acrobacia');
    if (tipo === 'Humanoide') chosenNames.add('Ladinagem');
  }
  if (funcao === 'Capitão') {
    chosenNames.add('Guerra');
    chosenNames.add('Intimidação');
    chosenNames.add('Diplomacia');
  }
  if (tipo === 'Animal' || bioma === 'Floresta' || bioma === 'Ermos' || bioma === 'Artico') {
    chosenNames.add('Sobrevivência');
    chosenNames.add('Furtividade');
  }
  if (bioma === 'Urbano' && tipo === 'Humanoide') {
    chosenNames.add('Intuição');
    chosenNames.add('Diplomacia');
  }

  const pericias: SkillEntry[] = [];
  chosenNames.forEach((sName) => {
    const def = PERICIAS_LIST.find((p) => p.name === sName);
    if (!def) return;
    if (attrs[def.attr] === null) return;
    let bonus = half + getAttr(def.attr) + train;
    if (sName === 'Furtividade') bonus += sizeInfo.furtividade;
    pericias.push({ name: sName, bonus, attr: def.attr });
  });

  pericias.sort((a, b) => a.name.localeCompare(b.name));
  return { iniciativa, iniciativaTreinada, percepcao, percepcaoTreinada, pericias };
}

function buildNaturalResource(
  tipo: TipoCriatura,
  baseSize: TamanhoCriatura,
  ndNum: number,
  patamar: Patamar,
  enabled: boolean,
  isIncorporeal: boolean
): NaturalResource | undefined {
  if (!enabled) return undefined;
  const qty = TAMANHOS[baseSize].resourceQty;
  if (qty <= 0) return undefined;
  if (tipo === 'Humanoide') return undefined;

  // Tabela 3-5 footnote (*): "Use essa linha [Espírito] para criaturas incorpóreas de qualquer tipo."
  const pool = isIncorporeal ? RECURSOS_POR_TIPO['Espírito'] : RECURSOS_POR_TIPO[tipo];
  const resType = pickRandom(pool);
  return {
    type: resType,
    quantity: qty,
    extractCD: 15 + Math.max(1, Math.floor(ndNum)),
    valueLabel: RECURSO_VALOR_PATAMAR[patamar],
    description: RECURSO_DESCRICOES[resType] || '',
  };
}

function buildBossData(
  bioma: BiomaKey,
  tematica: TematicaKey,
  patamar: Patamar,
  nd: NDKey
): BossData {
  const arenaHints: Partial<Record<BiomaKey, string>> = {
    Aslothia: 'cemiterio',
    Aquatico: 'embarcacao',
    Pantano: 'lodacal',
    Tauron: 'anfiteatro',
    Floresta: 'santuario_verdejante',
    Planar: 'vortice_mistico',
    Montanha: 'vulcao',
    Masmorra: 'salao_assombrado',
  };
  let arenaId = arenaHints[bioma];
  if (!arenaId) {
    if (tematica === 'Fogo') arenaId = 'vulcao';
    else if (tematica === 'Trevas') arenaId = 'salao_assombrado';
    else if (tematica === 'Luz') arenaId = 'templo';
    else if (tematica === 'Arcano') arenaId = 'vortice_mistico';
    else if (tematica === 'Guerra') arenaId = 'ringue';
    else arenaId = pickRandom(ARENAS_OFICIAIS).id;
  }

  const resCount = Math.min(8, Math.max(2, Math.min(4, getPatamarTier(patamar)) * 2));
  const shuffled = [...RECURSOS_ARENA_OFICIAIS].sort(() => Math.random() - 0.5);
  const resourceIds = shuffled.slice(0, resCount).map((r) => r.id);

  const effectiveTreasureND: NDKey =
    nd === '1/4' || nd === '1/2' ? '2' : shiftND(nd, 2);

  return { arenaId, resourceIds, effectiveTreasureND };
}

// =========================================================================
// MAIN GENERATOR (Passos 0 a 7 do Manual de Criação de Ameaças)
// =========================================================================
export function generateCreature(filters: GeneratorFilters): Creature {
  const tipo: TipoCriatura =
    filters.tipo === 'Aleatório'
      ? pickRandom(['Animal', 'Construto', 'Espírito', 'Humanoide', 'Monstro', 'Morto-vivo'])
      : filters.tipo;

  const tipoInfo = TIPOS_CRIATURA[tipo];
  const subtipo =
    filters.subtipo.trim() ||
    (tipo === 'Humanoide'
      ? filters.bioma === 'Purista'
        ? 'Humano (Purista)'
        : filters.bioma === 'Tauron'
          ? 'Minotauro'
          : filters.bioma === 'Tormenta'
            ? 'Lefou'
            : pickRandom(tipoInfo.subtypes)
      : tipo === 'Monstro' && filters.tematica === 'Tormenta'
        ? 'Lefeu'
        : tipo === 'Monstro' && filters.tematica === 'Fogo'
          ? 'Dragão'
          : pickRandom(tipoInfo.subtypes));

  const nd = filters.nd;
  const ndNum = ndToNumeric(nd);
  const patamar = getPatamar(nd);
  const papel = filters.papel;

  const rowAtk = getStatRow(papel, shiftND(nd, filters.offsets.ataque));
  const rowDmg = getStatRow(papel, shiftND(nd, filters.offsets.dano));
  const rowDef = getStatRow(papel, shiftND(nd, filters.offsets.defesa));
  const rowPV = getStatRow(papel, shiftND(nd, filters.offsets.pv));
  const rowRes = getStatRow(papel, shiftND(nd, filters.offsets.resistencias));
  const rowCD = getStatRow(papel, shiftND(nd, filters.offsets.cd));

  const { baseSize, effectiveSize } = chooseSizes(
    filters.tamanho,
    tipo,
    subtipo,
    ndNum,
    filters.chefeFinal,
    filters.bando
  );

  const resValues: Record<ResistKey, number> = {
    [filters.resistOrder[0]]: rowRes.resForte,
    [filters.resistOrder[1]]: rowRes.resMedia,
    [filters.resistOrder[2]]: rowRes.resFraca,
  } as Record<ResistKey, number>;

  const pv = filters.chefeFinal ? rowPV.pv * 2 : rowPV.pv;

  const isCaster =
    filters.funcao === 'Conjurador Arcano' || filters.funcao === 'Conjurador Divino';
  const useMana =
    filters.hasMana === 'Sim' || (filters.hasMana === 'Automático' && isCaster);
  let pm: number | null = null;
  if (useMana) {
    const levelEff = Math.max(1, Math.floor(ndNum));
    const basePM = isCaster
      ? levelEff * (filters.funcao === 'Conjurador Arcano' ? 6 : 5) + 4
      : levelEff * 3;
    pm = filters.chefeFinal ? basePM + levelEff * 2 : basePM;
  }

  const forceIncorporeal =
    tipo === 'Morto-vivo' && subtipo.toLowerCase().includes('fantasma');

  // Pre-compute combat profile so selectAbilities never assigns ranged-only powers to melee creatures or vice versa
  const resolvedStyle =
    filters.attackStyle !== 'Automático'
      ? filters.attackStyle
      : filters.funcao === 'Trapaceiro' && tipo === 'Humanoide'
        ? 'Misto'
        : 'Corpo a Corpo';
  const hasRangedAttack =
    resolvedStyle === 'À Distância' || resolvedStyle === 'Misto' || filters.includeSecondaryAttack;
  const hasMeleeAttack =
    resolvedStyle !== 'À Distância' || filters.includeSecondaryAttack;
  const usesNaturalMelee =
    hasMeleeAttack &&
    !forceIncorporeal &&
    (tipo === 'Animal' ||
      tipo === 'Monstro' ||
      (tipo === 'Construto' && filters.funcao !== 'Capitão') ||
      (tipo === 'Morto-vivo' && filters.funcao === 'Assecla'));

  // Passo 5: Abilities (selected BEFORE attributes/attacks so Incorpóreo enforces For — and spectral attacks!)
  const abilCtx: AbilityContext = {
    name: '',
    cd: rowCD.cd,
    ndNum,
    patamar,
    ataque: rowAtk.ataque,
    danoMedio: rowDmg.danoMedio,
    manobraBonus: TAMANHOS[effectiveSize].manobras,
  };
  const { abilities: habilidades, isIncorporeal } = selectAbilities(
    filters,
    tipo,
    effectiveSize,
    abilCtx,
    forceIncorporeal,
    {
      hasMelee: hasMeleeAttack,
      hasRanged: hasRangedAttack,
      usesNaturalMelee,
    }
  );

  const deslocamento = buildMovement(
    tipo,
    effectiveSize,
    filters.funcao,
    filters.bioma,
    filters.tematica,
    isIncorporeal
  );

  // Passo 4: Attacks (uses baseSize so Bando does NOT alter weapon size!)
  const { attacks } = buildAttacks(
    filters,
    tipo,
    baseSize,
    rowAtk.ataque,
    rowDmg.danoMedio,
    patamar,
    papel,
    nd,
    isIncorporeal
  );

  let conjuradorInfo: Creature['conjuradorInfo'];
  if (isCaster) {
    const tradition = filters.funcao === 'Conjurador Arcano' ? 'Arcana' : 'Divina';
    const nivel = Math.max(1, Math.floor(ndNum));
    conjuradorInfo = {
      tradition,
      label: tradition === 'Arcana' ? 'arcanista' : 'clérigo',
      nivel,
      cd: rowCD.cd,
      limitePM: nivel,
      semCusto: pm === null,
      magias: selectSpells(tradition, ndNum, filters.tematica),
    };
  }

  const sentidos = [...tipoInfo.inherentSenses];
  if (filters.bioma === 'Masmorra' && !sentidos.includes('visão no escuro')) {
    sentidos.push('visão no escuro');
  }
  if (filters.tematica === 'Tormenta' && !sentidos.includes('percepção às cegas (curto)')) {
    sentidos.push('percepção às cegas (curto)');
  }

  const defesasEspeciais = buildSpecialDefenses(
    tipo,
    filters.tematica,
    patamar,
    nd,
    filters.chefeFinal,
    filters.bando,
    isIncorporeal
  );

  // Passo 6: Attributes & Skills
  const atributos = buildAttributes(tipo, filters.funcao, baseSize, ndNum, isIncorporeal);
  const { iniciativa, iniciativaTreinada, percepcao, percepcaoTreinada, pericias } = buildSkills(
    nd,
    tipo,
    filters.funcao,
    filters.bioma,
    effectiveSize,
    atributos
  );

  // Passo 7: Treasure & Natural Resources (Arsenal built & applied below)
  let tesouro: TreasureCategory;
  if (filters.tesouro !== 'Automático') {
    tesouro = filters.tesouro;
  } else if (filters.chefeFinal || filters.funcao === 'Chefão') {
    tesouro = 'Dobro';
  } else if (tipo === 'Animal' || (tipo === 'Construto' && filters.papel === 'Lacaio')) {
    tesouro = 'Nenhum';
  } else if (filters.papel === 'Lacaio') {
    tesouro = 'Metade';
  } else {
    tesouro = 'Padrão';
  }

  const recursoNatural = buildNaturalResource(
    tipo,
    baseSize,
    ndNum,
    patamar,
    filters.includeNaturalResource,
    isIncorporeal
  );

  const bossData = filters.chefeFinal
    ? buildBossData(filters.bioma, filters.tematica, patamar, nd)
    : undefined;

  const core = pickRandom(NAME_CORES[tipo][filters.funcao]);
  const epithet =
    filters.tematica !== 'Natural'
      ? pickRandom(THEME_EPITHETS[filters.tematica])
      : filters.bioma !== 'Qualquer' && BIOME_EPITHETS[filters.bioma]
        ? BIOME_EPITHETS[filters.bioma]!
        : '';

  const baseName =
    tipo === 'Humanoide' && subtipo && !core.toLowerCase().includes(subtipo.toLowerCase())
      ? `${subtipo.split(' ')[0]} ${core}`
      : core;
  const fullName = `${filters.bando ? 'Bando de ' : ''}${baseName}${epithet ? ` ${epithet}` : ''}`.trim();

  const concept = `${tipo} (${subtipo}) • ${filters.funcao}${filters.bando ? ' em bando' : ''}${filters.chefeFinal ? ' • Chefe Final (Rei da Arena)' : ''} — Patamar ${patamar}`;
  const effectiveXPND = bossData ? bossData.effectiveTreasureND : nd;

  const baseCreature: Creature = {
    id: uid(),
    createdAt: Date.now(),
    name: fullName,
    concept,
    nd,
    patamar,
    papel,
    tipo,
    subtipo,
    tamanho: effectiveSize,
    baseTamanho: baseSize,
    funcao: filters.funcao,
    bioma: filters.bioma,
    tematica: filters.tematica,
    bando: filters.bando,
    bandoDesc: filters.bando ? 'Aproximadamente uma dezena de indivíduos agindo em conjunto.' : undefined,
    chefeFinal: filters.chefeFinal,
    bossData,
    iniciativa,
    iniciativaTreinada,
    percepcao,
    percepcaoTreinada,
    sentidos,
    defesa: rowDef.defesa,
    fortitude: resValues.Fort,
    reflexos: resValues.Ref,
    vontade: resValues.Von,
    resistOrder: [...filters.resistOrder],
    defesasEspeciais,
    pv,
    pvAtual: pv,
    pm,
    pmAtual: pm ?? undefined,
    deslocamento,
    ataques: attacks,
    cd: rowCD.cd,
    habilidades,
    conjuradorInfo,
    atributos,
    pericias,
    equipamento: [],
    arsenal: [],
    arsenalNivel: filters.arsenalNivel ?? 'Automático',
    tesouro,
    recursoNatural,
    offsets: { ...filters.offsets },
    xp: getXPForND(effectiveXPND),
  };

  // Build ND-scaled Arsenal (Melhorias, Materiais Especiais, Encantos e Acessórios Mágicos)
  const arsenalItems = buildNDArsenal({
    nd,
    papel,
    tipo,
    funcao: filters.funcao,
    bioma: filters.bioma,
    tematica: filters.tematica,
    defesaBase: rowDef.defesa,
    chefeFinal: filters.chefeFinal,
    isIncorporeal,
    hasIntelligence: atributos.int !== null && atributos.int >= -3,
    hasMana: pm !== null,
    policy: filters.arsenalNivel ?? 'Automático',
    weapons: attacks.map((a) => ({
      attackId: a.id,
      baseName: a.name,
      category: a.category,
      damageType: a.damageType,
      isNatural: Boolean(a.isNatural),
    })),
  });

  return applyFullArsenal(baseCreature, arsenalItems);
}

// Reconstruct GeneratorFilters from an existing Creature so UI stays synced!
export function creatureToFilters(c: Creature): GeneratorFilters {
  return {
    nd: c.nd,
    papel: c.papel,
    tipo: c.tipo,
    subtipo: c.subtipo,
    tamanho: c.baseTamanho ?? c.tamanho,
    funcao: c.funcao,
    bioma: c.bioma,
    tematica: c.tematica,
    bando: c.bando,
    chefeFinal: c.chefeFinal,
    offsets: { ...c.offsets },
    resistOrder: [...c.resistOrder],
    numAttacks: (Math.min(3, Math.max(1, c.ataques[0]?.count ?? 1)) as 1 | 2 | 3),
    attackStyle:
      c.ataques.length > 1 &&
      c.ataques.some((a) => a.category === 'Corpo a Corpo') &&
      c.ataques.some((a) => a.category === 'À Distância')
        ? 'Misto'
        : c.ataques[0]?.category === 'À Distância'
          ? 'À Distância'
          : 'Corpo a Corpo',
    includeSecondaryAttack: c.ataques.length > 1,
    hasMana: c.pm !== null ? 'Sim' : 'Automático',
    tesouro: c.tesouro,
    includeNaturalResource: Boolean(c.recursoNatural),
    arsenalNivel: c.arsenalNivel ?? 'Automático',
  };
}

// =========================================================================
// COMO MODIFICAR CRIATURAS (Ameaças de Arton, p. 387)
// Scales an existing creature to a new ND while preserving custom stat deltas,
// updating embedded ability CDs, Boss RD, Maior que a Morte, and extraDamage math!
// =========================================================================
export function scaleCreatureToND(
  rawCreature: Creature,
  newND: NDKey,
  upgradeArsenal = true
): Creature {
  // Strip existing arsenal impacts before computing pure custom stat deltas (prevents double-stacking)
  const hadManagedArsenal = rawCreature.arsenal !== undefined;
  const oldArsenal = rawCreature.arsenal ? [...rawCreature.arsenal] : [];
  const creature = hadManagedArsenal ? stripAllArsenalImpacts(rawCreature) : rawCreature;

  const oldRow = getStatRow(creature.papel, creature.nd);
  const newRow = getStatRow(creature.papel, newND);

  const oldPVBase = creature.chefeFinal ? oldRow.pv * 2 : oldRow.pv;
  const newPVBase = creature.chefeFinal ? newRow.pv * 2 : newRow.pv;

  const deltaDef = creature.defesa - oldRow.defesa;
  const deltaPV = creature.pv - oldPVBase;
  const deltaCD = creature.cd - oldRow.cd;

  const resMapOld: Record<ResistKey, number> = {
    [creature.resistOrder[0]]: oldRow.resForte,
    [creature.resistOrder[1]]: oldRow.resMedia,
    [creature.resistOrder[2]]: oldRow.resFraca,
  } as Record<ResistKey, number>;

  const resMapNew: Record<ResistKey, number> = {
    [creature.resistOrder[0]]: newRow.resForte,
    [creature.resistOrder[1]]: newRow.resMedia,
    [creature.resistOrder[2]]: newRow.resFraca,
  } as Record<ResistKey, number>;

  const fortitude = resMapNew.Fort + (creature.fortitude - resMapOld.Fort);
  const reflexos = resMapNew.Ref + (creature.reflexos - resMapOld.Ref);
  const vontade = resMapNew.Von + (creature.vontade - resMapOld.Von);

  const deltaHalf = getHalfND(newND) - getHalfND(creature.nd);
  const deltaTrain = getTrainingBonus(newND) - getTrainingBonus(creature.nd);
  const trainedShift = deltaHalf + deltaTrain;
  const initShift = deltaHalf + (creature.iniciativaTreinada !== false ? deltaTrain : 0);
  const percShift = deltaHalf + (creature.percepcaoTreinada !== false ? deltaTrain : 0);

  const newAttacks = creature.ataques.map((atk, idx) => {
    const oldRef = idx === 0 ? oldRow : getStatRow(creature.papel, shiftND(creature.nd, -2));
    const newRef = idx === 0 ? newRow : getStatRow(creature.papel, shiftND(newND, -2));
    const deltaAtk = atk.bonus - oldRef.ataque;
    const perAtkTarget = Math.max(3, Math.round(newRef.danoMedio / Math.max(1, atk.count)));
    const diceAvg = calcT20AverageDamage(atk.diceCount, atk.diceSides, 0);
    const extraAvg = calcExtraDamageAvg(atk.extraDamage);
    return {
      ...atk,
      bonus: newRef.ataque + deltaAtk,
      damageBonus: Math.max(0, perAtkTarget - diceAvg - extraAvg),
    };
  });

  const newPatamar = getPatamar(newND);
  const oldCD = creature.cd;
  const newCD = newRow.cd + deltaCD;
  const newNDNum = ndToNumeric(newND);

  // Update embedded "CD XX" references inside ability descriptions!
  const cdRegex = new RegExp(`\\bCD\\s+${oldCD}\\b`, 'g');
  let newAbilities = creature.habilidades.map((hab) => ({
    ...hab,
    description: hab.description.replace(cdRegex, `CD ${newCD}`),
  }));

  // Ensure Maior que a Morte is present for Chefe Final / S / S+
  const needsMQM = creature.chefeFinal || newND === 'S' || newND === 'S+';
  if (needsMQM && !newAbilities.some((h) => h.name === 'Maior que a Morte')) {
    newAbilities = [
      {
        id: `maior_morte_${uid()}`,
        name: 'Maior que a Morte',
        action: 'Passiva',
        category: 'Geral',
        description:
          'Enquanto tiver pelo menos metade de seus PV, é imune a efeitos de morte instantânea (como Assassino Fantasmagórico, Roubar a Alma e Buraco Negro).',
      },
      ...newAbilities,
    ];
  }

  // Update Chefe Final RD & Maior que a Morte in defesasEspeciais
  let newDefesas = creature.defesasEspeciais.filter(
    (d) => !d.includes('(Chefe Final)')
  );
  if (creature.chefeFinal) {
    const bossRD = getBossRD(newPatamar);
    if (bossRD > 0) {
      newDefesas.push(`redução de dano ${bossRD} (Chefe Final)`);
    }
  }
  if (needsMQM && !newDefesas.includes('maior que a morte')) {
    newDefesas.push('maior que a morte');
  }

  const newPM =
    creature.pm !== null
      ? Math.max(
          3,
          Math.round((creature.pm / Math.max(1, ndToNumeric(creature.nd))) * Math.max(1, newNDNum))
        )
      : null;

  let newBossData: BossData | undefined;
  if (creature.bossData) {
    const targetResCount = Math.min(8, Math.max(2, Math.min(4, getPatamarTier(newPatamar)) * 2));
    let resIds = [...creature.bossData.resourceIds];
    if (resIds.length < targetResCount) {
      const extras = RECURSOS_ARENA_OFICIAIS.map((r) => r.id).filter((id) => !resIds.includes(id));
      resIds = [...resIds, ...extras.slice(0, targetResCount - resIds.length)];
    } else if (resIds.length > targetResCount) {
      resIds = resIds.slice(0, targetResCount);
    }
    newBossData = {
      ...creature.bossData,
      resourceIds: resIds,
      effectiveTreasureND: newND === '1/4' || newND === '1/2' ? ('2' as NDKey) : shiftND(newND, 2),
    };
  }

  const updatedConcept = creature.concept.replace(
    /Patamar\s+(Iniciante|Veterano|Campeão|Lenda|L\+)/,
    `Patamar ${newPatamar}`
  );

  const scaledBase: Creature = {
    ...creature,
    nd: newND,
    patamar: newPatamar,
    concept: updatedConcept,
    defesa: Math.max(8, newRow.defesa + deltaDef),
    pv: Math.max(1, newPVBase + deltaPV),
    pvAtual: Math.max(1, newPVBase + deltaPV),
    pm: newPM,
    pmAtual: newPM ?? undefined,
    fortitude,
    reflexos,
    vontade,
    defesasEspeciais: newDefesas,
    cd: newCD,
    iniciativa: creature.iniciativa + initShift,
    percepcao: creature.percepcao + percShift,
    pericias: creature.pericias.map((p) => ({ ...p, bonus: p.bonus + trainedShift })),
    ataques: newAttacks,
    habilidades: newAbilities,
    conjuradorInfo: creature.conjuradorInfo
      ? {
          ...creature.conjuradorInfo,
          nivel: Math.max(1, Math.floor(newNDNum)),
          cd: newCD,
          limitePM: Math.max(1, Math.floor(newNDNum)),
        }
      : undefined,
    recursoNatural: creature.recursoNatural
      ? {
          ...creature.recursoNatural,
          extractCD: 15 + Math.max(1, Math.floor(newNDNum)),
          valueLabel: RECURSO_VALOR_PATAMAR[newPatamar],
        }
      : undefined,
    bossData: newBossData,
    xp: getXPForND(newBossData ? newBossData.effectiveTreasureND : newND),
  };

  if (!hadManagedArsenal) {
    return scaledBase;
  }

  if (upgradeArsenal) {
    return reEquipCreatureForND(scaledBase, rawCreature.arsenalNivel ?? 'Automático');
  }

  return applyFullArsenal(scaledBase, oldArsenal);
}

// =========================================================================
// EXPORT / COPY FORMATTERS (Plain Text & Markdown for VTT / Discord / Notion)
// =========================================================================
export function formatSigned(n: number): string {
  return n >= 0 ? `+${n}` : `${n}`;
}

export function formatAttackLine(atk: AttackEntry): string {
  const countPrefix = atk.count > 1 ? `${atk.count}x ` : '';
  const dmgBonus =
    atk.damageBonus > 0 ? `+${atk.damageBonus}` : atk.damageBonus < 0 ? `${atk.damageBonus}` : '';
  const critParts: string[] = [];
  if (atk.critMargin < 20) critParts.push(`${atk.critMargin}`);
  if (atk.critMult > 2) critParts.push(`x${atk.critMult}`);
  const critStr = critParts.length ? `, ${critParts.join('/')}` : '';
  const extraStr = atk.extraDamage ? ` mais ${atk.extraDamage}` : '';
  const effStr = atk.extraEffect ? `; ${atk.extraEffect}` : '';
  const rangeStr = atk.range ? ` (${atk.range})` : '';
  return `${countPrefix}${atk.name} ${formatSigned(atk.bonus)} (${atk.diceCount}d${atk.diceSides}${dmgBonus} ${atk.damageType}${critStr}${extraStr}${effStr})${rangeStr}`;
}

export function formatCreatureMarkdown(c: Creature): string {
  const lines: string[] = [];
  lines.push(`# ${c.name} — ND ${c.nd}`);
  lines.push(
    `*${c.tipo}${c.subtipo ? ` (${c.subtipo})` : ''} ${c.tamanho} • ${c.papel}${c.bando ? ' • Bando' : ''}${c.chefeFinal ? ' • Chefe Final' : ''}*`
  );
  lines.push('');
  lines.push(
    `**Iniciativa** ${formatSigned(c.iniciativa)}, **Percepção** ${formatSigned(c.percepcao)}${c.sentidos.length ? `, ${c.sentidos.join(', ')}` : ''}`
  );
  lines.push(
    `**Defesa** ${c.defesa}, **Fort** ${formatSigned(c.fortitude)}, **Ref** ${formatSigned(c.reflexos)}, **Von** ${formatSigned(c.vontade)}${c.defesasEspeciais.length ? `, ${c.defesasEspeciais.join(', ')}` : ''}`
  );
  lines.push(`**Pontos de Vida** ${c.pv}`);
  if (c.pm !== null) lines.push(`**Pontos de Mana** ${c.pm}`);
  lines.push(`**Deslocamento** ${c.deslocamento}`);
  lines.push('');

  const melee = c.ataques.filter((a) => a.category === 'Corpo a Corpo');
  const ranged = c.ataques.filter((a) => a.category === 'À Distância');
  if (melee.length)
    lines.push(
      `**Corpo a Corpo** ${c.bando ? '[Bando] ' : ''}${melee.map(formatAttackLine).join(' ou ')}.`
    );
  if (ranged.length) lines.push(`**À Distância** ${ranged.map(formatAttackLine).join(' ou ')}.`);

  if (c.habilidades.length) {
    lines.push('');
    for (const h of c.habilidades) {
      const tag = h.action !== 'Passiva' ? ` (${h.action}${h.pmCost ? `, ${h.pmCost} PM` : ''})` : '';
      const rec = h.recharge ? ` ${h.recharge}.` : '';
      const mag = h.isMagical ? ' ✦' : '';
      lines.push(`**${h.name}${tag}**${mag} ${h.description}${rec}`);
    }
  }

  if (c.conjuradorInfo) {
    lines.push('');
    const costLabel = c.conjuradorInfo.semCusto
      ? `CD ${c.conjuradorInfo.cd}, magias sem custo, limite ${c.conjuradorInfo.limitePM} PM`
      : `CD ${c.conjuradorInfo.cd}, limite ${c.conjuradorInfo.limitePM} PM`;
    lines.push(
      `**Magias** Como um ${c.conjuradorInfo.label} de ${c.conjuradorInfo.nivel}º nível (${costLabel}):`
    );
    for (const sp of c.conjuradorInfo.magias) {
      lines.push(`- *${sp.name}* (${sp.circle}º círculo, ${sp.school}): ${sp.summary}`);
    }
  }

  if (c.chefeFinal && c.bossData) {
    const arena = ARENAS_OFICIAIS.find((a) => a.id === c.bossData!.arenaId);
    if (arena) {
      lines.push('');
      lines.push(`**Arena — ${arena.name}:** ${arena.renderEffect(c.patamar, c.cd)}`);
    }
    for (const rid of c.bossData.resourceIds) {
      const res = RECURSOS_ARENA_OFICIAIS.find((r) => r.id === rid);
      if (res)
        lines.push(
          `- **${res.name}${res.isMagical ? ' ✦' : ''}:** ${res.renderEffect(c.patamar, c.cd)}`
        );
    }
  }

  lines.push('');
  const fmtA = (v: number | null) => (v === null ? '—' : String(v));
  lines.push(
    `**For** ${fmtA(c.atributos.for)}, **Des** ${fmtA(c.atributos.des)}, **Con** ${fmtA(c.atributos.con)}, **Int** ${fmtA(c.atributos.int)}, **Sab** ${fmtA(c.atributos.sab)}, **Car** ${fmtA(c.atributos.car)}`
  );
  if (c.pericias.length) {
    lines.push(
      `**Perícias** ${c.pericias.map((p) => `${p.name} ${formatSigned(p.bonus)}`).join(', ')}.`
    );
  }
  if (c.arsenal && c.arsenal.length > 0) {
    lines.push('');
    lines.push('**Arsenal & Itens Mágicos**');
    for (const item of c.arsenal) {
      const tierBadge =
        item.tier === 'Comum'
          ? ''
          : item.tier === 'Superior'
            ? ' [Superior]'
            : ` [Mágico ${item.tier}]`;
      lines.push(`- **${item.name}**${tierBadge}: ${item.combatEffect}`);
    }
  } else if (c.equipamento.length > 0) {
    lines.push(`**Equipamento** ${c.equipamento.join(', ')}.`);
  }
  const recNat = c.recursoNatural
    ? ` Mais ${c.recursoNatural.quantity}x ${c.recursoNatural.type} (CD ${c.recursoNatural.extractCD} para extrair, ${c.recursoNatural.valueLabel}).`
    : '';
  lines.push(`**Tesouro** ${c.tesouro}.${recNat}`);
  return lines.join('\n');
}
