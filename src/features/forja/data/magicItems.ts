import {
  ArsenalPolicy,
  Attributes,
  BiomaKey,
  EquippedItem,
  FuncaoNarrativa,
  GearSlot,
  GearTier,
  ItemCombatImpact,
  NDKey,
  PapelCombate,
  TematicaKey,
  TipoCriatura,
} from '../types/t20';
import { ndToNumeric } from './tables';

// =========================================================================
// BASE ITEMS (Livro Básico JdA pp. 152-159)
// =========================================================================
export interface BaseArmorDef {
  name: string;
  armorClass: 'leve' | 'pesada';
  defHint: string;
}

export const ARMADURAS_OFICIAIS: BaseArmorDef[] = [
  { name: 'Armadura de couro', armorClass: 'leve', defHint: 'Leve (+2 Def)' },
  { name: 'Couro batido', armorClass: 'leve', defHint: 'Leve (+3 Def)' },
  { name: 'Gibão de peles', armorClass: 'leve', defHint: 'Leve (+4 Def)' },
  { name: 'Couraça', armorClass: 'leve', defHint: 'Leve (+5 Def)' },
  { name: 'Brunea', armorClass: 'pesada', defHint: 'Pesada (+5 Def)' },
  { name: 'Cota de malha', armorClass: 'pesada', defHint: 'Pesada (+6 Def)' },
  { name: 'Loriga segmentada', armorClass: 'pesada', defHint: 'Pesada (+7 Def)' },
  { name: 'Meia armadura', armorClass: 'pesada', defHint: 'Pesada (+8 Def)' },
  { name: 'Armadura completa', armorClass: 'pesada', defHint: 'Pesada (+10 Def)' },
];

export const ESCUDOS_OFICIAIS: { name: string; isLight: boolean; defHint: string }[] = [
  { name: 'Escudo leve', isLight: true, defHint: 'Leve (+1 Def)' },
  { name: 'Escudo pesado', isLight: false, defHint: 'Pesado (+2 Def)' },
];

export const ESOTERICOS_OFICIAIS: { name: string; traditionHint: 'Arcana' | 'Divina' | 'Ambas'; effect: string }[] = [
  { name: 'Cajado arcano', traditionHint: 'Arcana', effect: '+1 limite de PM e +1 CD em magias arcanas' },
  { name: 'Orbe cristalino', traditionHint: 'Arcana', effect: '+1 limite de PM para lançar magias arcanas' },
  { name: 'Varinha arcana', traditionHint: 'Arcana', effect: '+1 CD em magias arcanas' },
  { name: 'Tomo hermético', traditionHint: 'Arcana', effect: '+2 CD em uma escola de magia escolhida' },
  { name: 'Cetro elemental', traditionHint: 'Arcana', effect: '+1 dado de dano em magias de um elemento (ácido, elet., fogo ou frio)' },
  { name: 'Costela de lich', traditionHint: 'Ambas', effect: '+1d6 de dano de trevas em magias de dano (impõe –2 em Diplomacia)' },
  { name: 'Dedo de ente', traditionHint: 'Ambas', effect: 'Ao lançar magia, role 1d4: em 4 custa –1 PM; em 1 perde 1 PV' },
  { name: 'Medalhão de prata', traditionHint: 'Divina', effect: '–1 PM em magias de alcance pessoal' },
  { name: 'Símbolo sagrado', traditionHint: 'Divina', effect: 'Canaliza magias divinas e permite poderes de devoto' },
  { name: 'Bolsa de pó', traditionHint: 'Ambas', effect: '+2 PM de limite apenas para aprimoramentos de magia' },
];

// Weapons made primarily of wood (Livro Básico JdA p. 167: arcos, bordões, clavas, lanças, piques, tacapes + azagaias)
const WOODEN_WEAPONS = new Set([
  'Clava',
  'Lança',
  'Bordão',
  'Tacape',
  'Azagaia',
  'Arco curto',
  'Arco longo',
  'Pique',
]);

export function isWoodenWeapon(name: string): boolean {
  return WOODEN_WEAPONS.has(name);
}

// Two-handed weapons (incompatible with shields)
export const TWO_HANDED_WEAPONS = new Set([
  'Bordão',
  'Tacape',
  'Alabarda',
  'Gadanho',
  'Machado de guerra',
  'Montante',
  'Machado táurico',
  'Corrente de espinhos',
  'Arco curto',
  'Arco longo',
  'Besta leve',
  'Besta pesada',
  'Mosquete',
]);

// =========================================================================
// MELHORIAS OFICIAIS (Livro Básico JdA pp. 164-166 + Ameaças de Arton p. 399)
// =========================================================================
export interface MelhoriaDef {
  id: string;
  name: string;
  slot: 'arma' | 'armadura' | 'esoterico';
  slots: 1 | 2; // 2 = includes prerequisite (Pungente, Atroz, Penetrante, Sob medida)
  conflictsWith?: string[];
  requiresHeavyArmor?: boolean;
  requiresRanged?: boolean;
  requiresOtherMelhoria?: boolean; // JdA p. 165: Harmonizada (Arma) requires another melhoria
  summary: string;
  impact: ItemCombatImpact;
}

export const MELHORIAS_ARMA: MelhoriaDef[] = [
  {
    id: 'certeira',
    name: 'Certeira',
    slot: 'arma',
    slots: 1,
    conflictsWith: ['pungente'],
    summary: '+1 em testes de ataque.',
    impact: { atkBonus: 1 },
  },
  {
    id: 'pungente',
    name: 'Pungente',
    slot: 'arma',
    slots: 2,
    conflictsWith: ['certeira'],
    summary: '+2 em testes de ataque (inclui Certeira).',
    impact: { atkBonus: 2 },
  },
  {
    id: 'cruel',
    name: 'Cruel',
    slot: 'arma',
    slots: 1,
    conflictsWith: ['atroz', 'penetrante'],
    summary: '+1 em rolagens de dano.',
    impact: { dmgBonus: 1 },
  },
  {
    id: 'atroz',
    name: 'Atroz',
    slot: 'arma',
    slots: 2,
    conflictsWith: ['cruel'],
    summary: '+2 em rolagens de dano (inclui Cruel).',
    impact: { dmgBonus: 2 },
  },
  {
    id: 'penetrante',
    name: 'Penetrante',
    slot: 'arma',
    slots: 2,
    conflictsWith: ['cruel'],
    summary: '+1 dano e ignora 5 pontos de RD (Ameaças p. 399; inclui Cruel).',
    impact: { dmgBonus: 1, extraEffect: 'ignora RD 5' },
  },
  {
    id: 'precisa',
    name: 'Precisa',
    slot: 'arma',
    slots: 1,
    conflictsWith: ['macica'],
    summary: '+1 na margem de ameaça.',
    impact: { critMarginBoost: 1 },
  },
  {
    id: 'macica',
    name: 'Maciça',
    slot: 'arma',
    slots: 1,
    conflictsWith: ['precisa'],
    summary: '+1 no multiplicador de crítico.',
    impact: { critMultBoost: 1 },
  },
  {
    id: 'equilibrada',
    name: 'Equilibrada',
    slot: 'arma',
    slots: 1,
    summary: '+2 em testes de manobras de combate.',
    impact: { extraEffect: '+2 manobras' },
  },
  {
    id: 'harmonizada',
    name: 'Harmonizada',
    slot: 'arma',
    slots: 1,
    requiresOtherMelhoria: true,
    summary: '–1 PM no custo de uma habilidade de ataque (req. outra melhoria).',
    impact: { extraEffect: '–1 PM em hab. ataque' },
  },
  {
    id: 'injecao_alquimica',
    name: 'Injeção alquímica',
    slot: 'arma',
    slots: 1,
    summary: 'Libera dose alquímica no acerto (ex: +2d4 ácido ou +1d6 fogo/chamas, 2 cargas).',
    impact: { extraEffect: 'injeção alquímica (2 cargas)' },
  },
  {
    id: 'mira_telescopica',
    name: 'Mira telescópica',
    slot: 'arma',
    slots: 1,
    requiresRanged: true,
    summary: 'Aumenta alcance em 1 categoria e permite Ataque Furtivo em alcance médio.',
    impact: { extraEffect: '+1 cat. alcance' },
  },
  {
    id: 'macabra_arma',
    name: 'Macabra',
    slot: 'arma',
    slots: 1,
    summary: '+2 em Intimidação (–2 em Diplomacia).',
    impact: { skillBonus: { Intimidação: 2 } },
  },
];

export const MELHORIAS_ARMADURA: MelhoriaDef[] = [
  {
    id: 'reforcada',
    name: 'Reforçada',
    slot: 'armadura',
    slots: 1,
    conflictsWith: ['delicada'],
    summary: '+1 na Defesa (+1 penalidade de armadura).',
    impact: { defBonus: 1 },
  },
  {
    id: 'delicada',
    name: 'Delicada',
    slot: 'armadura',
    slots: 1,
    conflictsWith: ['reforcada'],
    requiresHeavyArmor: true,
    summary: 'Permite aplicar +1 de Destreza na Defesa.',
    impact: { defBonus: 1 },
  },
  {
    id: 'selada',
    name: 'Selada',
    slot: 'armadura',
    slots: 1,
    requiresHeavyArmor: true,
    summary: '+1 em todos os testes de resistência.',
    impact: { resBonus: 1 },
  },
  {
    id: 'polida',
    name: 'Polida',
    slot: 'armadura',
    slots: 1,
    summary: '+5 na Defesa na 1ª rodada de combate em ambiente iluminado.',
    impact: { addDefesas: ['+5 Def na 1ª rodada (armadura polida)'] },
  },
  {
    id: 'ajustada',
    name: 'Ajustada',
    slot: 'armadura',
    slots: 1,
    conflictsWith: ['sob_medida'],
    summary: '–1 na penalidade de armadura.',
    impact: {},
  },
  {
    id: 'sob_medida',
    name: 'Sob medida',
    slot: 'armadura',
    slots: 2,
    conflictsWith: ['ajustada'],
    summary: '–2 na penalidade de armadura (inclui Ajustada).',
    impact: {},
  },
  {
    id: 'espinhosa',
    name: 'Espinhosa',
    slot: 'armadura',
    slots: 1,
    summary: 'Causa dano de perfuração igual à Força ao agarrar/ser agarrado (ou +1 passo no escudo).',
    impact: { addDefesas: ['espinhos (dano perfuração = For ao agarrar)'] },
  },
  {
    id: 'macabra_arm',
    name: 'Macabra',
    slot: 'armadura',
    slots: 1,
    summary: '+2 em Intimidação (–2 em Diplomacia).',
    impact: { skillBonus: { Intimidação: 2 } },
  },
];

export const MELHORIAS_ESOTERICO: MelhoriaDef[] = [
  {
    id: 'poderoso',
    name: 'Poderoso',
    slot: 'esoterico',
    slots: 1,
    summary: '+1 na CD de suas magias.',
    impact: { cdBonus: 1 },
  },
  {
    id: 'energetico',
    name: 'Energético',
    slot: 'esoterico',
    slots: 1,
    summary: '+1d6 de dano em magias que causam dano.',
    impact: {},
  },
  {
    id: 'vigilante',
    name: 'Vigilante',
    slot: 'esoterico',
    slots: 1,
    summary: '+2 na Defesa enquanto empunhado.',
    impact: { defBonus: 2 },
  },
  {
    id: 'canalizador',
    name: 'Canalizador',
    slot: 'esoterico',
    slots: 1,
    summary: '+1 no limite de PM para lançar magias.',
    impact: { limitePMBonus: 1 },
  },
  {
    id: 'harmonizado_eso',
    name: 'Harmonizado',
    slot: 'esoterico',
    slots: 1,
    summary: '–1 PM no custo de uma magia escolhida.',
    impact: {},
  },
];

// =========================================================================
// MATERIAIS ESPECIAIS OFICIAIS (Livro Básico pp. 166-167 + Ameaças pp. 399-401)
// =========================================================================
export type MaterialRarity = 'basico' | 'comum' | 'raro' | 'lendario';

export interface MaterialEffect {
  summary: string;
  impact: ItemCombatImpact;
}

export interface SpecialMaterialDef {
  id: string;
  name: string;
  prepositionName: string; // e.g. "de adamante", "de aço-rubi"
  rarity: MaterialRarity;
  source: 'Livro Básico' | 'Ameaças de Arton';
  tematicas?: TematicaKey[];
  biomas?: BiomaKey[];
  woodenOnly?: boolean;
  edgeWeaponOnly?: boolean; // corte or perfuração only for weapons
  allowedSlots: ('arma' | 'armadura' | 'escudo' | 'esoterico')[];
  arma?: MaterialEffect;
  armaduraLeve?: MaterialEffect;
  armaduraPesada?: MaterialEffect;
  escudo?: MaterialEffect;
  esoterico?: MaterialEffect;
}

