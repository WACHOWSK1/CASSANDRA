import { EstevamAlarmRule, KannilarLocationId } from '@/types/estevam';

export const ESTEVAM_ALARM_RULES: Record<number, EstevamAlarmRule> = {
  0: {
    level: 0,
    nome: 'Rotina',
    resumo: 'A guarda fiscaliza o distrito. Ninguém procura os aventureiros.',
    efeitos: [
      'Licença aceita na entrada cobre o retorno da mesma equipe pelo portão (p. 23).',
      'Carro-jaula segue a rota habitual D–C–E (A Fonte — bebedouro no Pátio).',
      'Aventais e cestos de Tessa permitem circular entre carregadores sem testes.'
    ],
    rotaCarro: 'D-C-E',
    tabuleta: 'A Fonte (Bebedouro • Pátio)'
  },
  1: {
    level: 1,
    nome: 'Descrição',
    resumo: 'Anote o que foi visto. Um vendedor comenta que a patrulha perguntou por uma carroça ou pessoa com aqueles sinais.',
    efeitos: [
      'Só quem corresponde ao relato corre o risco de ser reconhecido.',
      'Dário exige confirmação assinada de Lídia para emitir canhoto se houver descrição dos requerentes (ou Diplomacia vs Vontade +6).',
      'Carro-jaula mantém a rota habitual D–C–E (A Fonte).'
    ],
    rotaCarro: 'D-C-E',
    tabuleta: 'A Fonte (Bebedouro • Pátio)'
  },
  2: {
    level: 2,
    nome: 'Conferência',
    resumo: 'O portão compara as autorizações com o livro. A patrulha pode interrogar o suspeito.',
    efeitos: [
      'Na saída pela estrada, o guarda consulta o livro: nomes acrescentados precisam de registro de Dário ou justificativa no posto; disfarce enfrenta Percepção +3.',
      'Uma vez na aventura, Dário pode reduzir o alarme em 1 se comprovarem um engano (ex.: recibo da padeira, p. 13).',
      'Carro-jaula ainda segue D–C–E (A Fonte).'
    ],
    rotaCarro: 'D-C-E',
    tabuleta: 'A Fonte (Bebedouro • Pátio)'
  },
  3: {
    level: 3,
    nome: 'Buscas',
    resumo: 'Se o carro não partiu, a ordem passa a ser atravessar a Galeria. A mudança é anunciada na rua e chega a Dário e Tessa.',
    efeitos: [
      'ROTA ALTERADA: Tabuleta vira para A Roda Dentada (trajeto coberto D–F–E pela Galeria).',
      'A partir das 14h30 a ordem de partida fixa a rota e aumentos posteriores não desviam o carro.',
      'Na saída pelo portão, conferência rigorosa com o livro (Percepção +3 contra disfarces).'
    ],
    rotaCarro: 'D-F-E',
    tabuleta: 'A Roda Dentada (Galeria)'
  },
  4: {
    level: 4,
    nome: 'Bloqueio',
    resumo: 'O portão fecha para todos. O elevador e a escada continuam acessíveis pela Galeria.',
    efeitos: [
      'PORTÃO DO PLATÔ (A) FECHADO: Saída somente pela Galeria (F) via elevador ou escada.',
      'Carro-jaula atravessa a Galeria (D–F–E), se ainda não partiu.',
      'Se houver perseguição, use o Perigo Complexo (p. 24). Opcionalmente, Runa Kest (ND 8, p. 28) se o grupo evitou a praça, tem recursos e há descrição confirmada.'
    ],
    rotaCarro: 'D-F-E',
    tabuleta: 'A Roda Dentada (Galeria)'
  }
};

export interface ClockMilestoneInfo {
  key: 'edital13h' | 'vespera15h' | 'recolher20h' | 'enfermaria8h' | 'ordens12h' | 'partida14h30' | 'praca14h45' | 'chamada15h';
  label: string;
  timeText: string;
  targetMinutes: number; // Dia 1 = 0..1439, Dia 2 = 1440..2879
  summary: string;
}

