import { NDKey, TreasureCategory } from '../types/t20';
import { ndToNumeric } from './tables';
import {
  ACESSORIOS_MAGICOS,
  ENCANTOS_ARMADURA,
  ENCANTOS_ARMA,
  MATERIAIS_ESPECIAIS as OFFICIAL_MATERIALS,
  forgeGearItem,
} from './magicItems';

export interface TreasureRange {
  min: number;
  max: number;
  value: string;
}

export interface TreasureTableRow {
  nd: string;
  dinheiro: TreasureRange[];
  itens: TreasureRange[];
}

// =========================================================================
// TABELA 8-1: TESOURO POR NÍVEL DE DESAFIO (Tormenta20 JdA, pp. 328-329)
// =========================================================================
export const TABELA_TESOURO: Record<string, TreasureTableRow> = {
  '1/4': {
    nd: '1/4',
    dinheiro: [
      { min: 1, max: 30, value: '—' },
      { min: 31, max: 70, value: '1d6x10 TC' },
      { min: 71, max: 95, value: '1d4x100 TC' },
      { min: 96, max: 100, value: '1d6x10 T$' },
    ],
    itens: [
      { min: 1, max: 50, value: '—' },
      { min: 51, max: 75, value: 'Diverso' },
      { min: 76, max: 100, value: 'Equipamento' },
    ],
  },
  '1/2': {
    nd: '1/2',
    dinheiro: [
      { min: 1, max: 25, value: '—' },
      { min: 26, max: 70, value: '2d6x10 TC' },
      { min: 71, max: 95, value: '2d8x10 T$' },
      { min: 96, max: 100, value: '1d4x100 T$' },
    ],
    itens: [
      { min: 1, max: 45, value: '—' },
      { min: 46, max: 70, value: 'Diverso' },
      { min: 71, max: 100, value: 'Equipamento' },
    ],
  },
  '1': {
    nd: '1',
    dinheiro: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 70, value: '3d8x10 T$' },
      { min: 71, max: 95, value: '4d12x10 T$' },
      { min: 96, max: 100, value: '1 riqueza menor' },
    ],
    itens: [
      { min: 1, max: 40, value: '—' },
      { min: 41, max: 65, value: 'Diverso' },
      { min: 66, max: 90, value: 'Equipamento' },
      { min: 91, max: 100, value: '1 poção' },
    ],
  },
  '2': {
    nd: '2',
    dinheiro: [
      { min: 1, max: 15, value: '—' },
      { min: 16, max: 55, value: '3d10x10 T$' },
      { min: 56, max: 85, value: '2d4x100 T$' },
      { min: 86, max: 95, value: '2d6+1x100 T$' },
      { min: 96, max: 100, value: '1 riqueza menor' },
    ],
    itens: [
      { min: 1, max: 30, value: '—' },
      { min: 31, max: 40, value: 'Diverso' },
      { min: 41, max: 70, value: 'Equipamento' },
      { min: 71, max: 90, value: '1 poção' },
      { min: 91, max: 100, value: 'Superior (1 melhoria)' },
    ],
  },
  '3': {
    nd: '3',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 20, value: '4d12x10 T$' },
      { min: 21, max: 60, value: '1d4x100 T$' },
      { min: 61, max: 90, value: '1d8x10 TO' },
      { min: 91, max: 100, value: '1d3 riquezas menores' },
    ],
    itens: [
      { min: 1, max: 25, value: '—' },
      { min: 26, max: 35, value: 'Diverso' },
      { min: 36, max: 60, value: 'Equipamento' },
      { min: 61, max: 85, value: '1 poção' },
      { min: 86, max: 100, value: 'Superior (1 melhoria)' },
    ],
  },
  '4': {
    nd: '4',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 50, value: '1d6x100 T$' },
      { min: 51, max: 80, value: '1d12x100 T$' },
      { min: 81, max: 90, value: '1 riqueza menor (+%)' },
      { min: 91, max: 100, value: '1d3 riquezas menores (+%)' },
    ],
    itens: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 30, value: 'Diverso' },
      { min: 31, max: 55, value: 'Equipamento (2D)' },
      { min: 56, max: 80, value: '1 poção (+%)' },
      { min: 81, max: 100, value: 'Superior (1 melhoria) (2D)' },
    ],
  },
  '5': {
    nd: '5',
    dinheiro: [
      { min: 1, max: 15, value: '—' },
      { min: 16, max: 65, value: '1d8x100 T$' },
      { min: 66, max: 95, value: '3d4x10 TO' },
      { min: 96, max: 100, value: '1 riqueza média' },
    ],
    itens: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 70, value: '1 poção' },
      { min: 71, max: 90, value: 'Superior (1 melhoria)' },
      { min: 91, max: 100, value: 'Superior (2 melhorias)' },
    ],
  },
  '6': {
    nd: '6',
    dinheiro: [
      { min: 1, max: 15, value: '—' },
      { min: 16, max: 60, value: '2d6x100 T$' },
      { min: 61, max: 90, value: '2d10x100 T$' },
      { min: 91, max: 100, value: '1d3+1 riquezas menores' },
    ],
    itens: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 65, value: '1 poção (+%)' },
      { min: 66, max: 95, value: 'Superior (1 melhoria)' },
      { min: 96, max: 100, value: 'Superior (2 melhorias) (2D)' },
    ],
  },
  '7': {
    nd: '7',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 60, value: '2d8x100 T$' },
      { min: 61, max: 90, value: '2d12x10 TO' },
      { min: 91, max: 100, value: '1d4+1 riquezas menores' },
    ],
    itens: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 60, value: '1d3 poções' },
      { min: 61, max: 90, value: 'Superior (2 melhorias)' },
      { min: 91, max: 100, value: 'Superior (3 melhorias)' },
    ],
  },
  '8': {
    nd: '8',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 55, value: '2d10x100 T$' },
      { min: 56, max: 95, value: '1d4+1 riquezas menores' },
      { min: 96, max: 100, value: '1 riqueza média (+%)' },
    ],
    itens: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 75, value: '1d3 poções' },
      { min: 76, max: 95, value: 'Superior (2 melhorias)' },
      { min: 96, max: 100, value: 'Superior (3 melhorias) (2D)' },
    ],
  },
  '9': {
    nd: '9',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 35, value: '1 riqueza média' },
      { min: 36, max: 85, value: '4d6x100 T$' },
      { min: 86, max: 100, value: '1d3 riquezas médias' },
    ],
    itens: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 70, value: '1 poção (+%)' },
      { min: 71, max: 95, value: 'Superior (3 melhorias)' },
      { min: 96, max: 100, value: 'Mágico (menor)' },
    ],
  },
  '10': {
    nd: '10',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 30, value: '4d6x100 T$' },
      { min: 31, max: 85, value: '4d10x10 TO' },
      { min: 86, max: 100, value: '1d3+1 riquezas médias' },
    ],
    itens: [
      { min: 1, max: 50, value: '—' },
      { min: 51, max: 75, value: '1d3+1 poções' },
      { min: 76, max: 90, value: 'Superior (3 melhorias)' },
      { min: 91, max: 100, value: 'Mágico (menor)' },
    ],
  },
  '11': {
    nd: '11',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 45, value: '2d4x1000 T$' },
      { min: 46, max: 85, value: '1d3 riquezas médias' },
      { min: 86, max: 100, value: '2d6x100 TO' },
    ],
    itens: [
      { min: 1, max: 45, value: '—' },
      { min: 46, max: 70, value: '1d4+1 poções' },
      { min: 71, max: 90, value: 'Superior (3 melhorias)' },
      { min: 91, max: 100, value: 'Mágico (menor) (2D)' },
    ],
  },
  '12': {
    nd: '12',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 45, value: '1 riqueza média (+%)' },
      { min: 46, max: 80, value: '2d6x1000 T$' },
      { min: 81, max: 100, value: '1d4+1 riquezas médias' },
    ],
    itens: [
      { min: 1, max: 45, value: '—' },
      { min: 46, max: 70, value: '1d3+1 poções (+%)' },
      { min: 71, max: 85, value: 'Superior (4 melhorias)' },
      { min: 86, max: 100, value: 'Mágico (menor)' },
    ],
  },
  '13': {
    nd: '13',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 45, value: '4d4x1000 T$' },
      { min: 46, max: 80, value: '1d3+1 riquezas médias' },
      { min: 81, max: 100, value: '4d6x100 TO' },
    ],
    itens: [
      { min: 1, max: 40, value: '—' },
      { min: 41, max: 65, value: '1d4+1 poções (+%)' },
      { min: 66, max: 95, value: 'Superior (4 melhorias)' },
      { min: 96, max: 100, value: 'Mágico (médio)' },
    ],
  },
  '14': {
    nd: '14',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 45, value: '1d3+1 riquezas médias' },
      { min: 46, max: 80, value: '3d6x1000 T$' },
      { min: 81, max: 100, value: '1 riqueza maior' },
    ],
    itens: [
      { min: 1, max: 40, value: '—' },
      { min: 41, max: 65, value: '1d4+1 poções (+%)' },
      { min: 66, max: 90, value: 'Superior (4 melhorias)' },
      { min: 91, max: 100, value: 'Mágico (médio)' },
    ],
  },
  '15': {
    nd: '15',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 45, value: '1 riqueza média (+%)' },
      { min: 46, max: 80, value: '2d10x1000 T$' },
      { min: 81, max: 100, value: '1d4x1000 TO' },
    ],
    itens: [
      { min: 1, max: 35, value: '—' },
      { min: 36, max: 45, value: '1d6+1 poções' },
      { min: 46, max: 85, value: 'Superior (4 melhorias) (2D)' },
      { min: 86, max: 100, value: 'Mágico (médio)' },
    ],
  },
  '16': {
    nd: '16',
    dinheiro: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 40, value: '3d6x1000 T$' },
      { min: 41, max: 75, value: '3d10x100 TO' },
      { min: 76, max: 100, value: '1d3 riquezas maiores' },
    ],
    itens: [
      { min: 1, max: 35, value: '—' },
      { min: 36, max: 45, value: '1d6+1 poções (+%)' },
      { min: 46, max: 80, value: 'Superior (4 melhorias) (2D)' },
      { min: 81, max: 100, value: 'Mágico (médio)' },
    ],
  },
  '17': {
    nd: '17',
    dinheiro: [
      { min: 1, max: 5, value: '—' },
      { min: 6, max: 40, value: '4d6x1000 T$' },
      { min: 41, max: 75, value: '1d3 riquezas médias (+%)' },
      { min: 76, max: 100, value: '2d4x1000 TO' },
    ],
    itens: [
      { min: 1, max: 20, value: '—' },
      { min: 21, max: 40, value: 'Mágico (menor)' },
      { min: 41, max: 80, value: 'Mágico (médio)' },
      { min: 81, max: 100, value: 'Mágico (maior)' },
    ],
  },
  '18': {
    nd: '18',
    dinheiro: [
      { min: 1, max: 5, value: '—' },
      { min: 6, max: 40, value: '4d10x1000 T$' },
      { min: 41, max: 75, value: '1 riqueza maior' },
      { min: 76, max: 100, value: '1d3+1 riquezas maiores' },
    ],
    itens: [
      { min: 1, max: 15, value: '—' },
      { min: 16, max: 40, value: 'Mágico (menor) (2D)' },
      { min: 41, max: 70, value: 'Mágico (médio)' },
      { min: 71, max: 100, value: 'Mágico (maior)' },
    ],
  },
  '19': {
    nd: '19',
    dinheiro: [
      { min: 1, max: 5, value: '—' },
      { min: 6, max: 40, value: '4d12x1000 T$' },
      { min: 41, max: 75, value: '1 riqueza maior (+%)' },
      { min: 76, max: 100, value: '1d12x1000 TO' },
    ],
    itens: [
      { min: 1, max: 10, value: '—' },
      { min: 11, max: 40, value: 'Mágico (menor) (2D)' },
      { min: 41, max: 60, value: 'Mágico (médio) (2D)' },
      { min: 61, max: 100, value: 'Mágico (maior)' },
    ],
  },
  '20': {
    nd: '20',
    dinheiro: [
      { min: 1, max: 5, value: '—' },
      { min: 6, max: 40, value: '2d4x1000 TO' },
      { min: 41, max: 75, value: '1d3 riquezas maiores' },
      { min: 76, max: 100, value: '1d3+1 riquezas maiores (+%)' },
    ],
    itens: [
      { min: 1, max: 5, value: '—' },
      { min: 6, max: 40, value: 'Mágico (menor) (2D)' },
      { min: 41, max: 50, value: 'Mágico (médio) (2D)' },
      { min: 51, max: 100, value: 'Mágico (maior) (2D)' },
    ],
  },
};