export const MATERIAIS_ESPECIAIS: SpecialMaterialDef[] = [
  {
    id: 'prata',
    name: 'Prata',
    prepositionName: 'de prata',
    rarity: 'basico',
    source: 'Ameaças de Arton',
    tematicas: ['Luz', 'Natural', 'Guerra'],
    biomas: ['Aslothia', 'Urbano', 'Masmorra'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: '+2 dano e considerada mágica contra espíritos e mortos-vivos.',
      impact: { extraEffect: 'prata (+2 e mágica vs espíritos/mortos-vivos)' },
    },
    armaduraLeve: {
      summary: 'RD 5 contra ataques de espíritos e mortos-vivos.',
      impact: { addDefesas: ['RD 5 vs espíritos/mortos-vivos (prata)'] },
    },
    armaduraPesada: {
      summary: 'RD 10 contra ataques de espíritos e mortos-vivos.',
      impact: { addDefesas: ['RD 10 vs espíritos/mortos-vivos (prata)'] },
    },
    escudo: {
      summary: 'RD 5 contra ataques de espíritos e mortos-vivos.',
      impact: { addDefesas: ['RD 5 vs espíritos/mortos-vivos (prata)'] },
    },
    esoterico: {
      summary: 'Magias causam +2 dano contra espíritos e mortos-vivos.',
      impact: {},
    },
  },
  {
    id: 'casco_monstro',
    name: 'Casco de monstro',
    prepositionName: 'de casco de monstro',
    rarity: 'basico',
    source: 'Ameaças de Arton',
    tematicas: ['Selvagem', 'Natural'],
    biomas: ['Floresta', 'Ermos', 'Montanha', 'Pantano'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Conta como arma primitiva (compatível com Armamento da Natureza).',
      impact: { extraEffect: 'arma primitiva (casco)' },
    },
    armaduraLeve: {
      summary: '–1 na penalidade de armadura.',
      impact: {},
    },
    armaduraPesada: {
      summary: '–1 na penalidade e permite aplicar +1 de Destreza na Defesa.',
      impact: { defBonus: 1 },
    },
    escudo: {
      summary: '–1 na penalidade de armadura.',
      impact: {},
    },
    esoterico: {
      summary: 'Ao lançar magia, recebe RD 5 contra o próximo dano até a próxima rodada.',
      impact: { addDefesas: ['RD 5 após lançar magia (casco)'] },
    },
  },
  {
    id: 'lanajuste',
    name: 'Lanajuste',
    prepositionName: 'de lanajuste',
    rarity: 'basico',
    source: 'Ameaças de Arton',
    tematicas: ['Marinho', 'Natural'],
    biomas: ['Aquatico'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Ignora penalidades em combate submerso.',
      impact: { extraEffect: 'sem penalidade submersa' },
    },
    armaduraLeve: {
      summary: 'Redução de corte 5.',
      impact: { addDefesas: ['redução de corte 5 (lanajuste)'] },
    },
    armaduraPesada: {
      summary: 'Redução de corte 10.',
      impact: { addDefesas: ['redução de corte 10 (lanajuste)'] },
    },
    escudo: {
      summary: 'Redução de corte 5.',
      impact: { addDefesas: ['redução de corte 5 (lanajuste)'] },
    },
    esoterico: {
      summary: 'Rerola resultados 1 no dano de magias de corte.',
      impact: {},
    },
  },
  {
    id: 'gelo_eterno',
    name: 'Gelo eterno',
    prepositionName: 'de gelo eterno',
    rarity: 'basico',
    source: 'Livro Básico',
    tematicas: ['Frio', 'Marinho'],
    biomas: ['Artico', 'Montanha'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Causa +2 pontos de dano de frio.',
      impact: { dmgBonus: 2, extraEffect: '+2 frio (gelo eterno)' },
    },
    armaduraLeve: {
      summary: 'Redução de fogo 5.',
      impact: { addDefesas: ['redução de fogo 5 (gelo eterno)'] },
    },
    armaduraPesada: {
      summary: 'Redução de fogo 10.',
      impact: { addDefesas: ['redução de fogo 10 (gelo eterno)'] },
    },
    escudo: {
      summary: 'Redução de fogo 5.',
      impact: { addDefesas: ['redução de fogo 5 (gelo eterno)'] },
    },
    esoterico: {
      summary: 'Rerola resultados 1 no dano de magias de frio.',
      impact: {},
    },
  },
  {
    id: 'madeira_tollon',
    name: 'Madeira Tollon',
    prepositionName: 'de madeira Tollon',
    rarity: 'comum',
    source: 'Livro Básico',
    tematicas: ['Selvagem', 'Arcano', 'Natural'],
    biomas: ['Floresta', 'Ermos'],
    woodenOnly: true,
    allowedSlots: ['arma', 'escudo', 'esoterico'],
    arma: {
      summary: 'Considerada mágica para vencer RD e reduz em –1 PM habilidades de ataque.',
      impact: { extraEffect: 'mágica (Tollon, –1 PM hab.)' },
    },
    escudo: {
      summary: 'Resistência a magia +2.',
      impact: { addDefesas: ['resistência a magia +2 (Tollon)'] },
    },
    esoterico: {
      summary: 'Resistência a magia +2.',
      impact: { addDefesas: ['resistência a magia +2 (Tollon)'] },
    },
  },
  {
    id: 'adamante',
    name: 'Adamante',
    prepositionName: 'de adamante',
    rarity: 'comum',
    source: 'Livro Básico',
    tematicas: ['Guerra', 'Natural', 'Fogo'],
    biomas: ['Montanha', 'Masmorra', 'Purista', 'Tauron'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Aumenta o dano da arma em +1 passo (Tabela 3-2).',
      impact: { dmgStepShift: 1 },
    },
    armaduraLeve: {
      summary: 'Concede RD 2.',
      impact: { addDefesas: ['RD 2 (adamante)'] },
    },
    armaduraPesada: {
      summary: 'Concede RD 5.',
      impact: { addDefesas: ['RD 5 (adamante)'] },
    },
    escudo: {
      summary: 'Concede RD 2.',
      impact: { addDefesas: ['RD 2 (escudo de adamante)'] },
    },
    esoterico: {
      summary: 'Gaste +1 PM para rerolar resultados 1 no dano de magias.',
      impact: {},
    },
  },
  {
    id: 'mitral',
    name: 'Mitral',
    prepositionName: 'de mitral',
    rarity: 'comum',
    source: 'Livro Básico',
    tematicas: ['Luz', 'Arcano', 'Guerra', 'Eletricidade'],
    biomas: ['Montanha', 'Urbano', 'Planar', 'Floresta'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: '+1 na margem de ameaça (leve, –1 espaço).',
      impact: { critMarginBoost: 1 },
    },
    armaduraLeve: {
      summary: 'Penalidade de armadura reduzida em –2 e –1 espaço.',
      impact: {},
    },
    armaduraPesada: {
      summary: 'Penalidade reduzida em –2 e aplica até +2 de Destreza na Defesa.',
      impact: { defBonus: 2 },
    },
    escudo: {
      summary: 'Penalidade reduzida em –2 e –1 espaço.',
      impact: {},
    },
    esoterico: {
      summary: 'Ao lançar magia, pode pagar +2 PM para aumentar a CD dela em +2.',
      impact: {},
    },
  },
  {
    id: 'aco_rubi',
    name: 'Aço-rubi',
    prepositionName: 'de aço-rubi',
    rarity: 'comum',
    source: 'Livro Básico',
    tematicas: ['Guerra', 'Luz', 'Tormenta', 'Fogo'],
    biomas: ['Tormenta', 'Purista', 'Masmorra', 'Planar'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Ignora RD 10 e ignora imunidade a acertos críticos de lefeu.',
      impact: { extraEffect: 'ignora RD 10 (aço-rubi)' },
    },
    armaduraLeve: {
      summary: 'Fortificação 25% (ignora acertos críticos e ataques furtivos).',
      impact: { addDefesas: ['fortificação 25% (aço-rubi)'] },
    },
    armaduraPesada: {
      summary: 'Fortificação 50% (ignora acertos críticos e ataques furtivos).',
      impact: { addDefesas: ['fortificação 50% (aço-rubi)'] },
    },
    escudo: {
      summary: 'Fortificação 25% (ignora acertos críticos e ataques furtivos).',
      impact: { addDefesas: ['fortificação 25% (escudo aço-rubi)'] },
    },
    esoterico: {
      summary: 'Magias ignoram RD 10 e imunidades de criaturas da Tormenta.',
      impact: {},
    },
  },
  {
    id: 'materia_vermelha',
    name: 'Matéria vermelha',
    prepositionName: 'de matéria vermelha',
    rarity: 'comum',
    source: 'Livro Básico',
    tematicas: ['Tormenta', 'Caos', 'Trevas'],
    biomas: ['Tormenta'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Causa +1d6 de dano extra (portador perde 1 PV ao acertar; lefou/lefeu imunes).',
      impact: { extraDamage: '1d6 impacto', extraEffect: 'matéria vermelha' },
    },
    armaduraLeve: {
      summary: 'Chance de falha de 10% contra ataques (–2 Car exceto Intimidação).',
      impact: { addDefesas: ['10% chance de falha (matéria vermelha)'] },
    },
    armaduraPesada: {
      summary: 'Chance de falha de 25% contra ataques (–2 Car exceto Intimidação).',
      impact: { addDefesas: ['25% chance de falha (matéria vermelha)'] },
    },
    escudo: {
      summary: 'Chance de falha de 10% contra ataques.',
      impact: { addDefesas: ['10% chance de falha (escudo matéria vermelha)'] },
    },
    esoterico: {
      summary: 'Você e inimigos em alcance curto sofrem –2 em TR contra efeitos mágicos (–2 Car exceto Intimidação).',
      impact: {},
    },
  },
  {
    id: 'cristal_sol',
    name: 'Cristal de sol',
    prepositionName: 'de cristal de sol',
    rarity: 'raro',
    source: 'Ameaças de Arton',
    tematicas: ['Fogo', 'Luz', 'Frio'],
    biomas: ['Artico', 'Deserto', 'Montanha'],
    edgeWeaponOnly: true,
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Causa +2 pontos de dano de fogo (corte/perfuração).',
      impact: { dmgBonus: 2, extraEffect: '+2 fogo (cristal de sol)' },
    },
    armaduraLeve: {
      summary: 'Rola dois dados e usa o melhor em TR contra frio.',
      impact: { addDefesas: ['vantagem em TR vs frio (cristal de sol)'] },
    },
    armaduraPesada: {
      summary: 'Rola dois dados e usa o melhor em TR contra frio.',
      impact: { addDefesas: ['vantagem em TR vs frio (cristal de sol)'] },
    },
    escudo: {
      summary: 'Rola dois dados e usa o melhor em TR contra frio.',
      impact: { addDefesas: ['vantagem em TR vs frio (cristal de sol)'] },
    },
    esoterico: {
      summary: 'Gaste +1 PM em magia de fogo para deixar alvos que falharem em chamas (+1d6 se já queimar).',
      impact: {},
    },
  },
  {
    id: 'couro_bulette',
    name: 'Couro de bulette',
    prepositionName: 'de couro de bulette',
    rarity: 'raro',
    source: 'Ameaças de Arton',
    tematicas: ['Acido', 'Selvagem', 'Natural'],
    biomas: ['Deserto', 'Ermos', 'Masmorra', 'Pantano'],
    allowedSlots: ['armadura', 'esoterico'],
    armaduraLeve: {
      summary: 'Redução de ácido 5 e deslocamento de escavação (metade do normal).',
      impact: { addDefesas: ['redução de ácido 5 (bulette)'], addMovement: 'escavação 4,5m (3q)' },
    },
    armaduraPesada: {
      summary: 'Redução de ácido 10 e deslocamento de escavação (metade do normal).',
      impact: { addDefesas: ['redução de ácido 10 (bulette)'], addMovement: 'escavação 4,5m (3q)' },
    },
    esoterico: {
      summary: 'Rerola resultados 1 no dano de magias de ácido.',
      impact: {},
    },
  },
  {
    id: 'pena_kraken',
    name: 'Pena de kraken',
    prepositionName: 'de pena de kraken',
    rarity: 'raro',
    source: 'Ameaças de Arton',
    tematicas: ['Marinho', 'Eletricidade', 'Caos', 'Guerra'],
    biomas: ['Aquatico', 'Planar'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Em acertos críticos, aumenta o dano em +2 passos antes de multiplicar!',
      impact: { critStepBoost: 2, extraEffect: 'crítico +2 passos (kraken)' },
    },
    armaduraLeve: {
      summary: 'Quem errar um ataque corpo a corpo contra o portador perde 5 PV.',
      impact: { addDefesas: ['reflete 5 PV em erro CaC (kraken)'] },
    },
    armaduraPesada: {
      summary: 'Quem errar um ataque corpo a corpo contra o portador perde 10 PV.',
      impact: { addDefesas: ['reflete 10 PV em erro CaC (kraken)'] },
    },
    escudo: {
      summary: 'Quem errar um ataque corpo a corpo contra o portador perde 5 PV.',
      impact: { addDefesas: ['reflete 5 PV em erro CaC (escudo kraken)'] },
    },
    esoterico: {
      summary: 'Aumenta em +1 qualquer bônus numérico concedido pelo esotérico.',
      impact: { cdBonus: 1 },
    },
  },
  {
    id: 'quitina_razza',
    name: 'Quitina razza',
    prepositionName: 'de quitina razza',
    rarity: 'raro',
    source: 'Ameaças de Arton',
    tematicas: ['Selvagem', 'Acido', 'Trevas', 'Caos'],
    biomas: ['Floresta', 'Pantano', 'Masmorra', 'Tormenta'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: 'Dados de dano básico que rolarem o valor máximo explodem (role dado extra cumulativo)!',
      impact: { explodingDice: true, extraEffect: 'dados máximos explodem' },
    },
    armaduraLeve: {
      summary: '+2 em Percepção e +1 na Defesa.',
      impact: { defBonus: 1, percepcaoBonus: 2 },
    },
    armaduraPesada: {
      summary: '+5 em Percepção e +2 na Defesa.',
      impact: { defBonus: 2, percepcaoBonus: 5 },
    },
    escudo: {
      summary: '+2 em Percepção e +1 na Defesa.',
      impact: { defBonus: 1, percepcaoBonus: 2 },
    },
    esoterico: {
      summary: 'Dados de dano básico de magias que rolarem máximo explodem!',
      impact: {},
    },
  },
  {
    id: 'couraca_kaiju',
    name: 'Couraça de kaiju',
    prepositionName: 'de couraça de kaiju',
    rarity: 'lendario',
    source: 'Ameaças de Arton',
    tematicas: ['Selvagem', 'Guerra', 'Fogo', 'Eletricidade', 'Tormenta'],
    biomas: ['Montanha', 'Aquatico', 'Ermos', 'Planar', 'Tormenta'],
    allowedSlots: ['arma', 'armadura', 'escudo', 'esoterico'],
    arma: {
      summary: '+1 passo de dano; gaste 2 PM no ataque para ignorar redutores (como Durão/Evasão).',
      impact: { dmgStepShift: 1, extraEffect: '2 PM ignora Durão/redutores' },
    },
    armaduraLeve: {
      summary: 'RD 10/mágico.',
      impact: { addDefesas: ['RD 10/mágico (couraça de kaiju)'] },
    },
    armaduraPesada: {
      summary: 'RD 20/mágico.',
      impact: { addDefesas: ['RD 20/mágico (couraça de kaiju)'] },
    },
    escudo: {
      summary: 'RD 10/mágico.',
      impact: { addDefesas: ['RD 10/mágico (escudo de kaiju)'] },
    },
    esoterico: {
      summary: 'Gaste 2 PM em magia de dano para ignorar efeitos como Durão e Evasão.',
      impact: {},
    },
  },
];