export const ESTEVAM_CLOCK_MILESTONES: ClockMilestoneInfo[] = [
  {
    key: 'edital13h',
    label: 'Edital no Pomar',
    timeText: 'Dia 1 • 13h00',
    targetMinutes: 13 * 60,
    summary: 'Nara entrega a lista. Conversa e caminhada até qualquer entrada consomem 30 min (13h30).'
  },
  {
    key: 'vespera15h',
    label: '1ª Leva na Praça',
    timeText: 'Dia 1 • 15h00',
    targetMinutes: 15 * 60,
    summary: 'Execução da primeira leva (humana, anão e elfa Alena). Se chegarem depois, acham o giz e Lia com Severina.'
  },
  {
    key: 'recolher20h',
    label: 'Toque de Recolher',
    timeText: 'Dia 1 • 20h00',
    targetMinutes: 20 * 60,
    summary: 'Escritório do Pátio fecha. Galeria mantém turno da noite; detidos no portão vão ao anexo da prisão.'
  },
  {
    key: 'enfermaria8h',
    label: 'Abertura / Exames',
    timeText: 'Dia 2 • 08h00',
    targetMinutes: 24 * 60 + 8 * 60,
    summary: 'Dário reabre o Pátio das Licenças e Lídia inicia os exames na enfermaria. Severina pode retirar bens no portão.'
  },
  {
    key: 'ordens12h',
    label: 'Divulgação da Rota',
    timeText: 'Dia 2 • 12h00',
    targetMinutes: 24 * 60 + 12 * 60,
    summary: 'Ajudante do Pátio vira a tabuleta de madeira: A Fonte (Alarme 0–2) ou A Roda Dentada (Alarme 3–4).'
  },
  {
    key: 'partida14h30',
    label: 'Partida da Escolta',
    timeText: 'Dia 2 • 14h30',
    targetMinutes: 24 * 60 + 14 * 60 + 30,
    summary: 'O carro-jaula sai das Grades Baixas. A rota é fixada. Alcança a curva de C ou F às 14h37.'
  },
  {
    key: 'praca14h45',
    label: 'Chegada à Praça',
    timeText: 'Dia 2 • 14h45',
    targetMinutes: 24 * 60 + 14 * 60 + 45,
    summary: 'Chegada prevista do carro-jaula na Praça da Chamada (some o tempo de eventuais paradas). Fila se forma.'
  },
  {
    key: 'chamada15h',
    label: 'A Sétima Chamada',
    timeText: 'Dia 2 • 15h00',
    targetMinutes: 24 * 60 + 15 * 60,
    summary: 'Início da cerimônia. A 7ª linha aguarda Estevam de Sá. Resolva uma etapa por rodada (Chamar → Conduzir → Conferir → Cumprir).'
  }
];

export const KANNILAR_LOCATIONS: Record<KannilarLocationId, {
  id: KannilarLocationId;
  code: string;
  name: string;
  shortName: string;
  desc: string;
  neighbors: KannilarLocationId[];
  defaultSceneId: string;
}> = {
  POMAR: {
    id: 'POMAR',
    code: 'Pomar',
    name: 'Pomar do Baixo Iörvaen',
    shortName: 'Pomar (Nara)',
    desc: 'Barracão com água, mantas e carroça abaixo do platô. Nara espera até o anoitecer do Dia 2. Subida por A (estrada) ou F (trilha).',
    neighbors: ['A', 'F'],
    defaultSceneId: 'P1_C2'
  },
  A: {
    id: 'A',
    code: 'A',
    name: 'Portão do Platô',
    shortName: 'Portão',
    desc: 'Entrada oficial pela estrada. Fila e inspeção consomem 30 min. Severina traz farinha aqui. Fecha para todos no Alarme 4.',
    neighbors: ['POMAR', 'B'],
    defaultSceneId: 'P1_C3'
  },
  B: {
    id: 'B',
    code: 'B',
    name: 'Feira das Balizas',
    shortName: 'Feira',
    desc: 'Fachadas idênticas escondem oficinas e depósitos. Banca de pão de Severina (abrigo p/ 5 no depósito, sala de farinha, cestas p/ Lídia).',
    neighbors: ['A', 'C', 'E', 'F'],
    defaultSceneId: 'P2_C1'
  },
  C: {
    id: 'C',
    code: 'C',
    name: 'Pátio das Licenças',
    shortName: 'Pátio',
    desc: 'Guichê do escrivão Dário Seixas (8h–20h). Livro de custódia, canhotos numerados e bebedouro da curva da rota habitual D–C–E.',
    neighbors: ['B', 'D', 'E', 'F'],
    defaultSceneId: 'P2_C3'
  },
  D: {
    id: 'D',
    code: 'D',
    name: 'Cadeia das Grades Baixas',
    shortName: 'Cadeia',
    desc: 'Recepção voltada para C, porta de serviço e janela da enfermaria voltadas para F. Cela C-7 (Estevam), C-6 (Shaia & Breno), Anexo.',
    neighbors: ['C', 'F'],
    defaultSceneId: 'P3_C2'
  },
  E: {
    id: 'E',
    code: 'E',
    name: 'Praça da Chamada',
    shortName: 'Praça',
    desc: 'Bancas, fila dos condenados, tablado do escrivão e arcadas com escada para a Galeria. Execuções às 15h.',
    neighbors: ['B', 'C', 'F'],
    defaultSceneId: 'P4_C3'
  },
  F: {
    id: 'F',
    code: 'F',
    name: 'Galeria do Abastecimento',
    shortName: 'Galeria',
    desc: 'Piso de carga coberto, elevador (6 pessoas/min) e escada para o pomar. Tessa, Zana e Orbe trabalham aqui. Rota coberta D–F–E.',
    neighbors: ['POMAR', 'B', 'C', 'D', 'E'],
    defaultSceneId: 'P2_C2'
  }
};