// =========================================================================
// TABELA 8-2: RIQUEZAS (Tormenta20 JdA, p. 330)
// =========================================================================
interface RiquezaRow {
  menor?: [number, number];
  media?: [number, number];
  maior?: [number, number];
  diceCount: number;
  diceSides: number;
  mult: number;
  examples: string;
}

const TABELA_RIQUEZAS: RiquezaRow[] = [
  { menor: [1, 25], diceCount: 4, diceSides: 4, mult: 1, examples: 'Ágata, hematita ou barril de farinha' },
  { menor: [26, 40], diceCount: 1, diceSides: 4, mult: 10, examples: 'Quartzo rosa, topázio ou jarro de especiarias' },
  { menor: [41, 55], media: [1, 10], diceCount: 2, diceSides: 4, mult: 10, examples: 'Bracelete de ouro, estatueta de marfim ou vaso de prata' },
  { menor: [56, 70], media: [11, 30], diceCount: 4, diceSides: 6, mult: 10, examples: 'Ametista, pérola branca ou cálice de prata com lápis-lazúli' },
  { menor: [71, 85], media: [31, 50], maior: [1, 5], diceCount: 1, diceSides: 6, mult: 100, examples: 'Alexandrita, pérola negra ou espada cerimonial com prata' },
  { menor: [86, 95], media: [51, 65], maior: [6, 15], diceCount: 2, diceSides: 6, mult: 100, examples: 'Pente de dragão com rubis ou harpa de madeira exótica' },
  { menor: [96, 99], media: [66, 80], maior: [16, 25], diceCount: 2, diceSides: 8, mult: 100, examples: 'Opala negra, lingote de ouro ou pintura antiga' },
  { menor: [100, 100], media: [81, 90], maior: [26, 40], diceCount: 4, diceSides: 10, mult: 100, examples: 'Esmeralda verde, caixinha de música de ouro ou manto com gemas' },
  { media: [91, 95], maior: [41, 60], diceCount: 6, diceSides: 12, mult: 100, examples: 'Diamante branco, anel de prata e safira ou ídolo de ouro maciço' },
  { media: [96, 99], maior: [61, 75], diceCount: 2, diceSides: 10, mult: 1000, examples: 'Anel de ouro e rubi, diamante vermelho ou taças de ouro e esmeralda' },
  { media: [100, 100], maior: [76, 85], diceCount: 6, diceSides: 8, mult: 1000, examples: 'Coroa de ouro real com gemas ou baú de mitral com diamantes' },
  { maior: [86, 95], diceCount: 1, diceSides: 10, mult: 10000, examples: 'Arca reforçada com lingotes de prata, ouro e pedras preciosas' },
  { maior: [96, 100], diceCount: 4, diceSides: 12, mult: 10000, examples: 'Uma sala forrada de moedas e tesouros reais' },
];

