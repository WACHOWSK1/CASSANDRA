import {
  AbilityEntry,
  ActionType,
  FuncaoNarrativa,
  Patamar,
  TamanhoCriatura,
  TematicaKey,
  TipoCriatura,
} from '../types/t20';

export interface AbilityTemplate {
  id: string;
  name: string;
  action: ActionType;
  isMagical?: boolean;
  recharge?: string;
  category:
    | 'Geral'
    | 'Ofensiva'
    | 'Defensiva'
    | 'Controle'
    | 'Mobilidade'
    | 'Liderança'
    | 'Temática';
  tipos?: TipoCriatura[];
  funcoes?: FuncaoNarrativa[];
  tematicas?: TematicaKey[];
  minSize?: TamanhoCriatura;
  render: (ctx: AbilityContext) => string;
}

export interface AbilityContext {
  name: string;
  cd: number;
  ndNum: number;
  patamar: Patamar;
  ataque: number;
  danoMedio: number;
  manobraBonus: number;
}

function tierNum(patamar: Patamar): number {
  if (patamar === 'Iniciante') return 1;
  if (patamar === 'Veterano') return 2;
  if (patamar === 'Campeão') return 3;
  if (patamar === 'Lenda') return 4;
  return 5;
}

function diceByDamage(targetAvg: number, sides = 6): string {
  const count = Math.max(1, Math.round(targetAvg / ((sides + 1) / 2)));
  return `${count}d${sides}`;
}

