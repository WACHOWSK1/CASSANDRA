import {
  EstevamNode,
  EstevamFlags,
  EstevamMilestones,
  EstevamNotes,
  NPCStats
} from '@/types/estevam';

export const ESTEVAM_PARTS = [
  {
    id: 1,
    shortLabel: 'Parte 1: Muros',
    title: 'Parte 1 • Sob os muros de Kannilar',
    subtitle: 'O pedido de Ezequias, a notícia no pomar, duas entradas e a chamada da véspera',
    firstNodeId: 'P1_C1'
  },
  {
    id: 2,
    shortLabel: 'Parte 2: Contatos',
    title: 'Parte 2 • O preço de um nome',
    subtitle: 'O pão de Severina, o turno de Zana, o livro de Dário e a cidade depois das oito',
    firstNodeId: 'P2_C1'
  },
  {
    id: 3,
    shortLabel: 'Parte 3: Cadeia',
    title: 'Parte 3 • As Grades Baixas',
    subtitle: 'O exame de Lídia, o corredor da C-7, o reencontro com Estevam e a saída da cadeia',
    firstNodeId: 'P3_C1'
  },
  {
    id: 4,
    shortLabel: 'Parte 4: Chamada',
    title: 'Parte 4 • A sétima chamada',
    subtitle: 'A rota do carro-jaula, a curva, a fila na praça e as quatro etapas do sétimo nome',
    firstNodeId: 'P4_C1'
  },
  {
    id: 5,
    shortLabel: 'Parte 5: Descida',
    title: 'Parte 5 • A descida do platô',
    subtitle: 'A última descida pela estrada ou Galeria e o perigo complexo da perseguição',
    firstNodeId: 'P5_C1'
  },
  {
    id: 6,
    shortLabel: 'Epílogo',
    title: 'Epílogo • Uma mesa para quantos?',
    subtitle: 'A conversa no comunicador, o destino dos libertados e o pagamento em Yuvalin',
    firstNodeId: 'EPILOGO'
  }
];

export const INITIAL_ESTEVAM_FLAGS: EstevamFlags = {
  abrigoDisponivel: false,
  cestasEnfermaria: false,
  galeriaPreparada: false,
  celaLocalizada: false,
  canhotoDario: false,
  salaPreparada: false,
  guiaRegistrada: false,
  estevamLivre: false,
  carroParado: false,
  portaoFechado: false,
  erroDescricaoCorrigido: false,
  conversaEzequiasFeita: false,
  reencontroEstevamFeito: false,
  saldoYuvalinPago: false,
  trabalhadoresEvacuados: false,
  alenaSalva: false,
  shaiaBrenoLivres: false
};

export const INITIAL_ESTEVAM_MILESTONES: EstevamMilestones = {
  edital13h: false,
  vespera15h: false,
  recolher20h: false,
  enfermaria8h: false,
  ordens12h: false,
  partida14h30: false,
  praca14h45: false,
  chamada15h: false
};

export const INITIAL_ESTEVAM_NOTES: EstevamNotes = {
  lembrancaEstalagem: '',
  porQueSeAfastaram: '',
  quemSaiuNaVespera: '',
  descricaoComunicada: '',
  exameInicio: '',
  exameFim: '',
  quemChegouAoPomar: '',
  quemFicouParaTras: '',
  ultimaConversaEzequias: ''
};