export const ESTEVAM_T20_RULES = [
  {
    titulo: 'Disfarce e Falsificação (T20 JdA, pp. 118–119)',
    resumo: 'Enganação contra Percepção.',
    detalhes: [
      'Disfarce mundano complexo (como mudar de raça): impõe -5.',
      'Sem estojo de disfarces: outro -5.',
      'Falsificação complexa ou com assinatura/carimbo específico: impõe -10.',
      'Regra de ouro: teste o papel apenas se for examinado.'
    ]
  },
  {
    titulo: 'Furtividade (T20 JdA, p. 119)',
    resumo: 'Teste oposto à Percepção de quem pode observar.',
    detalhes: [
      'Em cenas de ação, mover-se em deslocamento normal pode impor -5.',
      'Andar à metade do deslocamento evita essa penalidade.',
      'Estabeleça sempre onde há cobertura (pilha de roupa = leve; parede/colunas = total).'
    ]
  },
  {
    titulo: 'Ladinagem e Algemas (T20 JdA, pp. 120 e 155)',
    resumo: 'Abertura com gazua ou chave certa.',
    detalhes: [
      'Fechadura simples (porta de serviço / portinhola): Ladinagem CD 20 (ação completa com gazua).',
      'Fechadura de prisão (C-7, C-6, anexo, carro-jaula): Ladinagem CD 25 (ação completa com gazua).',
      'Sair das algemas sem chave: ação completa e Acrobacia CD 30 ou Força CD 25.',
      'Usar a chave certa em combate: ação padrão estando adjacente.'
    ]
  },
  {
    titulo: 'Magias Relevantes (T20 JdA, pp. 191, 195 e 205)',
    resumo: 'Disfarce Ilusório, Invisibilidade e Salto Dimensional.',
    detalhes: [
      'Disfarce Ilusório: concede +10 para se disfarçar. Confira resistência ao interagir e aprimoramento para vários alvos.',
      'Invisibilidade: verifique duração e ações que interrompem o efeito.',
      'Salto Dimensional aprimorado: leva voluntários por toque (respeitado limite de PM); transportados aguardam a rodada seguinte para agir.'
    ]
  },
  {
    titulo: 'Na Mesa: Testes Estendidos, Cobertura e ND',
    resumo: 'Referências rápidas (pp. 221–223, 239, 320–321 e Ameaças p. 9).',
    detalhes: [
      'Perseguição (p. 24): Teste estendido aberto em grupo (5 sucessos antes de 3 falhas). Cada perícia só pode ser usada 1 vez durante a fuga, inclusive para ajudar.',
      'Descanso normal (8h no depósito ou quarto de pesagem): recupera 7 PV e 7 PM de cada personagem de 7º nível.',
      'Ajuste de Clímax: escolha UM clímax entre Praça completa (ND 8), Runa Kest (ND 8) ou O Leopardo (ND 9). Não faça o grupo enfrentar os três.'
    ]
  },
  {
    titulo: 'Ódio Puro & Regras da Guarda Purista',
    resumo: 'Básico, pp. 294–295 e Ameaças, pp. 274–281.',
    detalhes: [
      'Puristas ganham +5 em Vontade quando seguem ordens de um purista de ND superior.',
      'Ganham +2 no dano contra humanoides não humanos (atenção: um golem é construto, não humanoide!).',
      'Não recupere PV da escolta na passagem do carro à praça. Nenhum guarda retirado de ação volta no dia seguinte.'
    ]
  }
];