const ITENS_DIVERSOS = [
  'Ácido', 'Água benta', 'Alaúde élfico', 'Algemas', 'Baga-de-fogo',
  'Bálsamo restaurador', 'Bandana', 'Bandoleira de poções', 'Bomba', 'Botas reforçadas',
  'Camisa bufante', 'Capa esvoaçante', 'Capa pesada', 'Casaco longo', 'Chapéu arcano',
  'Coleção de livros', 'Cosmético', 'Dente-de-dragão', 'Elixir do amor', 'Equipamento de viagem',
  'Essência de mana', 'Estojo de disfarces', 'Farrapos de ermitão', 'Flauta mística',
  'Fogo alquímico', 'Gorro de ervas', 'Líquen lilás', 'Luneta', 'Luva de pelica',
  'Maleta de medicamentos', 'Manopla', 'Manto eclesiástico', 'Mochila de aventureiro',
  'Musgo púrpura', 'Organizador de pergaminhos', 'Ossos de monstro', 'Pó de cristal',
  'Pó do desaparecimento', 'Robe místico', 'Sela', 'Tabardo', 'Traje da corte',
  'Terra de cemitério', 'Veste de seda',
];

const EQUIP_ARMAS = [
  'Adaga', 'Alabarda', 'Alfange', 'Arco curto', 'Arco longo', 'Azagaia',
  'Besta leve', 'Besta pesada', 'Bordão', 'Chicote', 'Cimitarra', 'Clava',
  'Corrente de espinhos', 'Espada bastarda', 'Espada curta', 'Espada longa',
  'Florete', 'Foice', 'Funda', 'Gadanho', 'Katana', 'Lança', 'Lança montada',
  'Maça', 'Machadinha', 'Machado anão', 'Machado de batalha', 'Machado de guerra',
  'Machado táurico', 'Mangual', 'Marreta', 'Martelo de guerra', 'Montante',
  'Mosquete', 'Picareta', 'Pique', 'Pistola', 'Rede', 'Tacape', 'Tridente',
];