export const ABILITY_TEMPLATES: AbilityTemplate[] = [
  // ================= HABILIDADES GERAIS OFICIAIS (Ameaças de Arton pp. 14-17) =================
  {
    id: 'agarrar_aprimorado',
    name: 'Agarrar Aprimorado',
    action: 'Livre',
    category: 'Geral',
    tipos: ['Animal', 'Monstro', 'Construto', 'Morto-vivo'],
    funcoes: ['Combatente', 'Chefão'],
    render: (c) =>
      `Se acertar um ataque com arma natural, pode fazer a manobra agarrar como ação livre (teste +${c.ataque + c.manobraBonus}). Enquanto agarra, não pode usar essa arma para outros ataques.`,
  },
  {
    id: 'derrubar_livre',
    name: 'Derrubar',
    action: 'Livre',
    category: 'Geral',
    tipos: ['Animal', 'Monstro', 'Humanoide', 'Construto'],
    funcoes: ['Combatente', 'Assecla', 'Chefão'],
    render: (c) =>
      `Se acertar um ataque corpo a corpo, pode fazer a manobra derrubar como ação livre (teste +${c.ataque + c.manobraBonus}).`,
  },
  {
    id: 'ataque_furtivo',
    name: 'Ataque Furtivo',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Humanoide', 'Espírito', 'Monstro', 'Morto-vivo'],
    funcoes: ['Trapaceiro', 'Assecla'],
    render: (c) => {
      const d = Math.max(1, Math.min(10, Math.ceil(c.ndNum / 2)));
      return `Uma vez por rodada, causa +${d}d6 pontos de dano com ataques corpo a corpo (ou à distância em alcance curto) contra alvos desprevenidos ou que esteja flanqueando.`;
    },
  },
  {
    id: 'cura_acelerada',
    name: 'Cura Acelerada',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Monstro', 'Espírito', 'Morto-vivo'],
    funcoes: ['Combatente', 'Chefão'],
    render: (c) => {
      const val = [5, 10, 20, 30, 50][tierNum(c.patamar) - 1];
      return `No início de seu turno, recupera ${val} PV (não recupera dano causado por ácido ou fogo).`;
    },
  },
  {
    id: 'engolir',
    name: 'Engolir',
    action: 'Padrão',
    category: 'Geral',
    tipos: ['Animal', 'Monstro'],
    minSize: 'Grande',
    funcoes: ['Combatente', 'Chefão'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(8, Math.round(c.danoMedio * 0.45)), 6);
      const escapeDmg = [15, 25, 45, 70, 100][tierNum(c.patamar) - 1];
      return `Se começar o turno agarrando uma criatura menor, pode fazer teste de agarrar (+${c.ataque + c.manobraBonus}) para engoli-la. A vítima fica agarrada, cega, com cobertura total e sofre ${dmg} de impacto/ácido no início de cada turno da ameaça. Escapa vencendo agarrar/Acrobacia ou causando ${escapeDmg} de dano ao interior (Defesa 10).`;
    },
  },
  {
    id: 'evasao',
    name: 'Evasão',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Humanoide', 'Animal', 'Espírito', 'Monstro'],
    funcoes: ['Trapaceiro', 'Combatente'],
    render: () =>
      `Quando sofre um efeito que permite teste de Reflexos para reduzir o dano à metade, não sofre dano algum se passar (requer liberdade de movimentos).`,
  },
  {
    id: 'evasao_aprimorada',
    name: 'Evasão Aprimorada',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Humanoide', 'Espírito', 'Monstro'],
    funcoes: ['Trapaceiro', 'Chefão'],
    render: () =>
      `Quando sofre um efeito que permite teste de Reflexos para reduzir o dano à metade, não sofre dano algum se passar e sofre apenas metade se falhar.`,
  },
  {
    id: 'fortificacao',
    name: 'Fortificação',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Construto', 'Morto-vivo', 'Monstro'],
    funcoes: ['Combatente', 'Chefão'],
    render: (c) => {
      const pct = c.ndNum >= 11 ? 50 : 25;
      return `Tem ${pct}% de chance (1d100) de ignorar o dano adicional de acertos críticos e ataques furtivos.`;
    },
  },
  {
    id: 'incorporeo',
    name: 'Incorpóreo',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Morto-vivo', 'Espírito'],
    funcoes: ['Trapaceiro', 'Conjurador Arcano', 'Chefão'],
    render: () =>
      `Não possui corpo físico. Só pode ser afetada por armas e efeitos mágicos ou outras criaturas incorpóreas. Pode atravessar objetos sólidos, mas não manipulá-los, e tem Força nula.`,
  },
  {
    id: 'maior_que_morte',
    name: 'Maior que a Morte',
    action: 'Passiva',
    category: 'Geral',
    funcoes: ['Chefão'],
    render: () =>
      `Enquanto tiver pelo menos metade de seus PV, é imune a efeitos de morte instantânea (como Assassino Fantasmagórico, Roubar a Alma e Buraco Negro).`,
  },
  {
    id: 'natureza_vegetal',
    name: 'Natureza Vegetal',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Monstro'],
    tematicas: ['Selvagem', 'Natural'],
    render: () =>
      `Imune a atordoamento e metamorfose, mas afetada por efeitos contra plantas monstruosas. Tem direito a teste de Fortitude contra magias sem teste de resistência.`,
  },
  {
    id: 'sensibilidade_luz',
    name: 'Sensibilidade a Luz',
    action: 'Passiva',
    category: 'Geral',
    tipos: ['Humanoide', 'Morto-vivo', 'Monstro'],
    tematicas: ['Trevas'],
    render: () => `Quando exposta à luz do sol ou similar, fica ofuscada.`,
  },

  // ================= HABILIDADES OFENSIVAS & TÁTICAS =================
  {
    id: 'investida_brutal',
    name: 'Investida Brutal',
    action: 'Completa',
    category: 'Ofensiva',
    tipos: ['Animal', 'Monstro', 'Humanoide', 'Construto'],
    funcoes: ['Combatente', 'Assecla', 'Chefão'],
    render: (c) => {
      const bonus = diceByDamage(Math.max(7, Math.round(c.danoMedio * 0.35)), 8);
      return `Faz uma investida e realiza um ataque corpo a corpo que causa +${bonus} pontos de dano adicional e empurra o alvo 3m (Fort CD ${c.cd} evita o empurrão e evita ficar caído).`;
    },
  },
  {
    id: 'golpe_varredura',
    name: 'Varredura Devastadora',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    category: 'Ofensiva',
    tipos: ['Humanoide', 'Construto', 'Monstro', 'Morto-vivo'],
    funcoes: ['Combatente', 'Chefão'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(10, Math.round(c.danoMedio * 0.85)), 8);
      return `Desfere um golpe amplo que atinge todas as criaturas adjacentes, causando ${dmg} pontos de dano (Ref CD ${c.cd} reduz à metade).`;
    },
  },
  {
    id: 'furia_sanguinaria',
    name: 'Frenesi de Batalha',
    action: 'Passiva',
    category: 'Ofensiva',
    tipos: ['Animal', 'Humanoide', 'Monstro'],
    funcoes: ['Combatente', 'Assecla', 'Chefão'],
    tematicas: ['Guerra', 'Selvagem', 'Natural'],
    render: (c) => {
      const b = [2, 2, 4, 5, 5][tierNum(c.patamar) - 1];
      return `Enquanto estiver com metade dos seus PV ou menos (sangrando em cena), recebe +${b} em testes de ataque e rolagens de dano corpo a corpo, mas sofre –2 na Defesa.`;
    },
  },
  {
    id: 'tatica_matilha',
    name: 'Tática de Matilha',
    action: 'Passiva',
    category: 'Ofensiva',
    tipos: ['Animal', 'Humanoide', 'Monstro'],
    funcoes: ['Assecla', 'Combatente', 'Trapaceiro'],
    render: () =>
      `Recebe +2 em testes de ataque e +1d6 nas rolagens de dano contra criaturas que estejam sendo flanqueadas ou adjacentes a outro aliado desta ameaça.`,
  },
  {
    id: 'disparo_preciso',
    name: 'Mira Implacável',
    action: 'Movimento',
    category: 'Ofensiva',
    tipos: ['Humanoide', 'Espírito', 'Construto'],
    funcoes: ['Combatente', 'Trapaceiro', 'Assecla'],
    render: (c) => {
      const extra = diceByDamage(Math.max(6, Math.round(c.danoMedio * 0.3)), 6);
      return `Mira em uma criatura em alcance médio. Seu próximo ataque à distância contra esse alvo nesta rodada ignora camuflagem leve e cobertura leve e causa +${extra} de dano.`;
    },
  },

  // ================= LIDERANÇA & CAPITÃO =================
  {
    id: 'ordens_combate',
    name: 'Ordens de Combate',
    action: 'Movimento',
    category: 'Liderança',
    tipos: ['Humanoide', 'Espírito', 'Morto-vivo'],
    funcoes: ['Capitão', 'Chefão'],
    render: (c) => {
      const b = [2, 2, 3, 4, 5][tierNum(c.patamar) - 1];
      return `Grita comandos táticos para aliados em alcance médio. Até o início do próximo turno do líder, aliados recebem +${b} em testes de ataque e rolagens de dano.`;
    },
  },
  {
    id: 'mexase_soldado',
    name: 'Avançar Formação!',
    action: 'Movimento',
    recharge: 'Recarga (padrão)',
    category: 'Liderança',
    tipos: ['Humanoide', 'Espírito', 'Morto-vivo'],
    funcoes: ['Capitão', 'Chefão'],
    render: () =>
      `Escolhe até dois aliados em alcance médio. Cada aliado escolhido pode percorrer até metade do deslocamento ou realizar um ataque básico imediatamente como reação.`,
  },
  {
    id: 'escudo_vivo',
    name: 'Sacrifício do Subordinado',
    action: 'Reação',
    category: 'Liderança',
    tipos: ['Humanoide', 'Morto-vivo', 'Espírito'],
    funcoes: ['Capitão', 'Conjurador Arcano', 'Conjurador Divino'],
    render: () =>
      `Quando seria atingida por um ataque ou efeito de alvo único, pode puxar um aliado adjacente para sofrer o ataque em seu lugar.`,
  },

  // ================= TRAPACEIRO & CONTROLE =================
  {
    id: 'bomba_fumaca',
    name: 'Fuga nas Sombras',
    action: 'Movimento',
    recharge: 'Recarga (padrão)',
    category: 'Mobilidade',
    tipos: ['Humanoide', 'Espírito', 'Monstro', 'Morto-vivo'],
    funcoes: ['Trapaceiro'],
    render: () =>
      `Cria uma nuvem de fumaça ou sombras em esfera de 3m (camuflagem total) e percorre até metade de seu deslocamento sem provocar ataques de oportunidade, podendo fazer um teste de Furtividade.`,
  },
  {
    id: 'golpe_traiçoeiro',
    name: 'Golpe Incapacitante',
    action: 'Padrão',
    category: 'Controle',
    tipos: ['Humanoide', 'Espírito', 'Monstro'],
    funcoes: ['Trapaceiro', 'Capitão'],
    render: (c) =>
      `Faz um ataque com –2 no teste; se acertar, além do dano normal o alvo fica desprevenido e lento até o fim do próximo turno dele (Fort CD ${c.cd} evita as condições).`,
  },
  {
    id: 'presenca_aterradora',
    name: 'Presença Aterradora',
    action: 'Livre',
    category: 'Controle',
    tipos: ['Monstro', 'Morto-vivo', 'Espírito', 'Construto'],
    funcoes: ['Chefão', 'Capitão', 'Combatente'],
    render: (c) =>
      `No início do combate ou ao atacar pela primeira vez, criaturas em alcance médio ficam abaladas pela cena (Von CD ${c.cd} evita e fica imune por 1 dia). Se já estiverem abaladas, ficam apavoradas por 1 rodada. Medo.`,
  },

  // ================= TEMÁTICAS ESPECÍFICAS DE ARTON =================
  // TORMENTA / LEFEU
  {
    id: 'insanidade_tormenta',
    name: 'Insanidade da Tormenta',
    action: 'Passiva',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Tormenta'],
    render: (c) => {
      const pmLoss = ['1d4', '2d4', '2d6', '3d6', '4d6'][tierNum(c.patamar) - 1];
      return `Criaturas não lefeu que iniciem a cena vendo a ameaça (ou entrem em alcance curto pela primeira vez) perdem ${pmLoss} PM e ficam frustradas (Von CD ${c.cd} evita). Mental.`;
    },
  },
  {
    id: 'carapaca_aberrante',
    name: 'Anatomia Aberrante',
    action: 'Passiva',
    category: 'Temática',
    tematicas: ['Tormenta'],
    render: () =>
      `Imune a acertos críticos, ataques furtivos, ácido e efeitos de metamorfose. Suas armas naturais contam como mágicas de matéria vermelha.`,
  },
  {
    id: 'espasmos_rubros',
    name: 'Erupção Rubra',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Tormenta'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(12, Math.round(c.danoMedio * 0.9)), 6);
      return `Espinhos quitinosos irrompem em esfera de 6m ao redor da ameaça, causando ${dmg} pontos de dano de perfuração e ácido e deixando as vítimas enjoadas por 1 rodada (Ref CD ${c.cd} reduz à metade e evita a condição).`;
    },
  },

  // FOGO / DRACÔNICO
  {
    id: 'sopro_flamejante',
    name: 'Sopro Incandescente',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    category: 'Temática',
    tematicas: ['Fogo'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(14, Math.round(c.danoMedio * 1.05)), 6);
      const cone = c.ndNum >= 11 ? '15m' : '9m';
      return `Expele um cone de chamas de ${cone}. Criaturas na área sofrem ${dmg} pontos de dano de fogo e ficam em chamas (Ref CD ${c.cd} reduz à metade e evita ficar em chamas).`;
    },
  },
  {
    id: 'aura_calor',
    name: 'Aura de Calor',
    action: 'Passiva',
    category: 'Temática',
    tematicas: ['Fogo'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(6, Math.round(c.danoMedio * 0.3)), 6);
      return `No início de cada turno da ameaça, todas as criaturas em alcance curto sofrem ${dmg} pontos de dano de fogo (Fort CD ${c.cd} reduz à metade).`;
    },
  },

  // FRIO / UIVANTES
  {
    id: 'sopro_glacial',
    name: 'Rajada das Uivantes',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    category: 'Temática',
    tematicas: ['Frio'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(14, Math.round(c.danoMedio * 1.0)), 6);
      return `Dispara um cone de 9m de gelo cortante. Criaturas na área sofrem ${dmg} pontos de dano de frio e ficam lentas até o fim da próxima rodada (Fort CD ${c.cd} reduz à metade e evita a condição).`;
    },
  },
  {
    id: 'carapaca_gelida',
    name: 'Aura Congelante',
    action: 'Movimento',
    category: 'Temática',
    tematicas: ['Frio'],
    render: (c) => {
      const tempPv = [15, 35, 70, 120, 200][tierNum(c.patamar) - 1];
      return `Uma vez por cena, recebe ${tempPv} PV temporários de gelo eterno. Enquanto tiver esses PV temporários, quem a atingir em corpo a corpo fica enredado por geada (Fort CD ${c.cd} evita).`;
    },
  },

  // ÁCIDO / PEÇONHA / SSZZAAZITAS
  {
    id: 'peconha_letal',
    name: 'Peçonha Virulenta',
    action: 'Passiva',
    category: 'Temática',
    tematicas: ['Acido'],
    render: (c) => {
      const loss = diceByDamage(Math.max(6, Math.round(c.danoMedio * 0.25)), 12);
      return `Criaturas feridas pelos ataques da ameaça ficam envenenadas, perdendo ${loss} PV por rodada durante 1d4 rodadas e ficando fracas (Fort CD ${c.cd} reduz a perda à metade e evita a condição). Veneno.`;
    },
  },
  {
    id: 'nuvem_corrosiva',
    name: 'Vômito Cáustico',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    category: 'Temática',
    tematicas: ['Acido'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(12, Math.round(c.danoMedio * 0.9)), 6);
      return `Projeta ácido em uma esfera de 4,5m em alcance curto. Criaturas na área sofrem ${dmg} de dano de ácido e têm sua armadura ou escudo avariados (Ref CD ${c.cd} reduz à metade e evita a avaria).`;
    },
  },

  // ELETRICIDADE / TEMPESTADE
  {
    id: 'descarga_voltaica',
    name: 'Descarga Voltaica',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Eletricidade'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(12, Math.round(c.danoMedio * 0.95)), 8);
      return `Dispara um relâmpago em linha de 18m que causa ${dmg} pontos de dano de eletricidade e deixa as vítimas atordoadas por 1 rodada (Ref CD ${c.cd} reduz à metade e evita o atordoamento).`;
    },
  },
  {
    id: 'passo_relampago',
    name: 'Passo do Trovão',
    action: 'Movimento',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Eletricidade'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(6, Math.round(c.danoMedio * 0.3)), 6);
      return `Transforma-se em raio e percorre até seu deslocamento (ignorando obstáculos e sem provocar ataques de oportunidade). Criaturas atravessadas sofrem ${dmg} de eletricidade (Ref CD ${c.cd} evita).`;
    },
  },

  // TREVAS / NECROMANCIA
  {
    id: 'drenar_vida',
    name: 'Toque Necrótico',
    action: 'Passiva',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Trevas'],
    tipos: ['Morto-vivo', 'Espírito', 'Humanoide', 'Monstro'],
    render: (c) => {
      const heal = [5, 15, 30, 50, 80][tierNum(c.patamar) - 1];
      return `Quando causa dano a uma criatura viva em corpo a corpo, a vítima fica fatigada (Fort CD ${c.cd} evita) e a ameaça recupera ${heal} PV temporários.`;
    },
  },
  {
    id: 'mortalha_sombras',
    name: 'Véu de Tenebra',
    action: 'Movimento',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Trevas'],
    render: () =>
      `Envolve-se em escuridão mágica até o início do próximo turno, recebendo camuflagem total contra criaturas sem visão no escuro mágica e +5 em Furtividade.`,
  },
  {
    id: 'explosao_profana',
    name: 'Pulso de Energia Negativa',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Trevas'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(12, Math.round(c.danoMedio * 0.85)), 6);
      return `Emana trevas em esfera de 6m. Criaturas vivas sofrem ${dmg} pontos de dano de trevas e ficam debilitadas por 1 rodada (Fort CD ${c.cd} reduz à metade e evita a condição). Mortos-vivos na área curam metade desse valor.`;
    },
  },

  // LUZ / CELESTIAL
  {
    id: 'clarao_divino',
    name: 'Clarão Julgador',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Luz'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(12, Math.round(c.danoMedio * 0.9)), 8);
      return `Um feixe de luz pura explode em esfera de 6m em alcance médio. Inimigos sofrem ${dmg} de dano de luz (mortos-vivos e abissais sofrem +50%) e ficam cegos por 1 rodada (Ref CD ${c.cd} reduz à metade e evita a cegueira).`;
    },
  },
  {
    id: 'aura_sagrada',
    name: 'Aura Radiante',
    action: 'Passiva',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Luz'],
    render: (c) => {
      const b = [2, 2, 4, 5, 5][tierNum(c.patamar) - 1];
      return `Aliados em alcance curto recebem +${b} em testes de resistência contra efeitos mentais e de trevas, e ataques da ameaça contam como mágicos e sagrados.`;
    },
  },

  // SELVAGEM / PRIMAL
  {
    id: 'urro_primordial',
    name: 'Urro de Megalokk',
    action: 'Movimento',
    recharge: 'Recarga (padrão)',
    category: 'Temática',
    tematicas: ['Selvagem'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(8, Math.round(c.danoMedio * 0.45)), 6);
      return `Solta um rugido ensurdecedor em cone de 9m. Criaturas na área sofrem ${dmg} de impacto e ficam surdas e abaladas pela cena (Fort CD ${c.cd} reduz à metade e evita as condições).`;
    },
  },
  {
    id: 'espinhos_naturais',
    name: 'Couro Espinhoso',
    action: 'Passiva',
    category: 'Temática',
    tematicas: ['Selvagem', 'Natural'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(5, Math.round(c.danoMedio * 0.25)), 6);
      return `Qualquer criatura que acerte um ataque corpo a corpo adjacente contra a ameaça sofre ${dmg} pontos de dano de perfuração.`;
    },
  },

  // GUERRA / MARCIAL
  {
    id: 'muralha_aco',
    name: 'Postura de Baluarte',
    action: 'Reação',
    category: 'Temática',
    tematicas: ['Guerra'],
    render: (c) => {
      const b = [2, 4, 6, 8, 10][tierNum(c.patamar) - 1];
      return `Uma vez por rodada, quando sofre um ataque ou efeito que permite teste de resistência, recebe +${b} na Defesa ou no teste de resistência contra esse efeito.`;
    },
  },
  {
    id: 'golpe_quebrar',
    name: 'Golpe Esmagador de Arsenal',
    action: 'Padrão',
    category: 'Temática',
    tematicas: ['Guerra'],
    render: (c) =>
      `Faz um ataque corpo a corpo; se acertar, além do dano normal, o escudo ou armadura do alvo fica avariado (Fort CD ${c.cd} evita).`,
  },

  // CAOS / TRAPAÇA
  {
    id: 'riso_caotico',
    name: 'Sussurro de Nimb',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Caos'],
    render: (c) =>
      `Uma criatura em alcance médio fica confusa por 1d4 rodadas (Von CD ${c.cd} reduz para 1 rodada). Mental.`,
  },
  {
    id: 'sorte_improvavel',
    name: 'Sorte dos Loucos',
    action: 'Reação',
    category: 'Temática',
    tematicas: ['Caos'],
    render: () =>
      `Uma vez por cena, quando falha em um teste de resistência ou sofre um acerto crítico, pode obrigar o atacante (ou a si mesma) a rolar novamente o d20 e usar o novo resultado.`,
  },

  // ARCANO / RÚNICO
  {
    id: 'descarga_arcana',
    name: 'Descarga de Essência',
    action: 'Padrão',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Arcano'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(12, Math.round(c.danoMedio * 0.9)), 6);
      return `Dispara raios de energia pura em até 2 alvos em alcance médio, causando ${dmg} pontos de dano de essência (Ref CD ${c.cd} reduz à metade).`;
    },
  },
  {
    id: 'barreira_runica',
    name: 'Contra-Magia Rúnica',
    action: 'Reação',
    recharge: 'Recarga (movimento)',
    isMagical: true,
    category: 'Temática',
    tematicas: ['Arcano'],
    render: (c) =>
      `Quando uma criatura em alcance médio lança uma magia, a ameaça faz um teste oposto de Misticismo (+${c.cd - 10}). Se vencer, anula a magia e absorve 2d4 PM temporários.`,
  },

  // MARINHO / OCEANO
  {
    id: 'jato_abissal',
    name: 'Vagalhão Esmagador',
    action: 'Padrão',
    recharge: 'Recarga (movimento)',
    category: 'Temática',
    tematicas: ['Marinho'],
    render: (c) => {
      const dmg = diceByDamage(Math.max(12, Math.round(c.danoMedio * 0.9)), 8);
      return `Invoca uma onda de alta pressão em linha de 12m. Criaturas na área sofrem ${dmg} de dano de impacto e são empurradas 6m e derrubadas (Fort CD ${c.cd} reduz à metade e evita deslocamento/queda).`;
    },
  },
  {
    id: 'sangue_na_agua',
    name: 'Frenesi Marinho',
    action: 'Passiva',
    category: 'Temática',
    tematicas: ['Marinho'],
    render: () =>
      `Detecta criaturas feridas em alcance longo na água e recebe +2 em ataques e +1d8 de dano contra alvos que estejam abaixo de seus PV máximos ou sangrando.`,
  },
];

export function instantiateAbility(
  tpl: AbilityTemplate,
  ctx: AbilityContext
): AbilityEntry {
  return {
    id: `${tpl.id}_${Math.random().toString(36).slice(2, 7)}`,
    name: tpl.name,
    action: tpl.action,
    isMagical: tpl.isMagical,
    recharge: tpl.recharge,
    category: tpl.category,
    description: tpl.render(ctx),
  };
}
