export type NDKey =
  | '1/4'
  | '1/2'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12'
  | '13'
  | '14'
  | '15'
  | '16'
  | '17'
  | '18'
  | '19'
  | '20'
  | 'S'
  | 'S+';

export type Patamar = 'Iniciante' | 'Veterano' | 'Campeão' | 'Lenda' | 'L+';

export type PapelCombate = 'Solo' | 'Lacaio' | 'Especial';

export type TipoCriatura =
  | 'Animal'
  | 'Construto'
  | 'Espírito'
  | 'Humanoide'
  | 'Monstro'
  | 'Morto-vivo';

export type TamanhoCriatura =
  | 'Minúsculo'
  | 'Pequeno'
  | 'Médio'
  | 'Grande'
  | 'Enorme'
  | 'Colossal';

export type FuncaoNarrativa =
  | 'Combatente'
  | 'Conjurador Arcano'
  | 'Conjurador Divino'
  | 'Trapaceiro'
  | 'Assecla'
  | 'Capitão'
  | 'Chefão';

export type BiomaKey =
  | 'Qualquer'
  | 'Masmorra'
  | 'Floresta'
  | 'Ermos'
  | 'Montanha'
  | 'Artico'
  | 'Deserto'
  | 'Pantano'
  | 'Aquatico'
  | 'Urbano'
  | 'Tormenta'
  | 'Aslothia'
  | 'Tauron'
  | 'Purista'
  | 'Planar';

export type TematicaKey =
  | 'Natural'
  | 'Tormenta'
  | 'Fogo'
  | 'Frio'
  | 'Acido'
  | 'Eletricidade'
  | 'Trevas'
  | 'Luz'
  | 'Selvagem'
  | 'Guerra'
  | 'Caos'
  | 'Arcano'
  | 'Marinho';

export type ResistKey = 'Fort' | 'Ref' | 'Von';

export type TreasureCategory = 'Nenhum' | 'Metade' | 'Padrão' | 'Dobro';

export type GearSlot = 'arma' | 'armadura' | 'escudo' | 'esoterico' | 'acessorio';

export type GearTier = 'Comum' | 'Superior' | 'Menor' | 'Médio' | 'Maior';

export type ArsenalPolicy = 'Automático' | 'Comum' | 'Superior' | 'Mágico';

export type ActionType =
  | 'Passiva'
  | 'Livre'
  | 'Movimento'
  | 'Padrão'
  | 'Completa'
  | 'Reação';

export interface StatRow {
  nd: NDKey;
  ndNumeric: number;
  patamar: Patamar;
  ataque: number;
  danoMedio: number;
  defesa: number;
  resForte: number;
  resMedia: number;
  resFraca: number;
  pv: number;
  cd: number;
}

export interface StatOffsets {
  ataque: number;
  dano: number;
  defesa: number;
  pv: number;
  resistencias: number;
  cd: number;
}

export interface GeneratorFilters {
  nd: NDKey;
  papel: PapelCombate;
  tipo: TipoCriatura | 'Aleatório';
  subtipo: string;
  tamanho: TamanhoCriatura | 'Automático';
  funcao: FuncaoNarrativa;
  bioma: BiomaKey;
  tematica: TematicaKey;
  bando: boolean;
  chefeFinal: boolean;
  offsets: StatOffsets;
  resistOrder: [ResistKey, ResistKey, ResistKey];
  numAttacks: 1 | 2 | 3;
  attackStyle: 'Automático' | 'Corpo a Corpo' | 'À Distância' | 'Misto';
  includeSecondaryAttack: boolean;
  hasMana: 'Automático' | 'Sim' | 'Não';
  tesouro: TreasureCategory | 'Automático';
  includeNaturalResource: boolean;
  arsenalNivel: ArsenalPolicy;
}

export interface Attributes {
  for: number | null;
  des: number | null;
  con: number | null;
  int: number | null;
  sab: number | null;
  car: number | null;
}

export interface AttackEntry {
  id: string;
  category: 'Corpo a Corpo' | 'À Distância';
  name: string;
  count: number;
  bonus: number;
  diceCount: number;
  diceSides: number;
  damageBonus: number;
  damageType: string;
  critMargin: number;
  critMult: number;
  extraDamage?: string;
  extraEffect?: string;
  range?: string;
  isNatural?: boolean;
  critFlatBonus?: number;
  critMultiplyFlat?: boolean;
  critStepBoost?: number;
  explodingDice?: boolean;
  weaponItemId?: string;
}

