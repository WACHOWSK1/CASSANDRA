import { Patamar } from '../types/t20';

export interface ArenaDef {
  id: string;
  name: string;
  effectTemplate: string;
  renderEffect: (patamar: Patamar, cd: number) => string;
}

export interface BossResourceDef {
  id: string;
  name: string;
  isMagical?: boolean;
  renderEffect: (patamar: Patamar, cd: number) => string;
}

function tierIdx(patamar: Patamar): number {
  if (patamar === 'Iniciante') return 0;
  if (patamar === 'Veterano') return 1;
  if (patamar === 'Campeão') return 2;
  return 3; // Lenda / L+
}

function pick<T>(arr: [T, T, T, T], patamar: Patamar): T {
  return arr[tierIdx(patamar)];
}

// =========================================================================
// ARENAS OFICIAIS — CHEFE FINAL: REI DA ARENA (Ameaças de Arton, pp. 369-370)
// =========================================================================
export const ARENAS_OFICIAIS: ArenaDef[] = [
  {
    id: 'anfiteatro',
    name: 'Anfiteatro',
    effectTemplate: '+1/+2/+5/+10 em perícias; heróis podem disputar o favor da plateia.',
    renderEffect: (p, cd) => {
      const b = pick(['+1', '+2', '+5', '+10'], p);
      return `O chefe recebe ${b} em testes de perícia. Uma vez por rodada, um personagem pode gastar uma ação padrão e fazer um teste de Atuação ou Diplomacia (CD ${cd}). Se passar, recebe o bônus da arena no lugar do chefe por 1 rodada.`;
    },
  },
  {
    id: 'cemiterio',
    name: 'Cemitério',
    effectTemplate: 'Sob efeito de Profanar; mortos-vivos/energia negativa ganham bônus.',
    renderEffect: (p) => {
      const b = pick(['+0', '+1', '+2', '+5'], p);
      return `O cemitério está sob efeito da magia Profanar. Mortos-vivos e devotos que canalizam energia negativa recebem ${b} na Defesa e em testes de perícia. Uma magia Consagrar anula este efeito por 1d6 rodadas.`;
    },
  },
  {
    id: 'embarcacao',
    name: 'Embarcação Instável',
    effectTemplate: 'Terreno difícil; teste de Acrobacia ou Reflexos ao fim de cada rodada.',
    renderEffect: (_p, cd) =>
      `A embarcação é terreno difícil. No final de cada rodada, cada personagem deve passar em Acrobacia ou Reflexos (CD ${cd}) ou ficará caído (falha por 5 ou mais também deixa enjoado por 1 rodada).`,
  },
  {
    id: 'lodacal',
    name: 'Lodaçal Contaminado',
    effectTemplate: 'Terreno difícil, camuflagem leve > 6m, veneno contínuo no início do turno.',
    renderEffect: (p, cd) => {
      const d = pick(['1d6', '2d6', '4d6', '8d6'], p);
      return `O lodaçal é terreno difícil e seus vapores fornecem camuflagem leve além de 6m. No início de cada turno, cada personagem perde ${d} PV e fica enjoado pelo veneno (Fort CD ${cd} reduz perda à metade e evita a condição).`;
    },
  },
  {
    id: 'ringue',
    name: 'Ringue Brutal',
    effectTemplate: 'Ataques do chefe causam +2 dados de dano; erros graves sofrem armadilhas cortantes.',
    renderEffect: (p, cd) => {
      const d = pick(['2d8', '4d8', '6d8', '8d8'], p);
      return `Os ataques com arma do chefe causam +2 dados de dano. Sempre que um personagem erra um ataque por 5+ ou falha em um teste de movimento, sofre ${d} pontos de dano de corte (Ref CD ${cd} evita; falha por 10+ dobra o dano).`;
    },
  },
  {
    id: 'salao_assombrado',
    name: 'Salão Assombrado',
    effectTemplate: '–5 contra medo; luz custa +1 PM; garras espectrais agarram e congelam.',
    renderEffect: (p, cd) => {
      const d = pick(['1d8', '2d8', '3d8', '5d8'], p);
      return `Personagens sofrem –5 contra medo e habilidades de luz custam +1 PM. No fim de cada turno, cada personagem faz Reflexos (CD ${cd}) ou fica agarrado e imóvel, sofrendo ${d} de dano de frio no início de seus turnos (ação padrão + Atletismo CD ${cd} para escapar).`;
    },
  },
  {
    id: 'santuario_verdejante',
    name: 'Santuário Verdejante',
    effectTemplate: 'Vegetação densa oferece camuflagem, terreno difícil e espinhos perfurantes.',
    renderEffect: (p, cd) => {
      const d = pick(['1d6', '2d6', '3d6', '5d6'], p);
      return `A vegetação fornece camuflagem leve além de 6m e elimina penalidade de Furtividade ao se mover. O terreno é difícil e qualquer personagem que se mova sofre ${d} de dano de perfuração (Ref CD ${cd} evita).`;
    },
  },
  {
    id: 'templo',
    name: 'Templo',
    effectTemplate: 'Sob efeito de Consagrar; devotos da divindade recebem bônus na Defesa e perícias.',
    renderEffect: (p) => {
      const b = pick(['+1', '+2', '+5', '+10'], p);
      return `O templo está sob efeito da magia Consagrar. Devotos da divindade do templo recebem ${b} na Defesa e em testes de perícia. Uma magia Profanar anula este efeito por 1d6 rodadas.`;
    },
  },
  {
    id: 'vortice_mistico',
    name: 'Vórtice Místico',
    effectTemplate: 'Drena PM dos heróis e cura 5 PV do chefe para cada resultado 4.',
    renderEffect: (p, cd) => {
      const alvos = tierIdx(p) + 2;
      const d = pick(['1d4', '2d4', '3d4', '5d4'], p);
      return `No início de cada turno, o chefe escolhe ${alvos} criaturas; cada alvo perde ${d} PM (Von CD ${cd} reduz à metade). Para cada resultado 4 nesses dados, o chefe recupera 5 PV.`;
    },
  },
  {
    id: 'vulcao',
    name: 'Vulcão',
    effectTemplate: 'Erupções crescentes a cada 2 rodadas; lava cobre a arena na 10ª rodada.',
    renderEffect: (p) => {
      const maxD = (tierIdx(p) + 1) * 2;
      return `No fim da 2ª rodada e a cada 2 rodadas subsequentes, a arena causa 1d6 de dano de fogo por rodada transcorrida (máximo ${maxD}d6) a todas as criaturas. No fim da 10ª rodada, a arena é coberta por lava (imersão total).`;
    },
  },
];