export const ESTEVAM_PLAY_EXAMPLES = [
  {
    id: 'ex1',
    titulo: '1. Pelo portão e pela enfermaria',
    subtitulo: 'Rota diplomática / preparação completa no Dia 1 e fuga pela janela às 8h35 do Dia 2',
    etapas: [
      'Dia 1 • 13h00: Grupo encontra Nara no pomar.',
      '14h00: Entra pelo portão (com Severina) e chega à praça às 14h30.',
      '15h15 → 16h00: Após a execução da véspera, vai à feira (15h30) e conversa com Severina até 16h.',
      '16h15 → 16h45: Vai ao Pátio (+15 min). Dário entrega o canhoto às 16h45.',
      '17h00 → 17h30: Chega à cadeia e prepara a enfermaria com Lídia. Dorme no depósito e volta às 8h.',
      'Dia 2 • 08h30: Auxiliar retorna com a guia. Exame dura até 09h00.',
      '08h35 → 09h05: Dois heróis esperam fora da janela. Saem às 08h35, chegam à Galeria às 08h50 e descem pela escada (+15 min) até o barracão às 09h05. Às 09h00 a guarda nota a falta (+2 alarme), mas sem alcançar a base da escada antes das 09h05 a fuga termina sem testes!'
    ]
  },
  {
    id: 'ex2',
    titulo: '2. Pela Galeria, à noite',
    subtitulo: 'Infiltração noturna após evacuar os trabalhadores de Tessa e Zana no recolher',
    etapas: [
      'Dia 1 • 13h30: Sobe com Tessa pelo elevador; chega ao piso de carga às 13h45.',
      '14h00 ou 14h30: Vai direto à praça (14h) ou prepara o patamar (14h30) — ambas permitem ver a chamada das 15h.',
      '20h00: No toque de recolher, Tessa conduz os trabalhadores ao pomar e devolve a plataforma vazia ao alto.',
      '20h00 → 20h15: O bando sai da Galeria às 20h e chega à porta de serviço da prisão às 20h15.',
      '20h30 → 20h51: Passam pelos blindados, abrem a C-7 e a algema. Chegam ao patamar às 20h45, descem os 6 no elevador (1 min) e caminham 5 min até o barracão. Se perseguidos, começam a p. 24 com 1 sucesso.'
    ]
  },
  {
    id: 'ex3',
    titulo: '3. A escolta muda de rota',
    subtitulo: 'Quando o Alarme sobe para 3 às 14h25 e vira a tabuleta de A Fonte para A Roda Dentada',
    etapas: [
      'Dia 2 • 12h00: Grupo passou a manhã no Pátio e viu A Fonte na tabuleta.',
      '14h25: Uma denúncia eleva o alarme a 3. Funcionário vira para A Roda Dentada (carro passará pela Galeria).',
      'Opção A (Ir direto à Praça): Saindo de C às 14h25 para E, chegam às 14h40 — 5 minutos antes da escolta (14h45)!',
      'Opção B (Ir à Galeria): A pé de C a F chegam às 14h40 (carro já passou na curva às 14h37). Seguindo de F para E, chegam à praça às 14h55 — ainda têm 5 minutos antes do primeiro nome às 15h!'
    ]
  }
];

