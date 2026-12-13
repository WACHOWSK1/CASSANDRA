import { NPCStats, CreatureCombatState, CreatureCombatLogEntry } from './adventure';

export type CampaignId = 'cassandra' | 'estevam' | 'forja';

export type KannilarLocationId = 'POMAR' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface EstevamFlags {
  abrigoDisponivel: boolean;
  cestasEnfermaria: boolean;
  galeriaPreparada: boolean;
  celaLocalizada: boolean;
  canhotoDario: boolean;
  salaPreparada: boolean;
  guiaRegistrada: boolean;
  estevamLivre: boolean;
  carroParado: boolean;
  portaoFechado: boolean;
  erroDescricaoCorrigido: boolean;
  conversaEzequiasFeita: boolean;
  reencontroEstevamFeito: boolean;
  saldoYuvalinPago: boolean;
  trabalhadoresEvacuados: boolean;
  alenaSalva: boolean;
  shaiaBrenoLivres: boolean;
}

export interface EstevamMilestones {
  edital13h: boolean;
  vespera15h: boolean;
  recolher20h: boolean;
  enfermaria8h: boolean;
  ordens12h: boolean;
  partida14h30: boolean;
  praca14h45: boolean;
  chamada15h: boolean;
}

export interface EstevamNotes {
  lembrancaEstalagem: string;
  porQueSeAfastaram: string;
  quemSaiuNaVespera: string;
  descricaoComunicada: string;
  exameInicio: string;
  exameFim: string;
  quemChegouAoPomar: string;
  quemFicouParaTras: string;
  ultimaConversaEzequias: string;
}

export interface EstevamOptionEffects {
  alarmLevel?: number;
  alarmDelta?: number;
  advanceMinutes?: number;
  setClockMinutes?: number; // minutos desde Dia 1 00:00 (ex: Dia 1 13h = 780; Dia 2 08h = 1920)
  location?: KannilarLocationId;
  flags?: Partial<EstevamFlags>;
  milestones?: Partial<EstevamMilestones>;
  log?: string;
}

export interface EstevamOption {
  id: string;
  target: string;
  label: string;
  badge?: string;
  pageRef?: string;
  effects?: EstevamOptionEffects;
}

export interface EstevamCheckRef {
  label: string;
  skill: string;
  cd: string;
  detail: string;
}

export interface EstevamSceneSection {
  heading: string;
  body: string;
  highlight?: boolean;
}

export interface EstevamNode {
  id: string;
  part: number; // 1..5, 6 = Epílogo
  partLabel: string;
  sceneHeader: string; // ex: "CENA 1 / YUVALIN • DIAS ANTES DA CHEGADA A KANNILAR"
  pageRef: string; // ex: "p. 07"
  title: string;
  location?: KannilarLocationId;
  summary: string;
  narrations?: string[]; // Caixas em itálico do PDF (leitura em voz alta)
  sections: EstevamSceneSection[];
  gmBox?: string; // Caixa verde-azulada do PDF
  checks?: EstevamCheckRef[];
  recommendedNPCs?: string[];
  widget?: 'carro_jaula' | 'setima_chamada' | 'perseguicao' | 'vespera_chamada' | 'exame_guia';
  options: EstevamOption[];
}

export interface EstevamAlarmRule {
  level: number;
  nome: string;
  resumo: string;
  efeitos: string[];
  rotaCarro: 'D-C-E' | 'D-F-E';
  tabuleta: 'A Fonte (Bebedouro • Pátio)' | 'A Roda Dentada (Galeria)';
}

export interface EstevamItemCheck {
  pericia: string;
  cd: string;
  efeito: string;
}

export interface EstevamItem {
  id: string;
  nome: string;
  subtitulo: string;
  categoria: 'documento' | 'equipamento' | 'chave' | 'recurso';
  icone: string;
  portadorOuLocal: string;
  flagKey?: keyof EstevamFlags;
  aparencia: string;
  funcaoNarrativa: string;
  mecanicaT20: string;
  testesEPericias?: EstevamItemCheck[];
  limitesECustos?: string;
  dicaMestre?: string;
}

export interface EstevamChaseState {
  successes: number;
  failures: number;
  usedSkills: string[];
  galeriaBonusApplied: boolean;
}

export interface EstevamCallStageState {
  stage: number; // 0 = não iniciada, 1 = Chamar, 2 = Conduzir, 3 = Conferir, 4 = Cumprir
  contested: boolean;
  guideShown: boolean;
  custodyLost: boolean;
}

export interface EstevamWagonState {
  positionMeters: number; // 0, 6, 12, 18, 24
  stopped: boolean;
  route: 'D-C-E' | 'D-F-E';
  delayMinutes: number;
}

export interface EstevamHistoryStep {
  nodeId: string;
  timestamp: string;
  clockLabel: string;
  choiceLabel: string;
}

export type { NPCStats, CreatureCombatState, CreatureCombatLogEntry };