// =========================================================================
// ENCANTOS OFICIAIS DE ARMAS (Tabela 8-8, Livro Básico JdA pp. 335-336)
// =========================================================================
export interface EncantoDef {
  id: string;
  name: string;
  slot: 'arma' | 'armadura';
  slots: 1 | 2;
  onlyFor?: 'armadura' | 'escudo';
  conflictsWith?: string[];
  tematicas?: TematicaKey[];
  funcoes?: FuncaoNarrativa[];
  summary: string;
  impact: ItemCombatImpact;
}

export const ENCANTOS_ARMA: EncantoDef[] = [
  {
    id: 'formidavel',
    name: 'Formidável',
    slot: 'arma',
    slots: 1,
    conflictsWith: ['magnifica', 'energetica'],
    summary: '+2 em testes de ataque e rolagens de dano.',
    impact: { atkBonus: 2, dmgBonus: 2 },
  },
  {
    id: 'magnifica',
    name: 'Magnífica',
    slot: 'arma',
    slots: 2,
    conflictsWith: ['formidavel', 'energetica'],
    summary: '+4 em testes de ataque e rolagens de dano (2 encantos).',
    impact: { atkBonus: 4, dmgBonus: 4 },
  },
  {
    id: 'energetica',
    name: 'Energética',
    slot: 'arma',
    slots: 2,
    conflictsWith: ['formidavel', 'magnifica'],
    tematicas: ['Arcano', 'Luz', 'Eletricidade'],
    summary: '+4 ataque, ignora RD 20 e converte todo o dano para essência (2 encantos).',
    impact: { atkBonus: 4, overrideDamageType: 'essência', extraEffect: 'ignora RD 20 (essência)' },
  },
  {
    id: 'flamejante',
    name: 'Flamejante',
    slot: 'arma',
    slots: 1,
    tematicas: ['Fogo', 'Luz', 'Guerra'],
    summary: '+1d6 fogo; 1x/rodada, 2 PM dispara Bola de Fogo (6d6, Ref metade).',
    impact: { extraDamage: '1d6 fogo' },
  },
  {
    id: 'congelante',
    name: 'Congelante',
    slot: 'arma',
    slots: 1,
    tematicas: ['Frio', 'Marinho'],
    summary: '+1d6 frio; 1x/rodada, 2 PM deixa o alvo enredado por 1 rodada.',
    impact: { extraDamage: '1d6 frio', extraEffect: '2 PM enreda' },
  },
  {
    id: 'corrosiva',
    name: 'Corrosiva',
    slot: 'arma',
    slots: 1,
    tematicas: ['Acido', 'Tormenta'],
    summary: '+1d6 ácido; 1x/rodada, 2 PM causa +4d4 ácido na próxima rodada.',
    impact: { extraDamage: '1d6 ácido', extraEffect: '2 PM +4d4 próx. rod.' },
  },
  {
    id: 'eletrica',
    name: 'Elétrica',
    slot: 'arma',
    slots: 1,
    tematicas: ['Eletricidade', 'Marinho', 'Arcano'],
    summary: '+1d6 eletricidade; 1x/rodada, 2 PM dispara raio (3d8) em 2º alvo a até 9m.',
    impact: { extraDamage: '1d6 eletricidade', extraEffect: '2 PM arco 3d8' },
  },
  {
    id: 'tumular',
    name: 'Tumular',
    slot: 'arma',
    slots: 1,
    tematicas: ['Trevas'],
    summary: '+1d8 trevas (2 PM aumenta para +2d8 perdendo 1d8 PV).',
    impact: { extraDamage: '1d8 trevas' },
  },
  {
    id: 'profana',
    name: 'Profana',
    slot: 'arma',
    slots: 1,
    tematicas: ['Trevas', 'Tormenta', 'Caos'],
    summary: '+2d8 dano contra devotos do Bem e criaturas bondosas.',
    impact: { extraEffect: '+2d8 vs bondosos' },
  },
  {
    id: 'sagrada',
    name: 'Sagrada',
    slot: 'arma',
    slots: 1,
    tematicas: ['Luz'],
    summary: '+2d8 dano contra devotos do Mal e criaturas malignas.',
    impact: { extraEffect: '+2d8 vs malignos' },
  },
  {
    id: 'ameacadora',
    name: 'Ameaçadora',
    slot: 'arma',
    slots: 1,
    funcoes: ['Combatente', 'Trapaceiro', 'Chefão'],
    summary: 'Duplica a margem de ameaça da arma (antes de bônus aditivos).',
    impact: { doubleCritMargin: true },
  },
  {
    id: 'dilacerante',
    name: 'Dilacerante',
    slot: 'arma',
    slots: 1,
    conflictsWith: ['lancinante'],
    funcoes: ['Combatente', 'Chefão'],
    summary: '+10 pontos de dano em acertos críticos.',
    impact: { critFlatBonus: 10, extraEffect: '+10 dano no crítico' },
  },
  {
    id: 'lancinante',
    name: 'Lancinante',
    slot: 'arma',
    slots: 2,
    conflictsWith: ['dilacerante'],
    funcoes: ['Combatente', 'Chefão'],
    summary: 'Crítico causa +10 dano OU multiplica também os bônus numéricos (2 encantos).',
    impact: { critMultiplyFlat: true, critFlatBonus: 10, extraEffect: 'crítico multiplica bônus' },
  },
  {
    id: 'sanguinaria',
    name: 'Sanguinária',
    slot: 'arma',
    slots: 1,
    tematicas: ['Guerra', 'Trevas', 'Selvagem'],
    summary: 'Acerto causa sangramento cumulativo (1d6 PV/rodada por golpe).',
    impact: { extraEffect: 'sangramento cumulativo' },
  },
  {
    id: 'excruciante',
    name: 'Excruciante',
    slot: 'arma',
    slots: 1,
    tematicas: ['Tormenta', 'Trevas', 'Caos'],
    summary: 'Acerto deixa o alvo fraco (ou debilitado se já fraco).',
    impact: { extraEffect: 'deixa fraco/debilitado' },
  },
  {
    id: 'drenante',
    name: 'Drenante',
    slot: 'arma',
    slots: 1,
    tematicas: ['Trevas', 'Tormenta'],
    summary: 'Crítico deixa vítima fraca e concede 2d10 PV temporários ao portador.',
    impact: { extraEffect: 'crítico drena (fraco + 2d10 PV temp.)' },
  },
  {
    id: 'trovejante',
    name: 'Trovejante',
    slot: 'arma',
    slots: 1,
    tematicas: ['Eletricidade', 'Guerra'],
    summary: 'Acerto crítico atordoa a vítima por 1 rodada (1x/cena, Fort evita).',
    impact: { extraEffect: 'crítico atordoa 1 rod.' },
  },
  {
    id: 'veloz',
    name: 'Veloz',
    slot: 'arma',
    slots: 1,
    funcoes: ['Combatente', 'Capitão', 'Chefão'],
    summary: 'Concede Ataque Extra (2 PM para fazer +1 ataque na ação Agredir).',
    impact: { extraEffect: 'Veloz (2 PM +1 ataque)' },
  },
  {
    id: 'venenosa',
    name: 'Venenosa',
    slot: 'arma',
    slots: 1,
    tematicas: ['Acido', 'Selvagem'],
    funcoes: ['Trapaceiro'],
    summary: '1x/rodada, 2 PM envenena no acerto (1d12 PV/rodada por 3 rodadas).',
    impact: { extraEffect: '2 PM veneno 1d12/3 rod.' },
  },
  {
    id: 'cacadora',
    name: 'Caçadora',
    slot: 'arma',
    slots: 1,
    funcoes: ['Trapaceiro'],
    summary: 'Anula camuflagem leve/total e cobertura leve (+1 cat. alcance à distância).',
    impact: { extraEffect: 'ignora camuflagem/cobertura leve' },
  },
  {
    id: 'defensora',
    name: 'Defensora',
    slot: 'arma',
    slots: 1,
    funcoes: ['Capitão', 'Conjurador Arcano', 'Conjurador Divino'],
    summary: '+2 na Defesa enquanto empunhada.',
    impact: { defBonus: 2 },
  },
  {
    id: 'assassina',
    name: 'Assassina',
    slot: 'arma',
    slots: 1,
    funcoes: ['Trapaceiro'],
    summary: 'Dados de Ataque Furtivo sobem para d8 (2 PM rerola 1s).',
    impact: { extraEffect: 'furtivo d8' },
  },
  {
    id: 'anticriatura',
    name: 'Anticriatura (Humanoides)',
    slot: 'arma',
    slots: 1,
    tematicas: ['Tormenta', 'Guerra', 'Selvagem'],
    summary: '1x/rodada, 2 PM causa +4d8 de dano extra contra humanoides (heróis!).',
    impact: { extraEffect: '2 PM +4d8 vs humanoides' },
  },
  {
    id: 'destruidora',
    name: 'Destruidora',
    slot: 'arma',
    slots: 1,
    summary: '+2 ataque e +2d8 dano contra construtos e objetos (quebrar).',
    impact: { extraEffect: '+2/+2d8 vs construtos/objetos' },
  },
];

