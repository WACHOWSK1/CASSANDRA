'use client';

import React, { useMemo } from 'react';
import { useCampaignStore } from '@/store/useCampaignStore';
import { useAdventureStore } from '@/store/useAdventureStore';
import { useEstevamStore } from '@/store/useEstevamStore';
import { ADVENTURE_NODES, NPC_DATABASE } from '@/data/adventureData';
import { SESSION_ITEMS } from '@/data/itemsData';
import { ESTEVAM_NODES, ESTEVAM_NPC_DATABASE } from '@/data/estevamData';
import { formatKannilarClock } from '@/data/estevamRulesData';
import {
  Sparkles,
  Scroll,
  Swords,
  Clock,
  AlertTriangle,
  ArrowRight,
  Shield,
  Flame,
  MapPin,
  Users,
  Music,
  Dices,
  RotateCcw,
  Crown,
  BookMarked,
  BookOpen
} from 'lucide-react';

export const CampaignSelectMenu: React.FC = () => {
  const { selectCampaign } = useCampaignStore();

  // Progresso salvo de Cassandra
  const cassandraNodeId = useAdventureStore((s) => s.currentNodeId);
  const cassandraAct = useAdventureStore((s) => s.act);
  const cassandraAlert = useAdventureStore((s) => s.alertLevel);
  const cassandraHistoryLen = useAdventureStore((s) => (Array.isArray(s.history) ? s.history.length : 1));
  const cassandraCustomCount = useAdventureStore((s) => (s.customNPCs ? Object.keys(s.customNPCs).length : 0));
  const resetCassandra = useAdventureStore((s) => s.resetSession);
  const cassandraNode = ADVENTURE_NODES[cassandraNodeId] || ADVENTURE_NODES.S;

  // Progresso salvo de Estevam (A Lista da Tarde)
  const estevamNodeId = useEstevamStore((s) => s.currentNodeId);
  const estevamClock = useEstevamStore((s) => s.clockMinutes);
  const estevamAlarm = useEstevamStore((s) => s.alarmLevel);
  const estevamHistoryLen = useEstevamStore((s) => (Array.isArray(s.history) ? s.history.length : 1));
  const estevamLivre = useEstevamStore((s) => Boolean(s.flags?.estevamLivre));
  const estevamCustomCount = useEstevamStore((s) => (s.customNPCs ? Object.keys(s.customNPCs).length : 0));
  const resetEstevam = useEstevamStore((s) => s.resetSession);
  const estevamNode = ESTEVAM_NODES[estevamNodeId] || ESTEVAM_NODES.P1_C1;
  const estevamClockFmt = formatKannilarClock(estevamClock);

  const cassandraNpcCount = Object.keys(NPC_DATABASE).length + cassandraCustomCount;
  const cassandraItemCount = Object.keys(SESSION_ITEMS).length;
  const estevamNpcCount = Object.keys(ESTEVAM_NPC_DATABASE).length + estevamCustomCount;

  const cassandraHasProgress = cassandraHistoryLen > 1 || cassandraNodeId !== 'S';
  const estevamHasProgress = estevamHistoryLen > 1 || estevamNodeId !== 'P1_C1';

  // Progresso salvo da Forja de Ameaças (Criador de Criaturas)
  const forjaStats = useMemo(() => {
    try {
      const gRaw = typeof window !== 'undefined' ? window.localStorage.getItem('forja_t20_grimoire_v1') : null;
      const eRaw = typeof window !== 'undefined' ? window.localStorage.getItem('forja_t20_encounter_v1') : null;
      const gParsed = gRaw ? JSON.parse(gRaw) : [];
      const eParsed = eRaw ? JSON.parse(eRaw) : [];
      const grimoireCount = Array.isArray(gParsed) ? gParsed.length : 0;
      const encounterList = Array.isArray(eParsed) ? (eParsed as { quantity?: number }[]) : [];
      const encounterCount = encounterList.reduce((acc, item) => acc + (item?.quantity || 1), 0);
      return { grimoireCount, encounterCount };
    } catch {
      return { grimoireCount: 0, encounterCount: 0 };
    }
  }, []);

  return (
    <div className="min-h-screen h-screen w-screen overflow-y-auto bg-[#0a0b10] text-[#f0f2f5] relative flex flex-col justify-between">
      {/* Fundos Atmosféricos */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#9d4edd]/15 blur-[130px]" />
        <div className="absolute -bottom-32 -right-32 w-[560px] h-[560px] rounded-full bg-[#b91c1c]/18 blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full bg-[#e0a96d]/5 blur-[120px]" />
      </div>

      {/* Cabeçalho do Menu Inicial */}
      <header className="relative z-10 pt-8 pb-4 px-6 text-center max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141724]/90 border border-[#ffd166]/35 text-[#ffd166] text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(255,209,102,0.15)] mb-4">
          <Crown className="w-3.5 h-3.5 text-[#ffd166]" />
          <span>Painel Tático do Mestre • Tormenta20 Jogo do Ano</span>
        </div>

        <h1 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#ffd166] via-[#f7e1c8] to-[#c77dff] drop-shadow mb-2">
          PAINEL DO MESTRE
        </h1>
        <p className="text-sm sm:text-base text-[#9aa0b4] max-w-2xl mx-auto leading-relaxed">
          Escolha a aventura que será conduzida na mesa ou abra a Forja de Ameaças para criar criaturas,
          fichas e encontros de Tormenta20. Tudo salvo independentemente no mesmo endereço.
        </p>
      </header>

      {/* Grade de Seleção de Aventuras & Ferramentas */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-7xl w-full">
          {/* ===================================================== */}
          {/* CARD 1: CASSANDRA                                     */}
          {/* ===================================================== */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#16192b]/95 via-[#121524]/95 to-[#0e101c]/95 border border-[#9d4edd]/40 hover:border-[#c77dff] shadow-[0_15px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(157,78,221,0.15)] hover:shadow-[0_20px_60px_rgba(157,78,221,0.3)] transition-all duration-300 overflow-hidden flex flex-col">
            {/* Faixa Superior */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#e0a96d] via-[#9d4edd] to-[#e63946]" />

            {/* Banner Temático */}
            <div className="relative px-6 pt-6 pb-4 border-b border-white/5 bg-gradient-to-br from-[#9d4edd]/20 via-transparent to-[#264653]/20">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#9d4edd] to-[#5a189a] flex items-center justify-center border border-[#c77dff]/60 shadow-[0_0_20px_rgba(157,78,221,0.5)] flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-[#ffd166]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#c77dff] font-bold block">
                      Campanha 01 • Dark Fantasy / Inquisição
                    </span>
                    <h2 className="font-serif font-black text-2xl text-[#ffd166] tracking-wide">
                      CASSANDRA
                    </h2>
                    <p className="text-xs text-gray-300 font-medium">
                      O Resgate e a Ascensão Profana
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-[#9d4edd]/25 text-[#e0aaff] border border-[#c77dff]/40 whitespace-nowrap">
                  3 Atos
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                Parta de Yuvalin rumo a Greywick e às masmorras inquisitoriais de Milothiann para resgatar
                Cassandra Crane, sabotar os Pilonos Arcanos de Severian e enfrentar a conspiração que ameaça
                despertar a Ascensão Profana.
              </p>
            </div>

            {/* Corpo e Destaques */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              {/* Tags / Módulos */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#c77dff] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Pilonos & Antimagia</strong>
                    <span className="text-[10px] text-gray-400">Lanternas Nulas & 4 Pilonos</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Swords className="w-4 h-4 text-[#ff758f] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Arenas de Chefes</strong>
                    <span className="text-[10px] text-gray-400">Varek, Severian e Ferren</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#48cae4] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">{cassandraNpcCount} Fichas T20</strong>
                    <span className="text-[10px] text-gray-400">
                      Cassandra + Aslavi{cassandraCustomCount > 0 ? ` + ${cassandraCustomCount} Forja` : ''}
                    </span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#ffd166] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Expedição & Itens</strong>
                    <span className="text-[10px] text-gray-400">Eventos de estrada & {cassandraItemCount} itens</span>
                  </div>
                </div>
              </div>

              {/* Estado Salvo da Sessão */}
              <div className="bg-[#0a0b10]/85 border border-[#9d4edd]/25 rounded-2xl p-3.5 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#c77dff] font-bold">
                    {cassandraHasProgress ? '● Sessão em Andamento' : '○ Pronta para Iniciar'}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
                    Ato {cassandraAct} • Alerta {cassandraAlert}/6
                  </span>
                </div>
                <div className="text-gray-200 font-semibold truncate">
                  Cena atual: <span className="text-[#ffd166]">{cassandraNode.title}</span>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => selectCampaign('cassandra')}
                  className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#9d4edd] via-[#7b2cbf] to-[#5a189a] hover:from-[#c77dff] hover:to-[#7b2cbf] text-white font-serif font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(157,78,221,0.45)] border border-[#ffd166]/40 transition-all cursor-pointer group-hover:scale-[1.01]"
                >
                  <span>{cassandraHasProgress ? 'Continuar Cassandra' : 'Jogar Cassandra'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {cassandraHasProgress && (
                  <button
                    onClick={() => {
                      if (confirm('Reiniciar o progresso salvo da campanha CASSANDRA do zero?')) {
                        resetCassandra();
                      }
                    }}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-[#e63946]/30 text-gray-400 hover:text-white border border-white/10 hover:border-[#e63946]/50 transition-all"
                    title="Reiniciar progresso de Cassandra"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ===================================================== */}
          {/* CARD 2: A LISTA DA TARDE (ESTEVAM)                    */}
          {/* ===================================================== */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#1f1318]/95 via-[#171117]/95 to-[#100d12]/95 border border-[#e63946]/45 hover:border-[#ffd166] shadow-[0_15px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(185,28,28,0.2)] hover:shadow-[0_20px_60px_rgba(230,57,70,0.35)] transition-all duration-300 overflow-hidden flex flex-col">
            {/* Faixa Superior Purista / Dourada */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#8b1e24] via-[#e63946] to-[#ffd166]" />

            {/* Banner Temático */}
            <div className="relative px-6 pt-6 pb-4 border-b border-white/5 bg-gradient-to-br from-[#8b1e24]/25 via-transparent to-[#e0a96d]/10">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#9d0208] to-[#5a1015] flex items-center justify-center border border-[#ffd166]/60 shadow-[0_0_20px_rgba(230,57,70,0.5)] flex-shrink-0">
                    <Scroll className="w-6 h-6 text-[#ffd166]" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#ff8fa3] font-bold block">
                      Campanha 02 • Supremacia Purista • 7º Nível
                    </span>
                    <h2 className="font-serif font-black text-2xl text-[#ffd166] tracking-wide">
                      A LISTA DA TARDE
                    </h2>
                    <p className="text-xs text-amber-100/90 font-medium">
                      O Resgate de Estevam de Sá em Kannilar
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-[#e63946]/25 text-[#ffd166] border border-[#e63946]/50 whitespace-nowrap">
                  5 Partes + Epílogo
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                Contratados em Yuvalin por Ezequias Heldret, os heróis têm apenas 26 horas sob os muros de
                Kannilar para resgatar Estevam de Sá antes da Sétima Chamada às 15h — seja pela enfermaria,
                pelas celas das Grades Baixas, na curva do carro-jaula ou na Praça da Chamada.
              </p>
            </div>

            {/* Corpo e Destaques */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              {/* Tags / Módulos */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#ffd166] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Relógio de 26 Horas</strong>
                    <span className="text-[10px] text-gray-400">Dia 1 (13h) → Dia 2 (15h)</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#ff758f] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Alarme 0–4 & Rotas</strong>
                    <span className="text-[10px] text-gray-400">A Fonte (C) vs Roda (F)</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">3 Mapas Táticos SVG</strong>
                    <span className="text-[10px] text-gray-400">Distrito A–F, Prisão e Praça</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Scroll className="w-4 h-4 text-amber-300 flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Edital & Folha p. 31</strong>
                    <span className="text-[10px] text-gray-400">
                      Handout + {estevamNpcCount} Fichas{estevamCustomCount > 0 ? ` (${estevamCustomCount} Forja)` : ' T20'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Estado Salvo da Sessão */}
              <div className="bg-[#0a0b10]/85 border border-[#e63946]/30 rounded-2xl p-3.5 text-xs space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#ff8fa3] font-bold">
                    {estevamLivre
                      ? '★ Estevam Libertado'
                      : estevamHasProgress
                      ? '● Sessão em Andamento'
                      : '○ Pronta para Iniciar'}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-amber-200 border border-white/10">
                    Dia {estevamClockFmt.day} • {estevamClockFmt.time} • Alarme {estevamAlarm}/4
                  </span>
                </div>
                <div className="text-gray-200 font-semibold truncate">
                  Cena atual: <span className="text-[#ffd166]">{estevamNode.title}</span>{' '}
                  <span className="text-[10px] font-mono text-gray-500">({estevamNode.pageRef})</span>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => selectCampaign('estevam')}
                  className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#b91c1c] via-[#9d0208] to-[#7f1d1d] hover:from-[#e63946] hover:to-[#9d0208] text-white font-serif font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(230,57,70,0.45)] border border-[#ffd166]/50 transition-all cursor-pointer group-hover:scale-[1.01]"
                >
                  <span>{estevamHasProgress ? 'Continuar A Lista da Tarde' : 'Jogar A Lista da Tarde'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {estevamHasProgress && (
                  <button
                    onClick={() => {
                      if (confirm('Reiniciar o progresso salvo da campanha A LISTA DA TARDE (Estevam) do zero?')) {
                        resetEstevam();
                      }
                    }}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-[#e63946]/30 text-gray-400 hover:text-white border border-white/10 hover:border-[#e63946]/50 transition-all"
                    title="Reiniciar progresso de A Lista da Tarde"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ===================================================== */}
          {/* CARD 3: FORJA DE AMEAÇAS (CRIADOR DE CRIATURAS T20)   */}
          {/* ===================================================== */}
          <div className="group relative rounded-3xl bg-gradient-to-b from-[#1e1714]/95 via-[#181311]/95 to-[#110e0d]/95 border border-[#e0a96d]/40 hover:border-[#ffd166] shadow-[0_15px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(155,28,46,0.18)] hover:shadow-[0_20px_60px_rgba(224,169,109,0.28)] transition-all duration-300 overflow-hidden flex flex-col">
            {/* Faixa Superior */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#9B1C2E] via-[#e0a96d] to-[#FAF8F5]" />

            {/* Banner Temático */}
            <div className="relative px-6 pt-6 pb-4 border-b border-white/5 bg-gradient-to-br from-[#9B1C2E]/25 via-transparent to-[#e0a96d]/10">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#9B1C2E] flex items-center justify-center border border-[#ffd166]/60 shadow-[0_0_20px_rgba(155,28,46,0.5)] flex-shrink-0">
                    <Flame className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#e0a96d] font-bold block">
                      Ferramenta T20 • Bestiário & Encontros
                    </span>
                    <h2 className="font-serif font-black text-2xl text-[#ffd166] tracking-wide">
                      FORJA DE AMEAÇAS
                    </h2>
                    <p className="text-xs text-amber-100/90 font-medium">
                      Criador de Criaturas Tormenta20
                    </p>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase bg-[#9B1C2E]/30 text-[#ffd166] border border-[#e0a96d]/45 whitespace-nowrap">
                  Criador T20
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                Gere e personalize fichas oficiais de ameaças de Tormenta20 por ND, tipo, bioma e função,
                escale ND automaticamente, gerencie seu Grimório, calcule encontros e consulte o bestiário
                e magias com rolador integrado.
              </p>
            </div>

            {/* Corpo e Destaques */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#ff758f] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Gerador & Editor</strong>
                    <span className="text-[10px] text-gray-400">Escala ND, arsenal e habilidades</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <BookMarked className="w-4 h-4 text-[#ffd166] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Grimório Próprio</strong>
                    <span className="text-[10px] text-gray-400">Salve, importe e imprima A4</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <Swords className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Encontros & ND</strong>
                    <span className="text-[10px] text-gray-400">Calculadora de grupo e combate</span>
                  </div>
                </div>
                <div className="bg-[#0a0b10]/70 border border-white/5 rounded-xl p-2.5 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#48cae4] flex-shrink-0" />
                  <div>
                    <strong className="block text-white text-[11px]">Referência T20</strong>
                    <span className="text-[10px] text-gray-400">Bestiário, magias e condições</span>
                  </div>
                </div>
              </div>

              {/* Estado Salvo do Grimório / Encontros */}
              <div className="bg-[#0a0b10]/85 border border-[#e0a96d]/30 rounded-2xl p-3.5 text-xs space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#e0a96d] font-bold">
                    {forjaStats.grimoireCount > 0 ? '● Grimório com Fichas Salvas' : '○ Pronta para Forjar'}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-amber-200 border border-white/10">
                    {forjaStats.grimoireCount} no Grimório • {forjaStats.encounterCount} no Encontro
                  </span>
                </div>
                <div className="text-gray-200 font-semibold truncate">
                  Interface original preservada <span className="text-[#ffd166]">• Claro / Escuro & A4</span>
                </div>
              </div>

              {/* Botão de Ação */}
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => selectCampaign('forja')}
                  className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#9B1C2E] via-[#7F1625] to-[#5e101c] hover:from-[#b91c1c] hover:to-[#7F1625] text-white font-serif font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(155,28,46,0.45)] border border-[#ffd166]/50 transition-all cursor-pointer group-hover:scale-[1.01]"
                >
                  <span>Abrir Forja de Ameaças</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Rodapé com Recursos Compartilhados */}
      <footer className="relative z-10 py-4 px-6 border-t border-white/5 bg-[#0c0e16]/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-3 text-[11px] text-[#9aa0b4]">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5 text-[#c77dff]" />
              <span>Banco de Músicas Integrado (121 faixas • 32 categorias)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Dices className="w-3.5 h-3.5 text-[#ffd166]" />
              <span>Rolador CSPRNG & Auditoria Estatística T20</span>
            </span>
          </div>
          <span className="font-mono text-[10px] text-gray-500">
            Você pode alternar de aventura a qualquer momento pelo botão “Menu” no topo.
          </span>
        </div>
      </footer>
    </div>
  );
};