export interface ItemCombatImpact {
  atkBonus?: number;
  dmgBonus?: number;
  dmgStepShift?: number;
  critMarginBoost?: number;
  doubleCritMargin?: boolean;
  critMultBoost?: number;
  critFlatBonus?: number;
  critMultiplyFlat?: boolean;
  critStepBoost?: number;
  explodingDice?: boolean;
  overrideDamageType?: string;
  extraDamage?: string;
  extraEffect?: string;
  rangedDmgBonus?: number;
  naturalAtkBonus?: number;
  naturalDmgBonus?: number;
  defBonus?: number;
  unarmoredDefBonus?: number;
  resBonus?: number;
  cdBonus?: number;
  limitePMBonus?: number;
  pvBonus?: number;
  pmBonus?: number;
  attrBonus?: Partial<Record<keyof Attributes, number>>;
  percepcaoBonus?: number;
  skillBonus?: Record<string, number>;
  addDefesas?: string[];
  addMovement?: string;
}

export interface EquippedItem {
  id: string;
  name: string;
  baseName: string;
  slot: GearSlot;
  armorClass?: 'leve' | 'pesada';
  tier: GearTier;
  material?: string;
  materialId?: string;
  melhorias: string[];
  encantos: string[];
  combatEffect: string;
  linkedAttackId?: string;
  impact?: ItemCombatImpact;
}

export interface AbilityEntry {
  id: string;
  name: string;
  action: ActionType;
  pmCost?: number;
  recharge?: string;
  isMagical?: boolean;
  description: string;
  category?: string;
}

export interface SpellItem {
  name: string;
  tradition: 'Arcana' | 'Divina' | 'Universal';
  circle: number;
  school: string;
  summary: string;
}

export interface SkillEntry {
  name: string;
  bonus: number;
  attr: keyof Attributes;
  extraNote?: string;
}

export interface NaturalResource {
  type: string;
  quantity: number;
  extractCD: number;
  valueLabel: string;
  description: string;
}

export interface BossData {
  arenaId: string;
  resourceIds: string[];
  effectiveTreasureND: NDKey;
}

export interface Creature {
  id: string;
  createdAt: number;
  name: string;
  concept: string;
  nd: NDKey;
  patamar: Patamar;
  papel: PapelCombate;
  tipo: TipoCriatura;
  subtipo: string;
  tamanho: TamanhoCriatura;
  baseTamanho?: TamanhoCriatura;
  funcao: FuncaoNarrativa;
  bioma: BiomaKey;
  tematica: TematicaKey;
  bando: boolean;
  bandoDesc?: string;
  chefeFinal: boolean;
  bossData?: BossData;
  iniciativa: number;
  iniciativaTreinada?: boolean;
  percepcao: number;
  percepcaoTreinada?: boolean;
  sentidos: string[];
  defesa: number;
  fortitude: number;
  reflexos: number;
  vontade: number;
  resistOrder: [ResistKey, ResistKey, ResistKey];
  defesasEspeciais: string[];
  pv: number;
  pvAtual?: number;
  pm: number | null;
  pmAtual?: number;
  deslocamento: string;
  ataques: AttackEntry[];
  cd: number;
  habilidades: AbilityEntry[];
  conjuradorInfo?: {
    tradition: 'Arcana' | 'Divina';
    label: string;
    nivel: number;
    cd: number;
    limitePM: number;
    semCusto?: boolean;
    magias: SpellItem[];
  };
  atributos: Attributes;
  pericias: SkillEntry[];
  equipamento: string[];
  arsenal?: EquippedItem[];
  arsenalNivel?: ArsenalPolicy;
  tesouro: TreasureCategory;
  recursoNatural?: NaturalResource;
  offsets: StatOffsets;
  xp: number;
}

export interface BestiaryReference {
  name: string;
  nd: string;
  group: string;
  source: string;
  page: number;
}

export interface ConditionItem {
  name: string;
  type: string;
  description: string;
}

export interface DiceRollResult {
  id: string;
  timestamp: number;
  label: string;
  formula: string;
  rolls: number[];
  modifier: number;
  total: number;
  isCrit?: boolean;
  isFumble?: boolean;
  detail?: string;
}