// =========================================================================
// ENCANTOS OFICIAIS DE ARMADURAS & ESCUDOS (Tabela 8-10, pp. 338-339)
// =========================================================================
export const ENCANTOS_ARMADURA: EncantoDef[] = [
  {
    id: 'defensor',
    name: 'Defensor',
    slot: 'armadura',
    slots: 1,
    conflictsWith: ['guardiao'],
    summary: '+2 na Defesa.',
    impact: { defBonus: 2 },
  },
  {
    id: 'guardiao',
    name: 'Guardião',
    slot: 'armadura',
    slots: 2,
    conflictsWith: ['defensor'],
    summary: '+4 na Defesa (2 encantos).',
    impact: { defBonus: 4 },
  },
  {
    id: 'protetor',
    name: 'Protetor',
    slot: 'armadura',
    slots: 1,
    summary: '+2 em todos os testes de resistência.',
    impact: { resBonus: 2 },
  },
  {
    id: 'invulneravel',
    name: 'Invulnerável',
    slot: 'armadura',
    slots: 1,
    summary: 'RD 5 (armadura) ou RD 2 (escudo).',
    impact: { addDefesas: ['RD 5 (invulnerável)'] },
  },
  {
    id: 'abascanto',
    name: 'Abascanto',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Arcano', 'Luz', 'Guerra'],
    summary: 'Resistência a magia +5.',
    impact: { addDefesas: ['resistência a magia +5 (abascanto)'] },
  },
  {
    id: 'fortificado',
    name: 'Fortificado',
    slot: 'armadura',
    slots: 1,
    summary: '50% (armadura) ou 25% (escudo) de chance de ignorar críticos e ataques furtivos.',
    impact: { addDefesas: ['fortificação 50% (encanto)'] },
  },
  {
    id: 'opaco',
    name: 'Opaco',
    slot: 'armadura',
    slots: 1,
    summary: 'Redução de ácido, eletricidade, fogo e frio 10.',
    impact: { addDefesas: ['redução de ácido, elet., fogo e frio 10 (opaco)'] },
  },
  {
    id: 'refletor',
    name: 'Refletor',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Arcano', 'Luz', 'Caos'],
    summary: 'Reação (PM = custo da magia): reflete magia de alvo único de volta ao conjurador.',
    impact: { addDefesas: ['reflete magia de alvo único (reação)'] },
  },
  {
    id: 'alado',
    name: 'Alado',
    slot: 'armadura',
    slots: 1,
    onlyFor: 'armadura',
    tematicas: ['Luz', 'Eletricidade', 'Fogo'],
    summary: '2 PM (sustentada): deslocamento de voo 12m.',
    impact: { addMovement: 'voo 12m (8q)' },
  },
  {
    id: 'incandescente',
    name: 'Incandescente',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Fogo'],
    summary: 'Redução de fogo 10; 2 PM causa 1d6 fogo em criaturas adjacentes por rodada.',
    impact: { addDefesas: ['redução de fogo 10 (incandescente)'] },
  },
  {
    id: 'gelido',
    name: 'Gélido',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Frio', 'Marinho'],
    summary: 'Redução de frio 10; 2 PM ganha +10 PV temporários.',
    impact: { addDefesas: ['redução de frio 10 (gélido)'] },
  },
  {
    id: 'relampejante',
    name: 'Relampejante',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Eletricidade'],
    summary: 'Redução de eletricidade 10; 2 PM causa 2d6 eletricidade em atacantes CaC.',
    impact: { addDefesas: ['redução de eletricidade 10 (relampejante)'] },
  },
  {
    id: 'caustica',
    name: 'Cáustica',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Acido', 'Tormenta'],
    summary: 'Redução de ácido 10; 2 PM adiciona +1d4 ácido aos ataques na cena.',
    impact: { addDefesas: ['redução de ácido 10 (cáustica)'] },
  },
  {
    id: 'abencoado',
    name: 'Abençoado',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Luz'],
    summary: 'Redução de trevas 10 e +5 em TR contra necromancia.',
    impact: { addDefesas: ['redução de trevas 10, +5 vs necromancia'] },
  },
  {
    id: 'assustador',
    name: 'Assustador',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Trevas', 'Tormenta', 'Guerra'],
    summary: 'Ação de movimento, 2 PM: inimigos em curto ficam abalados (Von evita).',
    impact: {},
  },
  {
    id: 'reluzente',
    name: 'Reluzente',
    slot: 'armadura',
    slots: 1,
    tematicas: ['Luz'],
    summary: 'Ação de movimento, 2 PM: inimigos em curto ficam cegos por 1 rodada (Ref evita).',
    impact: {},
  },
  {
    id: 'sombrio',
    name: 'Sombrio',
    slot: 'armadura',
    slots: 1,
    funcoes: ['Trapaceiro'],
    tematicas: ['Trevas', 'Caos'],
    summary: '+5 em Furtividade (ignora penalidade de armadura para Furtividade).',
    impact: { skillBonus: { Furtividade: 5 } },
  },
  {
    id: 'escorregadio',
    name: 'Escorregadio',
    slot: 'armadura',
    slots: 1,
    funcoes: ['Trapaceiro', 'Conjurador Arcano'],
    summary: '+10 em Acrobacia para escapar e em testes contra agarrar.',
    impact: { addDefesas: ['+10 contra agarrar (escorregadio)'] },
  },
  {
    id: 'zeloso',
    name: 'Zeloso',
    slot: 'armadura',
    slots: 1,
    funcoes: ['Capitão', 'Combatente'],
    summary: 'Reação (1 PM): absorve ataque destinado a um aliado adjacente.',
    impact: {},
  },
  {
    id: 'animado',
    name: 'Animado',
    slot: 'armadura',
    slots: 1,
    onlyFor: 'escudo',
    summary: '1 PM (mov.): escudo flutua sozinho mantendo o bônus na Defesa com mãos livres.',
    impact: {},
  },
  {
    id: 'esmagador',
    name: 'Esmagador',
    slot: 'armadura',
    slots: 1,
    onlyFor: 'escudo',
    summary: 'Ataques com escudo ganham +2 ataque/dano e +1 passo de dano.',
    impact: {},
  },
];

// =========================================================================
// ACESSÓRIOS MÁGICOS OFICIAIS (Tabelas 8-13, 8-14, 8-15 — Livro Básico pp. 342-345)
// =========================================================================
export interface MagicAccessoryDef {
  id: string;
  name: string;
  tier: 'Menor' | 'Médio' | 'Maior';
  funcoes?: FuncaoNarrativa[];
  tematicas?: TematicaKey[];
  unarmoredOnly?: boolean;
  arcaneOnly?: boolean;
  divineOnly?: boolean;
  rangedFriendly?: boolean;
  naturalFriendly?: boolean;
  incorporealOk?: boolean;
  summary: string;
  impact: ItemCombatImpact;
}

export const ACESSORIOS_MAGICOS: MagicAccessoryDef[] = [
  // --- MENORES (Tabela 8-13) ---
  {
    id: 'anel_protecao',
    name: 'Anel da Proteção',
    tier: 'Menor',
    incorporealOk: true,
    summary: '+2 na Defesa.',
    impact: { defBonus: 2 },
  },
  {
    id: 'manto_resistencia',
    name: 'Manto da Resistência',
    tier: 'Menor',
    incorporealOk: true,
    summary: '+2 em todos os testes de resistência.',
    impact: { resBonus: 2 },
  },
  {
    id: 'pingente_saude',
    name: 'Pingente da Saúde',
    tier: 'Menor',
    summary: 'Imunidade a doenças e venenos.',
    impact: { addDefesas: ['imunidade a doenças e venenos (Pingente da Saúde)'] },
  },
  {
    id: 'manoplas_ogro',
    name: 'Manoplas da Força do Ogro',
    tier: 'Menor',
    funcoes: ['Combatente', 'Chefão', 'Capitão'],
    summary: '+1 em Força.',
    impact: { attrBonus: { for: 1 } },
  },
  {
    id: 'luvas_delicadeza',
    name: 'Luvas da Delicadeza',
    tier: 'Menor',
    funcoes: ['Trapaceiro', 'Combatente'],
    rangedFriendly: true,
    summary: '+1 em Destreza.',
    impact: { attrBonus: { des: 1 } },
  },
  {
    id: 'torque_vigor',
    name: 'Torque do Vigor',
    tier: 'Menor',
    funcoes: ['Combatente', 'Chefão'],
    summary: '+1 em Constituição.',
    impact: { attrBonus: { con: 1 } },
  },
  {
    id: 'brincos_sagacidade',
    name: 'Brincos da Sagacidade',
    tier: 'Menor',
    funcoes: ['Conjurador Arcano', 'Capitão'],
    incorporealOk: true,
    summary: '+1 em Inteligência.',
    impact: { attrBonus: { int: 1 } },
  },
  {
    id: 'pingente_sensatez',
    name: 'Pingente da Sensatez',
    tier: 'Menor',
    funcoes: ['Conjurador Divino'],
    incorporealOk: true,
    summary: '+1 em Sabedoria.',
    impact: { attrBonus: { sab: 1 } },
  },
  {
    id: 'manto_fascinio',
    name: 'Manto do Fascínio',
    tier: 'Menor',
    funcoes: ['Capitão', 'Trapaceiro', 'Conjurador Arcano'],
    incorporealOk: true,
    summary: '+1 em Carisma.',
    impact: { attrBonus: { car: 1 } },
  },
  {
    id: 'manto_elfico',
    name: 'Manto Élfico',
    tier: 'Menor',
    funcoes: ['Trapaceiro'],
    summary: '+5 em Furtividade.',
    impact: { skillBonus: { Furtividade: 5 } },
  },
  {
    id: 'bainha_magica',
    name: 'Bainha Mágica',
    tier: 'Menor',
    funcoes: ['Combatente', 'Capitão'],
    summary: 'Lança Arma Mágica na arma guardada sem gastar PM (+1 atq/dano, mágica).',
    impact: {},
  },
  {
    id: 'garrafa_fumaca',
    name: 'Garrafa da Fumaça Eterna',
    tier: 'Menor',
    funcoes: ['Trapaceiro', 'Capitão'],
    summary: 'Ação padrão: libera Névoa (camuflagem) sem gastar PM.',
    impact: {},
  },
  {
    id: 'gema_luminosidade',
    name: 'Gema da Luminosidade',
    tier: 'Menor',
    tematicas: ['Luz', 'Arcano'],
    incorporealOk: true,
    summary: 'Dispara raio brilhante que cega 1 alvo em curto por 1d4 rodadas (Fort CD Car evita).',
    impact: {},
  },
  {
    id: 'lanterna_revelacao',
    name: 'Lanterna da Revelação',
    tier: 'Menor',
    funcoes: ['Capitão', 'Conjurador Divino'],
    summary: 'Revela criaturas invisíveis e dissipa ilusões em alcance médio.',
    impact: { addDefesas: ['revela invisíveis (Lanterna da Revelação)'] },
  },
  {
    id: 'anel_escudo_mental',
    name: 'Anel do Escudo Mental',
    tier: 'Menor',
    funcoes: ['Trapaceiro', 'Conjurador Arcano', 'Chefão'],
    incorporealOk: true,
    summary: 'Imunidade a efeitos de adivinhação e leitura de mente.',
    impact: { addDefesas: ['imune a adivinhação (Anel do Escudo Mental)'] },
  },

  // --- MÉDIOS (Tabela 8-14) ---
  {
    id: 'anel_vitalidade',
    name: 'Anel da Vitalidade',
    tier: 'Médio',
    funcoes: ['Combatente', 'Chefão', 'Capitão'],
    summary: '+10 Pontos de Vida máximos.',
    impact: { pvBonus: 10 },
  },
  {
    id: 'anel_energia',
    name: 'Anel da Energia',
    tier: 'Médio',
    funcoes: ['Conjurador Arcano', 'Conjurador Divino', 'Chefão'],
    incorporealOk: true,
    summary: '+5 Pontos de Mana máximos.',
    impact: { pmBonus: 5 },
  },
  {
    id: 'anel_invisibilidade',
    name: 'Anel de Invisibilidade',
    tier: 'Médio',
    funcoes: ['Trapaceiro', 'Conjurador Arcano'],
    incorporealOk: true,
    summary: 'Ação padrão: lança Invisibilidade em si mesmo sem gastar PM.',
    impact: {},
  },
  {
    id: 'anel_telecinesia',
    name: 'Anel de Telecinesia',
    tier: 'Médio',
    funcoes: ['Conjurador Arcano', 'Chefão'],
    incorporealOk: true,
    summary: 'Permite lançar Telecinesia (arremessar heróis ou objetos à distância).',
    impact: {},
  },
  {
    id: 'botas_velozes',
    name: 'Botas Velozes',
    tier: 'Médio',
    funcoes: ['Combatente', 'Trapaceiro', 'Capitão'],
    summary: '+3m de deslocamento e permite lançar Velocidade (em si mesmo).',
    impact: { addMovement: '+3m deslocamento' },
  },
  {
    id: 'botas_aladas',
    name: 'Botas Aladas',
    tier: 'Médio',
    funcoes: ['Combatente', 'Conjurador Arcano', 'Conjurador Divino', 'Chefão'],
    summary: 'Concede deslocamento de voo 12m (sustentado por 2 PM).',
    impact: { addMovement: 'voo 12m (8q)' },
  },
  {
    id: 'bracadeiras_arqueiro',
    name: 'Braçadeiras do Arqueiro',
    tier: 'Médio',
    rangedFriendly: true,
    funcoes: ['Trapaceiro', 'Combatente'],
    summary: '+2 em rolagens de dano com armas de ataque à distância.',
    impact: { rangedDmgBonus: 2 },
  },
  {
    id: 'braceletes_bronze',
    name: 'Braceletes de Bronze',
    tier: 'Médio',
    unarmoredOnly: true,
    incorporealOk: true,
    summary: '+4 na Defesa (para criaturas sem armadura).',
    impact: { unarmoredDefBonus: 4 },
  },
  {
    id: 'faixas_pugilista',
    name: 'Faixas do Pugilista',
    tier: 'Médio',
    naturalFriendly: true,
    funcoes: ['Combatente', 'Chefão'],
    summary: '+2 em ataques e dano desarmados / armas naturais.',
    impact: { naturalAtkBonus: 2, naturalDmgBonus: 2 },
  },
  {
    id: 'cinto_gigante',
    name: 'Cinto da Força do Gigante',
    tier: 'Médio',
    funcoes: ['Combatente', 'Chefão'],
    summary: '+2 em Força.',
    impact: { attrBonus: { for: 2 } },
  },
  {
    id: 'pulseiras_celeridade',
    name: 'Pulseiras da Celeridade',
    tier: 'Médio',
    funcoes: ['Trapaceiro', 'Combatente'],
    summary: '+2 em Destreza.',
    impact: { attrBonus: { des: 2 } },
  },
  {
    id: 'amuleto_robustez',
    name: 'Amuleto da Robustez',
    tier: 'Médio',
    funcoes: ['Combatente', 'Chefão'],
    summary: '+2 em Constituição.',
    impact: { attrBonus: { con: 2 } },
  },
  {
    id: 'tiara_sapiencia',
    name: 'Tiara da Sapiência',
    tier: 'Médio',
    funcoes: ['Conjurador Arcano'],
    incorporealOk: true,
    summary: '+2 em Inteligência.',
    impact: { attrBonus: { int: 2 } },
  },
  {
    id: 'estola_serenidade',
    name: 'Estola da Serenidade',
    tier: 'Médio',
    funcoes: ['Conjurador Divino'],
    incorporealOk: true,
    summary: '+2 em Sabedoria.',
    impact: { attrBonus: { sab: 2 } },
  },
  {
    id: 'coroa_majestosa',
    name: 'Coroa Majestosa',
    tier: 'Médio',
    funcoes: ['Capitão', 'Chefão'],
    incorporealOk: true,
    summary: '+2 em Carisma.',
    impact: { attrBonus: { car: 2 } },
  },
  {
    id: 'caveira_maldita',
    name: 'Caveira Maldita',
    tier: 'Médio',
    tematicas: ['Trevas'],
    incorporealOk: true,
    summary: 'Aura Profanar permanente (+2 testes/Def p/ mortos-vivos; trevas maximizadas).',
    impact: { addDefesas: ['aura Profanar (Caveira Maldita)'] },
  },
  {
    id: 'manto_aranha',
    name: 'Manto da Aranha',
    tier: 'Médio',
    funcoes: ['Trapaceiro'],
    tematicas: ['Acido', 'Trevas', 'Selvagem'],
    summary: 'Escalada igual ao deslocamento, +5 TR vs veneno, imune a teias e lança Teia (CD Des).',
    impact: {
      addMovement: 'escalada 9m (6q)',
      addDefesas: ['+5 TR vs veneno e imune a teias (Manto da Aranha)'],
    },
  },
  {
    id: 'simbolo_abencoado',
    name: 'Símbolo Abençoado',
    tier: 'Médio',
    divineOnly: true,
    funcoes: ['Conjurador Divino'],
    summary: 'Reduz em –1 PM o custo de todas as magias divinas.',
    impact: {},
  },
  {
    id: 'brincos_marah',
    name: 'Brincos de Marah',
    tier: 'Médio',
    funcoes: ['Conjurador Divino', 'Conjurador Arcano', 'Capitão'],
    incorporealOk: true,
    summary: 'Primeiro atacante na cena precisa passar em Vontade ou perde a ação.',
    impact: {},
  },

  // --- MAIORES (Tabela 8-15) ---
  {
    id: 'colar_guardiao',
    name: 'Colar Guardião',
    tier: 'Maior',
    incorporealOk: true,
    summary: '+5 na Defesa.',
    impact: { defBonus: 5 },
  },
  {
    id: 'anel_refletor',
    name: 'Anel Refletor',
    tier: 'Maior',
    incorporealOk: true,
    funcoes: ['Chefão', 'Conjurador Arcano', 'Conjurador Divino', 'Capitão'],
    summary: 'Reação (PM igual ao custo): reflete magia de alvo único de volta ao conjurador.',
    impact: { addDefesas: ['reflete magia de alvo único (Anel Refletor)'] },
  },
  {
    id: 'anel_liberdade',
    name: 'Anel da Liberdade',
    tier: 'Maior',
    incorporealOk: true,
    funcoes: ['Combatente', 'Chefão', 'Trapaceiro'],
    summary: 'Efeito permanente de Libertação (imune a agarrar, paralisia, terreno difícil e restrições).',
    impact: { addDefesas: ['Libertação permanente (Anel da Liberdade)'] },
  },
  {
    id: 'anel_regeneracao',
    name: 'Anel da Regeneração',
    tier: 'Maior',
    funcoes: ['Combatente', 'Chefão', 'Capitão'],
    summary: 'Concede Cura Acelerada 5 (recupera 5 PV no início de cada turno).',
    impact: { addDefesas: ['Cura Acelerada 5 (Anel da Regeneração)'] },
  },
  {
    id: 'braceletes_ouro',
    name: 'Braceletes de Ouro',
    tier: 'Maior',
    unarmoredOnly: true,
    incorporealOk: true,
    summary: '+8 na Defesa (para criaturas sem armadura).',
    impact: { unarmoredDefBonus: 8 },
  },
  {
    id: 'medalhao_lena',
    name: 'Medalhão de Lena',
    tier: 'Maior',
    funcoes: ['Chefão', 'Capitão', 'Combatente', 'Conjurador Divino'],
    summary: '1x/dia: ao cair a 0 PV ou menos, cura 100 PV automaticamente!',
    impact: { addDefesas: ['ao cair a 0 PV cura 100 PV 1x/dia (Medalhão de Lena)'] },
  },
  {
    id: 'robe_arquimago',
    name: 'Robe do Arquimago',
    tier: 'Maior',
    arcaneOnly: true,
    unarmoredOnly: true,
    funcoes: ['Conjurador Arcano'],
    summary: 'Para arcanistas: +5 + maior círculo de magia na Defesa e metade desse bônus em TR (JdA p. 345).',
    impact: { defBonus: 8, resBonus: 4 },
  },
  {
    id: 'elmo_teletransporte',
    name: 'Elmo do Teletransporte',
    tier: 'Maior',
    funcoes: ['Chefão', 'Capitão', 'Trapaceiro', 'Conjurador Arcano'],
    summary: 'Permite lançar Salto Dimensional e Teletransporte para reposicionamento tático.',
    impact: {},
  },
  {
    id: 'gema_elemental',
    name: 'Gema Elemental',
    tier: 'Maior',
    funcoes: ['Conjurador Arcano', 'Conjurador Divino', 'Chefão'],
    tematicas: ['Fogo', 'Frio', 'Eletricidade', 'Marinho'],
    incorporealOk: true,
    summary: 'Ação padrão: conjura um Elemental aliado sem gastar PM para flanquear heróis.',
    impact: {},
  },
  {
    id: 'orbe_tempestades',
    name: 'Orbe das Tempestades',
    tier: 'Maior',
    funcoes: ['Conjurador Arcano', 'Conjurador Divino', 'Chefão'],
    tematicas: ['Eletricidade', 'Marinho', 'Frio'],
    incorporealOk: true,
    summary: 'Permite lançar Controlar o Clima e Fúria do Panteão em combate.',
    impact: {},
  },
  {
    id: 'espelho_oposicao',
    name: 'Espelho da Oposição',
    tier: 'Maior',
    funcoes: ['Chefão', 'Conjurador Arcano', 'Trapaceiro'],
    tematicas: ['Caos', 'Arcano', 'Trevas'],
    summary: 'Cria uma cópia hostil de um herói refletido com as mesmas estatísticas!',
    impact: {},
  },
  {
    id: 'cinto_campeao',
    name: 'Cinto do Campeão',
    tier: 'Maior',
    naturalFriendly: true,
    funcoes: ['Combatente', 'Chefão'],
    summary: '+1 Força e ataques desarmados/naturais recebem +2 ataque e +1 passo de dano.',
    impact: { attrBonus: { for: 1 }, naturalAtkBonus: 2, naturalDmgBonus: 3 },
  },
];