const EQUIP_ARMADURAS = [
  'Armadura de couro', 'Brunea', 'Armadura completa', 'Cota de malha', 'Couraça',
  'Couro batido', 'Escudo leve', 'Escudo pesado', 'Gibão de peles',
  'Loriga segmentada', 'Meia armadura',
];

const EQUIP_ESOTERICOS = [
  'Bolsa de pó', 'Cajado arcano', 'Cetro elemental', 'Costela de lich',
  'Dedo de ente', 'Luva de ferro', 'Medalhão de prata', 'Orbe cristalina',
  'Tomo hermético', 'Varinha arcana',
];

// Tabela 8-5: Itens Superiores (cost = 2 for Atroz, Pungente, Sob medida)
interface EnhancementDef {
  name: string;
  cost: 1 | 2;
}

const MELHORIAS_ARMA: EnhancementDef[] = [
  { name: 'Atroz', cost: 2 },
  { name: 'Banhada a ouro', cost: 1 },
  { name: 'Certeira', cost: 1 },
  { name: 'Cravejada de gemas', cost: 1 },
  { name: 'Cruel', cost: 1 },
  { name: 'Discreta', cost: 1 },
  { name: 'Equilibrada', cost: 1 },
  { name: 'Harmonizada', cost: 1 },
  { name: 'Injeção alquímica', cost: 1 },
  { name: 'Macabra', cost: 1 },
  { name: 'Maciça', cost: 1 },
  { name: 'Material especial', cost: 1 },
  { name: 'Mira telescópica', cost: 1 },
  { name: 'Precisa', cost: 1 },
  { name: 'Pungente', cost: 2 },
];