export const ESTEVAM_NODES: Record<string, EstevamNode> = {
  // =========================================================
  // PARTE 1 • SOB OS MUROS DE KANNILAR
  // =========================================================
  P1_C1: {
    id: 'P1_C1',
    part: 1,
    partLabel: 'Parte 1 • Sob os muros de Kannilar',
    sceneHeader: 'CENA 1 / YUVALIN • DIAS ANTES DA CHEGADA A KANNILAR',
    pageRef: 'p. 07',
    title: 'O pedido de Ezequias',
    location: 'POMAR',
    summary: 'Lembrança da contratação na oficina Minérios Maravilhosos em Yuvalin. Ezequias entrega T$ 600 e um comunicador de cobre para resgatar seu amigo Estevam de Sá em Kannilar.',
    narrations: [
      'A luz das fornalhas atravessa os vidros grossos dos óculos de Ezequias. Ele afasta duas caixinhas de cobre, abre uma carta e passa o dedo por um nome que vocês conhecem. Estevam de Sá.',
      '“Uma noite, bati à porta da estalagem dele depois de ouvir três vezes que já não havia quartos. Estevam olhou para mim e disse que eu chegava tarde demais. A sopa tinha esfriado.” Ezequias solta uma risada curta. “Pôs mais lenha no fogo e sentou comigo. Depois daquela noite, a mesa do canto ficou sendo nossa.”',
      '“Prenderam o Estevam em Kannilar. Não sei o que vão fazer com ele. Se eu estivesse naquela cela, ia querer ver um rosto amigo. Foi por isso que mandei chamar vocês.”',
      'Ele entrega uma das caixas a vocês e vai para o outro lado da oficina. A voz dele sai do cobre. “Agora apertem o botão e falem.” Quando alguém responde, ele sorri. “Ótimo. Só lembrem de soltar o botão para me ouvir.”'
    ],
    sections: [
      {
        heading: 'O pedido de um amigo',
        body: 'Comece na oficina Minérios Maravilhosos, no Distrito da Bigorna. Os aventureiros já aceitaram trabalhar para Ezequias. Deixe a mesa reagir: pergunte a um jogador que favor Estevam lhe fez numa das estalagens, e pergunte a outro por que se afastaram. Anote as respostas na Folha do Mestre (painel direito).'
      },
      {
        heading: 'O que diz a carta',
        body: 'Nara Vilar, antiga fornecedora das estalagens, viu a prisão e acompanhou a devolução da leiteira de prata. Estevam lhe contou que pretendia vender a peça para comprar achbuld. A carta indica a cadeia, mas ainda não traz a sentença. Se perguntarem por que Ezequias não vai junto: “Vocês sabem o que acontece a um lefou naquela cidade. E eu ainda teria de explicar por que o presidente de uma guilda de Yuvalin anda atrás de um preso comum.”'
      },
      {
        heading: 'O combinado',
        body: 'Ezequias paga T$ 600 ao grupo antes da viagem (do próprio bolso). Os outros T$ 2.400 ficam reservados em Yuvalin até que Estevam esteja vivo e em segurança fora de Kannilar. Escolham quem leva o comunicador. A viagem até o pomar de Nara transcorre fora de cena; o relógio só começa quando encontram Nara.'
      }
    ],
    gmBox: 'Antes da sessão (p. 3): combine com o grupo como tratar escravização, perseguição racial, dependência e execução pública. A Cena 4 (p. 10) oferece uma versão breve da cena da praça.',
    recommendedNPCs: ['ezequias', 'estevam'],
    options: [
      {
        id: 'p1c1_to_p1c2',
        target: 'P1_C2',
        label: 'Encerrar a lembrança e começar o primeiro dia no pomar (Dia 1, 13h00)',
        badge: 'Início do Relógio',
        pageRef: 'p. 08',
        effects: {
          setClockMinutes: 13 * 60,
          location: 'POMAR',
          milestones: { edital13h: true },
          log: 'Chegada ao pomar do Baixo Iörvaen (Dia 1, 13h00). O grupo dispõe de 26 horas até a cerimônia de amanhã às 15h.'
        }
      }
    ]
  },

  P1_C2: {
    id: 'P1_C2',
    part: 1,
    partLabel: 'Parte 1 • Sob os muros de Kannilar',
    sceneHeader: 'CENA 2 / DIA 1, 13H • POMAR DO BAIXO IÖRVAEN',
    pageRef: 'p. 08',
    title: 'A notícia no pomar',
    location: 'POMAR',
    summary: 'Nara Vilar entrega o edital de execução (amanhã às 15h, posição 07) e apresenta as duas subidas até o platô de Kannilar.',
    narrations: [
      'A estrada atravessa um pomar tão íngreme que as maçãs caídas se acumulam junto ao muro de baixo. Acima das árvores, um paredão de concreto se inclina sobre a encosta. Há canhões no alto. Por trás da muralha, telhados cinzentos se repetem até a Fortaleza Dorkenrause.',
      'Uma mulher de botas enlameadas vê vocês se aproximarem e chama pelo nome de Ezequias. Quando vocês respondem, ela estende a mão. “Sou Nara. Vocês chegaram agora?” Ela vira um caixote para servir de mesa. “Então ainda não viram isto.”'
    ],
    sections: [
      {
        heading: 'A notícia (Entregue o Edital da p. 32)',
        body: 'Abra o botão “Edital p/ Jogadores” no topo para mostrar a lista copiada por Nara e dê tempo para encontrarem o nome de Estevam (posição 07). Nara conta que o regime juntou ao processo a dependência de achbuld; o julgamento terminou ontem e o juiz declarou Estevam irrecuperável, mesmo com a leiteira já devolvida. Se chamarem Ezequias no comunicador: “Amanhã, então. Podem me chamar a qualquer hora. Se ele perguntar quem mandou vocês, digam a verdade.”'
      },
      {
        heading: 'O que Nara pode fazer',
        body: 'Nara conhece a entrada de serviço da Galeria e sabe que levaram Estevam às Grades Baixas. Para descobrir a cela, sugere falar com Tessa (Galeria) ou consultar o Pátio das Licenças. Mostra duas subidas: na estrada, Severina aguarda uma carga de farinha no Portão do Platô (A); pela trilha, Tessa está no patamar inferior da Galeria (F). Ela aponta os telhados da praça: “Hoje vão matar outros três às três da tarde. Amanhã o carro faz o mesmo caminho, se não mandarem fechar a rua.”'
      },
      {
        heading: 'Um lugar para voltar',
        body: 'O barracão do pomar tem água, mantas e uma carroça. Nara espera ali até o anoitecer de amanhã. Se o grupo trouxer mais pessoas do que cabem na carroça, ela consegue abrigá-las e organizar outra viagem.'
      }
    ],
    gmBox: 'Agora são 13h30 quando partem. A conversa e a caminhada até a entrada escolhida (A ou F) já estão incluídas nesses 30 minutos. Se o grupo se separar, combinem onde vão se reunir — o bando só tem um comunicador, que fala com Yuvalin.',
    recommendedNPCs: ['nara', 'ezequias'],
    options: [
      {
        id: 'p1c2_to_p1c3',
        target: 'P1_C3',
        label: 'Escolher a entrada: Portão do Platô (A) ou Galeria com Tessa (F) (+30 min → 13h30)',
        badge: '13h30',
        pageRef: 'p. 09',
        effects: {
          advanceMinutes: 30,
          milestones: { edital13h: true },
          log: 'Nara entregou o edital. O grupo segue para escolher a entrada em Kannilar.'
        }
      }
    ]
  },

  P1_C3: {
    id: 'P1_C3',
    part: 1,
    partLabel: 'Parte 1 • Sob os muros de Kannilar',
    sceneHeader: 'CENA 3 / DIA 1, 13H30 • ENTRADAS A E F • PATRULHA ND 5',
    pageRef: 'p. 09',
    title: 'Duas entradas para Kannilar',
    location: 'A',
    summary: 'O bando escolhe entrar pela fila oficial do Portão do Platô (com a carga de farinha de Severina) ou pelo elevador de serviço da Galeria (com a goblin Tessa).',
    narrations: [
      'Pelo portão: O guarda chama a primeira mulher pelo sobrenome. Ao rapaz de presas curtas logo atrás dela, pergunta de quem é. O rapaz diz o nome da mãe. A fila emudece. “Perguntei de quem você é.” Um homem ergue uma placa de cobre e o empurra para a frente.',
      'Pela Galeria: A plataforma toca o chão. Uma goblin de luvas gastas empurra um caixote para fora e pergunta em voz baixa se foi Nara quem mandou vocês.'
    ],
    sections: [
      {
        heading: 'Pelo Portão do Platô (Ponto A)',
        body: 'Explique o risco antes da escolha: a guarda pode deter um não humano livre. Severina oferece lugar na equipe de entrega de farinha; a licença justifica a carga até a feira, mas quem chamar atenção pela aparência precisa de disfarce ou outra entrada. Exame: Enganação vs Percepção +3 do sargento (mudar raça -5; sem estojo -5). Se desconfiar: anote a descrição, +1 Alarme e dê chance de recuar. Tempo: fila + inspeção = 30 min (dentro às 14h) + 15 min feira + 15 min praça (14h30).'
      },
      {
        heading: 'Pela Galeria do Abastecimento (Ponto F)',
        body: 'Tessa chama o elevador — os cinco cabem com ela. Precisa de ajuda para libertar companheiros no turno da noite, mas aceita conversar depois. No alto, distribui aventais e cestos e indica a escada da praça. Tempo: 15 min até o piso da Galeria (13h45) + 15 min até a praça (14h00). Sem Tessa: a escada na encosta tem trecho desfeito (Atletismo CD 20 abre caminho para os demais; falha custa 30 min de desvio; voar resolve).'
      },
      {
        heading: 'Se alguém for detido no portão',
        body: 'O posto guarda os pertences e mantém o detido até as 20h. Severina pode confirmar um carregador legítimo em 30 minutos. Caso contrário, o guarda entrega um recibo e manda o detido ao anexo da cadeia no recolher (p. 16).'
      }
    ],
    gmBox: 'Na rua: os aventais e cestos de Tessa permitem que o grupo circule entre os carregadores. Só volte a testar se alguém os examinar de perto ou receber uma descrição deles. Se o grupo se dividir, combinem encontro junto à banca de pão da praça.',
    checks: [
      { label: 'Passar no exame do Portão', skill: 'Enganação', cd: 'vs Percepção +3', detail: 'Disfarce de raça impõe -5; sem estojo -5. Falha: +1 Alarme e chance de recuar.' },
      { label: 'Escada da encosta sem Tessa', skill: 'Atletismo', cd: 'CD 20', detail: 'Com apoio seguro os demais sobem sem teste; falha custa 30 min para desvio.' }
    ],
    recommendedNPCs: ['sargento_mor', 'soldado_purista', 'severina', 'tessa_zana_orbe'],
    options: [
      {
        id: 'p1c3_portao_praca',
        target: 'P1_C4',
        label: 'Entrar pelo Portão (A) e ir direto à Praça ver a chamada das 15h (+60 min)',
        badge: 'Portão → Praça',
        pageRef: 'p. 10',
        effects: {
          advanceMinutes: 60,
          location: 'E',
          milestones: { vespera15h: true },
          log: 'Entraram pelo Portão do Platô com a carga de farinha e seguiram direto para a Praça da Chamada.'
        }
      },
      {
        id: 'p1c3_galeria_praca',
        target: 'P1_C4',
        label: 'Subir pela Galeria (F) com Tessa e ir direto à Praça (+30 min → 14h00)',
        badge: 'Galeria → Praça',
        pageRef: 'p. 10',
        effects: {
          advanceMinutes: 30,
          location: 'E',
          log: 'Subiram no elevador com Tessa (receberam aventais e cestos) e chegaram cedo à Praça da Chamada.'
        }
      },
      {
        id: 'p1c3_feira',
        target: 'P2_C1',
        label: 'Acompanhar a farinha até a banca de Severina na Feira (+45 min)',
        badge: 'Ponto B',
        pageRef: 'p. 11',
        effects: {
          advanceMinutes: 45,
          location: 'B',
          log: 'Entraram pelo portão e acompanharam Severina até a Feira das Balizas.'
        }
      },
      {
        id: 'p1c3_galeria',
        target: 'P2_C2',
        label: 'Permanecer na Galeria e ouvir a proposta de Tessa (+15 min)',
        badge: 'Ponto F',
        pageRef: 'p. 12',
        effects: {
          advanceMinutes: 15,
          location: 'F',
          log: 'Subiram pela Galeria do Abastecimento e ficaram para conversar com Tessa e observar o turno de Zana.'
        }
      }
    ]
  },

  P1_C4: {
    id: 'P1_C4',
    part: 1,
    partLabel: 'Parte 1 • Sob os muros de Kannilar',
    sceneHeader: 'CENA 4 / DIA 1, 15H • PRAÇA DA CHAMADA • ESCOLTA ND 7',
    pageRef: 'p. 10',
    title: 'O nome escrito a giz',
    location: 'E',
    summary: 'Primeira leva de execuções (humana, anão e a elfa Alena sob o olhar da filha Lia). O grupo pode observar, intervir contra Ilse e um Blindado, ou chegar depois e encontrar o giz.',
    narrations: [
      'A primeira mulher é humana. Atrás dela, um anão tenta alisar a barba com os dedos. A elfa no último degrau procura alguém nos bancos. Uma menina ergue a mão. Só então a elfa solta o ar.',
      'O escrivão tropeça numa sílaba do nome do anão e passa adiante. Para a elfa, lê apenas um número. “Alena”, diz ela. O guarda se vira. Lá da frente uma voz de criança repete o nome, bem devagar, para que ele aprenda a dizer. “A-le-na.”',
      'A capitã levanta a mão. O homem no tablado aguarda a ordem.',
      '[SE NINGUÉM INTERVIER] A tábua cede. O som é menor do que vocês esperavam. O escrivão apoia a lista no peito e risca três linhas. A menina abre a mão. Tem um pedaço de giz na palma. No degrau, à altura que alcança, começa pelo A.'
    ],
    sections: [
      {
        heading: 'Se chegarem a tempo (antes das 15h)',
        body: 'Pergunte onde cada um se coloca. Das bancas até a fila são 9 m; o tablado fica 6 m adiante. Use o esquema da Praça da Chamada (abaixo), hoje SEM os dois arcanos. PARE após “A capitã levanta a mão” e pergunte se alguém age!'
      },
      {
        heading: 'Se os heróis intervirem',
        body: 'Os três já estão no tablado: use apenas as etapas Conferir e Cumprir (há pelo menos 2 rodadas para agir). Se anteciparam a subida, comece em Chamar. Contestação sobre nomes omitidos detém a leitura por 1 rodada (Nobreza CD 22 ou Enganação vs Intuição +5). Deslocar os bancos abre caminho para a feira; Alena procura Lia assim que fica livre. Defensores: Ilse Marven + Soldado Blindado da Escolta (ND 7). Intervenção pública soma +2 ao Alarme. Se um dos dois cair, marque como retirado de ação na Folha do Mestre — ele NÃO reaparece amanhã!'
      },
      {
        heading: 'Se chegarem tarde (ou versão breve)',
        body: 'Comece no degrau, com a palavra “Alena” escrita a giz. Use também essa transição se a mesa preferir evitar a descrição da execução. A menina, Lia, está protegida com Severina na feira. Em qualquer desfecho, um vendedor explica que viu o carro passar pelo bebedouro do Pátio (ou pela Galeria quando fecham a rua). O edital de amanhã continua pregado junto às bancas.'
      }
    ],
    gmBox: 'Atenção: hoje NÃO há arcanos na praça (apenas Ilse Marven e 1 Soldado Blindado). Qualquer dano ou derrota contra eles persiste para o Dia 2!',
    checks: [
      { label: 'Contestar nomes omitidos (+1 rodada)', skill: 'Nobreza ou Enganação', cd: 'CD 22 / vs Intuição +5', detail: 'Detém a leitura por uma rodada para abrir espaço de resgate.' }
    ],
    recommendedNPCs: ['ilse_marven', 'blindado_escolta', 'presos_familias'],
    widget: 'vespera_chamada',
    options: [
      {
        id: 'p1c4_intervir_salva',
        target: 'P2_C1',
        label: 'Intervieram e resgataram Alena/presos! Seguir para abrigo na Feira (+2 Alarme, +15 min)',
        badge: 'Intervenção (+2 Alarme)',
        pageRef: 'p. 11',
        effects: {
          alarmDelta: 2,
          advanceMinutes: 15,
          location: 'B',
          flags: { alenaSalva: true },
          milestones: { vespera15h: true },
          log: 'Intervenção pública na Praça da Chamada (Dia 1, 15h)! Alarme +2. Seguiram para a Feira das Balizas buscando abrigo.'
        }
      },
      {
        id: 'p1c4_to_feira',
        target: 'P2_C1',
        label: 'Seguir Lia até a Feira das Balizas / procurar Severina (+15 min)',
        badge: 'Ponto B',
        pageRef: 'p. 11',
        effects: {
          advanceMinutes: 15,
          location: 'B',
          milestones: { vespera15h: true },
          log: 'Seguiram Lia até a Feira das Balizas após a chamada da véspera.'
        }
      },
      {
        id: 'p1c4_to_galeria',
        target: 'P2_C2',
        label: 'Descer pela escada da Galeria do Abastecimento (+15 min)',
        badge: 'Ponto F',
        pageRef: 'p. 12',
        effects: {
          advanceMinutes: 15,
          location: 'F',
          milestones: { vespera15h: true },
          log: 'Desceram pela escada da Praça até a Galeria do Abastecimento.'
        }
      },
      {
        id: 'p1c4_to_patio',
        target: 'P2_C3',
        label: 'Investigar a lista de amanhã no Pátio das Licenças (+15 min)',
        badge: 'Ponto C',
        pageRef: 'p. 13',
        effects: {
          advanceMinutes: 15,
          location: 'C',
          milestones: { vespera15h: true },
          log: 'Seguiram da Praça para investigar o livro de custódia no Pátio das Licenças.'
        }
      }
    ]
  },

  // =========================================================
  // PARTE 2 • O PREÇO DE UM NOME
  // =========================================================
  P2_C1: {
    id: 'P2_C1',
    part: 2,
    partLabel: 'Parte 2 • O preço de um nome',
    sceneHeader: 'CENA 1 / FEIRA DAS BALIZAS, PONTO B • VISITA DE 30 MINUTOS',
    pageRef: 'p. 11',
    title: 'O pão de Severina',
    location: 'B',
    summary: 'Severina oferece abrigo atrás do forno (5 pessoas + sala de farinha), duas cestas com recibo para entrar na recepção da cadeia e um pão extra para Estevam.',
    narrations: [
      'A faca de Severina corta o pão sem parar. Quando uma patrulha atravessa a feira, as pessoas continuam contando moedas, escolhendo frutas e dobrando sacos. Só as vozes desaparecem. Assim que as botas viram a esquina, a padeira pergunta quantos vocês são. Conta os rostos, franze a testa e corrige. “Quantos vão ser na volta?”'
    ],
    sections: [
      {
        heading: 'Uma velha encomenda',
        body: 'Se chegarem antes das 15h, Severina aponta a rua da praça imediatamente (sem gastar 30 min). Se ficarem para conversar, desconte 30 minutos. Ao ouvir o nome de Estevam, embrulha um pão a mais: “Era assim que ele encomendava. Um para cada hóspede, mais dois para quem chegasse de madrugada.” Se Lia estiver ali, pede que guardem o giz num lugar seco (se Alena sobreviveu, querem sair juntas e Severina pode escondê-las).'
      },
      {
        heading: 'Um acordo com a padeira',
        body: 'Severina confia imediatamente em quem trouxe sua farinha, ajudou Lia ou veio recomendado por Tessa: abre o depósito (atrás do forno, acomoda 5; sala de farinha acolhe outros libertados; porta lateral dá para a Galeria) e oferece 2 cestas destinadas a Lídia Varn. Aos demais, pede que façam a entrega das cestas antes de liberar o abrigo. O recibo autoriza dois entregadores a entrar na recepção durante o expediente.'
      },
      {
        heading: 'Se recusarem a entrega',
        body: 'A padeira explica, mesmo assim, que Tessa esteve nas celas e Dário mantém a lista no Pátio. Sem abrigo, Tessa conhece um quarto de pesagem na Galeria (21h–5h).'
      }
    ],
    gmBox: 'Dois lugares ao mesmo tempo: se dois levarem as cestas (Ponto D) e três visitarem Dário (Ponto C), acompanhe os dois grupos até se encontrarem e conte apenas o maior intervalo no relógio.',
    recommendedNPCs: ['severina', 'presos_familias'],
    options: [
      {
        id: 'p2c1_acordo_cestas',
        target: 'P3_C1',
        label: 'Aceitar abrigo + cestas e ir entregar à enfermeira Lídia nas Grades Baixas (+30 min visita + 30 min trajeto)',
        badge: 'Abrigo + Cestas → Lídia',
        pageRef: 'p. 15',
        effects: {
          advanceMinutes: 60,
          location: 'D',
          flags: { abrigoDisponivel: true, cestasEnfermaria: true },
          log: 'Severina liberou o depósito e entregou as cestas com recibo para Lídia Varn (+ pão extra para Estevam).'
        }
      },
      {
        id: 'p2c1_to_patio',
        target: 'P2_C3',
        label: 'Garantir acordo com Severina e ir localizar a cela no livro de Dário (+30 min visita + 15 min)',
        badge: 'Ponto C',
        pageRef: 'p. 13',
        effects: {
          advanceMinutes: 45,
          location: 'C',
          flags: { abrigoDisponivel: true, cestasEnfermaria: true },
          log: 'Conversaram com Severina (abrigo e cestas combinados) e seguiram ao Pátio das Licenças.'
        }
      },
      {
        id: 'p2c1_to_galeria',
        target: 'P2_C2',
        label: 'Descobrir como sair pela Galeria do Abastecimento (+30 min visita + 15 min)',
        badge: 'Ponto F',
        pageRef: 'p. 12',
        effects: {
          advanceMinutes: 45,
          location: 'F',
          flags: { abrigoDisponivel: true },
          log: 'Seguiram da Feira das Balizas para a Galeria do Abastecimento.'
        }
      },
      {
        id: 'p2c1_recolher',
        target: 'P2_C4',
        label: 'Recolher-se ao depósito de Severina ao anoitecer (20h00)',
        badge: '20h00 Recolher',
        pageRef: 'p. 14',
        effects: {
          setClockMinutes: 20 * 60,
          location: 'B',
          flags: { abrigoDisponivel: true },
          milestones: { recolher20h: true },
          log: 'O bando aguardou o toque de recolher (20h) no depósito atrás do forno de Severina.'
        }
      }
    ]
  },

  P2_C2: {
    id: 'P2_C2',
    part: 2,
    partLabel: 'Parte 2 • O preço de um nome',
    sceneHeader: 'CENA 2 / GALERIA DO ABASTECIMENTO, PONTO F • 30 MINUTOS PARA ORGANIZAR A SAÍDA',
    pageRef: 'p. 12',
    title: 'O turno de Zana',
    location: 'F',
    summary: 'Tessa revela que Estevam está na Cela C-7 e mostra a porta de serviço da cadeia. Em troca, pede ajuda para preparar a fuga de Zana, Orbe e os trabalhadores no turno da noite.',
    narrations: [
      'Vista do alto, a oficina parece limpa. Embaixo, vocês veem as correntes nos sulcos do piso. Uma orc carrega uma caixa com a cabeça inclinada para o aro não raspar no pescoço. A manga de um rapaz fica presa na talha. Ela pede uma pausa. O capataz manda entregar a caixa primeiro.',
      'Ela larga a carga. Um golem se põe entre o rapaz e a máquina. O capataz risca o livro. “Dezenove perde a refeição.” Tessa tira as luvas. “Chama ela de Zana. Você sabe o nome dela.”',
      'Quando o trabalho recomeça, Zana parte o pão da véspera e enfia metade no bolso do rapaz.'
    ],
    sections: [
      {
        heading: 'O que Tessa oferece',
        body: 'Tessa entrega caixas à prisão: viu a placa C-7 e ouviu o ocupante dizer que se chamava Estevam de Sá. Mostra a porta de serviço que liga a Galeria ao pátio da cadeia (se tiverem pressa, podem seguir já). Em troca, pede ajuda para libertar os trabalhadores que desejam fugir na mudança de turno (20h), quando o capataz sai para conferir a contagem.'
      },
      {
        heading: 'Como preparar a saída (Galeria preparada)',
        body: '1) Abrir o patamar: o capataz guarda a chave. Ordem de coleta convincente (Enganação vs Intuição +5 se duvidar), Ladinagem CD 20 ou magia apropriada abre a grade. Falha deixa a grade trancada, mas a escada continua livre. 2) Combinar a recepção: Nara recebe os fugitivos no barracão; Zana reúne quem vai partir e Orbe quer descer por último. Resolvidas as duas tarefas, marque GALERIA PREPARADA: Tessa ensina um herói a operar o elevador (+1 sucesso inicial na perseguição da p. 24 e carrinho de roupa sob a janela da enfermaria!).'
      },
      {
        heading: 'Se houver luta',
        body: 'O capataz usa o 1º turno para chamar a Patrulha de ND 5 (Sargento-Mor + 2 Soldados Puristas). Se ouvido, chegam no fim da rodada seguinte. Orbe sustenta a porta enquanto Zana conduz a fila.'
      }
    ],
    gmBox: 'Se vierem só no Dia 2, use a pausa da troca de cargas ao meio-dia ou a próxima saída do elevador. Deixe o grupo decidir se quer esperar.',
    checks: [
      { label: 'Convencer capataz a abrir grade', skill: 'Enganação', cd: 'vs Intuição +5', detail: 'Com ordem de coleta convincente.' },
      { label: 'Destrancar grade do patamar', skill: 'Ladinagem', cd: 'CD 20', detail: 'Alternativa furtiva ou magia apropriada.' }
    ],
    recommendedNPCs: ['tessa_zana_orbe', 'sargento_mor', 'soldado_purista'],
    options: [
      {
        id: 'p2c2_preparar_praca',
        target: 'P1_C4',
        label: 'Preparar a Galeria (+30 min) e subir para a Praça antes das 15h (+15 min)',
        badge: 'Galeria Preparada + C-7',
        pageRef: 'p. 10',
        effects: {
          advanceMinutes: 45,
          location: 'E',
          flags: { galeriaPreparada: true, celaLocalizada: true },
          log: 'Galeria preparada com Tessa, Zana e Orbe! Cela C-7 localizada. Subiram para a Praça da Chamada.'
        }
      },
      {
        id: 'p2c2_preparar_recolher',
        target: 'P2_C4',
        label: 'Preparar a Galeria e aguardar o toque de recolher (20h) para evacuar trabalhadores',
        badge: 'Galeria Preparada → 20h',
        pageRef: 'p. 14',
        effects: {
          setClockMinutes: 20 * 60,
          location: 'F',
          flags: { galeriaPreparada: true, celaLocalizada: true },
          milestones: { recolher20h: true },
          log: 'Galeria preparada e cela C-7 localizada. Aguardaram a mudança de turno das 20h.'
        }
      },
      {
        id: 'p2c2_porta_servico',
        target: 'P3_C2',
        label: 'Usar a porta de serviço da Galeria para ir às Grades Baixas (+15 min)',
        badge: 'C-7 Localizada → Cadeia',
        pageRef: 'p. 16',
        effects: {
          advanceMinutes: 15,
          location: 'D',
          flags: { celaLocalizada: true },
          log: 'Tessa indicou a cela C-7 e a porta de serviço das Grades Baixas.'
        }
      },
      {
        id: 'p2c2_to_feira',
        target: 'P2_C1',
        label: 'Ir à Feira das Balizas falar com Severina (+15 min)',
        badge: 'Ponto B',
        pageRef: 'p. 11',
        effects: {
          advanceMinutes: 15,
          location: 'B',
          flags: { celaLocalizada: true },
          log: 'Com a localização da cela C-7 obtida com Tessa, seguiram à Feira das Balizas.'
        }
      }
    ]
  },

  P2_C3: {
    id: 'P2_C3',
    part: 2,
    partLabel: 'Parte 2 • O preço de um nome',
    sceneHeader: 'CENA 3 / PÁTIO DAS LICENÇAS, PONTO C • DAS 8H ÀS 20H • VISITA DE 30 MINUTOS',
    pageRef: 'p. 13',
    title: 'O livro de custódia',
    location: 'C',
    summary: 'O escrivão Dário Seixas confirma Estevam na Cela C-7 (7º na remessa das 14h30), revela os dois trajetos na parede, pode emitir o canhoto numerado e (1x) reduzir o Alarme em 1.',
    narrations: [
      'Um aviso sobre o primeiro banco reserva todos os assentos aos funcionários. De pé, uma mulher muda o filho de um braço para o outro. O escrivão do guichê tem os punhos manchados de azul. “Se for para corrigir um nome, soletre devagar. Depois que eu fechar o livro, vai como está.”'
    ],
    sections: [
      {
        heading: 'O que está no livro de custódia',
        body: '“Estevam de Sá. Cela C-7. Furto de uma leiteira de prata. Bem restituído à proprietária. Dependência de achbuld. Parecer da custódia — irrecuperável. Sétimo na remessa das 14h30.” O mesmo funcionário assinou os 13 processos da folha. Recursos só são vistos no fim da semana, mas a enfermaria ainda pode pedir um exame fora da cela antes da partida. Se ninguém puder aparecer no balcão, Severina leva a pergunta e volta à feira em 1 hora. Na parede, dois riscos de tinta mostram as rotas: bebedouro (habitual D–C–E) e Galeria (sob ordem de buscas D–F–E).'
      },
      {
        heading: 'Se quiserem o exame (Canhoto Numerado)',
        body: 'Dário preenche o canhoto numerado (nome, cela e motivo da consulta) durante a visita de 30 min se mencionarem que Estevam está debilitado. Se já constar uma descrição dos requerentes (Alarme 1+), exige confirmação assinada de Lídia — ou Diplomacia vs Vontade +6 para convencê-lo sem a confirmação. Em caso de recusa, anota pendência (auxiliar de Lídia leva 60 min em vez de 30 min).'
      },
      {
        heading: 'Se houver erro na descrição (-1 Alarme, 1x na aventura)',
        body: 'Uma única vez na aventura, Dário reduz o Alarme em 1 se o grupo comprovar uma confusão (por exemplo, o recibo da padeira mostrando que a carroça descrita saiu da feira antes do incidente).'
      }
    ],
    gmBox: 'Fora do expediente (20h às 8h), o guichê está fechado — a visita revela apenas o trajeto afixado na parede externa. O arquivo reabre às 8h.',
    checks: [
      { label: 'Obter canhoto sob Alarme 1+ sem recado de Lídia', skill: 'Diplomacia', cd: 'vs Vontade +6', detail: 'Sem sucesso, Dário anota pendência e o registro de Lídia leva 60 min em vez de 30.' }
    ],
    recommendedNPCs: ['dario', 'lidia'],
    options: [
      {
        id: 'p2c3_canhoto_lidia',
        target: 'P3_C1',
        label: 'Pegar o canhoto numerado (+30 min) e levar a Lídia na Prisão (+15 min)',
        badge: 'Canhoto + C-7 → Lídia',
        pageRef: 'p. 15',
        effects: {
          advanceMinutes: 45,
          location: 'D',
          flags: { celaLocalizada: true, canhotoDario: true },
          log: 'Dário confirmou Cela C-7 e emitiu o canhoto numerado para o exame médico de Estevam.'
        }
      },
      {
        id: 'p2c3_corrigir_alarme',
        target: 'P2_C3',
        label: 'Comprovar erro na descrição com Dário (-1 Alarme, uso único)',
        badge: '-1 Alarme (1x)',
        pageRef: 'p. 13',
        effects: {
          alarmDelta: -1,
          flags: { erroDescricaoCorrigido: true, celaLocalizada: true },
          log: 'Provas apresentadas a Dário corrigiram a anotação de busca: Alarme reduzido em 1!'
        }
      },
      {
        id: 'p2c3_to_noite',
        target: 'P2_C4',
        label: 'Encerrar o primeiro dia e combinar a próxima ação (20h00)',
        badge: '20h00 Recolher',
        pageRef: 'p. 14',
        effects: {
          setClockMinutes: 20 * 60,
          flags: { celaLocalizada: true },
          milestones: { recolher20h: true },
          log: 'Consulta no Pátio concluída; o grupo se reúne no toque de recolher das 20h.'
        }
      },
      {
        id: 'p2c3_to_carro',
        target: 'P4_C1',
        label: 'Estudar a rota do carro-jaula para o Dia 2 (12h00)',
        badge: 'Dia 2 • 12h00',
        pageRef: 'p. 19',
        effects: {
          setClockMinutes: 24 * 60 + 12 * 60,
          location: 'C',
          flags: { celaLocalizada: true },
          milestones: { ordens12h: true },
          log: 'Grupo acompanhou a divulgação da tabuleta do trajeto ao meio-dia do Dia 2.'
        }
      }
    ]
  },

  P2_C4: {
    id: 'P2_C4',
    part: 2,
    partLabel: 'Parte 2 • O preço de um nome',
    sceneHeader: 'CENA 4 / DIA 1, 20H • DO TOQUE DE RECOLHER À MANHÃ SEGUINTE',
    pageRef: 'p. 14',
    title: 'A cidade depois das oito',
    location: 'B',
    summary: 'Toque de recolher. Evacuação dos trabalhadores da Galeria (se preparada), chamada de Ezequias no comunicador, descanso normal (7 PV / 7 PM) ou infiltração noturna.',
    narrations: [
      'Na primeira badalada, os vendedores recolhem os toldos. Na segunda, uma mãe busca o filho pelo braço. Na terceira, já não há ninguém no meio da rua. De uma janela para a outra, duas vizinhas terminam a conversa mexendo só os lábios.',
      '[COMUNICADOR VIBRA] “Aqui é o Ezequias. Vocês já sabem onde ele está?” Ele espera a resposta. “Desculpem. Passei a tarde pensando em tudo o que ia perguntar. Agora só quero saber se ele vai passar a noite sozinho.”'
    ],
    sections: [
      {
        heading: 'Cumprir a promessa na Galeria',
        body: 'Se o grupo preparou a Galeria, Zana reúne os trabalhadores no patamar às 20h. Tessa pode conduzi-los ao barracão de Nara sozinha se alguém explicou onde fica (e devolve a plataforma vazia ao alto). Se a grade continuar fechada, usam a escada e Orbe apoia quem precisa. Se ninguém prometeu ajuda, continuam juntos por enquanto.'
      },
      {
        heading: 'Descansar (8h = +7 PV e +7 PM no 7º nível)',
        body: 'No depósito de Severina: deitando às 20h, terminam às 4h e podem aguardar até 8h sem nova rolagem. Na Galeria: Tessa indica um quarto de pesagem vazio entre 21h e 5h (também oferece descanso normal). Quem sair no meio da noite para missão não recebe o benefício das 8h completas.'
      },
      {
        heading: 'Nas ruas após as 20h',
        body: 'O caminho até a prisão passa por um alpendre e carroça estacionada. Com cobertura, Furtividade vs Percepção +3 passa pela ronda. Na falha, o sargento pede explicações: recibo de entrega do turno justifica; sem ele, podem recuar por 30 min ou aceitar abordagem (+1 Alarme se identificados).'
      }
    ],
    gmBox: 'Ao amanhecer (Dia 2, 08h00), confirme a hora, a última informação sobre a cela e quem ainda está na cidade. Se o grupo se dividiu, pergunte onde vão se reunir antes da próxima cena.',
    checks: [
      { label: 'Cruzar as ruas à noite sem alerta', skill: 'Furtividade', cd: 'vs Percepção +3', detail: 'Falha: sargento aborda (recibo justifica; recuo custa 30 min; identificação soma +1 Alarme).' }
    ],
    recommendedNPCs: ['ezequias', 'tessa_zana_orbe', 'sargento_mor'],
    options: [
      {
        id: 'p2c4_evacuar_invadir',
        target: 'P3_C2',
        label: 'Evacuar trabalhadores da Galeria e invadir a prisão à noite (+15 min → 20h15)',
        badge: 'Infiltração Noturna',
        pageRef: 'p. 16',
        effects: {
          advanceMinutes: 15,
          location: 'D',
          flags: { trabalhadoresEvacuados: true },
          milestones: { recolher20h: true },
          log: 'Trabalhadores conduzidos ao pomar na mudança de turno. O bando partiu à noite rumo às Grades Baixas.'
        }
      },
      {
        id: 'p2c4_descansar_lidia',
        target: 'P3_C1',
        label: 'Descansar 8h (+7 PV / +7 PM) e procurar Lídia na enfermaria às 08h00 do Dia 2',
        badge: 'Dia 2 • 08h00 (+7 PV/PM)',
        pageRef: 'p. 15',
        effects: {
          setClockMinutes: 24 * 60 + 8 * 60,
          location: 'D',
          milestones: { recolher20h: true, enfermaria8h: true },
          log: 'Grupo completou 8h de descanso (+7 PV e +7 PM) e seguiu para a enfermaria de Lídia às 08h00 do Dia 2.'
        }
      },
      {
        id: 'p2c4_descansar_rota',
        target: 'P4_C1',
        label: 'Descansar 8h e aguardar a confirmação da rota do carro-jaula ao meio-dia (12h00)',
        badge: 'Dia 2 • 12h00',
        pageRef: 'p. 19',
        effects: {
          setClockMinutes: 24 * 60 + 12 * 60,
          location: 'C',
          milestones: { recolher20h: true, enfermaria8h: true, ordens12h: true },
          log: 'Grupo descansou e aguardou o anúncio da tabuleta de rota ao meio-dia do Dia 2.'
        }
      }
    ]
  },

  // =========================================================
  // PARTE 3 • AS GRADES BAIXAS
  // =========================================================
  P3_C1: {
    id: 'P3_C1',
    part: 3,
    partLabel: 'Parte 3 • As Grades Baixas',
    sceneHeader: 'CENA 1 / PRISÃO, PONTO D • DIA 2, DAS 8H ÀS 14H30',
    pageRef: 'p. 15',
    title: 'O exame de Estevam',
    location: 'D',
    summary: 'Lídia Varn pode requisitar Estevam da C-7 para um exame de 30 minutos na enfermaria (impedindo o embarque durante o atendimento), se o grupo ajudar seus pacientes e garantir um local seguro.',
    narrations: [
      'A enfermeira segura uma bacia contra o quadril enquanto tenta ajeitar um lençol. “Quem veio buscar o homem da C-7, feche a porta. Ele mal ficou em pé ontem. Posso pedir que o tragam para cá, mas vocês vão ter de me dizer para onde pretendem levá-lo.”'
    ],
    sections: [
      {
        heading: 'Como conquistar a ajuda de Lídia',
        body: 'Apresentem um lugar onde Estevam receberá cuidados (o barracão de Nara serve se alguém concordar em ficar com ele) e ajudem a deixar dois pacientes em segurança. Na véspera (Dia 1), Lídia recebe as cestas, explica o procedimento e deixa preparar a enfermaria e deixar o canhoto — mas só pode requisitar presos da lista na ronda das 8h do Dia 2.'
      },
      {
        heading: 'Quanto tempo leva (3 Etapas)',
        body: '1. Preparar a enfermaria: mudar paciente de leito + ajudar goblin com quadro de letras/intérprete = 30 min (Cura CD 20 reduz para 15 min; pule se já feito na véspera). 2. Registrar a guia: Lídia assina e auxiliar vai ao Pátio = 30 min COM canhoto de Dário / 60 min SEM canhoto. 3. Trazer o paciente: chefe da guarda abre a cela e leva Estevam à enfermaria; o exame dura 30 minutos. A guia vale se o auxiliar voltar ANTES das 14h30!'
      },
      {
        heading: 'Se recusarem ou chegarem tarde',
        body: 'Mesmo se recusarem ajudar, Lídia informa onde fica a C-7. Se a guia ficar pronta tarde demais, levem o papel para o trajeto — ele faz Capitã Ilse parar 5 minutos para conferência na rua (p. 20) ou interrompe a praça por 5 minutos (p. 22)!'
      }
    ],
    gmBox: 'Exemplo oficial (p. 15): às 13h40, com canhoto e sucesso em Cura (15 min), a guia volta às 14h25. O exame vai até 14h55 — às 14h30 o carro parte SEM Estevam! Anote início e fim do exame na Folha do Mestre.',
    checks: [
      { label: 'Acelerar preparo da enfermaria', skill: 'Cura', cd: 'CD 20', detail: 'Reduz a Etapa 1 de 30 min para 15 min.' }
    ],
    recommendedNPCs: ['lidia', 'estevam', 'blindado_patio'],
    widget: 'exame_guia',
    options: [
      {
        id: 'p3c1_exame_ok',
        target: 'P3_C3',
        label: 'Guia validada antes das 14h30! Estevam chega à enfermaria e reconhece os amigos',
        badge: 'Guia Registrada → Reencontro',
        pageRef: 'p. 17',
        effects: {
          flags: { salaPreparada: true, guiaRegistrada: true, celaLocalizada: true },
          milestones: { enfermaria8h: true },
          log: 'Guia médica de Lídia aprovada! Estevam foi retirado da C-7 para um exame de 30 minutos na enfermaria.'
        }
      },
      {
        id: 'p3c1_entrar_conta',
        target: 'P3_C2',
        label: 'O grupo decide entrar no corredor da C-7 por conta própria',
        badge: 'Infiltração / Combate ND 7',
        pageRef: 'p. 16',
        effects: {
          flags: { celaLocalizada: true },
          log: 'O bando decidiu alcançar a Cela C-7 diretamente pelo pátio interno da prisão.'
        }
      },
      {
        id: 'p3c1_escolta_saiu',
        target: 'P4_C1',
        label: 'A escolta saiu (14h30) antes que o exame fosse autorizado — levar a guia para o trajeto',
        badge: '14h30 → Traslado',
        pageRef: 'p. 19',
        effects: {
          setClockMinutes: 24 * 60 + 14 * 60 + 30,
          milestones: { partida14h30: true },
          log: 'A escolta partiu às 14h30 antes da guia chegar. O grupo segue para interceptar o carro-jaula.'
        }
      }
    ]
  },

  P3_C2: {
    id: 'P3_C2',
    part: 3,
    partLabel: 'Parte 3 • As Grades Baixas',
    sceneHeader: 'CENA 2 / PRISÃO, PONTO D • ENTRADA SEM AUTORIZAÇÃO • ND 7',
    pageRef: 'p. 16',
    title: 'O corredor da C-7',
    location: 'D',
    summary: 'Infiltração ou assalto às Grades Baixas. Dois Soldados Blindados (Chefe com chaves no pátio + Vigia na C-7), Shaia e Breno na C-6, Estevam algemado na C-7.',
    narrations: [
      'As celas ficam um degrau abaixo do corredor. Alguém oferece metade de uma maçã. Do outro lado da parede, um homem pergunta se pode guardar a metade para amanhã. Vocês conhecem aquela voz.'
    ],
    sections: [
      {
        heading: 'Da rua ao pátio (Veja a Planta das Grades Baixas abaixo)',
        body: 'As cestas levam à recepção (C). Pela Galeria (F), Tessa abre a porta de entregas durante uma remessa; fora desse horário, Ladinagem CD 20 (ação completa). Há dois Soldados Blindados (ND 5 cada = ND 7): o Chefe guarda o pátio e leva o molho de chaves; o outro vigia a C-7. Pilha de roupa hospitalar = cobertura leve; parede da enfermaria = cobertura total. Cruzar escondido: Furtividade vs Percepção +7. Se falhar, chefe pede ordem (explicação plausível devolve à recepção; se insistirem, role Iniciativa).'
      },
      {
        heading: 'As portas e as algemas',
        body: 'O molho do Chefe abre C-7, C-6, Anexo e a algema da parede (ação padrão adjacente cada). Sem chave: cada grade exige Ladinagem CD 25 (ação completa); algemas exigem Acrobacia CD 30 ou Força CD 25 (ação completa). Shaia e Breno estão na C-6. Após 20h, qualquer herói detido no portão está no Anexo (Severina retira seus bens no portão às 8h com o recibo).'
      },
      {
        heading: 'Se houver combate (ND 7)',
        body: 'O chefe fecha o caminho de volta; o segundo blindado segura a posição diante da C-7. ATENÇÃO à reação PRONTIDÃO dos Blindados (ataque extra + deixa imóvel quando entram/saem voluntariamente do alcance pessoal!). Um auxiliar tenta alcançar a rua ao fim da 2ª rodada: se sair e pedir ajuda, soma +2 ao Alarme (sem incluir novos inimigos na luta).'
      }
    ],
    gmBox: 'Clique em "Blindado (Pátio)" ou "Blindado (C-7)" na barra lateral esquerda para abrir a Arena Central de Combate com PV 135, RD 5/mágico, Prontidão e rolagens CSPRNG!',
    checks: [
      { label: 'Porta de serviço (fora de entrega)', skill: 'Ladinagem', cd: 'CD 20', detail: 'Ação completa com gazua.' },
      { label: 'Cruzar o pátio sem ser visto', skill: 'Furtividade', cd: 'vs Percepção +7', detail: 'Mover-se à metade evita -5; parede da enfermaria dá cobertura total.' },
      { label: 'Abrir grade sem chave', skill: 'Ladinagem', cd: 'CD 25', detail: 'Ação completa (C-7, C-6 ou Anexo). Com chave: ação padrão adjacente.' },
      { label: 'Soltar algema sem chave', skill: 'Acrobacia / Força', cd: 'CD 30 / CD 25', detail: 'Ação completa. Com chave do molho: ação padrão adjacente.' }
    ],
    recommendedNPCs: ['blindado_patio', 'blindado_c7', 'estevam', 'presos_familias'],
    options: [
      {
        id: 'p3c2_falar_estevam',
        target: 'P3_C3',
        label: 'Aproximar-se da Cela C-7 e falar com Estevam (Reencontro)',
        badge: 'Cena de Reencontro',
        pageRef: 'p. 17',
        effects: {
          flags: { celaLocalizada: true },
          log: 'O grupo alcançou o corredor da Cela C-7 e reencontrou Estevam de Sá.'
        }
      },
      {
        id: 'p3c2_cela_aberta',
        target: 'P3_C4',
        label: 'A cela foi aberta — preparar a saída da cadeia (+15 min)',
        badge: 'Estevam Livre → Saída',
        pageRef: 'p. 18',
        effects: {
          advanceMinutes: 15,
          flags: { estevamLivre: true, celaLocalizada: true },
          log: 'Cela C-7 aberta e Estevam libertado da argola! O bando busca a saída das Grades Baixas.'
        }
      },
      {
        id: 'p3c2_recuo_carro',
        target: 'P4_C1',
        label: 'O bando recuou e o carro-jaula vai partir às 14h30',
        badge: 'Parte 4 • Traslado',
        pageRef: 'p. 19',
        effects: {
          log: 'O grupo recuou das Grades Baixas e se prepara para interceptar o carro-jaula.'
        }
      }
    ]
  },

  P3_C3: {
    id: 'P3_C3',
    part: 3,
    partLabel: 'Parte 3 • As Grades Baixas',
    sceneHeader: 'CENA 3 / REENCONTRO • USE UMA VEZ, ONDE QUER QUE ENCONTREM ESTEVAM',
    pageRef: 'p. 17',
    title: 'Quando ele os reconhece',
    location: 'D',
    summary: 'O reencontro emocional com Estevam de Sá. Ele confessa o furto da leiteira, lembra da estalagem e bate duas vezes na parede por Shaia (na C-6 com Breno).',
    narrations: [
      'Estevam olha para vocês, um por um. A mão procura alguma coisa no bolso vazio. “A chave do quarto de cima...” Ele pisca, olha de novo. “Pelos deuses. Por um instante achei que vocês estavam chegando para passar a noite.”',
      '“Quem foi que achou vocês? O Ezequias?” Ele esfrega a marca no pulso. “Ele sabe da leiteira? Eu queria vender a prata para comprar achbuld. Já tinha até pensado no que ia dizer se me perguntassem de onde tirei aquilo.”',
      '“Uma mulher chamada Shaia passou a noite falando comigo. Quando eu parei de responder, começou a bater na parede. Aí eu batia de volta.” Ele bate duas vezes com os nós dos dedos. “Posso pelo menos avisar que estou indo?”'
    ],
    sections: [
      {
        heading: 'A primeira reação',
        body: 'Use a lembrança contada na oficina (Folha do Mestre). Se o reconhecimento ocorrer em meio a uma luta, leia apenas a primeira fala e deixe o resto para quando puderem se ouvir. Se mencionarem a estalagem, peça ao jogador um detalhe — Estevam completa a recordação. Se oferecerem o comunicador agora e ele aceitar, use o diálogo do Epílogo (p. 25) e marque “Conversa com Ezequias” feita.'
      },
      {
        heading: 'O pedido de Estevam (Shaia e Breno)',
        body: 'Na cela, Shaia responde com duas batidas — ela divide a C-6 com o minotauro Breno e ambos querem sair. Na enfermaria, Lídia pode levar o recado. No carro e na praça, os dois estão logo à frente de Estevam (posições 05 e 06). Se os heróis só vieram por Estevam, ele concorda em acompanhá-los; deixe que expliquem.'
      },
      {
        heading: 'Como mover Estevam em combate',
        body: 'Estevam tem 5/10 PV, Defesa 10, Fort +1, Ref +2, Von +1 e deslocamento 9 m. Anda depois de solto da argola (algemas de viagem prendem só os pulsos). 1x/rodada, aliado adjacente gasta ação de movimento para guiá-lo consigo (usando o menor deslocamento). Sem guia e livre, caminha até a cobertura mais próxima no fim da rodada.'
      }
    ],
    gmBox: 'Se ainda está na fila da praça (p. 22), volte à Sétima Chamada sem avançar uma etapa só por ter lido este trecho!',
    recommendedNPCs: ['estevam', 'presos_familias', 'lidia'],
    options: [
      {
        id: 'p3c3_to_saida',
        target: 'P3_C4',
        label: 'Ele está na cadeia ou na enfermaria — preparar a saída',
        badge: 'Saída da Cadeia',
        pageRef: 'p. 18',
        effects: {
          flags: { reencontroEstevamFeito: true },
          log: 'Reencontro com Estevam realizado. Ele pediu para avisar/ajudar Shaia (C-6).'
        }
      },
      {
        id: 'p3c3_to_carro',
        target: 'P4_C2',
        label: 'Ele ainda está no carro-jaula e a cena continua',
        badge: 'Voltar ao Carro',
        pageRef: 'p. 20',
        effects: {
          flags: { reencontroEstevamFeito: true },
          log: 'Reencontro rápido com Estevam no carro-jaula.'
        }
      },
      {
        id: 'p3c3_to_praca',
        target: 'P4_C4',
        label: 'Voltar à contagem da Sétima Chamada na Praça (sem avançar etapa)',
        badge: 'Voltar à Praça',
        pageRef: 'p. 22',
        effects: {
          flags: { reencontroEstevamFeito: true }
        }
      },
      {
        id: 'p3c3_to_descida',
        target: 'P5_C1',
        label: 'Estevam está livre e o grupo quer deixar a cidade!',
        badge: 'Parte 5 • Descida',
        pageRef: 'p. 23',
        effects: {
          flags: { reencontroEstevamFeito: true, estevamLivre: true },
          log: 'Estevam está livre com o bando! Rumo à descida do platô.'
        }
      }
    ]
  },

  P3_C4: {
    id: 'P3_C4',
    part: 3,
    partLabel: 'Parte 3 • As Grades Baixas',
    sceneHeader: 'CENA 4 / PRISÃO • ANTES DE SEGUIR PARA A RUA',
    pageRef: 'p. 18',
    title: 'A saída da cadeia',
    location: 'D',
    summary: 'Fuga pela janela da enfermaria (corredor da Galeria), pela porta com ordem falsa, ou direto do pátio após escapar da cela. Controle do término do exame médico.',
    narrations: [
      'Lídia fecha a cortina ao redor da maca. “Tenho meia hora antes de devolver o paciente. A janela dá para a Galeria. A porta dá para um homem que vai perder o posto se voltar com uma pessoa a menos. Escolham depressa.”'
    ],
    sections: [
      {
        heading: 'Pela janela da enfermaria (dá para o corredor coberto da Galeria)',
        body: 'Comporta 1 pessoa por vez, desnível de 1,5 m até o corredor. Um aliado do lado de fora pode amparar Estevam. Se prepararam a Galeria, há um carrinho de roupa deixado por Tessa ali: com apoio e cobertura, passam SEM TESTE em 5 minutos! Sem ajuda do lado de fora, o primeiro faz Acrobacia CD 15 para descer em silêncio e apoiar os demais (falha faz barulho e o chefe verifica a sala ao fim da próxima rodada). Visitantes da recepção podem devolver cestos e sair pela frente (ou pela janela se já descobertos).'
      },
      {
        heading: 'Pela porta ou escapando da cela',
        body: 'Recibo comum não autoriza retirada; uma ordem falsa de manutenção para carrinho coberto enfrenta Enganação vs Percepção +7 (com penalidade de -10 por assinatura/carimbo se examinada). Se escaparam da cela C-7, já estão no pátio e podem cruzar a recepção (C) ou a porta de serviço (F) — portas já abertas na entrada continuam abertas.'
      },
      {
        heading: 'Quando termina o exame de 30 minutos',
        body: '• Se Estevam saiu: o chefe nota a falta ao voltar (+2 Alarme, 1 única vez; se já chegaram ao pomar, não reabra perseguição). • Se ainda estiver lá antes das 14h30: volta à C-7 e embarca normalmente. • Se o carro já partiu sem ele (exame passou das 14h30!): devolvem Estevam à C-7 para a próxima lista — o bando ganhou a noite inteira (Nara espera mais 1 dia se avisada por mensageiro da feira).'
      }
    ],
    gmBox: 'Quem passou pela janela da enfermaria já sai no corredor de entrega e gasta 15 minutos até o patamar da Galeria (F)!',
    checks: [
      { label: 'Descer pela janela sem apoio externo', skill: 'Acrobacia', cd: 'CD 15', detail: 'Com apoio + Galeria preparada (carrinho de Tessa): sem teste em 5 min.' },
      { label: 'Passar carrinho coberto pela porta com ordem falsa', skill: 'Enganação', cd: 'vs Percepção +7', detail: 'Falsificação com carimbo/assinatura impõe -10 se examinada.' }
    ],
    recommendedNPCs: ['lidia', 'blindado_patio', 'estevam'],
    options: [
      {
        id: 'p3c4_saiu_janela',
        target: 'P5_C1',
        label: 'Saíram com Estevam pela janela da enfermaria (+5 min → corredor da Galeria)',
        badge: 'Estevam Livre → Descida',
        pageRef: 'p. 23',
        effects: {
          advanceMinutes: 5,
          location: 'F',
          flags: { estevamLivre: true },
          log: 'Estevam escapou pela janela da enfermaria para o corredor coberto da Galeria! Rumo à descida.'
        }
      },
      {
        id: 'p3c4_saiu_fuga_descoberta',
        target: 'P5_C1',
        label: 'Saíram com Estevam, mas a fuga foi descoberta (+2 Alarme)',
        badge: 'Estevam Livre (+2 Alarme)',
        pageRef: 'p. 23',
        effects: {
          alarmDelta: 2,
          advanceMinutes: 15,
          flags: { estevamLivre: true },
          log: 'Estevam escapou da prisão, mas a falta foi descoberta (+2 Alarme)!'
        }
      },
      {
        id: 'p3c4_voltou_cela',
        target: 'P3_C2',
        label: 'O paciente voltou para a C-7 (ou ganhou a noite) e o grupo age na cadeia',
        badge: 'Voltar à C-7',
        pageRef: 'p. 16',
        effects: {
          log: 'Estevam retornou à cela C-7; o grupo se reorganiza.'
        }
      },
      {
        id: 'p3c4_escolta_levou',
        target: 'P4_C1',
        label: 'A escolta levou Estevam — interceptar o traslado!',
        badge: 'Parte 4 • Traslado',
        pageRef: 'p. 19',
        effects: {
          setClockMinutes: 24 * 60 + 14 * 60 + 30,
          milestones: { partida14h30: true },
          log: 'A escolta embarcou Estevam às 14h30. O grupo corre para interceptar o carro-jaula.'
        }
      }
    ]
  },

  // =========================================================
  // PARTE 4 • A SÉTIMA CHAMADA
  // =========================================================
  P4_C1: {
    id: 'P4_C1',
    part: 4,
    partLabel: 'Parte 4 • A sétima chamada',
    sceneHeader: 'CENA 1 / DIA 2, DO MEIO-DIA ÀS 14H30 • PREPARAÇÃO DO TRASLADO',
    pageRef: 'p. 19',
    title: 'Por onde virá o carro?',
    location: 'C',
    summary: 'Ao meio-dia a tabuleta de madeira anuncia a rota: A Fonte (Alarme 0–2, D–C–E) ou A Roda Dentada (Alarme 3–4, D–F–E). Partida às 14h30, curva às 14h37, praça às 14h45.',
    narrations: [
      'Ao meio-dia, um ajudante sai do Pátio com uma tabuleta de madeira. Os vendedores param de discutir preços e esperam que ele a vire. Um lado traz a pintura de uma fonte. O outro, uma roda dentada.'
    ],
    sections: [
      {
        heading: 'As duas faces da tabuleta (veja o Mapa do Distrito abaixo)',
        body: '• A FONTE (Alarme 0 a 2): Trajeto habitual D–C–E pelo bebedouro no Pátio das Licenças. O condutor reduz a marcha na curva — quem espera na calçada alcança o estribo.\n• A RODA DENTADA (Alarme 3 a 4): Trajeto coberto D–F–E atravessando a Galeria. Tessa avisa com duas batidas na grade (ou a retirada dos caixotes revela a mudança). Se o alarme mudar antes das 14h30, a capitã manda inverter a tabuleta e um mensageiro percorre as duas ruas (sem teste para notar).'
      },
      {
        heading: 'Horários fixos e posição dos heróis',
        body: 'Partida da cadeia: 14h30 (a partir daqui a rota NÃO muda). Curva em C ou F: 14h37. Chegada na Praça (E): 14h45 (salvo paradas). • Na rua certa: escolhem posição sabendo onde estão carroça, guardas e saída. • Na rua errada: há ligação direta até a praça — saindo às 14h30 chegam às 14h45; saindo às 14h37 chegam às 14h52 (8 min antes da cerimônia). • Na cadeia: quem deixa o carro partir e vai a pé por C ou F chega às 15h00.'
      },
      {
        heading: 'Confirme quem embarcou',
        body: 'Se Estevam já está livre e o grupo quer voltar por Shaia e Breno, use os nomes deles nas cenas seguintes. Se não há ninguém na escolta que queiram resgatar, pule esta parte direto para a Parte 5 (p. 23).'
      }
    ],
    gmBox: 'Se o grupo se dividir, um herói pode vigiar cada curva (C e F). Combinem como avisarão — o comunicador só fala com Ezequias em Yuvalin!',
    recommendedNPCs: ['ilse_marven', 'blindado_escolta', 'dario', 'tessa_zana_orbe'],
    options: [
      {
        id: 'p4c1_to_curva',
        target: 'P4_C2',
        label: 'Posicionar-se na curva (C ou F) para abordar o carro-jaula às 14h37',
        badge: '14h37 • Emboscada na Curva',
        pageRef: 'p. 20',
        effects: {
          setClockMinutes: 24 * 60 + 14 * 60 + 37,
          milestones: { ordens12h: true, partida14h30: true },
          log: 'O carro-jaula partiu às 14h30 e entrou na curva às 14h37 diante dos aventureiros.'
        }
      },
      {
        id: 'p4c1_to_praca',
        target: 'P4_C3',
        label: 'Esperar na Praça da Chamada ou corrigir erro de trajeto (14h45)',
        badge: '14h45 • Praça',
        pageRef: 'p. 21',
        effects: {
          setClockMinutes: 24 * 60 + 14 * 60 + 45,
          location: 'E',
          milestones: { ordens12h: true, partida14h30: true, praca14h45: true },
          log: 'Os heróis se posicionaram na Praça da Chamada para a chegada da escolta (14h45).'
        }
      },
      {
        id: 'p4c1_to_descida',
        target: 'P5_C1',
        label: 'Já salvaram todos que pretendiam resgatar — seguir para a descida!',
        badge: 'Pular p/ Parte 5',
        pageRef: 'p. 23',
        effects: {
          log: 'Sem mais alvos no traslado, o grupo encerrou a Parte 4 e segue para deixar o platô.'
        }
      }
    ]
  },

  P4_C2: {
    id: 'P4_C2',
    part: 4,
    partLabel: 'Parte 4 • A sétima chamada',
    sceneHeader: 'CENA 2 / TRASLADO • PÁTIO OU GALERIA • ESCOLTA ND 7',
    pageRef: 'p. 20',
    title: 'A curva do carro-jaula',
    location: 'C',
    summary: 'Abordagem ao carro-jaula num trecho de 24 metros (4 rodadas de 6 m). Possível parar o condutor, apresentar guia médica a Ilse (+5 min) ou saltar ao estribo em movimento.',
    narrations: [
      'As rodas rangem. Uma voz lá dentro avisa ao vizinho que o primeiro degrau é alto. O vento levanta uma ponta do toldo. Vocês veem Estevam inclinar o ouvido para o homem que fala. Ele presta a mesma atenção que dava a um hóspede explicando como ia querer os ovos pela manhã.'
    ],
    sections: [
      {
        heading: 'Antes da Iniciativa',
        body: 'O condutor para se o caminho estiver obstruído (ou desvia para o piso de carga se a escolta perder o controle e garantirem sua saída segura). Capitã Ilse para por 5 minutos diante de uma guia médica que possa conferir (adia a chegada à praça; falsificação enfrenta Percepção +5; se notar fraude, guarda o papel e manda seguir).'
      },
      {
        heading: 'Combate em movimento (Trecho de 24 m • 4 rodadas)',
        body: 'A curva fica no meio (12 m). Carro começa em 0 m e avança 6 m ao fim de cada rodada com via livre. 1) Alcançar lateral: quem esperou na curva fica adjacente em 12 m; demais começam a 9 m. Saltar no estribo em movimento: Acrobacia CD 20 (parte do deslocamento). 2) Abrir porta (1 de cada lado): chave está com Ilse (ação padrão); sem chave, Ladinagem CD 25 (ação completa). Blindado ocupa um estribo; carroceria dá cobertura leve do outro lado. 3) Fazer presos descerem: pulsos algemados, pés livres; aliado adjacente guia Estevam (p. 17). Se o carro ainda anda, o condutor para ao ver presos na borda, salvo se Ilse gastar turno mandando seguir.'
      },
      {
        heading: 'Continuidade para a Praça',
        body: 'Ilse e o Blindado são os mesmos da véspera (se Ilse já caiu, o condutor leva a chave). Se o carro seguir sob perseguição até a praça, MANTENHA PV, PM, posições relativas e ordem de Iniciativa! Nenhum guarda derrotado volta.'
      }
    ],
    gmBox: 'Use o Rastreador de Posição do Carro-Jaula abaixo para avançar os 6 m por rodada e marcar paradas ou desvios!',
    checks: [
      { label: 'Falsificação de guia examinada por Ilse', skill: 'Enganação', cd: 'vs Percepção +5', detail: 'Guia legítima para a escolta por 5 minutos sem teste.' },
      { label: 'Saltar ao estribo em movimento', skill: 'Acrobacia', cd: 'CD 20', detail: 'Como parte do deslocamento; na falha, fica onde tentou subir.' },
      { label: 'Abrir porta lateral sem chave', skill: 'Ladinagem', cd: 'CD 25', detail: 'Ação completa. Com chave de Ilse: ação padrão.' }
    ],
    recommendedNPCs: ['ilse_marven', 'blindado_escolta', 'estevam', 'presos_familias'],
    widget: 'carro_jaula',
    options: [
      {
        id: 'p4c2_falar_estevam',
        target: 'P3_C3',
        label: 'Conseguiram falar com Estevam pela primeira vez (Cena de Reencontro)',
        badge: 'Reencontro',
        pageRef: 'p. 17',
        effects: {
          log: 'Os aventureiros fizeram contato com Estevam no carro-jaula.'
        }
      },
      {
        id: 'p4c2_tirou_presos',
        target: 'P5_C1',
        label: 'O grupo parou o carro / tirou os prisioneiros — fugir do platô! (+2 Alarme)',
        badge: 'Resgate no Carro → Descida',
        pageRef: 'p. 23',
        effects: {
          alarmDelta: 2,
          flags: { carroParado: true, estevamLivre: true },
          log: 'Prisioneiros resgatados do carro-jaula na curva! Alarme +2. O bando foge rumo à descida.'
        }
      },
      {
        id: 'p4c2_foi_praca',
        target: 'P4_C3',
        label: 'O veículo deixou o trecho e seguiu para a Praça da Chamada (14h45)',
        badge: '14h45 → Praça',
        pageRef: 'p. 21',
        effects: {
          setClockMinutes: 24 * 60 + 14 * 60 + 45,
          location: 'E',
          milestones: { praca14h45: true },
          log: 'O carro-jaula deixou a curva e chegou à Praça da Chamada (mantenha PV/Iniciativa se em perseguição).'
        }
      }
    ]
  },

  P4_C3: {
    id: 'P4_C3',
    part: 4,
    partLabel: 'Parte 4 • A sétima chamada',
    sceneHeader: 'CENA 3 / PRAÇA DA CHAMADA • CHEGADA PREVISTA ÀS 14H45',
    pageRef: 'p. 21',
    title: 'A fila na praça',
    location: 'E',
    summary: 'O carro para às 14h45. Até as 15h o grupo pode agir sem a contagem da sentença! Bancas (cobertura leve), Multidão (terreno difícil), Fila com portinhola e Arcadas com dois Arcanos de Guerra.',
    narrations: [
      'Uma senhora ocupa o primeiro banco com uma cesta de costura. Um rapaz pede licença. Ela recolhe os pés, enfia a linha na agulha e volta ao trabalho. O carro para. A senhora nem levanta a cabeça.'
    ],
    sections: [
      {
        heading: 'Enquanto a fila se forma (14h45 às 15h00)',
        body: 'Se Lia escreveu “Alena” no degrau, ainda há giz nas frestas. Se Alena escapou, alguém reconhece os heróis e abre espaço. Até as 15h, os heróis podem agir SEM a contagem da sentença (não avance a sentença só porque a luta começou cedo!). Bancas = cobertura leve; Multidão = terreno difícil (indicar saída segura aos civis abre passagem normal).'
      },
      {
        heading: 'Acesso aos presos e posições',
        body: '• Fila: portinhola separa presos do público (chave do carro = ação padrão; Ladinagem CD 20 = ação completa). Ilse e o Blindado guardam a fila. Breno se oferece para segurar a portinhola aberta.\n• Arcadas: colunas dão cobertura total; Shaia conhece a escada até a Galeria (15 min até o patamar). Um Arcano de Guerra Adepto guarda as arcadas e o outro fica junto ao tablado.'
      },
      {
        heading: 'Cálculo dinâmico de ND (p. 21 e p. 28)',
        body: 'Escolta completa (Ilse + Blindado) + 2 Arcanos = ND 8. Apenas 1 guarda + 2 Arcanos = ND 7. Sem escolta + 2 Arcanos = ND 6. Se a cadeia custou muitos recursos, dispense os arcanos! Alternativa para grupo descansado e otimizado: O Leopardo (ND 9, p. 28) substitui TODA a oposição.'
      }
    ],
    gmBox: 'Confira o esquema tático da Praça da Chamada abaixo e os defensores ativos na Folha do Mestre. Não recupere PV de guardas feridos anteriormente.',
    checks: [
      { label: 'Abrir portinhola da fila sem chave', skill: 'Ladinagem', cd: 'CD 20', detail: 'Ação completa. Com chave do carro: ação padrão adjacente.' }
    ],
    recommendedNPCs: ['ilse_marven', 'blindado_escolta', 'arcano_1', 'arcano_2', 'o_leopardo'],
    options: [
      {
        id: 'p4c3_to_chamada',
        target: 'P4_C4',
        label: 'São 15h00 — começar a contagem quando o alvo for chamado (O Sétimo Nome)',
        badge: '15h00 • 4 Etapas',
        pageRef: 'p. 22',
        effects: {
          setClockMinutes: 24 * 60 + 15 * 60,
          location: 'E',
          milestones: { praca14h45: true, chamada15h: true },
          log: '15h00 na Praça da Chamada! A cerimônia começa e o dedo do escrivão desce até a sétima linha.'
        }
      },
      {
        id: 'p4c3_reencontro',
        target: 'P3_C3',
        label: 'O grupo alcançou Estevam na fila e quer falar com ele',
        badge: 'Reencontro',
        pageRef: 'p. 17',
        effects: {
          log: 'Os aventureiros alcançaram Estevam na fila da praça.'
        }
      },
      {
        id: 'p4c3_sairam',
        target: 'P5_C1',
        label: 'Os resgatados já saíram da fila — iniciar a descida do platô! (+2 Alarme)',
        badge: 'Resgatados → Descida',
        pageRef: 'p. 23',
        effects: {
          alarmDelta: 2,
          flags: { estevamLivre: true },
          log: 'Estevam e os resgatados saíram da fila antes da cerimônia! Alarme +2.'
        }
      }
    ]
  },

  P4_C4: {
    id: 'P4_C4',
    part: 4,
    partLabel: 'Parte 4 • A sétima chamada',
    sceneHeader: 'CENA 4 / DIA 2, A PARTIR DAS 15H • PRAÇA DA CHAMADA',
    pageRef: 'p. 22',
    title: 'O sétimo nome',
    location: 'E',
    summary: 'Clímax na praça! Role Iniciativa e resolva uma etapa por rodada (1. Chamar → 2. Conduzir → 3. Conferir → 4. Cumprir) enquanto o grupo ganha tempo e resgata Estevam.',
    narrations: [
      'O homem à mesa vira a folha. Vocês veem o dedo dele descer até a sétima linha. Estevam olha para as bancas. Por um instante parece reconhecer alguém. Abre a boca, baixa os olhos e espera ouvir o próprio nome.'
    ],
    sections: [
      {
        heading: 'As 4 Etapas (avance no máximo 1 por rodada se a condição foi cumprida)',
        body: '1 • CHAMAR: Escrivão lê o nome e a escolta ouve (se interrompido, recomeça na próxima rodada).\n2 • CONDUZIR: Agente livre leva o preso por 6 m até o tablado (caminho bloqueado ou fora de alcance deixa etapa pendente).\n3 • CONFERIR: Escrivão vê o condenado e confirma identidade (contestação válida precisa ser verificada antes).\n4 • CUMPRIR: Sentença só ocorre se preso ainda estiver no tablado e houver executor apto. Se escapar da custódia, ENCERRE a contagem!'
      },
      {
        heading: 'Como os heróis ganham tempo',
        body: '• Contestar (ação padrão): Nobreza CD 22 ou Enganação vs Intuição +5 do escrivão adia a etapa em 1 rodada (outra tentativa exige prova nova).\n• Mostrar a guia médica: guia assinada com número interrompe o ato por 5 minutos enquanto Dário confere o livro (se já foi conferida na rua, escrivão exige fato novo).\n• Abrir passagem: chave (ação padrão) ou Ladinagem CD 20 (ação completa). Se já subiu ao tablado, alcancem-no lá.\n• Conduzir resgatados: aliado adjacente move Estevam com ação de movimento (p. 17). Escrivão e executor NÃO fazem ataques!'
      }
    ],
    gmBox: 'Use o Painel Interativo da Sétima Chamada abaixo para controlar cada etapa rodada a rodada, marcar contestações e encerrar assim que perderem a custódia!',
    checks: [
      { label: 'Contestar etapa (+1 rodada)', skill: 'Nobreza / Enganação', cd: 'CD 22 / vs Intuição +5', detail: 'Ação padrão; o mesmo pedido não suspende duas vezes.' },
      { label: 'Abrir portinhola sem chave', skill: 'Ladinagem', cd: 'CD 20', detail: 'Ação completa.' }
    ],
    recommendedNPCs: ['ilse_marven', 'blindado_escolta', 'arcano_1', 'arcano_2', 'o_leopardo', 'estevam'],
    widget: 'setima_chamada',
    options: [
      {
        id: 'p4c4_reencontro',
        target: 'P3_C3',
        label: 'Os heróis libertaram Estevam e ainda não falaram com ele (Reencontro)',
        badge: 'Reencontro',
        pageRef: 'p. 17',
        effects: {
          flags: { estevamLivre: true }
        }
      },
      {
        id: 'p4c4_deixar_praca',
        target: 'P5_C1',
        label: 'Deixar a praça com quem conseguiu sair (+2 Alarme → Parte 5)',
        badge: 'Fuga da Praça → Descida',
        pageRef: 'p. 23',
        effects: {
          alarmDelta: 2,
          flags: { estevamLivre: true },
          milestones: { chamada15h: true },
          log: 'A escolta perdeu a custódia durante a Sétima Chamada! Alarme +2. O bando deixa a praça rumo à descida.'
        }
      },
      {
        id: 'p4c4_epilogo',
        target: 'EPILOGO',
        label: 'O grupo já está fora de perigo (ou desfecho concluído) — ir ao Epílogo',
        badge: 'Epílogo',
        pageRef: 'p. 25',
        effects: {
          location: 'POMAR',
          milestones: { chamada15h: true },
          log: 'A cena na Praça da Chamada foi encerrada.'
        }
      }
    ]
  },

  // =========================================================
  // PARTE 5 • A DESCIDA DO PLATÔ
  // =========================================================
  P5_C1: {
    id: 'P5_C1',
    part: 5,
    partLabel: 'Parte 5 • A descida do platô',
    sceneHeader: 'CENA 1 / SAÍDA DA CADEIA, DO CARRO OU DA PRAÇA • A OU F',
    pageRef: 'p. 23',
    title: 'A última descida',
    location: 'F',
    summary: 'Confirmar cada pessoa que vai descer (Estevam conta os lugares à mesa e divide o pão de Severina). Escolher entre a Estrada/Portão (A) ou o Elevador/Escada da Galeria (F).',
    narrations: [
      'Do alto da rua, o pomar parece estar logo ali. Uma das macieiras cresce torta e encosta no telhado do barracão. Só quando vocês chegam à beirada do platô é que veem a estrada dando volta atrás de volta na encosta.'
    ],
    sections: [
      {
        heading: 'Antes de descer',
        body: 'Peça que o grupo diga o NOME de cada pessoa que vai descer. Confirme quem ainda está algemado, quem anda sozinho e quem já está no pomar. Estevam, se presente, começa a contar os lugares à mesa — se recebeu o pão de Severina, divide-o antes de guardar a própria fatia.'
      },
      {
        heading: 'Saída pela estrada / Portão (Ponto A)',
        body: 'Da cadeia ao portão: 45 min pelo Pátio. Da praça ao portão: 30 min pela feira. +30 min para conferência e descida ao pomar.\n• Alarme 0–1: licença aceita na entrada cobre retorno da mesma equipe; Severina pode incluir passageiros na lista de carregadores.\n• Alarme 2–3: guarda consulta o livro (nomes extras exigem registro de Dário ou justificativa; disfarce vs Percepção +3).\n• Alarme 4: PORTÃO FECHADO PARA TODOS!'
      },
      {
        heading: 'Saída pela Galeria (Ponto F)',
        body: 'Da cadeia, janela da enfermaria ou praça até o patamar: 15 min. Grade preparada já está aberta (se fechada, use escada ou p. 12).\n• Elevador: cabem 6 por viagem (1 min descida + 1 min subida vazia = 5 heróis + Estevam em 1 viagem; com +2 presos = 2 viagens, 3 min ao todo). Se Orbe operar, alguém assume o comando embaixo para ele descer.\n• Escada: todos em fila por 10 min até a base.\n• Da base ao barracão de Nara: +5 min a pé.'
      },
      {
        heading: 'Quando pedir testes',
        body: 'Sem perseguição imediata, passagem livre basta — deixe fazerem as viagens necessárias! Só abra A Perseguição (p. 24) se uma patrulha puder alcançá-los antes que todos passem.'
      }
    ],
    gmBox: 'Se Estevam morreu, pare para ouvir o grupo: talvez ainda queiram levar Lia, ajudar Shaia ou entregar o registro a Ezequias. Escolham o novo objetivo antes de seguir.',
    recommendedNPCs: ['estevam', 'tessa_zana_orbe', 'severina', 'nara'],
    options: [
      {
        id: 'p5c1_perseguicao',
        target: 'P5_C2',
        label: 'Uma patrulha está prestes a interromper a descida — iniciar A Perseguição!',
        badge: 'Perigo Complexo (5S/3F)',
        pageRef: 'p. 24',
        effects: {
          log: 'Uma patrulha tentou cortar a retirada! Perigo Complexo de Perseguição iniciado.'
        }
      },
      {
        id: 'p5c1_livre_pomar',
        target: 'EPILOGO',
        label: 'A passagem está livre e todos chegam em segurança ao pomar de Nara (+20 min)',
        badge: 'Chegada ao Pomar → Epílogo',
        pageRef: 'p. 25',
        effects: {
          advanceMinutes: 20,
          location: 'POMAR',
          log: 'Todos atravessaram a descida do platô sem impedimentos e alcançaram o barracão de Nara!'
        }
      },
      {
        id: 'p5c1_voltar_praca',
        target: 'P4_C3',
        label: 'Deixar os libertados em segurança no pomar e voltar à Praça por outros presos',
        badge: 'Retornar à Praça',
        pageRef: 'p. 21',
        effects: {
          advanceMinutes: 35,
          location: 'E',
          log: 'Após deixar os primeiros resgatados em segurança, os heróis voltaram ao alto do platô.'
        }
      }
    ]
  },

  P5_C2: {
    id: 'P5_C2',
    part: 5,
    partLabel: 'Parte 5 • A descida do platô',
    sceneHeader: 'CENA 2 / PERIGO COMPLEXO DA AVENTURA • SOMENTE SOB PERSEGUIÇÃO',
    pageRef: 'p. 24',
    title: 'A perseguição',
    location: 'F',
    summary: 'Teste estendido aberto em grupo: 5 sucessos antes de 3 falhas. Cada perícia só pode ser usada UMA VEZ durante a fuga. Bônus automático de +1 sucesso se a Galeria foi preparada.',
    narrations: [
      'Um grito vem da rua de cima. “Segurem esse grupo!” A mulher que caminhava à frente de vocês para e procura alguém entre os últimos da fila. “Meu irmão”, ela diz. “Ele estava logo atrás de mim.”'
    ],
    sections: [
      {
        heading: 'Como resolver o Perigo Complexo',
        body: 'Se apenas os aventureiros e Estevam estiverem fugindo, substitua a fala da mulher por Estevam perguntando se os cinco conseguiram passar.\n• Reúnam 5 sucessos antes de 3 falhas. Cada herói age 1 vez por rodada.\n• CADA PERÍCIA SÓ PODE SER USADA UMA VEZ durante toda a fuga (inclusive para ajudar!).\n• Uma solução criativa que elimine um obstáculo vale 1 sucesso sem rolagem.\n• Se Tessa preparou a Galeria e o grupo passa por lá, comece com 1 sucesso!\nAntes de cada teste, diga o que ameaça atrasar o grupo.'
      },
      {
        heading: 'Desfechos da perseguição',
        body: '• 5 sucessos: Todos que seguiam com o grupo alcançam o barracão de Nara.\n• 3 falhas com 3 ou 4 sucessos: Passam COM UM CUSTO (abandonar carroça/carga ou atravessar à vista de testemunha que divulgará seus nomes).\n• 3 falhas com 0 a 2 sucessos: A ronda corta a última passagem — recuam à feira ou se dividem (um voluntário distrai a ronda com justificativa ou Enganação vs Intuição +5 para depois reencontrá-los; na falha escapa ao depósito e busca outra saída).'
      },
      {
        heading: 'Perseguidora Opcional: Runa Kest (ND 8, p. 28)',
        body: 'Se o grupo já enfrentou a praça completa, encerre o perigo com este resultado (evite mais uma batalha!). Use Runa Kest sozinha em lugar da ronda SOMENTE se Alarme = 4, houver descrição confirmada, evitaram a praça e ainda estão com recursos (uma testemunha avisa antes e permita recuo).'
      }
    ],
    gmBox: 'Use o Simulador de Perseguição abaixo para marcar os 5 sucessos / 3 falhas e rastrear automaticamente quais perícias já foram usadas pelo bando!',
    recommendedNPCs: ['runa_kest', 'sargento_mor', 'soldado_purista'],
    widget: 'perseguicao',
    options: [
      {
        id: 'p5c2_sucesso',
        target: 'EPILOGO',
        label: 'O grupo conseguiu atravessar a última passagem e alcançar o barracão de Nara!',
        badge: 'Vitória na Fuga → Epílogo',
        pageRef: 'p. 25',
        effects: {
          advanceMinutes: 15,
          location: 'POMAR',
          log: 'O bando superou a perseguição purista e alcançou o barracão do pomar!'
        }
      },
      {
        id: 'p5c2_recuo_feira',
        target: 'P2_C1',
        label: 'A ronda cortou o caminho e parte do grupo recuou para o depósito na Feira',
        badge: 'Recuo p/ Ponto B',
        pageRef: 'p. 11',
        effects: {
          advanceMinutes: 15,
          location: 'B',
          log: 'A ronda bloqueou a passagem; parte do grupo recuou para o abrigo de Severina na feira.'
        }
      }
    ]
  },

  // =========================================================
  // EPÍLOGO • UMA MESA PARA QUANTOS?
  // =========================================================
  EPILOGO: {
    id: 'EPILOGO',
    part: 6,
    partLabel: 'Epílogo • No Pomar e em Yuvalin',
    sceneHeader: 'EPÍLOGO / NO POMAR DE NARA E EM YUVALIN',
    pageRef: 'p. 25',
    title: 'Uma mesa para quantos?',
    location: 'POMAR',
    summary: 'O desfecho humano da campanha: a ligação de Estevam para Ezequias no comunicador, os planos para a manhã seguinte, o destino dos demais libertados e o pagamento do saldo de T$ 2.400.',
    narrations: [
      '[SE ESTEVAM VOLTAR] Estevam vira a caixa de cobre nas mãos. Aperta o botão. “Professor? Tem um minuto?” Ele continua apertando. Quando alguém lhe mostra que precisa soltar o botão, ouve a voz do outro lado.',
      '“Para você, tenho a noite inteira.” Durante alguns segundos, ninguém diz nada. Ezequias volta a falar. “Estevam, você comeu?”',
      '“Eu furtei uma leiteira, Ezequias.” — “Eu sei.” — “E você ainda quer que eu volte?”',
      'Desta vez o inventor demora um pouco. “Vou pôr a mesa perto do fogo. Quantos vêm com você?”',
      '[SE ESTEVAM MORREU] “Alguém chegou perto dele? Quero dizer... perto o bastante para que ele soubesse que vocês tinham vindo?”'
    ],
    sections: [
      {
        heading: 'Se Estevam voltar (Na manhã seguinte)',
        body: 'Deixe Estevam olhar para o bando antes de responder a Ezequias; pergunte a quem se afastou dele se quer fazer a viagem ao seu lado. Na manhã seguinte, Estevam pede companhia para buscar ajuda em Yuvalin contra a dependência de achbuld e quer escrever à dona da estalagem pedindo desculpas pelo furto. Deixe o grupo escolher como ajudá-lo.'
      },
      {
        heading: 'Se Estevam não voltar',
        body: '• Se continua vivo: confirme onde ficou e quem o viu por último; se a sentença foi suspensa, Ezequias pergunta quanto tempo ganharam e combinam a próxima sessão.\n• Se morreu: permita que um herói dê a notícia. Após a fala de Ezequias, ele pede que alguém conte uma lembrança da estalagem (use a que anotaram no início da história).'
      },
      {
        heading: 'Quem mais saiu?',
        body: 'Lia pede para ficar com a mãe (se Alena morreu, Severina procura parentes da menina). Zana quer localizar familiares de quem fugiu; Tessa só compartilha nomes com autorização de cada pessoa. Se Orbe ficou no alto, pergunte quem prometeu voltar.'
      },
      {
        heading: 'O pagamento',
        body: 'Se Estevam chegou vivo a um lugar seguro fora de Kannilar, Ezequias paga o saldo de T$ 2.400 em Yuvalin. Os T$ 600 iniciais ficam com o bando em qualquer desfecho. Se perderam o comunicador, façam a conversa na oficina quando voltarem.'
      }
    ],
    gmBox: 'O objetivo do contrato é o resgate. Reconheça exatamente o mesmo mérito se o bando cumpriu a missão pela conversa, disfarce ou magia sem combater!',
    recommendedNPCs: ['estevam', 'ezequias', 'nara', 'severina', 'tessa_zana_orbe', 'presos_familias'],
    options: [
      {
        id: 'epi_concluir',
        target: 'EPILOGO',
        label: 'Marcar Missão Cumprida: Estevam salvo & Saldo de T$ 2.400 pago em Yuvalin',
        badge: '🏆 Resgate Concluído',
        pageRef: 'p. 25',
        effects: {
          flags: { estevamLivre: true, conversaEzequiasFeita: true, saldoYuvalinPago: true },
          log: '🏆 Aventura concluída! Estevam salvo fora de Kannilar, conversa com Ezequias realizada e saldo de T$ 2.400 quitado em Yuvalin.'
        }
      },
      {
        id: 'epi_voltar_p1',
        target: 'P1_C1',
        label: 'Rever a Cena 1: O pedido de Ezequias',
        badge: 'Parte 1',
        pageRef: 'p. 07'
      }
    ]
  }
};