// =========================================================================
// ND PROGRESSION SPEC
// =========================================================================
export interface ArsenalTierSpec {
  melhoriaBudget: number;          // 0..4 (Material Especial consumes 1)
  wantMaterial: boolean;
  maxRarity: MaterialRarity;
  weaponEnchantSlots: number;      // 0..3 (1=Menor, 2=Médio, 3=Maior)
  armorEnchantSlots: number;       // 0..3
  accessoryTiers: ('Menor' | 'Médio' | 'Maior')[];
  summaryLabel: string;
}

export function getArsenalTierSpec(
  nd: NDKey,
  papel: PapelCombate,
  chefeFinal: boolean,
  policy: ArsenalPolicy = 'Automático'
): ArsenalTierSpec {
  if (policy === 'Comum') {
    return {
      melhoriaBudget: 0,
      wantMaterial: false,
      maxRarity: 'basico',
      weaponEnchantSlots: 0,
      armorEnchantSlots: 0,
      accessoryTiers: [],
      summaryLabel: 'Equipamento mundano (sem melhorias ou magia)',
    };
  }

  const ndNum = ndToNumeric(nd);
  const isLacaio = papel === 'Lacaio' && !chefeFinal;
  const isEspecialOrBoss = papel === 'Especial' || chefeFinal;

  // Base ND curve
  let melhoriaBudget = 0;
  let wantMaterial = false;
  let maxRarity: MaterialRarity = 'basico';
  let weaponEnchantSlots = 0;
  let armorEnchantSlots = 0;
  let accessoryTiers: ('Menor' | 'Médio' | 'Maior')[] = [];

  if (ndNum < 2) {
    melhoriaBudget = chefeFinal ? 1 : 0;
  } else if (ndNum <= 3) {
    melhoriaBudget = 1;
    wantMaterial = chefeFinal;
    maxRarity = 'basico';
  } else if (ndNum === 4) {
    melhoriaBudget = 2;
    wantMaterial = true;
    maxRarity = 'basico';
  } else if (ndNum <= 6) {
    melhoriaBudget = 2;
    wantMaterial = true;
    maxRarity = 'comum';
    if (chefeFinal) accessoryTiers = ['Menor'];
  } else if (ndNum <= 8) {
    melhoriaBudget = isLacaio ? 2 : 3;
    wantMaterial = true;
    maxRarity = 'comum';
    if (ndNum === 8 && chefeFinal) weaponEnchantSlots = 1;
    if (!isLacaio) accessoryTiers = ['Menor'];
  } else if (ndNum <= 10) {
    melhoriaBudget = 3;
    wantMaterial = true;
    maxRarity = 'comum';
    weaponEnchantSlots = 1; // Mágico Menor
    armorEnchantSlots = isEspecialOrBoss || ndNum === 10 ? 1 : 0;
    accessoryTiers = isLacaio ? [] : ['Menor'];
  } else if (ndNum <= 12) {
    melhoriaBudget = 3;
    wantMaterial = true;
    maxRarity = 'raro';
    weaponEnchantSlots = isLacaio ? 1 : 2; // Mágico Médio
    armorEnchantSlots = 1; // Mágico Menor
    accessoryTiers = isLacaio ? ['Menor'] : ['Médio'];
  } else if (ndNum <= 14) {
    melhoriaBudget = 3;
    wantMaterial = true;
    maxRarity = 'raro';
    weaponEnchantSlots = 2; // Mágico Médio
    armorEnchantSlots = isLacaio ? 1 : 2; // Mágico Médio
    accessoryTiers = chefeFinal
      ? ['Médio', 'Menor']
      : isLacaio
        ? ['Menor']
        : ['Médio'];
  } else if (ndNum <= 16) {
    melhoriaBudget = 4;
    wantMaterial = true;
    maxRarity = 'raro';
    weaponEnchantSlots = isLacaio ? 2 : 3; // Mágico Maior
    armorEnchantSlots = 2; // Mágico Médio
    accessoryTiers = chefeFinal
      ? ['Maior', 'Médio']
      : isLacaio
        ? ['Médio']
        : ['Médio', 'Menor'];
  } else if (ndNum <= 18) {
    melhoriaBudget = 4;
    wantMaterial = true;
    maxRarity = 'lendario';
    weaponEnchantSlots = 3; // Mágico Maior
    armorEnchantSlots = isLacaio ? 2 : 3; // Mágico Maior
    accessoryTiers = isLacaio ? ['Médio'] : ['Maior', 'Médio'];
  } else if (ndNum <= 20) {
    melhoriaBudget = 4;
    wantMaterial = true;
    maxRarity = 'lendario';
    weaponEnchantSlots = 3;
    armorEnchantSlots = 3;
    accessoryTiers = chefeFinal ? ['Maior', 'Maior'] : isLacaio ? ['Maior'] : ['Maior', 'Médio'];
  } else {
    // S / S+
    melhoriaBudget = 4;
    wantMaterial = true;
    maxRarity = 'lendario';
    weaponEnchantSlots = 3;
    armorEnchantSlots = 3;
    accessoryTiers = chefeFinal ? ['Maior', 'Maior', 'Médio'] : ['Maior', 'Maior'];
  }

  // Policy overrides
  if (policy === 'Superior') {
    melhoriaBudget = Math.max(2, melhoriaBudget);
    wantMaterial = true;
    if (ndNum < 5) maxRarity = 'basico';
    weaponEnchantSlots = 0;
    armorEnchantSlots = 0;
    accessoryTiers = [];
  } else if (policy === 'Mágico') {
    melhoriaBudget = Math.max(2, melhoriaBudget);
    wantMaterial = true;
    weaponEnchantSlots = Math.max(1, weaponEnchantSlots);
    if (ndNum >= 5) armorEnchantSlots = Math.max(1, armorEnchantSlots);
    if (accessoryTiers.length === 0) {
      accessoryTiers = [ndNum >= 15 ? 'Maior' : ndNum >= 10 ? 'Médio' : 'Menor'];
    }
  }

  // Build concise summary label
  const parts: string[] = [];
  if (weaponEnchantSlots > 0) {
    const tierName = weaponEnchantSlots >= 3 ? 'Maior' : weaponEnchantSlots === 2 ? 'Médio' : 'Menor';
    parts.push(`Mágico ${tierName} (${weaponEnchantSlots} enc.)`);
  } else if (melhoriaBudget > 0) {
    parts.push(`Superior (${melhoriaBudget} melh.)`);
  } else {
    parts.push('Comum');
  }
  if (wantMaterial) {
    const rLabel =
      maxRarity === 'lendario'
        ? 'Mat. Lendário'
        : maxRarity === 'raro'
          ? 'Mat. Raro'
          : 'Mat. Especial';
    parts.push(rLabel);
  }
  if (accessoryTiers.length > 0) {
    const counts: Record<string, number> = {};
    accessoryTiers.forEach((t) => (counts[t] = (counts[t] || 0) + 1));
    const accStr = Object.entries(counts)
      .map(([t, c]) => (c > 1 ? `${c}× Acess. ${t}` : `Acess. ${t}`))
      .join(' + ');
    parts.push(accStr);
  }

  return {
    melhoriaBudget,
    wantMaterial,
    maxRarity,
    weaponEnchantSlots,
    armorEnchantSlots,
    accessoryTiers,
    summaryLabel: parts.join(' • '),
  };
}