const MELHORIAS_ARMADURA: EnhancementDef[] = [
  { name: 'Ajustada', cost: 1 },
  { name: 'Banhada a ouro', cost: 1 },
  { name: 'Cravejada de gemas', cost: 1 },
  { name: 'Delicada', cost: 1 },
  { name: 'Discreta', cost: 1 },
  { name: 'Espinhos', cost: 1 },
  { name: 'Macabra', cost: 1 },
  { name: 'Material especial', cost: 1 },
  { name: 'Polida', cost: 1 },
  { name: 'Reforçada', cost: 1 },
  { name: 'Selada', cost: 1 },
  { name: 'Sob medida', cost: 2 },
];

const MELHORIAS_ESOTERICO: EnhancementDef[] = [
  { name: 'Banhado a ouro', cost: 1 },
  { name: 'Canalizador', cost: 1 },
  { name: 'Cravejado de gemas', cost: 1 },
  { name: 'Discreto', cost: 1 },
  { name: 'Energético', cost: 1 },
  { name: 'Harmonizado', cost: 1 },
  { name: 'Macabro', cost: 1 },
  { name: 'Material especial', cost: 1 },
  { name: 'Poderoso', cost: 1 },
  { name: 'Vigilante', cost: 1 },
];

const MATERIAIS_ESPECIAIS = OFFICIAL_MATERIALS.map((m) => m.name.toLowerCase());

const ENH_CONFLICTS: Record<string, string[]> = {
  Certeira: ['Pungente'],
  Pungente: ['Certeira'],
  Cruel: ['Atroz'],
  Atroz: ['Cruel'],
  Precisa: ['Maciça'],
  Maciça: ['Precisa'],
  Ajustada: ['Sob medida'],
  'Sob medida': ['Ajustada'],
  Reforçada: ['Delicada'],
  Delicada: ['Reforçada'],
};

