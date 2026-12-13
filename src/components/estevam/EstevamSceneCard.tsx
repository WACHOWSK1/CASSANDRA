'use client';

import React, { useEffect, useState } from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import { useAudioStore } from '@/store/useAudioStore';
import { ESTEVAM_NODES, ESTEVAM_PARTS, ESTEVAM_NPC_DATABASE } from '@/data/estevamData';
import { ESTEVAM_CHASE_ACTIONS, formatKannilarClock } from '@/data/estevamRulesData';
import { CreatureCombatPanel } from '@/components/combat/CreatureCombatPanel';
import {
  BookOpen,
  Compass,
  Music,
  Volume2,
  Lightbulb,
  ArrowRight,
  ExternalLink,
  Swords,
  Dices,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Trophy,
  RotateCcw,
  Truck,
  Gavel,
  Clock,
  Sparkles,
  FileText
} from 'lucide-react';

export const EstevamSceneCard: React.FC = () => {
  const {
    getCurrentNode,
    chooseOption,
    jumpToNode,
    activeCombatNPCId,
    setActiveCombatNPC,
    closeActiveCombat,
    openNPCModal,
    setEditalModalOpen,
    customNPCs,
    rollDice,
    diceRollResult,
    clockMinutes,
    flags,
    wagonState,
    advanceWagon,
    toggleWagonStopped,
    addWagonDelay,
    resetWagon,
    callStageState,
    setCallStage,
    toggleCallContested,
    toggleCallGuideShown,
    toggleCallCustodyLost,
    resetCallStage,
    chaseState,
    registerChaseResult,
    applyGaleriaChaseBonus,
    resetChase,
    advanceClock,
    updateNote
  } = useEstevamStore();

  const {
    suggestedCategories,
    playFirstOfCategory,
    currentCategory,
    isPlaying,
    suggestAmbienceForNode
  } = useAudioStore();

  const [curaSuccess, setCuraSuccess] = useState(false);
  const [prepDoneYesterday, setPrepDoneYesterday] = useState(false);

  const node = getCurrentNode();
  const allNodes = Object.values(ESTEVAM_NODES);
  const activeCombatNPC = activeCombatNPCId
    ? ESTEVAM_NPC_DATABASE[activeCombatNPCId] || customNPCs?.[activeCombatNPCId] || null
    : null;

  useEffect(() => {
    suggestAmbienceForNode(node.id);
  }, [node.id, suggestAmbienceForNode]);

  // Cálculo ao vivo para o widget de exame médico de Lídia (p. 15)
  const prepMinutes = prepDoneYesterday ? 0 : curaSuccess ? 15 : 30;
  const regMinutes = flags.canhotoDario ? 30 : 60;
  const returnClock = clockMinutes + prepMinutes + regMinutes;
  const examEndClock = returnClock + 30;
  const returnFmt = formatKannilarClock(returnClock);
  const endFmt = formatKannilarClock(examEndClock);
  const deadline1430 = 24 * 60 + 14 * 60 + 30;
  const guideValid = returnClock < deadline1430;
  const carroLeavesWithoutEstevam = guideValid && examEndClock > deadline1430;

  return (
    <div className="bg-[#161118]/92 border border-[#e63946]/40 rounded-2xl p-4 shadow-[0_0_25px_rgba(185,28,28,0.22)] relative overflow-hidden flex-shrink-0">
      {/* Faixa Superior */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8b1e24] via-[#e63946] to-[#ffd166]" />

      {/* Barra Superior: Metadados & Saltar para Cena */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 pb-2 border-b border-white/10">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#ff8fa3] font-bold">
            {node.partLabel}
          </span>
          <span className="font-mono text-[10px] text-[#ffd166] bg-black/50 px-2 py-0.5 rounded border border-[#ffd166]/25">
            {node.pageRef}
          </span>
          <span className="font-mono text-[10px] text-gray-400 hidden md:inline">
            {node.sceneHeader}
          </span>
        </div>

        {/* Seletor Rápido de Todas as 19 Cenas */}
        <div className="flex items-center gap-1.5 bg-[#0a0b10] border border-[#e63946]/40 rounded-xl px-2.5 py-1 self-start sm:self-auto">
          <Compass className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="text-[11px] font-bold text-gray-300 hidden sm:inline">Cena:</span>
          <select
            value={node.id}
            onChange={(e) => {
              if (e.target.value) jumpToNode(e.target.value);
            }}
            className="bg-transparent text-xs text-[#ffd166] font-semibold outline-none cursor-pointer max-w-[210px] sm:max-w-[260px] truncate"
          >
            {ESTEVAM_PARTS.map((p) => (
              <optgroup key={p.id} label={`── ${p.title} ──`}>
                {allNodes
                  .filter((n) => n.part === p.id)
                  .map((n) => (
                    <option key={n.id} value={n.id} className="bg-[#161118] text-white">
                      [{n.pageRef}] {n.title}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      {/* Título da Cena */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#ffd166] drop-shadow">
            {node.title}
          </h2>
          <p className="text-xs text-gray-300 mt-0.5">{node.summary}</p>
        </div>
        {node.id === 'P1_C2' && (
          <button
            onClick={() => setEditalModalOpen(true)}
            className="px-3 py-1.5 rounded-xl bg-[#b91c1c] hover:bg-[#e63946] text-white font-bold text-xs flex items-center gap-1.5 border border-[#ffd166]/60 shadow-md whitespace-nowrap flex-shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#ffd166]" />
            <span>Mostrar Edital p. 32</span>
          </button>
        )}
      </div>

      {/* Sugestões de Trilha Sonora */}
      {suggestedCategories.length > 0 && (
        <div className="bg-[#8b1e24]/15 border border-[#e63946]/25 rounded-xl px-3 py-1.5 mb-3 flex items-center gap-2 flex-wrap text-xs">
          <div className="flex items-center gap-1 font-bold text-[#ff8fa3] whitespace-nowrap">
            <Music className="w-3.5 h-3.5" />
            <span>Trilhas Sugeridas:</span>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {suggestedCategories.map((cat, idx) => {
              const isActive = currentCategory.toUpperCase() === cat.toUpperCase() && isPlaying;
              return (
                <button
                  key={idx}
                  onClick={() => playFirstOfCategory(cat)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#b91c1c] text-white border border-[#ffd166] shadow-[0_0_10px_rgba(230,57,70,0.5)]'
                      : 'bg-[#0a0b10]/80 text-gray-300 border border-white/10 hover:border-[#ffd166]/60 hover:text-white'
                  }`}
                >
                  <Volume2 className={`w-3 h-3 ${isActive ? 'text-[#ffd166]' : 'text-gray-400'}`} />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Caixas de Narração em Voz Alta (Verbatim do PDF) */}
      {node.narrations && node.narrations.length > 0 && (
        <div className="space-y-2 mb-3">
          {node.narrations.map((text, idx) => (
            <div
              key={idx}
              className="bg-[#0a0b10]/80 border-l-4 border-[#e63946] rounded-r-xl p-3 text-sm italic text-[#f5ebe0] shadow-inner"
            >
              {idx === 0 && (
                <div className="flex items-center gap-1.5 not-italic font-serif text-[10px] font-bold uppercase tracking-wider text-[#ff8fa3] mb-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Leitura em Voz Alta / Falas</span>
                </div>
              )}
              <p className="leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      )}

      {/* Seções de Condução da Cena */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mb-3">
        {node.sections.map((sec, idx) => (
          <div
            key={idx}
            className="bg-[#0e0b11]/85 border border-white/10 rounded-xl p-3 text-xs space-y-1"
          >
            <h4 className="font-serif font-bold text-[#ffd166] text-xs uppercase tracking-wide">
              {sec.heading}
            </h4>
            <p className="text-gray-200 leading-relaxed whitespace-pre-line">{sec.body}</p>
          </div>
        ))}
      </div>

      {/* Caixa de Destaque do Mestre (Caixa Verde-Azulada do PDF) */}
      {node.gmBox && (
        <div className="bg-[#1b3a38]/55 border border-dashed border-[#2ec4b6]/50 rounded-xl p-3 mb-3 text-xs text-emerald-100">
          <div className="flex items-center gap-1.5 font-bold text-[#48cae4] uppercase text-[11px] mb-0.5">
            <Lightbulb className="w-3.5 h-3.5 text-[#ffd166]" />
            <span>Nota Operacional do Mestre</span>
          </div>
          <p className="leading-relaxed">{node.gmBox}</p>
        </div>
      )}

      {/* Testes & CDs Rápidos da Cena */}
      {node.checks && node.checks.length > 0 && (
        <div className="bg-[#0a0b10]/80 border border-[#ffd166]/25 rounded-xl p-3 mb-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-serif font-bold text-[#ffd166] uppercase tracking-wider flex items-center gap-1.5">
              <Dices className="w-3.5 h-3.5" />
              <span>Testes & CDs desta Cena</span>
            </span>
            {diceRollResult && (
              <span className="text-[11px] font-mono font-bold text-amber-300 bg-black/50 px-2 py-0.5 rounded border border-amber-500/30">
                {diceRollResult.breakdown}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {node.checks.map((chk, i) => (
              <div
                key={i}
                className="bg-[#16121a] border border-white/5 rounded-lg p-2 flex items-start justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-bold text-white text-[11px]">{chk.label}</div>
                  <div className="text-[10px] text-gray-400">{chk.detail}</div>
                </div>
                <button
                  onClick={() => {
                    const numMatch = chk.cd.match(/CD\s*(\d+)/i);
                    const cdVal = numMatch ? parseInt(numMatch[1], 10) : null;
                    rollDice(`${chk.skill} (${chk.label})`, cdVal, 0);
                  }}
                  className="px-2 py-1 rounded-lg bg-[#b91c1c]/30 hover:bg-[#b91c1c] border border-[#ffd166]/35 text-[#ffd166] hover:text-white font-mono text-[10px] font-bold whitespace-nowrap cursor-pointer"
                  title="Rolar 1d20 rápido para testar"
                >
                  {chk.skill} • {chk.cd}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NPCs & Ameaças Relevantes na Cena */}
      {node.recommendedNPCs && node.recommendedNPCs.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap mb-3 text-xs">
          <span className="text-[10px] font-bold uppercase text-gray-400 mr-1">Em cena:</span>
          {node.recommendedNPCs.map((npcId) => {
            const npc = ESTEVAM_NPC_DATABASE[npcId];
            if (!npc) return null;
            const isThreat = npc.category === 'ameaca' || npc.category === 'antagonista';
            const isActive = activeCombatNPCId === npcId;
            return (
              <button
                key={npcId}
                onClick={() => {
                  if (isActive) closeActiveCombat();
                  else if (isThreat || npcId === 'estevam') setActiveCombatNPC(npcId);
                  else openNPCModal(npcId, 'roleplay');
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#e63946] text-white border-[#ffd166] shadow'
                    : isThreat
                    ? 'bg-[#9d0208]/35 hover:bg-[#b91c1c] text-white border-[#ff758f]/45'
                    : 'bg-[#1d4e56]/40 hover:bg-[#2a9d8f]/50 text-cyan-100 border-[#48cae4]/35'
                }`}
                title={isActive ? 'Clique para fechar a arena desta criatura' : 'Clique para abrir combate / ficha'}
              >
                <Swords className="w-3 h-3 text-[#ffd166]" />
                <span>{npc.name}</span>
                {npc.nd !== '—' && <span className="font-mono text-[10px] opacity-80">ND {npc.nd}</span>}
                {isActive && <span className="text-[10px] ml-0.5 text-[#ffd166]">✕</span>}
              </button>
            );
          })}
        </div>
      )}

      {/* ================================================== */}
      {/* WIDGET 1: CALCULADORA DO EXAME MÉDICO (P3_C1)      */}
      {/* ================================================== */}
      {node.widget === 'exame_guia' && (
        <div className="bg-[#10191e]/95 border-2 border-[#48cae4]/40 rounded-2xl p-3.5 mb-3 space-y-2.5 text-xs">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 font-serif font-bold text-[#48cae4]">
              <Clock className="w-4 h-4" />
              <span>Simulador do Prazo da Guia Médica de Lídia (p. 15)</span>
            </div>
            <span className={`font-mono font-bold px-2 py-0.5 rounded-full text-[10px] border ${
              guideValid
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
                : 'bg-rose-950/60 text-rose-300 border-rose-500/50'
            }`}>
              {guideValid ? '✓ Guia chega antes das 14h30!' : '⚠️ Guia chega tarde (levar ao carro/praça)'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1.5 cursor-pointer text-gray-200">
              <input type="checkbox" checked={prepDoneYesterday} onChange={(e) => setPrepDoneYesterday(e.target.checked)} className="accent-[#2ec4b6]" />
              <span>Enfermaria já preparada na véspera (0 min)</span>
            </label>
            {!prepDoneYesterday && (
              <label className="flex items-center gap-1.5 cursor-pointer text-gray-200">
                <input type="checkbox" checked={curaSuccess} onChange={(e) => setCuraSuccess(e.target.checked)} className="accent-[#2ec4b6]" />
                <span>Sucesso em Cura CD 20 (15 min em vez de 30)</span>
              </label>
            )}
            <span className="text-[11px] font-mono text-amber-300">
              Canhoto de Dário: <strong>{flags.canhotoDario ? 'Sim (30 min)' : 'Não (60 min)'}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-black/40 p-2.5 rounded-xl font-mono text-[11px]">
            <div>
              <span className="text-gray-400 block">Auxiliar retorna:</span>
              <strong className="text-[#ffd166]">Dia {returnFmt.day} • {returnFmt.time}</strong>
            </div>
            <div>
              <span className="text-gray-400 block">Fim do exame (+30 min):</span>
              <strong className="text-[#48cae4]">Dia {endFmt.day} • {endFmt.time}</strong>
            </div>
            <div className="flex items-center justify-end">
              <button
                onClick={() => {
                  advanceClock(prepMinutes + regMinutes);
                  updateNote('exameInicio', `Dia ${returnFmt.day} ${returnFmt.time}`);
                  updateNote('exameFim', `Dia ${endFmt.day} ${endFmt.time}`);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#2a9d8f] hover:bg-[#2ec4b6] text-gray-950 font-sans font-bold text-xs cursor-pointer"
              >
                Aplicar Tempo & Registrar Exame
              </button>
            </div>
          </div>

          {carroLeavesWithoutEstevam && (
            <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-lg p-2 text-emerald-200 text-[11px]">
              ★ <strong>Janela de Ouro:</strong> O exame termina às <strong>{endFmt.time}</strong> (após as 14h30)! O carro-jaula partirá SEM Estevam!
            </div>
          )}
        </div>
      )}

      {/* ================================================== */}
      {/* WIDGET 2: RASTREADOR DO CARRO-JAULA (P4_C2)        */}
      {/* ================================================== */}
      {node.widget === 'carro_jaula' && (
        <div className="bg-[#141018]/95 border-2 border-[#ffd166]/45 rounded-2xl p-3.5 mb-3 space-y-3 text-xs">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 font-serif font-bold text-[#ffd166]">
              <Truck className="w-4 h-4" />
              <span>Trecho da Curva do Carro-Jaula (24 m • 4 Rodadas)</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="px-2 py-0.5 rounded bg-white/5 text-amber-200">
                Rota: {wagonState.route}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/40">
                Praça: {formatKannilarClock(24 * 60 + 14 * 60 + 45 + wagonState.delayMinutes).time}
                {wagonState.delayMinutes > 0 ? ` (+${wagonState.delayMinutes}m)` : ''}
              </span>
              <button onClick={resetWagon} className="p-1 rounded bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white cursor-pointer" title="Resetar posição">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Trilha 0m -> 24m */}
          <div className="grid grid-cols-5 gap-1.5">
            {[0, 6, 12, 18, 24].map((m) => {
              const isHere = wagonState.positionMeters === m;
              const isCurve = m === 12;
              return (
                <div
                  key={m}
                  className={`p-2 rounded-xl border text-center transition-all ${
                    isHere
                      ? 'bg-[#b91c1c] border-[#ffd166] text-white shadow-[0_0_12px_rgba(230,57,70,0.6)] scale-[1.02]'
                      : isCurve
                      ? 'bg-amber-950/35 border-[#ffd166]/40 text-amber-200'
                      : 'bg-[#0a0b10] border-white/10 text-gray-400'
                  }`}
                >
                  <div className="font-mono font-bold text-sm">{m} m</div>
                  <div className="text-[10px]">
                    {m === 0 ? 'Entrada' : isCurve ? '★ CURVA' : m === 24 ? 'Sai p/ Praça' : `Rodada ${m / 6}`}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => advanceWagon(6)}
                disabled={wagonState.stopped || wagonState.positionMeters >= 24}
                className="px-3 py-1.5 rounded-lg bg-[#b91c1c] hover:bg-[#e63946] text-white font-bold disabled:opacity-35 cursor-pointer"
              >
                Avançar +6 m (Fim da Rodada)
              </button>
              <button
                onClick={() => advanceWagon(-6)}
                disabled={wagonState.positionMeters <= 0}
                className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 font-bold disabled:opacity-35 cursor-pointer"
              >
                -6 m
              </button>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => addWagonDelay(5)}
                className="px-2.5 py-1.5 rounded-lg bg-[#1d4e56] hover:bg-[#2a9d8f] text-white font-bold cursor-pointer"
              >
                +5 min (Guia p/ Ilse)
              </button>
              <button
                onClick={toggleWagonStopped}
                className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                  wagonState.stopped
                    ? 'bg-emerald-700 text-white border-emerald-400'
                    : 'bg-white/5 hover:bg-emerald-900/50 text-emerald-300 border-emerald-500/40'
                }`}
              >
                {wagonState.stopped ? '✓ Carro Parado / Desviado' : 'Marcar Carro Parado'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* WIDGET 3: ETAPAS DA CHAMADA (P4_C4 e P1_C4)        */}
      {/* ================================================== */}
      {(node.widget === 'setima_chamada' || node.widget === 'vespera_chamada') && (
        <div className="bg-[#180d12]/95 border-2 border-[#e63946]/60 rounded-2xl p-3.5 mb-3 space-y-3 text-xs">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 font-serif font-bold text-[#ffd166]">
              <Gavel className="w-4 h-4 text-[#ff758f]" />
              <span>
                {node.widget === 'vespera_chamada'
                  ? 'Contagem na Praça (Véspera — começa em Conferir se já no tablado)'
                  : 'Contagem da Sétima Chamada (1 Etapa por Rodada)'}
              </span>
            </div>
            <button onClick={resetCallStage} className="p-1 rounded bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white cursor-pointer" title="Resetar contagem">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {callStageState.custodyLost ? (
            <div className="bg-emerald-950/60 border border-emerald-500 rounded-xl p-3 text-center text-emerald-200 font-bold">
              🏆 CUSTÓDIA PERDIDA! A contagem da sentença está ENCERRADA — a cena passa para a fuga!
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { num: 1, title: '1 • Chamar', desc: 'Escrivão lê o nome e escolta ouve' },
                { num: 2, title: '2 • Conduzir', desc: 'Agente livre leva 6 m ao tablado' },
                { num: 3, title: '3 • Conferir', desc: 'Escrivão confirma identidade' },
                { num: 4, title: '4 • Cumprir', desc: 'Sentença (se no tablado + executor)' }
              ].map((st) => {
                const isCurrent = callStageState.stage === st.num;
                const isPast = callStageState.stage > st.num;
                return (
                  <button
                    key={st.num}
                    onClick={() => setCallStage(st.num)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#b91c1c] border-[#ffd166] text-white shadow-[0_0_12px_rgba(230,57,70,0.6)]'
                        : isPast
                        ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                        : 'bg-[#0a0b10] border-white/10 text-gray-400 hover:border-white/25'
                    }`}
                  >
                    <div className="font-serif font-bold text-xs">{st.title}</div>
                    <div className="text-[10px] opacity-85 mt-0.5 leading-snug">{st.desc}</div>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={toggleCallContested}
              className={`px-2.5 py-1.5 rounded-lg font-bold border text-[11px] cursor-pointer ${
                callStageState.contested
                  ? 'bg-amber-600 text-white border-amber-300'
                  : 'bg-white/5 text-amber-200 border-amber-500/30 hover:bg-amber-900/40'
              }`}
            >
              {callStageState.contested ? '✓ Contestação Usada (+1 rod.)' : 'Contestar (Nob 22 / Eng vs +5)'}
            </button>
            <button
              onClick={toggleCallGuideShown}
              className={`px-2.5 py-1.5 rounded-lg font-bold border text-[11px] cursor-pointer ${
                callStageState.guideShown
                  ? 'bg-[#2a9d8f] text-white border-[#48cae4]'
                  : 'bg-white/5 text-cyan-200 border-cyan-500/30 hover:bg-cyan-900/40'
              }`}
            >
              {callStageState.guideShown ? '✓ Guia Mostrada (+5 min)' : 'Mostrar Guia Médica (+5 min)'}
            </button>
            <button
              onClick={toggleCallCustodyLost}
              className={`px-3 py-1.5 rounded-lg font-bold border text-[11px] ml-auto cursor-pointer ${
                callStageState.custodyLost
                  ? 'bg-emerald-600 text-white border-emerald-300'
                  : 'bg-emerald-950/50 hover:bg-emerald-700 text-emerald-200 border-emerald-500/50'
              }`}
            >
              {callStageState.custodyLost ? 'Retomar Contagem' : 'Escolta Perdeu Custódia!'}
            </button>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* WIDGET 4: PERIGO COMPLEXO — PERSEGUIÇÃO (P5_C2)    */}
      {/* ================================================== */}
      {node.widget === 'perseguicao' && (
        <div className="bg-[#10131e]/95 border-2 border-[#ffd166]/45 rounded-2xl p-4 mb-3 space-y-3 text-xs">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 pb-2">
            <div>
              <h4 className="font-serif font-bold text-sm text-[#ffd166]">
                Perigo Complexo: A Perseguição (5 Sucessos antes de 3 Falhas)
              </h4>
              <span className="text-[10px] text-gray-400">
                Cada perícia só pode ser usada UMA VEZ durante a fuga (inclusive para ajudar)
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono">
              <span className="px-2 py-0.5 rounded-lg bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {chaseState.successes} / 5
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-rose-950/50 border border-rose-500/40 text-rose-300 font-bold flex items-center gap-1">
                <XCircle className="w-3.5 h-3.5" />
                {chaseState.failures} / 3
              </span>
              <button onClick={resetChase} className="p-1 rounded bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white cursor-pointer" title="Reiniciar perseguição">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bônus Galeria Preparada */}
          {flags.galeriaPreparada && !chaseState.galeriaBonusApplied && (
            <div className="bg-[#1b3a38]/70 border border-[#2ec4b6]/50 rounded-xl p-2.5 flex items-center justify-between gap-2">
              <span className="text-emerald-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#48cae4]" />
                <strong>Galeria Preparada ativa!</strong> Se a fuga passar pela Galeria, comece com 1 sucesso.
              </span>
              <button onClick={applyGaleriaChaseBonus} className="px-2.5 py-1 rounded-lg bg-[#2ec4b6] text-gray-950 font-bold cursor-pointer">
                Aplicar +1 Sucesso
              </button>
            </div>
          )}

          {/* Banner de Desfecho */}
          {chaseState.successes >= 5 ? (
            <div className="bg-emerald-950/70 border border-emerald-500 rounded-xl p-3 text-emerald-200 text-center space-y-1">
              <Trophy className="w-5 h-5 text-[#ffd166] mx-auto" />
              <strong className="block text-white font-serif">5 Sucessos: Todos alcançam o barracão de Nara!</strong>
            </div>
          ) : chaseState.failures >= 3 ? (
            <div className="bg-rose-950/70 border border-rose-500 rounded-xl p-3 text-rose-200 text-center space-y-1">
              <AlertTriangle className="w-5 h-5 text-amber-300 mx-auto" />
              <strong className="block text-white font-serif">
                {chaseState.successes >= 3
                  ? '3 Falhas (com 3–4 Sucessos): O bando passa COM UM CUSTO (abandonar carroça/carga ou testemunha).'
                  : '3 Falhas (com 0–2 Sucessos): A ronda corta a última passagem! Recuar à feira ou voluntário distrai.'}
              </strong>
            </div>
          ) : null}

          {/* Grid das 9 Perícias Oficiais (p. 24) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
            {ESTEVAM_CHASE_ACTIONS.map((act) => {
              const used = chaseState.usedSkills.includes(act.pericia);
              return (
                <div
                  key={act.pericia}
                  className={`p-2 rounded-xl border transition-all flex flex-col justify-between gap-1.5 ${
                    used
                      ? 'bg-black/40 border-white/5 opacity-45'
                      : 'bg-[#16131d] border-white/10'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <strong className={`text-[11px] ${used ? 'line-through text-gray-500' : 'text-white'}`}>
                        {act.pericia}
                      </strong>
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-amber-950/50 text-amber-300 border border-amber-500/30">
                        {act.cd}
                      </span>
                    </div>
                    <span className="text-[9px] uppercase text-[#ff8fa3] font-bold block">{act.zona}</span>
                    <p className="text-[10px] text-gray-400 leading-snug">{act.desc}</p>
                  </div>

                  {!used && (
                    <div className="flex items-center gap-1 pt-1">
                      <button
                        onClick={() => registerChaseResult('success', act.pericia)}
                        className="flex-1 py-1 rounded bg-emerald-900/50 hover:bg-emerald-700 text-emerald-200 font-bold text-[10px] cursor-pointer"
                      >
                        ✓ Sucesso
                      </button>
                      <button
                        onClick={() => registerChaseResult('failure', act.pericia)}
                        className="flex-1 py-1 rounded bg-rose-900/50 hover:bg-rose-700 text-rose-200 font-bold text-[10px] cursor-pointer"
                      >
                        ✗ Falha
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Botões Manuais / Solução sem rolagem */}
          <div className="flex items-center justify-between flex-wrap gap-2 pt-1 border-t border-white/10">
            <span className="text-[10px] text-gray-400">
              Solução que elimine obstáculo vale 1 sucesso sem rolagem.
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => registerChaseResult('success', 'Solução Criativa / Manual')}
                className="px-2.5 py-1 rounded-lg bg-emerald-950/60 hover:bg-emerald-800 text-emerald-300 border border-emerald-500/40 font-bold text-[11px] cursor-pointer"
              >
                +1 Sucesso Manual
              </button>
              <button
                onClick={() => registerChaseResult('failure', 'Complicação Manual')}
                className="px-2.5 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-800 text-rose-300 border border-rose-500/40 font-bold text-[11px] cursor-pointer"
              >
                +1 Falha Manual
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* ARENA CENTRAL DE COMBATE ATIVA (REUTILIZADA!)      */}
      {/* ================================================== */}
      {activeCombatNPCId && activeCombatNPC && (
        <div className="mb-3">
          <CreatureCombatPanel npc={activeCombatNPC} storeMode="estevam" onClose={closeActiveCombat} />
        </div>
      )}

      {/* ================================================== */}
      {/* FAIXAS DE DECISÃO / PRÓXIMAS CENAS (FAIXAS VERDES) */}
      {/* ================================================== */}
      {node.options.length > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs font-serif font-bold text-[#ffd166] uppercase tracking-wider mb-2">
            <span>⚔️ Próximos Caminhos & Decisões do Bando</span>
            <span className="text-[10px] text-gray-400 font-sans font-normal lowercase">
              aplica relógio/alarme/flags automaticamente (ou ícone ↗ p/ salto livre)
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {node.options.map((opt) => (
              <div
                key={opt.id}
                className="bg-[#112426]/90 border border-[#2ec4b6]/30 hover:border-[#ffd166] rounded-xl p-3 text-left text-white flex items-center justify-between gap-3 group transition-all hover:bg-gradient-to-r hover:from-[#163438] hover:to-[#1d4e56]/70 shadow"
              >
                <div
                  onClick={() => chooseOption(opt.id)}
                  className="flex flex-col gap-1 cursor-pointer flex-1 min-w-0"
                >
                  <span className="font-semibold text-xs leading-snug text-gray-100 group-hover:text-white">
                    {opt.label}
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    {opt.badge && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#2ec4b6]/20 text-[#48cae4] border border-[#2ec4b6]/40">
                        {opt.badge}
                      </span>
                    )}
                    {opt.pageRef && (
                      <span className="text-[10px] font-mono text-amber-200/80">
                        Ref. {opt.pageRef}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => chooseOption(opt.id)}
                    className="px-3 py-1.5 rounded-lg bg-white/10 group-hover:bg-[#2a9d8f] text-[#ffd166] group-hover:text-white text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                    title="Avançar aplicando relógio, alarme e marcos"
                  >
                    <span>Seguir</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    onClick={() => jumpToNode(opt.target)}
                    className="p-1.5 rounded-lg bg-black/40 hover:bg-white/15 text-gray-400 hover:text-[#ffd166] border border-white/10 transition-colors cursor-pointer"
                    title={`Saltar direto para [${opt.target}] sem alterar relógio/flags`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