// =========================================================================
// IMPACT MERGER & CUSTOM ITEM FORGER
// =========================================================================
function mergeImpact(target: ItemCombatImpact, src?: ItemCombatImpact): void {
  if (!src) return;
  if (src.atkBonus) target.atkBonus = (target.atkBonus ?? 0) + src.atkBonus;
  if (src.dmgBonus) target.dmgBonus = (target.dmgBonus ?? 0) + src.dmgBonus;
  if (src.dmgStepShift) target.dmgStepShift = (target.dmgStepShift ?? 0) + src.dmgStepShift;
  if (src.critMarginBoost) target.critMarginBoost = (target.critMarginBoost ?? 0) + src.critMarginBoost;
  if (src.doubleCritMargin) target.doubleCritMargin = true;
  if (src.critMultBoost) target.critMultBoost = (target.critMultBoost ?? 0) + src.critMultBoost;
  if (src.critFlatBonus) target.critFlatBonus = Math.max(target.critFlatBonus ?? 0, src.critFlatBonus);
  if (src.critMultiplyFlat) target.critMultiplyFlat = true;
  if (src.critStepBoost) target.critStepBoost = (target.critStepBoost ?? 0) + src.critStepBoost;
  if (src.explodingDice) target.explodingDice = true;
  if (src.overrideDamageType) target.overrideDamageType = src.overrideDamageType;
  if (src.extraDamage) {
    target.extraDamage = target.extraDamage ? `${target.extraDamage} + ${src.extraDamage}` : src.extraDamage;
  }
  if (src.extraEffect) {
    target.extraEffect = target.extraEffect ? `${target.extraEffect}; ${src.extraEffect}` : src.extraEffect;
  }
  if (src.rangedDmgBonus) target.rangedDmgBonus = (target.rangedDmgBonus ?? 0) + src.rangedDmgBonus;
  if (src.naturalAtkBonus) target.naturalAtkBonus = (target.naturalAtkBonus ?? 0) + src.naturalAtkBonus;
  if (src.naturalDmgBonus) target.naturalDmgBonus = (target.naturalDmgBonus ?? 0) + src.naturalDmgBonus;
  if (src.defBonus) target.defBonus = (target.defBonus ?? 0) + src.defBonus;
  if (src.unarmoredDefBonus) {
    target.unarmoredDefBonus = Math.max(target.unarmoredDefBonus ?? 0, src.unarmoredDefBonus);
  }
  if (src.resBonus) target.resBonus = (target.resBonus ?? 0) + src.resBonus;
  if (src.cdBonus) target.cdBonus = (target.cdBonus ?? 0) + src.cdBonus;
  if (src.limitePMBonus) target.limitePMBonus = (target.limitePMBonus ?? 0) + src.limitePMBonus;
  if (src.pvBonus) target.pvBonus = (target.pvBonus ?? 0) + src.pvBonus;
  if (src.pmBonus) target.pmBonus = (target.pmBonus ?? 0) + src.pmBonus;
  if (src.percepcaoBonus) target.percepcaoBonus = (target.percepcaoBonus ?? 0) + src.percepcaoBonus;
  if (src.attrBonus) {
    target.attrBonus = target.attrBonus ?? {};
    for (const [k, v] of Object.entries(src.attrBonus)) {
      const key = k as keyof Attributes;
      if (v) target.attrBonus[key] = (target.attrBonus[key] ?? 0) + v;
    }
  }
  if (src.skillBonus) {
    target.skillBonus = target.skillBonus ?? {};
    for (const [k, v] of Object.entries(src.skillBonus)) {
      target.skillBonus[k] = (target.skillBonus[k] ?? 0) + v;
    }
  }
  if (src.addDefesas && src.addDefesas.length > 0) {
    target.addDefesas = [...(target.addDefesas ?? []), ...src.addDefesas];
  }
  if (src.addMovement && !target.addMovement) {
    target.addMovement = src.addMovement;
  }
}

export function getMaterialEffectForSlot(
  mat: SpecialMaterialDef,
  slot: GearSlot,
  armorClass: 'leve' | 'pesada' = 'leve'
): MaterialEffect | undefined {
  if (slot === 'arma') return mat.arma;
  if (slot === 'armadura') return armorClass === 'pesada' ? mat.armaduraPesada : mat.armaduraLeve;
  if (slot === 'escudo') return mat.escudo;
  if (slot === 'esoterico') return mat.esoterico;
  return undefined;
}

export interface ForgeItemParams {
  id?: string;
  baseName: string;
  slot: Exclude<GearSlot, 'acessorio'>;
  armorClass?: 'leve' | 'pesada';
  materialId?: string;
  melhoriaIds: string[];
  encantoIds: string[];
  linkedAttackId?: string;
}

// Portuguese grammatical gender inflection for authentic Tormenta20 item names
const FEMININE_BASE_PREFIXES = [
  'adaga',
  'espada',
  'foice',
  'clava',
  'lança',
  'maça',
  'cimitarra',
  'alabarda',
  'katana',
  'corrente',
  'azagaia',
  'besta',
  'pistola',
  'armadura',
  'couraça',
  'brunea',
  'cota',
  'loriga',
  'meia armadura',
  'blindagem',
  'varinha',
  'costela',
  'bolsa',
  'luva',
];

function isFeminineBaseName(baseName: string): boolean {
  const low = baseName.toLowerCase();
  return FEMININE_BASE_PREFIXES.some((p) => low.startsWith(p));
}

function inflectModifier(word: string, feminine: boolean): string {
  const low = word.toLowerCase();
  if (low === 'injeção alquímica' || low === 'mira telescópica' || low === 'sob medida' || low === 'arremesso') {
    return low;
  }
  if (low.startsWith('anticriatura')) return low;
  if (low === 'guardião') return feminine ? 'guardiã' : 'guardião';
  if (low === 'defensor' || low === 'defensora') return feminine ? 'defensora' : 'defensor';
  if (low === 'protetor') return feminine ? 'protetora' : 'protetor';
  if (low === 'refletor') return feminine ? 'refletora' : 'refletor';
  if (low === 'assustador') return feminine ? 'assustadora' : 'assustador';
  if (low === 'esmagador') return feminine ? 'esmagadora' : 'esmagador';
  if (low === 'canalizador') return feminine ? 'canalizadora' : 'canalizador';
  if (low === 'ameaçadora') return feminine ? 'ameaçadora' : 'ameaçador';
  if (low === 'caçadora') return feminine ? 'caçadora' : 'caçador';
  if (low === 'destruidora') return feminine ? 'destruidora' : 'destruidor';
  if (low === 'conjuradora') return feminine ? 'conjuradora' : 'conjurador';
  if (low.endsWith('o') && feminine) return `${low.slice(0, -1)}a`;
  if (low.endsWith('a') && !feminine) return `${low.slice(0, -1)}o`;
  return low;
}

export function inflectItemModifier(baseName: string, modifier: string): string {
  return inflectModifier(modifier, isFeminineBaseName(baseName));
}

export function forgeGearItem(params: ForgeItemParams): EquippedItem {
  const { baseName, slot, armorClass = 'leve', materialId, melhoriaIds, encantoIds, linkedAttackId } = params;

  const melhPool =
    slot === 'arma'
      ? MELHORIAS_ARMA
      : slot === 'esoterico'
        ? MELHORIAS_ESOTERICO
        : MELHORIAS_ARMADURA;
  const encPool = slot === 'arma' ? ENCANTOS_ARMA : slot === 'armadura' || slot === 'escudo' ? ENCANTOS_ARMADURA : [];

  const chosenMelh = melhoriaIds
    .map((id) => melhPool.find((m) => m.id === id))
    .filter((m): m is MelhoriaDef => Boolean(m));
  const chosenEnc = encantoIds
    .map((id) => encPool.find((e) => e.id === id))
    .filter((e): e is EncantoDef => Boolean(e));
  const material = materialId ? MATERIAIS_ESPECIAIS.find((m) => m.id === materialId) : undefined;

  const impact: ItemCombatImpact = {};
  const effectNotes: string[] = [];

  for (const m of chosenMelh) {
    // Shield-specific Espinhoso effect (JdA p. 165): increases shield bash damage +1 step, NOT grapple thorns
    if (slot === 'escudo' && m.id === 'espinhosa') {
      effectNotes.push('Espinhoso: +1 passo no dano de ataques com escudo.');
    } else {
      mergeImpact(impact, m.impact);
      effectNotes.push(`${m.name}: ${m.summary}`);
    }
  }

  if (material) {
    const mEff = getMaterialEffectForSlot(material, slot, armorClass);
    if (mEff) {
      mergeImpact(impact, mEff.impact);
      effectNotes.push(`${material.name}: ${mEff.summary}`);
    }
  }

  let totalEncSlots = 0;
  for (const e of chosenEnc) {
    totalEncSlots += e.slots;
    // Shield-adjusted values for Invulnerável & Fortificado
    let eImpact = e.impact;
    if (slot === 'escudo' && e.id === 'invulneravel') {
      eImpact = { addDefesas: ['RD 2 (escudo invulnerável)'] };
    } else if (slot === 'escudo' && e.id === 'fortificado') {
      eImpact = { addDefesas: ['fortificação 25% (escudo fortificado)'] };
    }
    mergeImpact(impact, eImpact);
    effectNotes.push(`${e.name}: ${e.summary}`);
  }

  // Esotérico base passive hint (JdA p. 159)
  if (slot === 'esoterico') {
    const baseEso = ESOTERICOS_OFICIAIS.find((e) => e.name.toLowerCase() === baseName.toLowerCase());
    if (baseEso) {
      effectNotes.unshift(baseEso.effect);
      if (baseEso.name === 'Cajado arcano') {
        impact.cdBonus = (impact.cdBonus ?? 0) + 1;
        impact.limitePMBonus = (impact.limitePMBonus ?? 0) + 1;
      } else if (baseEso.name === 'Varinha arcana') {
        impact.cdBonus = (impact.cdBonus ?? 0) + 1;
      } else if (baseEso.name === 'Orbe cristalino') {
        impact.limitePMBonus = (impact.limitePMBonus ?? 0) + 1;
      }
    }
  }

  const tier: GearTier =
    totalEncSlots >= 3
      ? 'Maior'
      : totalEncSlots === 2
        ? 'Médio'
        : totalEncSlots === 1
          ? 'Menor'
          : chosenMelh.length > 0 || material
            ? 'Superior'
            : 'Comum';

  // Canonical Tormenta20 naming with proper Portuguese gender agreement:
  // "<Base> <melhorias> <de material> <encantos>"
  const fem = isFeminineBaseName(baseName);
  const nameParts = [baseName];
  if (chosenMelh.length > 0) {
    nameParts.push(chosenMelh.map((m) => inflectModifier(m.name, fem)).join(' '));
  }
  if (material) {
    nameParts.push(material.prepositionName);
  }
  if (chosenEnc.length > 0) {
    nameParts.push(chosenEnc.map((e) => inflectModifier(e.name, fem)).join(' '));
  }

  return {
    id: params.id ?? `item_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    name: nameParts.join(' '),
    baseName,
    slot,
    armorClass: slot === 'armadura' ? armorClass : undefined,
    tier,
    material: material?.name,
    materialId: material?.id,
    melhorias: chosenMelh.map((m) => m.name),
    encantos: chosenEnc.map((e) => e.name),
    combatEffect: effectNotes.length > 0 ? effectNotes.join(' • ') : 'Equipamento padrão de combate.',
    linkedAttackId,
    impact: Object.keys(impact).length > 0 ? impact : undefined,
  };
}

export function computeRobeArquimagoStats(maxCircle: number): { defBonus: number; resBonus: number; summary: string } {
  const c = Math.max(1, Math.min(5, maxCircle));
  const defBonus = 5 + c;
  const resBonus = Math.floor(defBonus / 2);
  return {
    defBonus,
    resBonus,
    summary: `Arcanista (${c}º círculo): +${defBonus} na Defesa e +${resBonus} em todos os testes de resistência (JdA p. 345).`,
  };
}

export function createAccessoryItem(
  def: MagicAccessoryDef,
  options?: { maxArcaneCircle?: number }
): EquippedItem {
  let summary = def.summary;
  let impact: ItemCombatImpact | undefined =
    Object.keys(def.impact).length > 0 ? { ...def.impact } : undefined;

  if (def.id === 'robe_arquimago' && options?.maxArcaneCircle) {
    const robe = computeRobeArquimagoStats(options.maxArcaneCircle);
    summary = robe.summary;
    impact = { defBonus: robe.defBonus, resBonus: robe.resBonus };
  }

  return {
    id: `acc_${def.id}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
    name: def.name,
    baseName: def.name,
    slot: 'acessorio',
    tier: def.tier,
    melhorias: [],
    encantos: [],
    combatEffect: summary,
    impact,
  };
}