// Ordered roughly from lower to higher value so +% (+20%) shifts toward stronger potions
const POCOES_LISTA = [
  'Poção de Abençoar Alimentos',
  'Poção de Área Escorregadia (óleo)',
  'Poção de Arma Mágica (óleo)',
  'Poção de Armadura Arcana',
  'Poção de Curar Ferimentos (2d8+2)',
  'Poção de Disfarce Ilusório',
  'Poção de Escudo da Fé',
  'Poção de Névoa (granada)',
  'Poção de Primor Atlético',
  'Poção de Proteção Divina',
  'Poção de Resistência a Energia',
  'Poção de Sono',
  'Poção de Suporte Ambiental',
  'Poção de Visão Mística',
  'Poção de Vitalidade Fantasma',
  'Granada de Bola de Fogo (6d6)',
  'Poção de Camuflagem Ilusória',
  'Poção de Curar Ferimentos (4d8+4)',
  'Poção de Físico Divino',
  'Poção de Invisibilidade',
  'Poção de Mente Divina',
  'Poção de Purificação',
  'Poção de Velocidade',
  'Poção de Pele de Pedra',
  'Poção de Voo',
  'Poção de Curar Ferimentos (7d8+7)',
  'Poção de Libertação',
  'Poção de Visão da Verdade',
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function rollFormulaAmount(formula: string, halve: boolean): string {
  const m = formula.match(/^(\d+)d(\d+)(?:\+(\d+))?(?:x(\d+))?\s*(TC|T\$|TO)$/);
  if (!m) return formula;
  const count = parseInt(m[1], 10);
  const sides = parseInt(m[2], 10);
  const plus = m[3] ? parseInt(m[3], 10) : 0;
  const mult = m[4] ? parseInt(m[4], 10) : 1;
  const curr = m[5];
  let sum = 0;
  for (let i = 0; i < count; i++) sum += randInt(1, sides);
  let total = (sum + plus) * mult;
  if (halve) total = Math.max(1, Math.floor(total / 2));
  return `${total.toLocaleString('pt-BR')} ${curr} (${formula}${halve ? ' ÷ 2' : ''})`;
}

function rollRiqueza(tier: 'menor' | 'media' | 'maior', hasPlusPct: boolean, halve: boolean): string {
  const rawPct = randInt(1, 100);
  const effPct = Math.min(100, rawPct + (hasPlusPct ? 20 : 0));
  const row =
    TABELA_RIQUEZAS.find((r) => {
      const range = r[tier];
      return range && effPct >= range[0] && effPct <= range[1];
    }) || TABELA_RIQUEZAS[0];

  let sum = 0;
  for (let i = 0; i < row.diceCount; i++) sum += randInt(1, row.diceSides);
  let val = sum * row.mult;
  if (halve) val = Math.max(1, Math.floor(val / 2));
  return `${row.examples} (T$ ${val.toLocaleString('pt-BR')}${hasPlusPct ? ', +%' : ''}${halve ? ', ÷2' : ''})`;
}

function pickEnhancements(pool: EnhancementDef[], budget: number): string[] {
  const chosen: string[] = [];
  let remaining = budget;
  let guard = 0;
  while (remaining > 0 && guard < 40) {
    guard++;
    const eligible = pool.filter((e) => {
      if (e.cost > remaining) return false;
      if (e.name === 'Harmonizada' && chosen.length === 0) return false;
      if (chosen.some((c) => c === e.name || (e.name === 'Material especial' && c.startsWith('de ')))) {
        return false;
      }
      const conflicts = ENH_CONFLICTS[e.name];
      if (conflicts && chosen.some((c) => conflicts.includes(c))) return false;
      return true;
    });
    if (eligible.length === 0) break;
    const pick = pickRandom(eligible);
    if (pick.name === 'Material especial') {
      chosen.push(`de ${pickRandom(MATERIAIS_ESPECIAIS)}`);
    } else {
      chosen.push(pick.name);
    }
    remaining -= pick.cost;
  }
  return chosen;
}

function rollMagicLootItem(tierLabel: 'Menor' | 'Médio' | 'Maior'): string {
  const slots = tierLabel === 'Maior' ? 3 : tierLabel === 'Médio' ? 2 : 1;
  const roll = randInt(1, 6);
  if (roll <= 2) {
    // Arma Mágica (Tabela 8-8)
    const baseName = pickRandom(EQUIP_ARMAS);
    const encIds: string[] = [];
    let left = slots;
    let guard = 0;
    while (left > 0 && guard < 20) {
      guard++;
      const elig = ENCANTOS_ARMA.filter(
        (e) =>
          e.slots <= left &&
          !encIds.includes(e.id) &&
          !encIds.some((id) => {
            const prev = ENCANTOS_ARMA.find((x) => x.id === id);
            return prev?.conflictsWith?.includes(e.id) || e.conflictsWith?.includes(id);
          })
      );
      if (elig.length === 0) break;
      const pick = pickRandom(elig);
      encIds.push(pick.id);
      left -= pick.slots;
    }
    const forged = forgeGearItem({ baseName, slot: 'arma', melhoriaIds: [], encantoIds: encIds });
    return `Arma Mágica (${tierLabel}): ${forged.name}`;
  }
  if (roll === 3) {
    // Armadura ou Escudo Mágico (Tabela 8-10)
    const baseName = pickRandom(EQUIP_ARMADURAS);
    const isShield = baseName.toLowerCase().startsWith('escudo');
    const slot = isShield ? 'escudo' : 'armadura';
    const encIds: string[] = [];
    let left = slots;
    let guard = 0;
    while (left > 0 && guard < 20) {
      guard++;
      const elig = ENCANTOS_ARMADURA.filter(
        (e) =>
          e.slots <= left &&
          (!e.onlyFor || e.onlyFor === slot) &&
          !encIds.includes(e.id) &&
          !encIds.some((id) => {
            const prev = ENCANTOS_ARMADURA.find((x) => x.id === id);
            return prev?.conflictsWith?.includes(e.id) || e.conflictsWith?.includes(id);
          })
      );
      if (elig.length === 0) break;
      const pick = pickRandom(elig);
      encIds.push(pick.id);
      left -= pick.slots;
    }
    const forged = forgeGearItem({ baseName, slot, melhoriaIds: [], encantoIds: encIds });
    return `${isShield ? 'Escudo Mágico' : 'Armadura Mágica'} (${tierLabel}): ${forged.name}`;
  }
  // Acessório Mágico (Tabelas 8-13, 8-14, 8-15)
  const accPool = ACESSORIOS_MAGICOS.filter((a) => a.tier === tierLabel);
  const pickedAcc = pickRandom(accPool);
  return `Acessório Mágico (${tierLabel}): ${pickedAcc.name} — ${pickedAcc.summary}`;
}

function resolveItemDetail(rawItem: string): string {
  if (rawItem === '—') return 'Nenhum item';
  const hasPlusPct = rawItem.includes('(+%)');
  const has2D = rawItem.includes('(2D)');
  const clean = rawItem.replace(' (+%)', '').replace(' (2D)', '');
  const tag2D = has2D ? ' [2D: escolha entre 2 tipos]' : '';

  if (clean === 'Diverso') return `Item diverso: ${pickRandom(ITENS_DIVERSOS)}`;
  if (clean === 'Equipamento') {
    const t = randInt(1, 6);
    if (t <= 3) return `Arma: ${pickRandom(EQUIP_ARMAS)}${tag2D}`;
    if (t <= 5) return `Armadura/Escudo: ${pickRandom(EQUIP_ARMADURAS)}${tag2D}`;
    return `Esotérico: ${pickRandom(EQUIP_ESOTERICOS)}${tag2D}`;
  }
  if (clean.includes('poç')) {
    const qtyMatch = clean.match(/^(\d+)d(\d+)(?:\+(\d+))?/);
    let qty = 1;
    if (qtyMatch) {
      const c = parseInt(qtyMatch[1], 10);
      const s = parseInt(qtyMatch[2], 10);
      const p = qtyMatch[3] ? parseInt(qtyMatch[3], 10) : 0;
      qty = p;
      for (let i = 0; i < c; i++) qty += randInt(1, s);
    }
    const list: string[] = [];
    for (let i = 0; i < qty; i++) {
      const pct = Math.min(100, randInt(1, 100) + (hasPlusPct ? 20 : 0));
      const idx = Math.min(POCOES_LISTA.length - 1, Math.floor((pct / 100) * POCOES_LISTA.length));
      list.push(POCOES_LISTA[idx]);
    }
    return `${qty}x Poção${hasPlusPct ? ' (+%)' : ''}: ${list.join(', ')}`;
  }
  if (clean.startsWith('Superior')) {
    const m = clean.match(/(\d+)/);
    const numEnh = m ? parseInt(m[1], 10) : 1;
    const t = randInt(1, 6);
    let base = '';
    let pool: EnhancementDef[] = [];
    if (t <= 3) {
      base = pickRandom(EQUIP_ARMAS);
      pool = MELHORIAS_ARMA;
    } else if (t <= 5) {
      base = pickRandom(EQUIP_ARMADURAS);
      pool = MELHORIAS_ARMADURA;
    } else {
      base = pickRandom(EQUIP_ESOTERICOS);
      pool = MELHORIAS_ESOTERICO;
    }
    const chosen = pickEnhancements(pool, numEnh);
    return `Superior (${numEnh} melh.): ${base} [${chosen.join(', ')}]${tag2D}`;
  }
  if (clean.startsWith('Mágico')) {
    const tierLabel: 'Menor' | 'Médio' | 'Maior' = clean.includes('maior')
      ? 'Maior'
      : clean.includes('médio')
        ? 'Médio'
        : 'Menor';
    return `${rollMagicLootItem(tierLabel)}${tag2D}`;
  }
  return rawItem;
}

function resolveMoneyDetail(rawMoney: string, halve: boolean): string {
  if (rawMoney === '—') return 'Nenhuma moeda ou riqueza';
  const hasPlusPct = rawMoney.includes('(+%)');
  const clean = rawMoney.replace(' (+%)', '');

  if (clean.includes('riqueza')) {
    const tier: 'menor' | 'media' | 'maior' = clean.includes('maior')
      ? 'maior'
      : clean.includes('média')
        ? 'media'
        : 'menor';
    const qtyMatch = clean.match(/^(\d+)d(\d+)(?:\+(\d+))?/);
    let qty = 1;
    if (qtyMatch) {
      const c = parseInt(qtyMatch[1], 10);
      const s = parseInt(qtyMatch[2], 10);
      const p = qtyMatch[3] ? parseInt(qtyMatch[3], 10) : 0;
      qty = p;
      for (let i = 0; i < c; i++) qty += randInt(1, s);
    }
    const items: string[] = [];
    for (let i = 0; i < qty; i++) {
      items.push(rollRiqueza(tier, hasPlusPct, halve));
    }
    return items.join(' • ');
  }
  return rollFormulaAmount(clean, halve);
}

export interface RolledTreasure {
  ndUsed: string;
  category: TreasureCategory;
  rolls: {
    dMoney: number;
    moneyText: string;
    dItem: number;
    itemText: string;
  }[];
}

export function rollOfficialTreasure(
  nd: NDKey,
  category: TreasureCategory
): RolledTreasure {
  const tableKey =
    nd === 'S' || nd === 'S+'
      ? '20'
      : nd === '1/4' || nd === '1/2'
        ? nd
        : String(Math.min(20, Math.max(1, Math.round(ndToNumeric(nd)))));

  if (category === 'Nenhum') {
    return { ndUsed: tableKey, category, rolls: [] };
  }

  const row = TABELA_TESOURO[tableKey] || TABELA_TESOURO['1'];
  const times = category === 'Dobro' ? 2 : 1;
  const halve = category === 'Metade';
  const rolls = [];

  for (let i = 0; i < times; i++) {
    const dMoney = randInt(1, 100);
    const dItem = randInt(1, 100);
    const mHit = row.dinheiro.find((r) => dMoney >= r.min && dMoney <= r.max);
    const iHit = row.itens.find((r) => dItem >= r.min && dItem <= r.max);
    rolls.push({
      dMoney,
      moneyText: resolveMoneyDetail(mHit ? mHit.value : '—', halve),
      dItem,
      itemText: resolveItemDetail(iHit ? iHit.value : '—'),
    });
  }

  return { ndUsed: tableKey, category, rolls };
}

export const TESOURO_MEDIO_CENA: Record<number, string> = {
  1: 'T$ 300', 2: 'T$ 300', 3: 'T$ 400', 4: 'T$ 1.000', 5: 'T$ 1.000',
  6: 'T$ 2.000', 7: 'T$ 2.000', 8: 'T$ 3.000', 9: 'T$ 3.000', 10: 'T$ 6.000',
  11: 'T$ 8.000', 12: 'T$ 9.000', 13: 'T$ 13.000', 14: 'T$ 17.000', 15: 'T$ 22.000',
  16: 'T$ 22.000', 17: 'T$ 40.000', 18: 'T$ 50.000', 19: 'T$ 60.000', 20: 'T$ 72.000',
};