// =========================================================================
// RECURSOS OFICIAIS — REI DA ARENA (Ameaças de Arton, p. 370)
// =========================================================================
export const RECURSOS_ARENA_OFICIAIS: BossResourceDef[] = [
  {
    id: 'armadilha_oculta',
    name: 'Armadilha Oculta',
    renderEffect: (p, cd) => {
      const d = pick(['1d6', '2d6', '4d6', '8d6'], p);
      return `Objeto Médio oculto. Com ação de movimento, o chefe dispara a armadilha: 1 criatura em alcance médio sofre ${d} de perfuração e fica imóvel (Ref CD ${cd} evita; ação padrão + Atletismo ou Ladinagem CD ${cd} liberta).`;
    },
  },
  {
    id: 'arsenal_escondido',
    name: 'Arsenal Escondido',
    renderEffect: (p, cd) => {
      const qtd = tierIdx(p) + 1;
      return `A arena guarda ${qtd} item(ns) mágico(s) menor(es) (ou combinados em médios/maiores). O chefe gasta ação de movimento para empunhar um de qualquer ponto. Investigação ou Percepção (CD ${cd}, padrão) revela um item.`;
    },
  },
  {
    id: 'campeao_secreto',
    name: 'Campeão Secreto',
    renderEffect: () =>
      `Um lacaio de ND igual ao chefe está escondido. Com ação de movimento, o chefe o libera; ele ganha +2 em ataque e dano por rodada já transcorrida e os personagens ficam desprevenidos contra ele em seu 1º turno.`,
  },
  {
    id: 'coracao_gigante',
    name: 'Coração de Gigante',
    renderEffect: (p, cd) => {
      const bonusD = pick(['+1d', '+2d', '+3d', '+5d'], p);
      const failD = pick(['1d6', '2d6', '3d6', '5d6'], p);
      return `Objeto Pequeno visível. Enquanto visível, o chefe recebe +2 em Força e ${bonusD} de dano com armas. Um personagem pode devorá-lo (ação completa + Fort CD ${cd}) para roubar o bônus; em falha, perde ${failD} PV e fica enjoado por 1d4 rodadas.`;
    },
  },
  {
    id: 'fonte_curativa',
    name: 'Fonte Curativa',
    isMagical: true,
    renderEffect: (p, cd) => {
      const cura = pick([5, 10, 20, 50], p);
      return `Energias místicas concedem Cura Acelerada ${cura} ao chefe. Um personagem pode gastar duas ações completas e passar em Religião (CD ${cd}) para gerar um pulso que cura ${cura} PV de todos os heróis e desativa a fonte.`;
    },
  },
  {
    id: 'lacaios',
    name: 'Lacaios',
    renderEffect: () =>
      `O chefe comanda de 2 a 4 lacaios (ND somado até ND do chefe –2). Sempre que sofre dano, o chefe pode transferi-lo para um desses lacaios.`,
  },
  {
    id: 'linhas_mana',
    name: 'Linhas de Mana',
    isMagical: true,
    renderEffect: (p, cd) => {
      const v = pick([1, 2, 3, 5], p);
      return `O chefe recebe +${v} na CD de habilidades e recupera ${v} PM no início de cada turno. Um personagem pode gastar ação padrão e passar em Misticismo (CD ${cd}) para tomar o benefício por 1 rodada (1x/cena).`;
    },
  },
  {
    id: 'orbe_elemental',
    name: 'Orbe Elemental',
    isMagical: true,
    renderEffect: (p) => {
      const pct = pick(['25%', '50%', '75%', '100%'], p);
      return `Objeto Médio visível (Defesa e PV de um lacaio de mesmo ND). O chefe ignora ${pct} de todo dano de um elemento escolhido (ácido, eletricidade, fogo, frio, luz ou trevas). O orbe é imune ao elemento e vulnerável ao oposto.`;
    },
  },
  {
    id: 'passagens_secretas',
    name: 'Passagens Secretas',
    renderEffect: (_p, cd) =>
      `Três passagens ocultas na arena. Adjacente a uma, o chefe usa ação de movimento para surgir junto a outra; se atacar na mesma rodada, o alvo fica desprevenido. Desativar exige ação completa e Ladinagem (CD ${cd}).`,
  },
  {
    id: 'selo_mistico',
    name: 'Selo Místico',
    isMagical: true,
    renderEffect: (p, cd) => {
      const circ = pick(['1º', '2º', '3º', '4º'], p);
      return `Símbolo visível armazena uma magia de ${circ} círculo. O chefe gasta ação de movimento para lançar seu efeito básico sem gastar PM (CD ${cd}). Desativar exige ação completa e Misticismo (CD ${cd}).`;
    },
  },
  {
    id: 'sorvedouro_magia',
    name: 'Sorvedouro de Magia',
    isMagical: true,
    renderEffect: (p, cd) => {
      const loss = pick(['1', '1d4', '1d6', '2d4'], p);
      return `No fim de cada rodada, todas as criaturas escolhidas pelo chefe perdem ${loss} PM (Von CD ${cd} evita). Desativar exige ação completa e Misticismo (CD ${cd}).`;
    },
  },
  {
    id: 'torreta',
    name: 'Torreta',
    renderEffect: (_p, cd) =>
      `Objeto Médio. Com ação de movimento, o chefe dispara a torreta contra um alvo em alcance médio com as mesmas estatísticas de ataque, dano e crítico de um dos ataques do chefe. Desativar exige ação completa e Ladinagem (CD ${cd}).`,
  },
];

export function getBossRD(patamar: Patamar): number {
  switch (patamar) {
    case 'Iniciante':
      return 0;
    case 'Veterano':
      return 5;
    case 'Campeão':
      return 10;
    case 'Lenda':
    case 'L+':
      return 20;
  }
}