// =========================================================================
// AUTOMATIC ND-SCALED ARSENAL BUILDER
// =========================================================================
const RARITY_ORDER: Record<MaterialRarity, number> = {
  basico: 0,
  comum: 1,
  raro: 2,
  lendario: 3,
};

function pickWeighted<T>(items: { item: T; weight: number }[]): T | undefined {
  const valid = items.filter((x) => x.weight > 0);
  if (valid.length === 0) return undefined;
  const total = valid.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * total;
  for (const entry of valid) {
    r -= entry.weight;
    if (r <= 0) return entry.item;
  }
  return valid[valid.length - 1].item;
}

function chooseMaterial(
  slot: 'arma' | 'armadura' | 'escudo' | 'esoterico',
  maxRarity: MaterialRarity,
  tematica: TematicaKey,
  bioma: BiomaKey,
  baseName: string,
  weaponDamageType?: string
): SpecialMaterialDef | undefined {
  const maxRank = RARITY_ORDER[maxRarity];
  const eligible = MATERIAIS_ESPECIAIS.filter((m) => {
    if (RARITY_ORDER[m.rarity] > maxRank) return false;
    if (!m.allowedSlots.includes(slot)) return false;
    if (m.woodenOnly && slot === 'arma' && !WOODEN_WEAPONS.has(baseName)) return false;
    if (m.woodenOnly && slot === 'escudo' && baseName !== 'Escudo leve') return false;
    if (
      m.edgeWeaponOnly &&
      slot === 'arma' &&
      weaponDamageType &&
      weaponDamageType !== 'corte' &&
      weaponDamageType !== 'perfuração'
    ) {
      return false;
    }
    return true;
  });

  const weighted = eligible.map((m) => {
    let w = 1.5;
    if (m.tematicas?.includes(tematica)) w += 6;
    if (m.biomas?.includes(bioma)) w += 4;
    // Encourage rarer materials at higher ND
    if (RARITY_ORDER[m.rarity] === maxRank && maxRank >= 2) w += 3.5;
    if (m.rarity === 'lendario' && maxRank === 3) w += 4;
    return { item: m, weight: w };
  });

  return pickWeighted(weighted);
}

function chooseWeaponMelhorias(
  slotsAvailable: number,
  funcao: FuncaoNarrativa,
  isRanged: boolean,
  hasMaterial = false
): string[] {
  const chosen: MelhoriaDef[] = [];
  let left = slotsAvailable;

  const priorityOrder: string[] =
    funcao === 'Trapaceiro'
      ? isRanged
        ? ['pungente', 'precisa', 'mira_telescopica', 'certeira', 'penetrante', 'cruel']
        : ['precisa', 'pungente', 'injecao_alquimica', 'certeira', 'penetrante', 'cruel']
      : funcao === 'Conjurador Arcano' || funcao === 'Conjurador Divino'
        ? ['certeira', 'precisa', 'cruel', 'harmonizada']
        : isRanged
          ? ['pungente', 'mira_telescopica', 'precisa', 'penetrante', 'atroz', 'certeira', 'cruel']
          : ['pungente', 'penetrante', 'atroz', 'precisa', 'macica', 'certeira', 'cruel', 'harmonizada', 'equilibrada'];

  // Slight randomization among top candidates for variety
  const shuffledPool = [...priorityOrder].sort((a, b) => {
    const ia = priorityOrder.indexOf(a);
    const ib = priorityOrder.indexOf(b);
    return ia - ib + (Math.random() * 2.4 - 1.2);
  });

  for (const id of shuffledPool) {
    if (left <= 0) break;
    const def = MELHORIAS_ARMA.find((m) => m.id === id);
    if (!def) continue;
    if (def.slots > left) continue;
    if (def.requiresRanged && !isRanged) continue;
    // JdA p. 165: Harmonizada (Arma) requires at least 1 other melhoria (or special material)
    if (def.requiresOtherMelhoria && chosen.length === 0 && !hasMaterial) continue;
    if (chosen.some((c) => c.id === def.id || c.conflictsWith?.includes(def.id) || def.conflictsWith?.includes(c.id))) {
      continue;
    }
    chosen.push(def);
    left -= def.slots;
  }

  return chosen.map((m) => m.id);
}

function chooseArmorMelhorias(
  slotsAvailable: number,
  armorClass: 'leve' | 'pesada',
  isShield: boolean,
  funcao: FuncaoNarrativa
): string[] {
  const chosen: MelhoriaDef[] = [];
  let left = slotsAvailable;

  const baseOrder = isShield
    ? ['reforcada', 'espinhosa', 'polida', 'ajustada']
    : armorClass === 'pesada'
      ? ['reforcada', 'selada', 'polida', 'sob_medida', 'ajustada', 'espinhosa', 'macabra_arm']
      : funcao === 'Trapaceiro'
        ? ['sob_medida', 'ajustada', 'reforcada', 'polida']
        : ['reforcada', 'polida', 'ajustada', 'espinhosa'];

  const shuffled = [...baseOrder].sort((a, b) => baseOrder.indexOf(a) - baseOrder.indexOf(b) + (Math.random() * 2 - 1));

  for (const id of shuffled) {
    if (left <= 0) break;
    const def = MELHORIAS_ARMADURA.find((m) => m.id === id);
    if (!def) continue;
    if (def.slots > left) continue;
    if (def.requiresHeavyArmor && (armorClass !== 'pesada' || isShield)) continue;
    if (chosen.some((c) => c.id === def.id || c.conflictsWith?.includes(def.id) || def.conflictsWith?.includes(c.id))) {
      continue;
    }
    chosen.push(def);
    left -= def.slots;
  }

  return chosen.map((m) => m.id);
}

function chooseEsotericoMelhorias(slotsAvailable: number): string[] {
  const order = ['poderoso', 'energetico', 'vigilante', 'canalizador', 'harmonizado_eso'];
  const chosen: string[] = [];
  let left = slotsAvailable;
  const shuffled = [...order].sort((a, b) => order.indexOf(a) - order.indexOf(b) + (Math.random() * 2 - 1));
  for (const id of shuffled) {
    if (left <= 0) break;
    chosen.push(id);
    left -= 1;
  }
  return chosen;
}

function chooseWeaponEncantos(
  slotsAvailable: number,
  tematica: TematicaKey,
  funcao: FuncaoNarrativa,
  isRanged: boolean
): string[] {
  if (slotsAvailable <= 0) return [];
  const chosen: EncantoDef[] = [];
  let left = slotsAvailable;

  while (left > 0) {
    const eligible = ENCANTOS_ARMA.filter((e) => {
      if (e.slots > left) return false;
      if (isRanged && ['defensora', 'assassina'].includes(e.id) && funcao !== 'Trapaceiro') return false;
      if (chosen.some((c) => c.id === e.id || c.conflictsWith?.includes(e.id) || e.conflictsWith?.includes(c.id))) {
        return false;
      }
      return true;
    });
    if (eligible.length === 0) break;

    const weighted = eligible.map((e) => {
      let w = 1.5;
      // Strongly prefer Formidável / Magnífica / Energética as core anchor
      if (chosen.length === 0) {
        if (left >= 2 && (e.id === 'magnifica' || e.id === 'energetica')) w += 5;
        if (left === 1 && e.id === 'formidavel') w += 6;
      }
      if (e.tematicas?.includes(tematica)) w += 6;
      if (e.funcoes?.includes(funcao)) w += 3.5;
      if (isRanged && e.id === 'cacadora') w += 4;
      if (left >= 2 && e.id === 'lancinante' && (funcao === 'Combatente' || funcao === 'Chefão')) w += 4;
      return { item: e, weight: w };
    });

    const pick = pickWeighted(weighted);
    if (!pick) break;
    chosen.push(pick);
    left -= pick.slots;
  }

  return chosen.map((e) => e.id);
}

function chooseArmorEncantos(
  slotsAvailable: number,
  slot: 'armadura' | 'escudo',
  tematica: TematicaKey,
  funcao: FuncaoNarrativa
): string[] {
  if (slotsAvailable <= 0) return [];
  const chosen: EncantoDef[] = [];
  let left = slotsAvailable;

  while (left > 0) {
    const eligible = ENCANTOS_ARMADURA.filter((e) => {
      if (e.slots > left) return false;
      if (e.onlyFor && e.onlyFor !== slot) return false;
      if (chosen.some((c) => c.id === e.id || c.conflictsWith?.includes(e.id) || e.conflictsWith?.includes(c.id))) {
        return false;
      }
      return true;
    });
    if (eligible.length === 0) break;

    const weighted = eligible.map((e) => {
      let w = 1.5;
      if (chosen.length === 0) {
        if (left >= 2 && e.id === 'guardiao') w += 5.5;
        if (e.id === 'defensor' || e.id === 'protetor' || e.id === 'invulneravel') w += 4;
      }
      if (e.id === 'abascanto' || e.id === 'fortificado' || e.id === 'opaco' || e.id === 'refletor') w += 3;
      if (e.tematicas?.includes(tematica)) w += 5.5;
      if (e.funcoes?.includes(funcao)) w += 3.5;
      return { item: e, weight: w };
    });

    const pick = pickWeighted(weighted);
    if (!pick) break;
    chosen.push(pick);
    left -= pick.slots;
  }

  return chosen.map((e) => e.id);
}

export interface BuildArsenalContext {
  nd: NDKey;
  papel: PapelCombate;
  tipo: TipoCriatura;
  funcao: FuncaoNarrativa;
  bioma: BiomaKey;
  tematica: TematicaKey;
  defesaBase: number;
  chefeFinal: boolean;
  isIncorporeal: boolean;
  hasIntelligence: boolean;
  hasMana: boolean;
  policy: ArsenalPolicy;
  weapons: {
    attackId: string;
    baseName: string;
    category: 'Corpo a Corpo' | 'À Distância';
    damageType: string;
    isNatural: boolean;
  }[];
}