export const ESTEVAM_GM_GUIDE = [
  {
    parte: 'Parte 1 • A chegada',
    texto: 'Após a lembrança em Yuvalin, entregue o edital (p. 32) no pomar. Pergunte se querem ver a praça antes das 15h. Se quiserem, resolva apenas a entrada e a caminhada até lá, guardando visitas longas para depois.'
  },
  {
    parte: 'Parte 2 • Os contatos',
    texto: 'Podem visitar Severina (feira), Tessa (Galeria) e Dário (Pátio) em qualquer ordem. Regra das três pistas para C-7: Tessa viu a placa, Dário tem o livro, Lídia examinou o preso. Para entrar na cadeia: cestas na recepção ou porta de serviço da Galeria.'
  },
  {
    parte: 'Parte 3 • A prisão',
    texto: 'Antes das 14h30 do Dia 2 há duas chances: guia médica de Lídia (enfermaria + janela) ou invadir/infiltrar até a C-7. Use o reencontro (p. 17) uma única vez, onde quer que encontrem Estevam.'
  },
  {
    parte: 'Parte 4 • A última chance',
    texto: 'Se o carro saiu, mostre a rota anunciada (Fonte vs Roda) e a posição do grupo. Abordagem na curva (24m, 4 rodadas) ou na praça. Na 7ª chamada, resolva 1 etapa por rodada. Se já soltaram Estevam, não o coloque em perigo de novo.'
  },
  {
    parte: 'Parte 5 • A descida',
    texto: 'Sem ameaça imediata, basta resolver os tempos da descida. Só abra a perseguição (p. 24) se uma patrulha puder alcançá-los antes de passarem. Feche com a conversa entre Estevam e Ezequias no comunicador.'
  }
];

export const ESTEVAM_CHASE_ACTIONS = [
  {
    zona: 'Na rua',
    pericia: 'Percepção',
    cd: 'CD 20',
    desc: 'Localiza uma passagem livre entre as ruas e vielas.'
  },
  {
    zona: 'Na rua',
    pericia: 'Intuição',
    cd: 'CD 20',
    desc: 'Interpreta o aviso silencioso de uma moradora.'
  },
  {
    zona: 'Na rua',
    pericia: 'Furtividade',
    cd: 'vs Percepção +3',
    desc: 'Permite atravessar sob as tendas sem chamar atenção da ronda.'
  },
  {
    zona: 'Na descida',
    pericia: 'Ofício adequado',
    cd: 'CD 20',
    desc: 'Põe a plataforma do elevador em movimento rapidamente.'
  },
  {
    zona: 'Na descida',
    pericia: 'Atletismo',
    cd: 'CD 22',
    desc: 'Ajuda quem ficou para trás na escada da encosta.'
  },
  {
    zona: 'Na descida',
    pericia: 'Cavalgar',
    cd: 'CD 20',
    desc: 'Na estrada, acalma os animais de uma carroça parada e libera passagem.'
  },
  {
    zona: 'No pomar',
    pericia: 'Sobrevivência',
    cd: 'CD 20',
    desc: 'Encontra uma passagem rápida entre as cercas do pomar.'
  },
  {
    zona: 'No pomar',
    pericia: 'Diplomacia',
    cd: 'CD 20',
    desc: 'Reúne pessoas que se separaram durante a correria.'
  },
  {
    zona: 'No pomar',
    pericia: 'Cura',
    cd: 'CD 20',
    desc: 'Ajuda alguém que se feriu na queda e está atrasando os demais.'
  }
];

export function formatKannilarClock(totalMinutes: number): { day: number; time: string; remainingText: string; isPastExecution: boolean } {
  const day = Math.floor(totalMinutes / 1440) + 1;
  const minsOfDay = ((totalMinutes % 1440) + 1440) % 1440;
  const hh = Math.floor(minsOfDay / 60);
  const mm = minsOfDay % 60;
  const time = `${String(hh).padStart(2, '0')}h${String(mm).padStart(2, '0')}`;

  const executionMinutes = 24 * 60 + 15 * 60; // Dia 2, 15h00 = 2340
  const diff = executionMinutes - totalMinutes;

  if (diff <= 0) {
    return { day, time, remainingText: 'Cerimônia em curso / encerrada', isPastExecution: true };
  }
  const remH = Math.floor(diff / 60);
  const remM = diff % 60;
  const remainingText = remM > 0 ? `Faltam ${remH}h${String(remM).padStart(2, '0')} p/ 15h` : `Faltam ${remH}h p/ 15h`;
  return { day, time, remainingText, isPastExecution: false };
}