// =========================================================
// BANCO DE FICHAS T20 & GUIAS DE INTERPRETAÇÃO (pp. 26–28)
// =========================================================
export const ESTEVAM_NPC_DATABASE: Record<string, NPCStats> = {
  // --- AMEAÇAS & GUARDA DE KANNILAR (p. 27-28) ---
  ilse_marven: {
    id: 'ilse_marven',
    name: 'Ilse Marven',
    role: 'Capitão-Baluarte da Escolta (Chave do Carro/Fila)',
    category: 'antagonista',
    nd: 5,
    tipo: 'Humana, Purista (Capitão-Baluarte)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Oficial purista disciplinada que comanda a escolta do carro-jaula e a guarda do tablado na Praça da Chamada. Carrega a chave das portas do carro-jaula e da portinhola da fila. Para por 5 minutos se apresentarem uma guia médica válida (falsificação enfrenta Percepção +5).',
    atributos: { for: 16, des: 12, con: 16, int: 12, sab: 14, car: 16 },
    pericias: [
      { nome: 'Iniciativa', mod: 4 },
      { nome: 'Percepção', mod: 5 },
      { nome: 'Fortitude', mod: 15 },
      { nome: 'Reflexos', mod: 5 },
      { nome: 'Vontade', mod: 13 },
      { nome: 'Luta', mod: 17 }
    ],
    combatStats: {
      pv: 115,
      pm: 0,
      defesa: 33,
      iniciativa: 4,
      rd: 0,
      resistencias: ['Fort +15, Ref +5, Von +13', 'Ódio Puro: +5 Vontade sob purista ND superior; +2 dano vs humanoides não humanos'],
      ataques: [
        {
          nome: 'Espada Bastarda Purista (Corpo a corpo)',
          teste: 'Corpo a corpo +17',
          mod: 17,
          dano: '1d8+8',
          tipo: 'Corte',
          alcance: 'Corpo a corpo',
          critico: '19/x2',
          especial: '+2 de dano contra humanoides não humanos (Ódio Puro); +4 ataque/dano sob Comandar.'
        }
      ],
      habilidades: [
        {
          nome: 'Comandar',
          tipoAcao: 'Padrão',
          desc: 'Aliados em alcance médio recebem +4 em testes de ataque e rolagens de dano até o fim da rodada.'
        },
        {
          nome: 'Formação Invencível',
          tipoAcao: 'Passiva',
          desc: 'Aliados em alcance curto recebem +2 na Defesa.'
        },
        {
          nome: 'Ódio Puro',
          tipoAcao: 'Passiva',
          desc: 'Puristas ganham +5 em Vontade quando seguem ordens de purista de ND superior e +2 no dano contra humanoides não humanos (não afeta golens/construtos).'
        }
      ],
      equipamento: [
        'Armadura Completa Purista & Escudo',
        'Espada de Oficial',
        'Chave do Carro-Jaula e da Portinhola da Praça'
      ]
    },
    taticas: 'Usa Comandar logo no início para turbinar o Soldado Blindado da Escolta (+4 ataque/dano) e mantém Formação Invencível (+2 Def) próxima aos aliados. Na praça tenta recuperar a custódia de Estevam; na curva pode gastar o turno ordenando que o condutor prossiga mesmo com presos na borda. Se for retirada de ação na véspera ou na curva, NÃO reaparece depois!',
    roleplay: {
      personalidade: 'Fria, metódica e burocraticamente implacável.',
      motivacao: 'Cumprir o regulamento de custódia e a ordem da lista sem atrasos ou falhas.',
      citacao: '“Mantenham a formação. Nenhum condenado sai da fila antes da leitura.”',
      notasMestre: 'Referência oficial: A Lista da Tarde p. 27 (Básico p. 295 / Ameaças pp. 280–281). Se cair antes da praça, o condutor leva a chave.'
    }
  },

  blindado_escolta: {
    id: 'blindado_escolta',
    name: 'Soldado Blindado (Escolta)',
    role: 'Guarda do Carro-Jaula & Tablado',
    category: 'ameaca',
    nd: 5,
    tipo: 'Humano, Purista (Soldado Blindado)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Muralha de aço purista que acompanha Ilse Marven na véspera, no estribo do carro-jaula e diante da fila na praça. Possui RD 5/mágico, Empurrão e a temida reação Prontidão que imobiliza quem tentar cruzar seu alcance.',
    atributos: { for: 18, des: 12, con: 18, int: 10, sab: 14, car: 10 },
    pericias: [
      { nome: 'Iniciativa', mod: 5 },
      { nome: 'Percepção', mod: 7 },
      { nome: 'Fortitude', mod: 15 },
      { nome: 'Reflexos', mod: 6 },
      { nome: 'Vontade', mod: 14 },
      { nome: 'Luta', mod: 16 }
    ],
    combatStats: {
      pv: 135,
      pm: 0,
      defesa: 32,
      iniciativa: 5,
      rd: '5/mágico',
      resistencias: ['RD 5/mágico', 'Fort +15, Ref +6, Von +14', 'Ódio Puro (+5 Von sob Ilse; +2 dano vs não humanos)'],
      ataques: [
        {
          nome: 'Arma Pesada de Haste / Alabarda',
          teste: 'Corpo a corpo +16',
          mod: 16,
          dano: '2d8+12',
          tipo: 'Corte/Perfuração',
          alcance: 'Corpo a corpo',
          critico: '20/x3',
          especial: '+2 dano vs humanoides não humanos (Ódio Puro).'
        },
        {
          nome: 'Empurrão (Manobra)',
          teste: 'Manobra Empurrar +16',
          mod: 16,
          dano: '0',
          tipo: 'Manobra',
          alcance: 'Corpo a corpo',
          especial: 'Ação de movimento, sem acompanhar o alvo. A Defesa do soldado cai em 5 até o início de seu próximo turno.'
        }
      ],
      habilidades: [
        {
          nome: 'Prontidão',
          tipoAcao: 'Reação',
          desc: 'Quando um inimigo entra ou sai voluntariamente de seu alcance pessoal, faz um ataque extra (+16, 2d8+12, x3). Se acertar, também deixa o alvo IMÓVEL até o início do próximo turno do soldado!'
        },
        {
          nome: 'Empurrão',
          tipoAcao: 'Movimento',
          desc: 'Faz manobra de empurrar +16 sem acompanhar o alvo. A Defesa do soldado cai em 5 até o início do seu próximo turno.'
        },
        {
          nome: 'Duas Poções de Curar Ferimentos',
          tipoAcao: 'Padrão',
          desc: 'Recupera 2d8+2 PV por poção (2 cargas).'
        }
      ],
      equipamento: [
        'Armadura Blindada Purista (RD 5/mágico)',
        'Alabarda Pesada (2d8+12, x3)',
        '2x Poção de Curar Ferimentos (2d8+2)'
      ]
    },
    taticas: 'Fecha o caminho mais curto até Estevam (no estribo do carro ou diante da fila). Aproveita Formação Invencível de Ilse (Def 34) e usa Prontidão para travar heróis que tentem correr até os presos. Se retirado de ação na véspera/curva, não reaparece depois.',
    roleplay: {
      personalidade: 'Silencioso e inabalável sob o elmo fechado.',
      motivacao: 'Impedir qualquer invasor de quebrar o perímetro da escolta.',
      notasMestre: 'Não recupere os PV deste soldado entre a curva do carro-jaula e a Praça da Chamada (p. 28).'
    }
  },

  blindado_patio: {
    id: 'blindado_patio',
    name: 'Soldado Blindado (Chefe do Pátio)',
    role: 'Chefe da Guarda Interna das Grades Baixas',
    category: 'ameaca',
    nd: 5,
    tipo: 'Humano, Purista (Soldado Blindado)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Guarda o pátio interno das Grades Baixas e carrega o molho de chaves que abre C-7, C-6, Anexo e a algema da parede. Também acompanha Estevam até a enfermaria de Lídia e espera do lado de fora.',
    atributos: { for: 18, des: 12, con: 18, int: 10, sab: 14, car: 10 },
    pericias: [
      { nome: 'Iniciativa', mod: 5 },
      { nome: 'Percepção', mod: 7 },
      { nome: 'Fortitude', mod: 15 },
      { nome: 'Reflexos', mod: 6 },
      { nome: 'Vontade', mod: 14 },
      { nome: 'Luta', mod: 16 }
    ],
    combatStats: {
      pv: 135,
      pm: 0,
      defesa: 32,
      iniciativa: 5,
      rd: '5/mágico',
      resistencias: ['RD 5/mágico', 'Fort +15, Ref +6, Von +14', 'Ódio Puro (+2 dano vs não humanos)'],
      ataques: [
        {
          nome: 'Arma Pesada de Haste',
          teste: 'Corpo a corpo +16',
          mod: 16,
          dano: '2d8+12',
          tipo: 'Corte/Perfuração',
          alcance: 'Corpo a corpo',
          critico: '20/x3',
          especial: '+2 dano vs humanoides não humanos.'
        }
      ],
      habilidades: [
        {
          nome: 'Prontidão',
          tipoAcao: 'Reação',
          desc: 'Ataque extra quando inimigo entra ou sai voluntariamente do alcance pessoal; se acertar, deixa o alvo IMÓVEL até o início do próximo turno do soldado.'
        },
        {
          nome: 'Empurrão',
          tipoAcao: 'Movimento',
          desc: 'Manobra de empurrar +16 sem acompanhar; Defesa -5 até início do próximo turno.'
        },
        {
          nome: '2x Poções de Curar Ferimentos',
          tipoAcao: 'Padrão',
          desc: 'Cura 2d8+2 PV.'
        }
      ],
      equipamento: [
        'Molho de Chaves das Grades Baixas (C-7, C-6, Anexo, Algema)',
        'Armadura Blindada Purista',
        '2x Poção de Curar Ferimentos (2d8+2)'
      ]
    },
    taticas: 'Em combate no corredor (p. 16), tenta fechar o caminho de volta para impedir a fuga enquanto o auxiliar corre para chamar ajuda ao fim da 2ª rodada (+2 Alarme). Os dois blindados da prisão NÃO se juntam ao carro-jaula.',
    roleplay: {
      personalidade: 'Desconfiado e temeroso de perder o posto se voltar com um preso a menos.',
      motivacao: 'Manter a ordem no pátio e verificar qualquer autorização suspeita.',
      notasMestre: 'Percepção +7 contra furtividade no pátio ou contra ordem falsa de carrinho na saída da enfermaria.'
    }
  },

  blindado_c7: {
    id: 'blindado_c7',
    name: 'Soldado Blindado (Vigia da C-7)',
    role: 'Sentinela do Corredor das Celas',
    category: 'ameaca',
    nd: 5,
    tipo: 'Humano, Purista (Soldado Blindado)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Segundo Soldado Blindado das Grades Baixas, posicionado diretamente diante do corredor de 9 metros que dá acesso às celas C-6 e C-7.',
    atributos: { for: 18, des: 12, con: 18, int: 10, sab: 14, car: 10 },
    pericias: [
      { nome: 'Iniciativa', mod: 5 },
      { nome: 'Percepção', mod: 7 },
      { nome: 'Fortitude', mod: 15 },
      { nome: 'Reflexos', mod: 6 },
      { nome: 'Vontade', mod: 14 },
      { nome: 'Luta', mod: 16 }
    ],
    combatStats: {
      pv: 135,
      pm: 0,
      defesa: 32,
      iniciativa: 5,
      rd: '5/mágico',
      resistencias: ['RD 5/mágico', 'Fort +15, Ref +6, Von +14', 'Ódio Puro (+2 dano vs não humanos)'],
      ataques: [
        {
          nome: 'Arma Pesada de Haste',
          teste: 'Corpo a corpo +16',
          mod: 16,
          dano: '2d8+12',
          tipo: 'Corte/Perfuração',
          alcance: 'Corpo a corpo',
          critico: '20/x3'
        }
      ],
      habilidades: [
        {
          nome: 'Prontidão',
          tipoAcao: 'Reação',
          desc: 'Ataque extra + imobilização quando inimigo entra ou sai voluntariamente do alcance pessoal.'
        },
        {
          nome: 'Empurrão',
          tipoAcao: 'Movimento',
          desc: 'Empurrar +16 sem acompanhar; Defesa -5 até próximo turno.'
        },
        {
          nome: '2x Poções de Curar Ferimentos',
          tipoAcao: 'Padrão',
          desc: 'Cura 2d8+2 PV.'
        }
      ],
      equipamento: ['Armadura Blindada Purista', 'Alabarda Pesada', '2x Poção de Curar Ferimentos (2d8+2)']
    },
    taticas: 'Mantém posição firme diante da Cela C-7 (9 m do pátio). Use Prontidão antes de mover personagens que tentem passar correndo pelo corredor!',
    roleplay: {
      personalidade: 'Rígido e imóvel como uma estátua de ferro.',
      motivacao: 'Não permitir que ninguém chegue às grades da C-7.'
    }
  },

  arcano_1: {
    id: 'arcano_1',
    name: 'Arcano de Guerra Adepto #1 (Arcadas)',
    role: 'Mago Purista nas Arcadas da Praça',
    category: 'ameaca',
    nd: 4,
    tipo: 'Humano, Purista (Arcano de Guerra Adepto)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Arcano purista posicionado nas Arcadas da Praça da Chamada no Dia 2 (não está presente na véspera!). Controla área com Névoa ácida e Sopro das Uivantes, e escapa com Salto Dimensional.',
    atributos: { for: 10, des: 14, con: 12, int: 18, sab: 14, car: 12 },
    pericias: [
      { nome: 'Iniciativa', mod: 7 },
      { nome: 'Percepção', mod: 5 },
      { nome: 'Misticismo (2 dados, melhor)', mod: 14 },
      { nome: 'Fortitude', mod: 6 },
      { nome: 'Reflexos', mod: 11 },
      { nome: 'Vontade', mod: 16 }
    ],
    combatStats: {
      pv: 82,
      pm: 36,
      defesa: 22,
      iniciativa: 7,
      rd: 0,
      resistencias: ['Resistência a magia +2', 'Fort +6, Ref +11, Von +16', 'Misticismo rola 2 dados e fica com o melhor'],
      ataques: [
        {
          nome: 'Adaga / Bastão Arcano',
          teste: 'Corpo a corpo +13',
          mod: 13,
          dano: '1d4+2',
          tipo: 'Perfuração/Impacto',
          alcance: 'Corpo a corpo',
          critico: '19/x2'
        }
      ],
      magias: [
        {
          nome: 'Explosão de Chamas',
          custoPM: 3,
          cd: 20,
          escola: 'Evocação',
          alcance: 'Cone de 6m',
          duracao: 'Instantânea',
          desc: 'Cone de 6 m causando 4d6 de dano de fogo. Reflexos CD 20 reduz à metade.'
        },
        {
          nome: 'Toque Chocante',
          custoPM: 3,
          cd: 20,
          escola: 'Evocação',
          alcance: 'Adjacente',
          duracao: 'Instantânea',
          desc: 'Alvo adjacente sofre 4d8+4 de dano de eletricidade. Fortitude CD 20 reduz à metade.'
        },
        {
          nome: 'Sopro das Uivantes',
          custoPM: 6,
          cd: 20,
          escola: 'Evocação',
          alcance: 'Cone de 9m',
          duracao: 'Instantânea',
          desc: 'Cone de 9 m causando 8d6 de frio. Médios ou menores caem e são empurrados 6 m (colisão com objeto sólido causa +2d6 impacto). Fortitude CD 20 reduz à metade e evita queda e empurrão.'
        },
        {
          nome: 'Névoa (Ácida Aprimorada)',
          custoPM: 11,
          cd: 20,
          escola: 'Convocação',
          alcance: 'Curto (Cubo 6m)',
          duracao: 'Cena',
          desc: 'Cubo de 6 m em alcance curto pela cena. Camuflagem leve até 1,5 m e total a partir de 3 m. Dentro: deslocamento de 3 m, -2 em ataque e dano e 4d4 de dano de ácido no início de cada turno da criatura.'
        },
        {
          nome: 'Salto Dimensional (Reação)',
          custoPM: 5,
          escola: 'Convocação',
          alcance: 'Pessoal',
          duracao: 'Instantânea',
          desc: 'Reação (5 PM): +5 na Defesa e em Reflexos contra o efeito. Após a resolução, desloca-se a um espaço adjacente desocupado.'
        }
      ],
      habilidades: [
        {
          nome: 'Conjuração de Guerra (CD 20, Limite 11 PM)',
          tipoAcao: 'Passiva',
          desc: 'Misticismo rola dois dados e fica com o melhor. Resistência a magia +2. Registre os PM separadamente do Arcano #2.'
        }
      ]
    },
    taticas: 'Protege as Arcadas e a escada para a Galeria usando cobertura total das colunas. Usa Sopro das Uivantes para derrubar e afastar heróis que tentem correr com os presos, e Salto Dimensional (5 PM) como reação se ameaçado.',
    roleplay: {
      personalidade: 'Arrogante e treinado para guerra urbana purista.',
      notasMestre: 'Ameaças de Arton p. 274. Dispense os arcanos na praça se a invasão à cadeia já consumiu muitos recursos do grupo.'
    }
  },

  arcano_2: {
    id: 'arcano_2',
    name: 'Arcano de Guerra Adepto #2 (Tablado)',
    role: 'Mago Purista Junto ao Tablado',
    category: 'ameaca',
    nd: 4,
    tipo: 'Humano, Purista (Arcano de Guerra Adepto)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Segundo Arcano de Guerra Adepto posicionado junto ao tablado do escrivão no Dia 2. Possui reserva de 36 PM independente do Arcano #1.',
    atributos: { for: 10, des: 14, con: 12, int: 18, sab: 14, car: 12 },
    pericias: [
      { nome: 'Iniciativa', mod: 7 },
      { nome: 'Percepção', mod: 5 },
      { nome: 'Misticismo (2 dados, melhor)', mod: 14 },
      { nome: 'Fortitude', mod: 6 },
      { nome: 'Reflexos', mod: 11 },
      { nome: 'Vontade', mod: 16 }
    ],
    combatStats: {
      pv: 82,
      pm: 36,
      defesa: 22,
      iniciativa: 7,
      rd: 0,
      resistencias: ['Resistência a magia +2', 'Fort +6, Ref +11, Von +16'],
      ataques: [
        {
          nome: 'Adaga / Bastão Arcano',
          teste: 'Corpo a corpo +13',
          mod: 13,
          dano: '1d4+2',
          tipo: 'Perfuração/Impacto',
          alcance: 'Corpo a corpo',
          critico: '19/x2'
        }
      ],
      magias: [
        {
          nome: 'Explosão de Chamas',
          custoPM: 3,
          cd: 20,
          escola: 'Evocação',
          alcance: 'Cone de 6m',
          duracao: 'Instantânea',
          desc: 'Cone de 6 m causando 4d6 de fogo. Reflexos CD 20 reduz à metade.'
        },
        {
          nome: 'Toque Chocante',
          custoPM: 3,
          cd: 20,
          escola: 'Evocação',
          alcance: 'Adjacente',
          duracao: 'Instantânea',
          desc: 'Adjacente, 4d8+4 de eletricidade. Fortitude CD 20 reduz à metade.'
        },
        {
          nome: 'Sopro das Uivantes',
          custoPM: 6,
          cd: 20,
          escola: 'Evocação',
          alcance: 'Cone de 9m',
          duracao: 'Instantânea',
          desc: 'Cone de 9 m, 8d6 de frio. Médios/menores caem e são empurrados 6 m (+2d6 impacto se colidir). Fortitude CD 20 reduz à metade e evita queda/empurrão.'
        },
        {
          nome: 'Névoa (Ácida Aprimorada)',
          custoPM: 11,
          cd: 20,
          escola: 'Convocação',
          alcance: 'Curto (Cubo 6m)',
          duracao: 'Cena',
          desc: 'Cubo 6 m pela cena. Camuflagem leve 1,5 m / total 3 m+. Desl. 3 m, -2 ataque/dano, 4d4 ácido no início do turno.'
        },
        {
          nome: 'Salto Dimensional (Reação)',
          custoPM: 5,
          escola: 'Convocação',
          alcance: 'Pessoal',
          duracao: 'Instantânea',
          desc: 'Reação (5 PM): +5 Defesa e Reflexos contra o efeito e desloca-se a espaço adjacente.'
        }
      ],
      habilidades: [
        {
          nome: 'Conjuração de Guerra (CD 20, Limite 11 PM)',
          tipoAcao: 'Passiva',
          desc: 'PM monitorados separadamente do Arcano #1 (36 PM próprios).'
        }
      ]
    },
    taticas: 'Fica junto ao tablado impedindo que heróis interrompam o escrivão. Usa Névoa ou Explosão de Chamas para cortar rotas de aproximação pela fila.',
    roleplay: {
      personalidade: 'Calculista e fiel à cerimônia purista.',
      notasMestre: 'Dois arcanos juntos equivalem a ND 6; com a escolta completa formam ND 8.'
    }
  },

  sargento_mor: {
    id: 'sargento_mor',
    name: 'Sargento-Mor Purista',
    role: 'Comandante da Patrulha (Portão / Galeria / Ronda)',
    category: 'ameaca',
    nd: 3,
    tipo: 'Humano, Purista (Sargento-Mor)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Comanda a Patrulha de ND 5 (Sargento-Mor + 2 Soldados Puristas) no Portão do Platô, na Galeria ou nas rondas do toque de recolher. Dá ordens e tenta reter suspeitos antes de escalar para combate.',
    atributos: { for: 16, des: 12, con: 16, int: 10, sab: 12, car: 12 },
    pericias: [
      { nome: 'Iniciativa', mod: 4 },
      { nome: 'Percepção', mod: 3 },
      { nome: 'Fortitude', mod: 14 },
      { nome: 'Reflexos', mod: 9 },
      { nome: 'Vontade', mod: 5 },
      { nome: 'Luta', mod: 14 }
    ],
    combatStats: {
      pv: 105,
      pm: 0,
      defesa: 24,
      iniciativa: 4,
      rd: 0,
      resistencias: ['Fort +14, Ref +9, Von +5', 'Ódio Puro (+2 dano vs não humanos)'],
      ataques: [
        {
          nome: 'Espada / Arma Corpo a Corpo',
          teste: 'Corpo a corpo +14',
          mod: 14,
          dano: '1d12+15',
          tipo: 'Corte',
          alcance: 'Corpo a corpo',
          critico: '19/x2',
          especial: '+2 ataque e Defesa se adjacente a aliado com Lutar em Formação.'
        },
        {
          nome: 'Besta / Arma à Distância',
          teste: 'À distância +12',
          mod: 12,
          dano: '1d12+10',
          tipo: 'Perfuração',
          alcance: 'Médio',
          critico: '19/x2'
        }
      ],
      habilidades: [
        {
          nome: 'Varrer',
          tipoAcao: 'Livre (1x/rodada)',
          desc: 'Uma vez na rodada, ao reduzir um alvo a 0 PV ou menos em corpo a corpo, pode atacar outro alvo ao alcance como ação livre.'
        },
        {
          nome: 'Lutar em Formação',
          tipoAcao: 'Passiva',
          desc: 'Adjacente a outro aliado com o poder (Soldados Puristas), ganha +2 no ataque e na Defesa.'
        },
        {
          nome: 'Ódio Puro',
          tipoAcao: 'Passiva',
          desc: '+5 em Vontade seguindo purista de ND superior e +2 no dano contra humanoides não humanos.'
        }
      ]
    },
    taticas: 'Com 2 Soldados Puristas forma Patrulha ND 5. Só inicia combate se a abordagem escalar. Mantém formação cerrada com os soldados (+2 ataque/Def).',
    roleplay: {
      personalidade: 'Intimidador, racista e obsecado por placas e sobrenomes.',
      citacao: '“Perguntei de quem você é.”',
      notasMestre: 'Percepção +3 contra disfarces no portão e furtividade nas rondas após as 20h.'
    }
  },

  soldado_purista: {
    id: 'soldado_purista',
    name: 'Soldado Purista (Dupla = ND 3)',
    role: 'Tropa Regular da Guarda de Kannilar',
    category: 'ameaca',
    nd: 1,
    tipo: 'Humano, Purista (Soldado)',
    tamanho: 'Médio',
    deslocamento: '6m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Soldado de linha da Supremacia Purista. Uma dupla de soldados equivale a ND 3; junto ao Sargento-Mor formam a Patrulha de ND 5.',
    atributos: { for: 14, des: 12, con: 14, int: 10, sab: 10, car: 10 },
    pericias: [
      { nome: 'Iniciativa', mod: 4 },
      { nome: 'Percepção', mod: 1 },
      { nome: 'Fortitude', mod: 10 },
      { nome: 'Reflexos', mod: 4 },
      { nome: 'Vontade', mod: 1 }
    ],
    combatStats: {
      pv: 20,
      pm: 0,
      defesa: 20,
      iniciativa: 4,
      rd: 0,
      resistencias: ['Fort +10, Ref +4, Von +1 (+6 sob Sargento-Mor via Ódio Puro)'],
      ataques: [
        {
          nome: 'Espada Longa / Lança',
          teste: 'Corpo a corpo +9',
          mod: 9,
          dano: '1d10+9',
          tipo: 'Corte/Perfuração',
          alcance: 'Corpo a corpo',
          critico: '19/x2',
          especial: '+2 ataque/Def adjacente a aliado com Lutar em Formação; +2 dano vs não humanos.'
        },
        {
          nome: 'Besta Pesada',
          teste: 'À distância +7',
          mod: 7,
          dano: '1d12+4',
          tipo: 'Perfuração',
          alcance: 'Médio',
          critico: '19/x2'
        }
      ],
      habilidades: [
        {
          nome: 'Lutar em Formação',
          tipoAcao: 'Passiva',
          desc: 'Adjacente a outro aliado com o poder, ganha +2 no ataque e na Defesa.'
        },
        {
          nome: 'Ódio Puro',
          tipoAcao: 'Passiva',
          desc: '+5 em Vontade sob purista de ND superior (Sargento-Mor/Ilse) e +2 dano vs humanoides não humanos.'
        }
      ]
    },
    taticas: 'Luta ombro a ombro com o parceiro ou com o Sargento-Mor para ativar Lutar em Formação (+2 ataque e Defesa = Def 22, Ataque +11).',
    roleplay: {
      personalidade: 'Disciplinado e brutal contra não humanos.',
      notasMestre: 'Use 2 Soldados + 1 Sargento-Mor para Patrulha ND 5 no portão ou Galeria.'
    }
  },

  runa_kest: {
    id: 'runa_kest',
    name: 'Runa Kest',
    role: 'Caçador de Impuros • Perseguidora Opcional (Alarme 4)',
    category: 'antagonista',
    nd: 8,
    tipo: 'Humana, Purista (Caçador de Impuros)',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Perseguidora de elite opcional (Ameaças de Arton, pp. 275–276). Use-a SOZINHA em lugar da ronda na Parte 5 (p. 24) somente com Alarme 4 + descrição confirmada, se o grupo evitou a praça e ainda dispõe de recursos.',
    atributos: { for: 14, des: 22, con: 14, int: 14, sab: 18, car: 12 },
    pericias: [
      { nome: 'Iniciativa', mod: 18 },
      { nome: 'Percepção', mod: 14 },
      { nome: 'Fortitude', mod: 4 },
      { nome: 'Reflexos', mod: 17 },
      { nome: 'Vontade', mod: 9 }
    ],
    combatStats: {
      pv: 290,
      pm: 0,
      defesa: 34,
      iniciativa: 18,
      rd: 0,
      resistencias: ['Fort +4, Ref +17, Von +9', 'Iniciativa +18, Percepção +14'],
      ataques: [
        {
          nome: 'Golpe de Caçador de Impuros (Consulte Ameaças pp. 275–276)',
          teste: 'Ataque +24',
          mod: 24,
          dano: '2d8+16',
          tipo: 'Corte/Perfuração',
          alcance: 'Corpo a corpo / Curto',
          critico: '19/x3',
          especial: 'Consulte ficha integral em Ameaças de Arton pp. 275–276.'
        }
      ],
      habilidades: [
        {
          nome: 'Clímax Alternativo de Perseguição',
          tipoAcao: 'Regra de Aventura',
          desc: 'Use-a sozinha em lugar da ronda na p. 24 apenas se Alarme = 4, houver descrição confirmada e o grupo evitou o combate na praça. Uma testemunha avisa da chegada dela — permita recuo!'
        }
      ]
    },
    taticas: 'Rápida, letal e focada em alvos identificados pela descrição da guarda. Sempre dê aviso prévio por testemunha e mantenha rotas de recuo viáveis.',
    roleplay: {
      personalidade: 'Silenciosa, predatória e implacável.',
      notasMestre: 'Escolha UM clímax entre Praça cheia (ND 8), Runa Kest (ND 8) ou O Leopardo (ND 9). Nunca coloque o grupo contra os três!'
    }
  },

  o_leopardo: {
    id: 'o_leopardo',
    name: 'O Leopardo',
    role: 'Cavaleiro do Leopardo Sangrento • Clímax Alternativo',
    category: 'antagonista',
    nd: 9,
    tipo: 'Humano, Purista (Cavaleiro do Leopardo Sangrento)',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Chefe alternativo para a Praça da Chamada (T20 Básico, p. 295). Somente para um bando descansado e otimizado. Substitui TODA a oposição de combate na praça: descreva a escolta deixando o local antes de ele assumir.',
    atributos: { for: 20, des: 16, con: 18, int: 12, sab: 14, car: 18 },
    pericias: [
      { nome: 'Iniciativa', mod: 12 },
      { nome: 'Percepção', mod: 10 },
      { nome: 'Fortitude', mod: 18 },
      { nome: 'Reflexos', mod: 12 },
      { nome: 'Vontade', mod: 14 }
    ],
    combatStats: {
      pv: 270,
      pm: 58,
      defesa: 36,
      iniciativa: 12,
      rd: 0,
      resistencias: ['CD das habilidades 28', 'Consulte ficha integral em T20 Básico p. 295'],
      ataques: [
        {
          nome: 'Lâmina do Leopardo Sangrento (Básico p. 295)',
          teste: 'Corpo a corpo +26',
          mod: 26,
          dano: '2d8+18',
          tipo: 'Corte',
          alcance: 'Corpo a corpo',
          critico: '19/x3',
          especial: 'Consulte ficha integral no Livro Básico p. 295 (CD 28).'
        }
      ],
      habilidades: [
        {
          nome: 'Duelo de Clímax na Praça',
          tipoAcao: 'Regra de Aventura',
          desc: 'Substitui TODA a oposição de combate na praça (sem Ilse, sem Blindado, sem Arcanos). Descreva a escolta recuando antes que ele assuma.'
        }
      ]
    },
    taticas: 'Atua solo no centro da Praça da Chamada contra grupos altamente otimizados e descansados. Ficha completa no T20 Básico, p. 295.',
    roleplay: {
      personalidade: 'Brutal, teatral e sedento por demonstrar a força da Supremacia.',
      notasMestre: 'Apenas se o bando estiver descansado e muito otimizado; substitui totalmente a escolta e os arcanos.'
    }
  },

  // --- ALIADOS, CONTATOS & PRESOS (p. 26) ---
  estevam: {
    id: 'estevam',
    name: 'Estevam de Sá',
    role: 'Alvo do Resgate • Antigo Estalajadeiro (Cela C-7)',
    category: 'coadjuvante',
    nd: '0',
    tipo: 'Humano (Condenado • Posição 07)',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Antigo dono de uma franquia de estalagens e grande amigo de Ezequias Heldret. Após desenvolver dependência de achbuld, furtou uma leiteira de prata enquanto ajudava Nara numa entrega em Kannilar. Embora a peça tenha sido devolvida, foi declarado “irrecuperável” e condenado à morte às 15h do Dia 2.',
    atributos: { for: 10, des: 12, con: 10, int: 12, sab: 12, car: 14 },
    pericias: [
      { nome: 'Fortitude', mod: 1 },
      { nome: 'Reflexos', mod: 2 },
      { nome: 'Vontade', mod: 1 }
    ],
    combatStats: {
      pv: 5,
      pm: 0,
      defesa: 10,
      iniciativa: 2,
      rd: 0,
      habilidades: [
        {
          nome: 'Debilitado (5/10 PV)',
          tipoAcao: 'Estado',
          desc: 'Começa a aventura com 5 de 10 PV. Anda normalmente após solto da argola (algemas de viagem prendem só os pulsos).'
        },
        {
          nome: 'Movimento em Combate (p. 17)',
          tipoAcao: 'Movimento do Aliado',
          desc: '1x/rodada, um aliado adjacente pode gastar uma ação de movimento para guiá-lo consigo (usando o menor dos dois deslocamentos). Se ninguém o guiar e estiver livre, caminha até a cobertura mais próxima no fim da rodada.'
        }
      ]
    },
    taticas: 'Não luta — tenta se proteger em cobertura e acompanhar quem o guiar. Na cela ou fila, preocupa-se com Shaia (que bateu na parede durante a noite toda para lhe fazer companhia).',
    roleplay: {
      personalidade: 'Generoso, envergonhado pelo furto, mas ainda atento aos outros — conta os presentes e confere se todos têm onde sentar.',
      motivacao: 'Sair vivo, não abandonar quem lhe estendeu a mão, pedir desculpas à dona da leiteira e tratar a dependência de achbuld em Yuvalin.',
      citacao: '“Pelos deuses. Por um instante achei que vocês estavam chegando para passar a noite.”',
      notasMestre: 'Fale baixo no reencontro. Deixe-o aos poucos voltar a fazer perguntas sobre a vida dos heróis. Se receber o pão de Severina, divide-o na descida.'
    }
  },

  ezequias: {
    id: 'ezequias',
    name: 'Ezequias Heldret',
    role: 'Contratante • Presidente da Guilda dos Mineradores de Yuvalin',
    category: 'aliado',
    nd: '—',
    tipo: 'Lefou, Inventor (Yuvalin)',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Inventor brilhante da oficina Minérios Maravilhosos e presidente da Guilda dos Mineradores de Yuvalin. Paga do próprio bolso (T$ 600 + T$ 2.400) para resgatar seu amigo Estevam e permanece em Yuvalin mantendo contato pelo comunicador de cobre.',
    atributos: { for: 10, des: 12, con: 12, int: 20, sab: 14, car: 14 },
    pericias: [{ nome: 'Ofício (Engenhoqueiro)', mod: 16 }],
    combatStats: { pv: 40, pm: 20, defesa: 14, iniciativa: 1 },
    roleplay: {
      personalidade: 'Fala depressa sobre suas invenções e hesita com carinho quando o assunto é o amigo Estevam.',
      motivacao: 'Trazer Estevam de volta para a mesa perto do fogo em segurança.',
      citacao: '“Vou pôr a mesa perto do fogo. Quantos vêm com você?”',
      segredos: 'Prova de amizade: a cada visita deixava uma arruela de cobre como gorjeta — Estevam guardava todas num pires para ver quantas cabiam até o amigo perceber.',
      notasMestre: 'Só sabe o que viveu com Estevam, o que leu na carta de Nara e o que o grupo lhe conta pelo comunicador.'
    }
  },

  nara: {
    id: 'nara',
    name: 'Nara Vilar',
    role: 'Fornecedora de Frutas • Base no Pomar do Baixo Iörvaen',
    category: 'aliado',
    nd: '—',
    tipo: 'Humana, Comerciante Rural',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Antiga fornecedora de frutas das estalagens de Estevam. Acompanhou a prisão, escreveu a Ezequias, copiou o edital da praça e espera no barracão do pomar até o anoitecer do Dia 2 com água, mantas e uma carroça.',
    atributos: { for: 12, des: 12, con: 12, int: 12, sab: 14, car: 12 },
    pericias: [{ nome: 'Sobrevivência', mod: 8 }],
    combatStats: { pv: 18, pm: 0, defesa: 12, iniciativa: 1 },
    roleplay: {
      personalidade: 'Prática, leal e corajosa sem alarde.',
      motivacao: 'Garantir que Estevam e qualquer outro fugitivo tenham água, mantas e fuga ao pé do platô.',
      citacao: '“Se não me virem entre as árvores, procurem o barracão. Deixei água lá. Espero até o anoitecer de amanhã.”',
      notasMestre: 'Não conhece o interior da prisão, mas conhece Severina e Tessa. Pode esperar +1 dia se avisada por mensageiro da feira.'
    }
  },

  severina: {
    id: 'severina',
    name: 'Severina',
    role: 'Padeira da Feira das Balizas (Ponto B)',
    category: 'aliado',
    nd: '—',
    tipo: 'Humana, Padeira',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Dona da banca de pão na Feira das Balizas. Conhece todas as ruas do distrito, oferece abrigo atrás do forno (5 pessoas + sala de farinha), envia cestas de pão à enfermaria de Lídia e pode confirmar carregadores ou retirar bens no portão.',
    atributos: { for: 12, des: 10, con: 14, int: 12, sab: 16, car: 14 },
    pericias: [{ nome: 'Intuição', mod: 8 }, { nome: 'Diplomacia', mod: 7 }],
    combatStats: { pv: 20, pm: 0, defesa: 12, iniciativa: 0 },
    roleplay: {
      personalidade: 'Pragmática e protetora; conta moedas em voz alta sempre que há guardas passando perto.',
      motivacao: 'Ajudar quem lembra dos nomes das pessoas e proteger crianças como Lia.',
      citacao: '“Quantos vão ser na volta?”',
      notasMestre: 'Se a mesa travar precisando de uma pista, Severina sempre sabe quem (Tessa, Dário ou Lídia) pode confirmar cada informação.'
    }
  },

  dario: {
    id: 'dario',
    name: 'Dário Seixas',
    role: 'Escrivão do Pátio das Licenças (Ponto C)',
    category: 'coadjuvante',
    nd: '—',
    tipo: 'Humano, Escrivão',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Escrivão de punhos manchados de tinta azul no Pátio das Licenças (8h às 20h). Mantém o livro de custódia, emite o canhoto numerado para o exame médico e pode reduzir o Alarme em 1 (uma vez na aventura) diante de prova documental de erro.',
    atributos: { for: 10, des: 10, con: 10, int: 14, sab: 14, car: 10 },
    pericias: [
      { nome: 'Intuição', mod: 7 },
      { nome: 'Vontade', mod: 6 },
      { nome: 'Conhecimento', mod: 8 }
    ],
    combatStats: { pv: 15, pm: 0, defesa: 10, iniciativa: 0 },
    roleplay: {
      personalidade: 'Cansado, burocrático e meticuloso — quer um documento que justifique cada decisão para não se comprometer.',
      motivacao: 'Seguir o rito do livro sem abrir brechas para punição contra si.',
      citacao: '“Se for para corrigir um nome, soletre devagar. Depois que eu fechar o livro, vai como está.”',
      notasMestre: 'Atenção: o funcionário que lê os nomes na Praça da Chamada é OUTRA pessoa (Vontade +5, Intuição +5).'
    }
  },

  lidia: {
    id: 'lidia',
    name: 'Lídia Varn',
    role: 'Enfermeira das Grades Baixas (Ponto D)',
    category: 'aliado',
    nd: '—',
    tipo: 'Humana, Enfermeira',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Enfermeira da cadeia das Grades Baixas. Examinou Estevam na triagem, sabe que ele precisa de cuidados e acha a sentença cruel, mas teme represálias contra seus outros pacientes.',
    atributos: { for: 10, des: 12, con: 12, int: 14, sab: 18, car: 12 },
    pericias: [
      { nome: 'Cura', mod: 10 },
      { nome: 'Vontade', mod: 8 },
      { nome: 'Intuição', mod: 8 }
    ],
    combatStats: { pv: 24, pm: 0, defesa: 12, iniciativa: 1 },
    roleplay: {
      personalidade: 'Firme, humana e extremamente protetora com os pacientes sob sua guarda.',
      motivacao: 'Salvar Estevam sem expor os demais doentes da enfermaria à retaliação da guarda.',
      citacao: '“Tenho meia hora antes de devolver o paciente. A janela dá para a Galeria. Escolham depressa.”',
      notasMestre: 'Confia em quem aparece na hora combinada e ajuda os dois pacientes (leito + goblin).'
    }
  },

  tessa_zana_orbe: {
    id: 'tessa_zana_orbe',
    name: 'Tessa, Zana & Orbe',
    role: 'Trabalhadores da Galeria do Abastecimento (Ponto F)',
    category: 'aliado',
    nd: '—',
    tipo: 'Goblin (Tessa) • Orc (Zana) • Golem (Orbe)',
    tamanho: 'Pequeno / Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Trio que trabalha sob opressão na Galeria do Abastecimento. Tessa (goblin) conhece o elevador, viu a placa C-7 e a porta de serviço da prisão. Zana (orc) protege os colegas e divide seu pão. Orbe (golem — construto, imune ao dano bônus de Ódio Puro!) insiste em descer por último e segura portas se houver luta.',
    atributos: { for: 16, des: 14, con: 16, int: 12, sab: 14, car: 12 },
    pericias: [{ nome: 'Ofício (Elevador/Carga)', mod: 8 }, { nome: 'Furtividade (Tessa)', mod: 8 }],
    combatStats: { pv: 45, pm: 0, defesa: 16, iniciativa: 2 },
    roleplay: {
      personalidade: 'Solidários, organizados e atentos aos nomes uns dos outros.',
      motivacao: 'Escapar do trabalho forçado na mudança de turno das 20h e chegar ao barracão de Nara.',
      citacao: '“Chama ela de Zana. Você sabe o nome dela.”',
      notasMestre: 'Preparar a Galeria concede +1 sucesso inicial na Perseguição (p. 24), carrinho de roupa sob a janela da enfermaria e treinamento no elevador!'
    }
  },

  presos_familias: {
    id: 'presos_familias',
    name: 'Alena, Lia, Shaia & Breno',
    role: 'Condenados na Lista e Famílias',
    category: 'coadjuvante',
    nd: '—',
    tipo: 'Elfa (Alena & Lia) • Humana (Shaia) • Minotauro (Breno)',
    tamanho: 'Médio',
    deslocamento: '9m',
    aventura: 'A Lista da Tarde (Kannilar)',
    description: 'Na véspera (Dia 1, 15h): a elfa Alena procura a filha Lia nos bancos antes de morrer — Lia escreve “A-le-na” a giz no degrau. No Dia 2: Shaia (posição 05) e o minotauro Breno (posição 06) dividem a Cela C-6 ao lado de Estevam (C-7). Shaia fez companhia a Estevam batendo na parede e conhece a escada até a Galeria; Breno segura a portinhola aberta para os outros passarem.',
    atributos: { for: 16, des: 12, con: 14, int: 12, sab: 12, car: 12 },
    pericias: [{ nome: 'Atletismo (Breno)', mod: 8 }],
    combatStats: { pv: 24, pm: 0, defesa: 12, iniciativa: 1 },
    roleplay: {
      personalidade: 'Dignos mesmo sob sentença; ajudam uns aos outros na hora decisiva.',
      motivacao: 'Sobreviver, reencontrar suas famílias e não deixar o regime apagar seus nomes.',
      citacao: '“A-le-na.” (Lia, repetindo devagar para o guarda aprender a dizer o nome da mãe.)',
      notasMestre: 'Se Alena escapar na véspera, pessoas na praça reconhecem os heróis no Dia 2 e abrem caminho na multidão.'
    }
  }
};