export function buildNDArsenal(ctx: BuildArsenalContext): EquippedItem[] {
  const {
    nd,
    papel,
    tipo,
    funcao,
    bioma,
    tematica,
    defesaBase,
    chefeFinal,
    isIncorporeal,
    hasIntelligence,
    hasMana,
    policy,
    weapons,
  } = ctx;

  if (policy === 'Comum') {
    // Only mundane weapons/armor/esoteric for gear-using types
    const mundane: EquippedItem[] = [];
    if (isIncorporeal || tipo === 'Animal' || tipo === 'Monstro') return [];

    for (const w of weapons) {
      if (w.isNatural) continue;
      mundane.push(
        forgeGearItem({
          baseName: w.baseName,
          slot: 'arma',
          melhoriaIds: [],
          encantoIds: [],
          linkedAttackId: w.attackId,
        })
      );
    }

    if (tipo === 'Humanoide' || (tipo === 'Morto-vivo' && funcao !== 'Assecla') || tipo === 'Espírito') {
      const armorPick = pickBaseArmor(funcao, defesaBase);
      if (armorPick) {
        mundane.push(
          forgeGearItem({
            baseName: armorPick.name,
            slot: 'armadura',
            armorClass: armorPick.armorClass,
            melhoriaIds: [],
            encantoIds: [],
          })
        );
      }
      if (
        (funcao === 'Combatente' || funcao === 'Capitão' || funcao === 'Chefão') &&
        defesaBase >= 20 &&
        !weapons.some((w) => !w.isNatural && TWO_HANDED_WEAPONS.has(w.baseName))
      ) {
        mundane.push(
          forgeGearItem({ baseName: 'Escudo pesado', slot: 'escudo', melhoriaIds: [], encantoIds: [] })
        );
      }
      if (funcao === 'Conjurador Arcano' || funcao === 'Conjurador Divino') {
        const esoName = pickBaseEsoterico(funcao, tematica);
        mundane.push(
          forgeGearItem({ baseName: esoName, slot: 'esoterico', melhoriaIds: [], encantoIds: [] })
        );
      }
    }
    return mundane;
  }

  const spec = getArsenalTierSpec(nd, papel, chefeFinal, policy);
  const items: EquippedItem[] = [];

  // Animals in Automático mode stay natural (unless DM explicitly chose Superior/Mágico)
  if (tipo === 'Animal' && policy === 'Automático') {
    return [];
  }

  // 1. FORGED WEAPONS (linked to non-natural AttackEntries)
  const forgedWeapons = weapons.filter((w) => !w.isNatural);
  forgedWeapons.forEach((w, idx) => {
    const isPrimary = idx === 0;
    const melhBudget = isPrimary ? spec.melhoriaBudget : Math.max(0, spec.melhoriaBudget - 1);
    const encBudget = isPrimary ? spec.weaponEnchantSlots : Math.max(0, spec.weaponEnchantSlots - 1);

    let material: SpecialMaterialDef | undefined;
    let remainingMelh = melhBudget;
    if (spec.wantMaterial && remainingMelh >= 1) {
      material = chooseMaterial('arma', spec.maxRarity, tematica, bioma, w.baseName, w.damageType);
      if (material) remainingMelh -= 1;
    }

    const melhoriaIds = chooseWeaponMelhorias(
      remainingMelh,
      funcao,
      w.category === 'À Distância',
      Boolean(material)
    );
    const encantoIds = chooseWeaponEncantos(encBudget, tematica, funcao, w.category === 'À Distância');

    items.push(
      forgeGearItem({
        baseName: w.baseName,
        slot: 'arma',
        materialId: material?.id,
        melhoriaIds,
        encantoIds,
        linkedAttackId: w.attackId,
      })
    );
  });

  // 2. ARMOR / SHIELD / ESOTÉRICO (for Humanoides, armed Mortos-vivos, Espíritos, or armored Construtos)
  const wearsEquipment =
    !isIncorporeal &&
    (tipo === 'Humanoide' ||
      tipo === 'Espírito' ||
      (tipo === 'Morto-vivo' && funcao !== 'Assecla'));

  const isPlatedConstruct =
    !isIncorporeal &&
    tipo === 'Construto' &&
    (spec.melhoriaBudget >= 2 || spec.armorEnchantSlots > 0 || forgedWeapons.length > 0);

  let hasArmor = false;

  if (wearsEquipment) {
    const armorPick = pickBaseArmor(funcao, defesaBase);
    if (armorPick) {
      hasArmor = true;
      let material: SpecialMaterialDef | undefined;
      let remMelh = spec.melhoriaBudget;
      if (spec.wantMaterial && remMelh >= 1) {
        material = chooseMaterial('armadura', spec.maxRarity, tematica, bioma, armorPick.name);
        if (material) remMelh -= 1;
      }
      const melhIds = chooseArmorMelhorias(remMelh, armorPick.armorClass, false, funcao);
      const encIds = chooseArmorEncantos(spec.armorEnchantSlots, 'armadura', tematica, funcao);
      items.push(
        forgeGearItem({
          baseName: armorPick.name,
          slot: 'armadura',
          armorClass: armorPick.armorClass,
          materialId: material?.id,
          melhoriaIds: melhIds,
          encantoIds: encIds,
        })
      );
    }

    // Shield (only if melee combatant/captain/boss/divine without two-handed weapon)
    const usesTwoHanded = forgedWeapons.some((w) => TWO_HANDED_WEAPONS.has(w.baseName));
    if (
      !usesTwoHanded &&
      defesaBase >= 20 &&
      (funcao === 'Combatente' || funcao === 'Capitão' || funcao === 'Chefão' || funcao === 'Conjurador Divino')
    ) {
      const shieldName = funcao === 'Conjurador Divino' ? 'Escudo leve' : 'Escudo pesado';
      const shieldMelhBudget = Math.max(0, spec.melhoriaBudget - 1);
      const shieldEncBudget = Math.max(0, spec.armorEnchantSlots - 1);
      let sMat: SpecialMaterialDef | undefined;
      let remSMelh = shieldMelhBudget;
      if (spec.wantMaterial && remSMelh >= 1 && ndToNumeric(nd) >= 9) {
        sMat = chooseMaterial('escudo', spec.maxRarity, tematica, bioma, shieldName);
        if (sMat) remSMelh -= 1;
      }
      const sMelh = chooseArmorMelhorias(remSMelh, 'leve', true, funcao);
      const sEnc = chooseArmorEncantos(shieldEncBudget, 'escudo', tematica, funcao);
      items.push(
        forgeGearItem({
          baseName: shieldName,
          slot: 'escudo',
          materialId: sMat?.id,
          melhoriaIds: sMelh,
          encantoIds: sEnc,
        })
      );
    }

    // Esotérico for Casters
    if (funcao === 'Conjurador Arcano' || funcao === 'Conjurador Divino') {
      const esoName = pickBaseEsoterico(funcao, tematica);
      let eMat: SpecialMaterialDef | undefined;
      let remEMelh = Math.min(3, spec.melhoriaBudget);
      if (spec.wantMaterial && remEMelh >= 1) {
        eMat = chooseMaterial('esoterico', spec.maxRarity, tematica, bioma, esoName);
        if (eMat) remEMelh -= 1;
      }
      const eMelh = chooseEsotericoMelhorias(remEMelh);
      items.push(
        forgeGearItem({
          baseName: esoName,
          slot: 'esoterico',
          materialId: eMat?.id,
          melhoriaIds: eMelh,
          encantoIds: [],
        })
      );
    }
  } else if (isPlatedConstruct) {
    // Construct integrated chassis made of special material & defensive enchantments
    hasArmor = true;
    const armorClass: 'leve' | 'pesada' = defesaBase >= 22 ? 'pesada' : 'leve';
    let cMat: SpecialMaterialDef | undefined;
    let remCMelh = spec.melhoriaBudget;
    if (spec.wantMaterial && remCMelh >= 1) {
      cMat = chooseMaterial('armadura', spec.maxRarity, tematica, bioma, 'Blindagem integrada');
      if (cMat) remCMelh -= 1;
    }
    const cMelh = chooseArmorMelhorias(Math.min(2, remCMelh), armorClass, false, funcao);
    const cEnc = chooseArmorEncantos(spec.armorEnchantSlots, 'armadura', tematica, funcao);
    items.push(
      forgeGearItem({
        baseName: armorClass === 'pesada' ? 'Blindagem pesada integrada' : 'Blindagem leve integrada',
        slot: 'armadura',
        armorClass,
        materialId: cMat?.id,
        melhoriaIds: cMelh,
        encantoIds: cEnc,
      })
    );
  }

  // 3. MAGIC ACCESSORIES (Menor / Médio / Maior)
  // Eligible: equipped types, intelligent Monsters/Dragons/Bosses, or ANY creature when policy === 'Mágico'
  const canCarryAccessories =
    policy === 'Mágico' ||
    wearsEquipment ||
    isPlatedConstruct ||
    (tipo === 'Monstro' && (hasIntelligence || chefeFinal || funcao === 'Chefão' || funcao === 'Conjurador Arcano' || funcao === 'Conjurador Divino')) ||
    (isIncorporeal && ndToNumeric(nd) >= 9);

  if (canCarryAccessories && spec.accessoryTiers.length > 0) {
    const usedIds = new Set<string>();
    const usedAttrKeys = new Set<string>();
    let hasFlatDefAccessory = false;
    // Check if armor/shield already supplies flat TR (Protetor) so we avoid stacking Manto da Resistência (JdA p. 339)
    let hasFlatResBonus = items.some((i) => (i.impact?.resBonus ?? 0) >= 2);
    const hasRanged = weapons.some((w) => w.category === 'À Distância');
    const hasForgedMelee = forgedWeapons.some((w) => w.category === 'Corpo a Corpo');
    const usesNatural = weapons.every((w) => w.isNatural);
    const ndNum = ndToNumeric(nd);
    const maxArcaneCircle = ndNum >= 17 ? 5 : ndNum >= 13 ? 4 : ndNum >= 9 ? 3 : ndNum >= 5 ? 2 : 1;

    for (const accTier of spec.accessoryTiers) {
      const candidates = ACESSORIOS_MAGICOS.filter((a) => {
        if (a.tier !== accTier) return false;
        if (usedIds.has(a.id)) return false;
        if (a.unarmoredOnly && hasArmor) return false;
        if (a.arcaneOnly && funcao !== 'Conjurador Arcano') return false;
        if (a.divineOnly && funcao !== 'Conjurador Divino') return false;
        if (a.id === 'bainha_magica' && (!hasForgedMelee || funcao === 'Conjurador Arcano' || funcao === 'Conjurador Divino')) {
          return false;
        }
        if (a.id === 'anel_energia' && !hasMana) return false;
        // Official T20 non-stacking rules (JdA p. 339): avoid equipping two flat Def, TR, or same-attribute accessories
        if (hasFlatDefAccessory && (a.impact.defBonus ?? 0) > 0) return false;
        if (hasFlatResBonus && (a.impact.resBonus ?? 0) > 0) return false;
        if (a.impact.attrBonus) {
          const dupAttr = Object.keys(a.impact.attrBonus).some((k) => usedAttrKeys.has(k));
          if (dupAttr) return false;
        }
        if (a.rangedFriendly && !hasRanged && a.id === 'bracadeiras_arqueiro') return false;
        if (a.naturalFriendly && !usesNatural && (a.id === 'faixas_pugilista' || a.id === 'cinto_campeao')) {
          return false;
        }
        if (isIncorporeal && !a.incorporealOk) return false;
        return true;
      });

      const weighted = candidates.map((a) => {
        let w = 1.5;
        if (a.funcoes?.includes(funcao)) w += 5;
        if (a.tematicas?.includes(tematica)) w += 5;
        if (a.unarmoredOnly && !hasArmor) w += 4;
        if (a.naturalFriendly && usesNatural) w += 5.5;
        if (a.rangedFriendly && hasRanged) w += 5;
        if (a.arcaneOnly && funcao === 'Conjurador Arcano') w += 7;
        if (a.divineOnly && funcao === 'Conjurador Divino') w += 6;
        // High-impact tactical staples
        if (['anel_protecao', 'manto_resistencia', 'colar_guardiao', 'anel_regeneracao', 'medalhao_lena', 'anel_refletor', 'botas_velozes'].includes(a.id)) {
          w += 2.5;
        }
        return { item: a, weight: w };
      });

      const picked = pickWeighted(weighted);
      if (picked) {
        usedIds.add(picked.id);
        if ((picked.impact.defBonus ?? 0) > 0) hasFlatDefAccessory = true;
        if ((picked.impact.resBonus ?? 0) > 0) hasFlatResBonus = true;
        if (picked.impact.attrBonus) {
          Object.keys(picked.impact.attrBonus).forEach((k) => usedAttrKeys.add(k));
        }
        items.push(
          createAccessoryItem(picked, {
            maxArcaneCircle: funcao === 'Conjurador Arcano' ? maxArcaneCircle : undefined,
          })
        );
      }
    }
  }

  return items;
}

function pickBaseArmor(funcao: FuncaoNarrativa, defesa: number): BaseArmorDef | null {
  if (funcao === 'Conjurador Arcano') {
    // Arcanists normally skip armor (avoids Misticismo check) unless very high defense
    return null;
  }
  if (funcao === 'Trapaceiro') {
    return defesa >= 24 ? ARMADURAS_OFICIAIS[1] : ARMADURAS_OFICIAIS[0]; // Couro batido / Armadura de couro
  }
  if (funcao === 'Conjurador Divino') {
    if (defesa >= 30) return ARMADURAS_OFICIAIS[7]; // Meia armadura
    if (defesa >= 22) return ARMADURAS_OFICIAIS[5]; // Cota de malha
    return ARMADURAS_OFICIAIS[3]; // Couraça
  }
  if (funcao === 'Assecla') {
    return defesa >= 20 ? ARMADURAS_OFICIAIS[4] : ARMADURAS_OFICIAIS[1]; // Brunea / Couro batido
  }
  // Combatente / Capitão / Chefão
  if (defesa >= 32) return ARMADURAS_OFICIAIS[8]; // Armadura completa
  if (defesa >= 24) return ARMADURAS_OFICIAIS[7]; // Meia armadura
  if (defesa >= 18) return ARMADURAS_OFICIAIS[5]; // Cota de malha
  return ARMADURAS_OFICIAIS[1]; // Couro batido
}

export function getTierBadgeStyle(tier: GearTier): string {
  switch (tier) {
    case 'Maior':
      return 'border-[#9B1C2E]/30 bg-[#FDF2F4] text-[#9B1C2E] dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200';
    case 'Médio':
      return 'border-violet-300/70 bg-violet-50 text-violet-800 dark:border-violet-700/60 dark:bg-violet-950/40 dark:text-violet-200';
    case 'Menor':
      return 'border-sky-300/70 bg-sky-50 text-sky-800 dark:border-sky-700/60 dark:bg-sky-950/40 dark:text-sky-200';
    case 'Superior':
      return 'border-amber-300/70 bg-amber-50 text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200';
    default:
      return 'border-stone-200 bg-stone-100 text-stone-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300';
  }
}

export function getTierDisplayLabel(tier: GearTier): string {
  if (tier === 'Menor' || tier === 'Médio' || tier === 'Maior') {
    return `Mágico ${tier}`;
  }
  return tier;
}

export function pickBaseEsoterico(funcao: FuncaoNarrativa, tematica: TematicaKey): string {
  if (funcao === 'Conjurador Divino') {
    if (tematica === 'Trevas') return 'Costela de lich';
    if (tematica === 'Selvagem') return 'Dedo de ente';
    return 'Símbolo sagrado';
  }
  if (tematica === 'Trevas') return 'Costela de lich';
  if (tematica === 'Fogo' || tematica === 'Frio' || tematica === 'Eletricidade' || tematica === 'Acido') {
    return 'Cetro elemental';
  }
  if (tematica === 'Selvagem') return 'Dedo de ente';
  return Math.random() < 0.55 ? 'Cajado arcano' : 'Orbe cristalino';
}
