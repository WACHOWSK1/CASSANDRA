import { EstevamItem } from '@/types/estevam';

export const ESTEVAM_ITEMS: Record<string, EstevamItem> = {
  comunicador_cobre: {
    id: 'comunicador_cobre',
    nome: 'Comunicador de Cobre de Ezequias',
    subtitulo: 'Engenhoca de Transmissão de Voz • Yuvalin ↔ Kannilar',
    categoria: 'equipamento',
    icone: 'Radio',
    portadorOuLocal: 'Entregue por Ezequias na oficina Minérios Maravilhosos (Parte 1, Cena 1)',
    aparencia: 'Caixinha compacta de cobre polido com um botão lateral saliente e grade perfurada de onde sai a voz metálica do inventor.',
    funcaoNarrativa: 'Mantém contato emocional e informativo direto entre o bando em Kannilar e Ezequias Heldret em Yuvalin.',
    mecanicaT20: 'O par transmite voz entre Yuvalin e Kannilar. Apertar permite falar; soltar permite ouvir. Vibra ao receber chamada e só emite voz quando atendido. Uma frase curta no turno é ação livre, sem teste ou gasto de PM.',
    limitesECustos: 'Pessoas próximas podem ouvir. Se o grupo se dividir, só uma parte leva o aparelho. Não se conecta a outros aparelhos além do par de Ezequias, que não consegue ver a cidade nem localizar o dispositivo.',
    dicaMestre: 'Use o comunicador às 20h do Dia 1 (p. 14), no reencontro com Estevam (p. 17) e no Epílogo (p. 25).'
  },
  edital_praca: {
    id: 'edital_praca',
    nome: 'Edital de Cumprimento de Sentenças',
    subtitulo: 'Cópia para Afixação • Posições 04 a 08 (Handout p. 32)',
    categoria: 'documento',
    icone: 'Scroll',
    portadorOuLocal: 'Entregue por Nara Vilar no pomar (Dia 1, 13h)',
    aparencia: 'Folha copiada à mão por Nara nessa manhã listando os condenados de amanhã às 15h na Praça da Chamada: 04 Odran, 05 Shaia, 06 Breno, 07 Estevam de Sá, 08 Tomás. Rodapé manuscrito de Nara indicando o barracão.',
    funcaoNarrativa: 'Revela ao grupo a sentença de morte, o prazo de 26 horas e os nomes dos companheiros de prisão de Estevam.',
    mecanicaT20: 'Informa que pedidos de retificação são recebidos no Pátio das Licenças mediante identificação do requerente.',
    dicaMestre: 'Use o botão "Edital p/ Jogadores" no topo do painel para exibir o handout fiel da p. 32 à mesa!'
  },
  cestas_severina: {
    id: 'cestas_severina',
    nome: 'Cestas de Pão da Padaria de Severina & Recibo',
    subtitulo: 'Acesso Legítimo à Recepção das Grades Baixas',
    categoria: 'documento',
    icone: 'Package',
    portadorOuLocal: 'Feira das Balizas (Ponto B) — oferecido por Severina',
    flagKey: 'cestasEnfermaria',
    aparencia: 'Duas cestas de vime cobertas por panos limpos; cada tampa traz a marca da padaria de Severina e o nome da enfermeira Lídia Varn. Acompanha recibo timbrado.',
    funcaoNarrativa: 'Justifica entrada pacífica na recepção da Cadeia das Grades Baixas e permite comprovar confusão de carroça para Dário.',
    mecanicaT20: 'O recibo autoriza dois entregadores a entrar na recepção da cadeia durante o expediente. Também serve como prova documental para Dário reduzir o Alarme em 1 (1x na aventura, p. 13).',
    limitesECustos: 'O recibo comum não autoriza a retirada de presos nem de carrinhos cobertos (exigiria ordem falsa de manutenção).',
    dicaMestre: 'Severina confia imediatamente em quem ajudou com a farinha, protegeu Lia ou veio recomendado por Tessa.'
  },
  canhoto_dario: {
    id: 'canhoto_dario',
    nome: 'Canhoto Numerado do Pátio das Licenças',
    subtitulo: 'Metade Oficial do Pedido de Avaliação Médica',
    categoria: 'documento',
    icone: 'FileSignature',
    portadorOuLocal: 'Pátio das Licenças (Ponto C) — emitido por Dário Seixas',
    flagKey: 'canhotoDario',
    aparencia: 'Tira de papel grosso serrilhada com numeração em tinta azul, registrando nome (Estevam de Sá), cela (C-7) e motivo da consulta. A outra metade permanece no livro de Dário.',
    funcaoNarrativa: 'Acelera drasticamente a tramitação da guia médica de Lídia Varn na manhã do Dia 2.',
    mecanicaT20: 'Reduz o tempo de registro da guia médica de 60 minutos para apenas 30 minutos (p. 15).',
    testesEPericias: [
      { pericia: 'Diplomacia', cd: 'vs Vontade +6', efeito: 'Convence Dário a emitir sem confirmação prévia de Lídia caso já haja descrição dos requerentes.' }
    ],
    limitesECustos: 'Dário não tem autoridade para soltar o preso — apenas registra o pedido de avaliação.',
    dicaMestre: 'Se o grupo não tiver o canhoto, o auxiliar de Lídia ainda pode abrir o pedido, mas leva 60 minutos no total.'
  },
  guia_medica_lidia: {
    id: 'guia_medica_lidia',
    nome: 'Guia Médica Registrada de Lídia Varn',
    subtitulo: 'Requisição Oficial de Exame Fora da Cela',
    categoria: 'documento',
    icone: 'FileCheck',
    portadorOuLocal: 'Enfermaria das Grades Baixas (Ponto D) — Dia 2, 8h às 14h30',
    flagKey: 'guiaRegistrada',
    aparencia: 'Formulário assinado por Lídia Varn e conferido com o número de registro do Pátio das Licenças.',
    funcaoNarrativa: 'Permite retirar Estevam da cela C-7 para a enfermaria durante 30 minutos (sem que a escolta possa embarcá-lo) ou interromper o traslado/execução.',
    mecanicaT20: 'Na cadeia (antes das 14h30): tira Estevam da C-7 por 30 min para a enfermaria. Na curva do carro (p. 20): faz Capitã Ilse parar por 5 minutos para conferir. Na praça (p. 22): interrompe a chamada por 5 minutos enquanto Dário confere o livro.',
    testesEPericias: [
      { pericia: 'Cura', cd: 'CD 20', efeito: 'Acelera o preparo da enfermaria de 30 min para 15 min.' },
      { pericia: 'Enganação (se falsa)', cd: 'vs Percepção +5 (Ilse) / +7 (Chefe)', efeito: 'Falsificação complexa ou com assinatura/carimbo impõe -10.' }
    ],
    limitesECustos: 'Se já foi conferida na rua, o escrivão na praça exige um fato novo para suspender novamente.',
    dicaMestre: 'Mesmo se chegar tarde para a cadeia, incentive o grupo a levar a guia até a curva ou à praça!'
  },
  aventais_cestos_tessa: {
    id: 'aventais_cestos_tessa',
    nome: 'Aventais e Cestos de Carregador',
    subtitulo: 'Disfarce de Circulação na Galeria e Ruas',
    categoria: 'equipamento',
    icone: 'Shield',
    portadorOuLocal: 'Galeria do Abastecimento (Ponto F) — distribuídos por Tessa',
    aparencia: 'Aventais grossos de lona manchados de poeira de carga e cestos vazios de transporte usados pelos estivadores do distrito.',
    funcaoNarrativa: 'Permite ao bando misturar-se à rotina de serviço da Galeria e circular pelas ruas sem despertar atenção imediata.',
    mecanicaT20: 'Permite circular entre os carregadores sem testes repetidos. Só volte a testar se alguém os examinar de perto ou receber uma descrição deles (Alarme 1+).',
    dicaMestre: 'Ótimo recurso para personagens que não querem enfrentar a fila do Portão do Platô.'
  },
  molho_chaves_cadeia: {
    id: 'molho_chaves_cadeia',
    nome: 'Molho de Chaves das Grades Baixas',
    subtitulo: 'Chaves de C-7, C-6, Anexo e Algema da Parede',
    categoria: 'chave',
    icone: 'Key',
    portadorOuLocal: 'Com o Soldado Blindado chefe do pátio (Ponto D)',
    aparencia: 'Argola pesada de ferro frio com quatro chaves numeradas de aço purista.',
    funcaoNarrativa: 'Destranca todas as celas do corredor e a argola que prende Estevam à parede da C-7.',
    mecanicaT20: 'Cada uso exige uma ação padrão estando adjacente. Sem a chave: cada grade exige Ladinagem CD 25 (ação completa); algemas exigem Acrobacia CD 30 ou Força CD 25 (ação completa).',
    dicaMestre: 'A chave do carro-jaula e da portinhola da praça é OUTRA chave, carregada pela Capitã Ilse Marven (ou pelo condutor se Ilse já caiu).'
  },
  chave_carro_ilse: {
    id: 'chave_carro_ilse',
    nome: 'Chave do Carro-Jaula & Portinhola da Praça',
    subtitulo: 'Chave da Escolta de Traslado',
    categoria: 'chave',
    icone: 'Key',
    portadorOuLocal: 'Com Capitã Ilse Marven (ou condutor, se Ilse saiu de ação)',
    aparencia: 'Chave de latão escuro presa ao cinturão de comando da capitã da escolta.',
    funcaoNarrativa: 'Abre ambas as portas laterais do carro-jaula e a portinhola que separa a fila dos condenados do público na praça.',
    mecanicaT20: 'Usá-la custa uma ação padrão adjacente. Sem chave: porta do carro-jaula exige Ladinagem CD 25 (ação completa); portinhola da fila exige Ladinagem CD 20 (ação completa).',
    dicaMestre: 'Se o grupo tomou a chave na curva, ela continua em mãos na praça!'
  },
  pao_estevam: {
    id: 'pao_estevam',
    nome: 'Pão Extra de Severina',
    subtitulo: 'Velha Encomenda das Estalagens de Estevam',
    categoria: 'recurso',
    icone: 'Coffee',
    portadorOuLocal: 'Embrulhado por Severina na Feira das Balizas (Parte 2, Cena 1)',
    aparencia: 'Um pão quente embrulhado em pano limpo — “um para cada hóspede, mais dois para quem chegasse de madrugada”.',
    funcaoNarrativa: 'Toque humano e afetivo que reconecta Estevam à pessoa que ele era antes da dependência de achbuld.',
    mecanicaT20: 'Na Parte 5 (A última descida), se Estevam recebeu o pão de Severina, ele o divide entre todos antes de guardar a própria fatia.',
    dicaMestre: 'Não exige rolagem; recompense o cuidado dos jogadores com um momento memorável na cena de reencontro e descida.'
  },
  giz_lia: {
    id: 'giz_lia',
    nome: 'Pedaço de Giz de Lia',
    subtitulo: 'A Palavra “Alena” no Degrau da Praça',
    categoria: 'recurso',
    icone: 'Sparkles',
    portadorOuLocal: 'Praça da Chamada / Feira das Balizas (com Lia)',
    aparencia: 'Um pequeno bastão de giz branco gasto na ponta, guardado com cuidado por uma criança élfica.',
    funcaoNarrativa: 'Símbolo da dignidade e memória contra o apagamento purista. Se Alena morreu, Lia pede que o guardem num lugar seco.',
    mecanicaT20: 'Se Alena escapou na véspera, pessoas na praça no Dia 2 podem reconhecer os heróis e abrir espaço na multidão (terreno difícil).',
    dicaMestre: 'Se a mesa preferir evitar a descrição da execução da véspera, comece direto no degrau com “Alena” escrita a giz.'
  },
  contrato_yuvalin: {
    id: 'contrato_yuvalin',
    nome: 'Pagamento de Ezequias Heldret',
    subtitulo: 'T$ 600 Adiantamento + T$ 2.400 Saldo em Yuvalin',
    categoria: 'recurso',
    icone: 'Award',
    portadorOuLocal: 'Oficina Minérios Maravilhosos, Distrito da Bigorna (Yuvalin)',
    flagKey: 'saldoYuvalinPago',
    aparencia: 'Bolsa com T$ 600 paga do próprio bolso antes da viagem; o restante reservado em Yuvalin.',
    funcaoNarrativa: 'Ezequias não usa fundos da guilda — paga do próprio bolso por amizade verdadeira a Estevam.',
    mecanicaT20: 'T$ 600 iniciais ficam com o bando em qualquer desfecho. Os T$ 2.400 restantes são pagos assim que Estevam chega vivo e seguro fora de Kannilar (mesmo se vencerem sem combater!).',
    dicaMestre: 'Reconheça o mesmo mérito se o grupo resgatar Estevam pela conversa, disfarce ou magia sem lutar.'
  }
};
