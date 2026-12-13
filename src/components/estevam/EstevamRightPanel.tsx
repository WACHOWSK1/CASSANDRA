'use client';

import React, { useState } from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import {
  ESTEVAM_ALARM_RULES,
  ESTEVAM_CLOCK_MILESTONES,
  ESTEVAM_T20_RULES,
  ESTEVAM_PLAY_EXAMPLES,
  ESTEVAM_GM_GUIDE,
  formatKannilarClock
} from '@/data/estevamRulesData';
import { ESTEVAM_NPC_DATABASE } from '@/data/estevamData';
import { DiceRoller } from '@/components/dice/DiceRoller';
import {
  Clock,
  ClipboardList,
  Dices,
  BookOpen,
  AlertTriangle,
  CheckSquare,
  Square,
  Skull,
  Swords,
  Compass
} from 'lucide-react';

const PERSISTENT_GUARDS = [
  { id: 'ilse_marven', label: 'Ilse Marven', maxPV: 115, maxPM: 0 },
  { id: 'blindado_escolta', label: 'Blindado (Escolta)', maxPV: 135, maxPM: 0 },
  { id: 'blindado_c7', label: 'Blindado (C-7)', maxPV: 135, maxPM: 0 },
  { id: 'blindado_patio', label: 'Blindado (Pátio)', maxPV: 135, maxPM: 0 },
  { id: 'arcano_1', label: 'Arcano #1 (Arcadas)', maxPV: 82, maxPM: 36 },
  { id: 'arcano_2', label: 'Arcano #2 (Tablado)', maxPV: 82, maxPM: 36 }
];

export const EstevamRightPanel: React.FC = () => {
  const {
    activeRightTab,
    setActiveRightTab,
    clockMinutes,
    advanceClock,
    setClockMinutes,
    alarmLevel,
    setAlarmLevel,
    milestones,
    toggleMilestone,
    notes,
    updateNote,
    defeatedGuards,
    toggleGuardDefeated,
    creatureCombatStates,
    activeCombatNPCId,
    setActiveCombatNPC,
    closeActiveCombat
  } = useEstevamStore();

  const [rulesSubTab, setRulesSubTab] = useState<'t20' | 'guia' | 'exemplos'>('t20');

  const clockFmt = formatKannilarClock(clockMinutes);
  const currentAlarmRule = ESTEVAM_ALARM_RULES[alarmLevel] || ESTEVAM_ALARM_RULES[0];

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Abas Superiores */}
      <div className="flex items-center gap-1 bg-[#0a0b10]/90 border border-[#e63946]/30 p-1 rounded-xl flex-shrink-0 flex-wrap">
        <button
          onClick={() => setActiveRightTab('relogio')}
          className={`flex-1 py-1.5 px-1.5 rounded-lg font-serif font-bold text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer ${
            activeRightTab === 'relogio'
              ? 'bg-gradient-to-r from-[#b91c1c] to-[#7f1d1d] text-white border border-[#ffd166]/60 shadow'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Clock className="w-3 h-3 text-[#ffd166]" />
          <span>Relógio ({alarmLevel}/4)</span>
        </button>

        <button
          onClick={() => setActiveRightTab('folha')}
          className={`flex-1 py-1.5 px-1.5 rounded-lg font-serif font-bold text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer ${
            activeRightTab === 'folha'
              ? 'bg-gradient-to-r from-[#e0a96d] to-[#996515] text-gray-950 border border-[#ffd166] shadow'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <ClipboardList className="w-3 h-3" />
          <span>Folha p. 31</span>
        </button>

        <button
          onClick={() => setActiveRightTab('dados')}
          className={`flex-1 py-1.5 px-1.5 rounded-lg font-serif font-bold text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer ${
            activeRightTab === 'dados'
              ? 'bg-gradient-to-r from-[#9d4edd] to-[#5a189a] text-white border border-[#c77dff] shadow'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Dices className="w-3 h-3 text-[#ffd166]" />
          <span>Dados</span>
        </button>

        <button
          onClick={() => setActiveRightTab('regras')}
          className={`flex-1 py-1.5 px-1.5 rounded-lg font-serif font-bold text-[11px] flex items-center justify-center gap-1 transition-all cursor-pointer ${
            activeRightTab === 'regras'
              ? 'bg-gradient-to-r from-[#2a9d8f] to-[#1d4e56] text-white border border-[#48cae4] shadow'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <BookOpen className="w-3 h-3 text-cyan-200" />
          <span>Regras</span>
        </button>
      </div>

      {/* Conteúdo Ativo */}
      <div className="flex-1 overflow-y-auto pr-0.5 scrollbar-thin">
        {/* ===================================================== */}
        {/* ABA 1: RELÓGIO (26H) & ALARME (0–4)                   */}
        {/* ===================================================== */}
        {activeRightTab === 'relogio' && (
          <div className="flex flex-col gap-3 text-xs">
            {/* Cartão do Relógio */}
            <div className="bg-[#0a0b10]/90 border border-[#ffd166]/35 rounded-2xl p-3.5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-[#ffd166] uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>Relógio de Kannilar</span>
                </span>
                <span className={`font-mono font-bold text-[11px] px-2 py-0.5 rounded-full border ${
                  clockFmt.isPastExecution
                    ? 'bg-rose-950/60 text-rose-300 border-rose-500'
                    : 'bg-amber-950/40 text-[#ffd166] border-[#ffd166]/40'
                }`}>
                  {clockFmt.remainingText}
                </span>
              </div>

              <div className="text-center bg-[#161118] border border-white/10 rounded-xl py-2.5 px-3">
                <div className="font-mono font-black text-2xl text-white tracking-wider">
                  DIA {clockFmt.day} • {clockFmt.time}
                </div>
                <div className="text-[10px] text-gray-400 mt-0.5">
                  Execução de Estevam: Dia 2 • 15h00 (Sétima Chamada)
                </div>
              </div>

              {/* Ajustes rápidos */}
              <div className="grid grid-cols-5 gap-1">
                {[-15, 5, 15, 30, 60].map((m) => (
                  <button
                    key={m}
                    onClick={() => advanceClock(m)}
                    className="py-1.5 rounded-lg bg-white/5 hover:bg-[#e0a96d] hover:text-gray-950 border border-white/10 font-mono font-bold text-[11px] text-amber-200 transition-colors cursor-pointer"
                  >
                    {m > 0 ? `+${m}m` : `${m}m`}
                  </button>
                ))}
              </div>

              {/* Marcos Horários clicáveis */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-gray-400 block">
                  Marcos da Linha do Tempo (clique p/ ir ao horário):
                </span>
                <div className="grid grid-cols-2 gap-1">
                  {ESTEVAM_CLOCK_MILESTONES.map((ms) => {
                    const isPassed = clockMinutes >= ms.targetMinutes;
                    return (
                      <button
                        key={ms.key}
                        onClick={() => setClockMinutes(ms.targetMinutes)}
                        className={`p-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                          isPassed
                            ? 'bg-[#2a9d8f]/15 border-[#2ec4b6]/35 text-emerald-100'
                            : 'bg-[#141118] border-white/5 text-gray-300 hover:border-[#ffd166]/40'
                        }`}
                        title={ms.summary}
                      >
                        <div className="font-mono font-bold text-[10px] text-[#ffd166]">{ms.timeText}</div>
                        <div className="text-[10px] truncate">{ms.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Cartão do Alarme 0–4 */}
            <div className="bg-[#0a0b10]/90 border-2 border-[#e63946]/45 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-[#ff8fa3] uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-[#ff4d6d]" />
                  <span>Alarme Purista</span>
                </span>
                <span className="font-mono font-bold text-xs text-[#ffd166]">
                  Nível {alarmLevel} / 4 • {currentAlarmRule.nome}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1">
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setAlarmLevel(lvl)}
                    className={`py-1.5 rounded-lg font-mono font-bold text-xs border transition-all cursor-pointer ${
                      lvl === alarmLevel
                        ? 'bg-gradient-to-br from-[#b91c1c] to-[#7f1d1d] text-white border-[#ffd166] ring-1 ring-[#ffd166]'
                        : lvl < alarmLevel
                        ? 'bg-[#25151a] text-amber-200 border-white/15'
                        : 'bg-[#121016] text-gray-500 border-white/5 hover:text-gray-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              {/* Tabuleta da Rota */}
              <div className={`rounded-xl p-2.5 border flex items-center justify-between ${
                alarmLevel >= 3
                  ? 'bg-[#14b8a6]/15 border-[#14b8a6]/50 text-cyan-100'
                  : 'bg-[#dc2626]/15 border-[#dc2626]/40 text-rose-100'
              }`}>
                <div>
                  <span className="text-[10px] uppercase font-bold opacity-80 block">Tabuleta do Carro-Jaula (12h):</span>
                  <strong className="text-xs">{currentAlarmRule.tabuleta}</strong>
                </div>
                <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-black/40">
                  {currentAlarmRule.rotaCarro}
                </span>
              </div>

              <p className="text-gray-200 leading-snug bg-[#161118] p-2.5 rounded-xl border border-white/5">
                {currentAlarmRule.resumo}
              </p>

              <div className="space-y-1 bg-[#141118] p-2.5 rounded-xl border border-white/5">
                {currentAlarmRule.efeitos.map((ef, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-gray-300 text-[11px] leading-snug">
                    <span className="text-[#ffd166] font-bold">•</span>
                    <span>{ef}</span>
                  </div>
                ))}
              </div>

              {/* Campo Descrição Comunicada */}
              <div className="space-y-1 pt-1">
                <label className="text-[10px] font-bold uppercase text-amber-300 block">
                  Descrição comunicada à guarda (Alarme 1+):
                </label>
                <textarea
                  value={notes.descricaoComunicada}
                  onChange={(e) => updateNote('descricaoComunicada', e.target.value)}
                  rows={2}
                  placeholder="Ex.: carroça de farinha, elfo de capa verde, anão sem placa..."
                  className="w-full bg-[#161118] border border-white/15 focus:border-[#ffd166] rounded-xl p-2 text-xs text-white placeholder-gray-500 outline-none resize-none select-text"
                />
              </div>

              <div className="text-[10px] text-gray-400 italic bg-black/40 p-2 rounded-lg border border-white/5">
                Regra p. 5: <strong>O alarme NÃO adianta a execução.</strong> Descrição ao posto +1 • Intervenção pública ou fuga confirmada +2 (apenas o maior aumento por incidente).
              </div>
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* ABA 2: FOLHA DE CONTROLE DO MESTRE (p. 31)            */}
        {/* ===================================================== */}
        {activeRightTab === 'folha' && (
          <div className="flex flex-col gap-3 text-xs">
            {/* 1. Marcos Checkboxes */}
            <div className="bg-[#0a0b10]/90 border border-[#ffd166]/30 rounded-2xl p-3 space-y-2">
              <h4 className="font-serif font-bold text-[#ffd166] text-xs uppercase tracking-wider">
                1 / Marcos de Horário (p. 31)
              </h4>
              <div className="grid grid-cols-2 gap-1.5">
                {ESTEVAM_CLOCK_MILESTONES.map((ms) => {
                  const checked = milestones[ms.key];
                  return (
                    <button
                      key={ms.key}
                      onClick={() => toggleMilestone(ms.key)}
                      className={`px-2 py-1.5 rounded-lg border text-left flex items-center gap-1.5 transition-all cursor-pointer ${
                        checked
                          ? 'bg-[#2a9d8f]/20 border-[#2ec4b6]/50 text-emerald-100'
                          : 'bg-[#161118] border-white/5 text-gray-400'
                      }`}
                    >
                      {checked ? <CheckSquare className="w-3.5 h-3.5 text-[#2ec4b6]" /> : <Square className="w-3.5 h-3.5 text-gray-600" />}
                      <span className="truncate text-[11px]">{ms.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Pessoas, Favores e Pistas */}
            <div className="bg-[#0a0b10]/90 border border-white/10 rounded-2xl p-3 space-y-2">
              <h4 className="font-serif font-bold text-[#ffd166] text-xs uppercase tracking-wider">
                2 / Pessoas, Favores e Pistas
              </h4>
              {[
                { key: 'lembrancaEstalagem' as const, label: 'Lembrança da estalagem (Cena 1)', placeholder: 'Qual favor Estevam fez a um herói?' },
                { key: 'porQueSeAfastaram' as const, label: 'Por que se afastaram', placeholder: 'Motivo contado na oficina...' },
                { key: 'quemSaiuNaVespera' as const, label: 'Quem saiu na véspera (15h)', placeholder: 'Ex.: Alena, Lia, anão...' }
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[10px] font-bold text-gray-400 block mb-0.5">{field.label}</label>
                  <input
                    type="text"
                    value={notes[field.key]}
                    onChange={(e) => updateNote(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full bg-[#161118] border border-white/15 focus:border-[#ffd166] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-gray-600 outline-none select-text"
                  />
                </div>
              ))}
            </div>

            {/* 3. Defensores Persistentes & Horário do Exame */}
            <div className="bg-[#0a0b10]/90 border border-[#e63946]/35 rounded-2xl p-3 space-y-2.5">
              <h4 className="font-serif font-bold text-[#ff8fa3] text-xs uppercase tracking-wider">
                3 / Defensores Persistentes (PV / PM) & Exame
              </h4>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-gray-400 block mb-0.5">Início do exame</label>
                  <input
                    type="text"
                    value={notes.exameInicio}
                    onChange={(e) => updateNote('exameInicio', e.target.value)}
                    placeholder="Ex.: 08h30"
                    className="w-full bg-[#161118] border border-white/15 rounded-lg px-2 py-1 text-xs font-mono text-amber-200 outline-none select-text"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-gray-400 block mb-0.5">Fim do exame (+30m)</label>
                  <input
                    type="text"
                    value={notes.exameFim}
                    onChange={(e) => updateNote('exameFim', e.target.value)}
                    placeholder="Ex.: 09h00"
                    className="w-full bg-[#161118] border border-white/15 rounded-lg px-2 py-1 text-xs font-mono text-amber-200 outline-none select-text"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                {PERSISTENT_GUARDS.map((g) => {
                  const isOut = !!defeatedGuards[g.id];
                  const state = creatureCombatStates[g.id];
                  const curPV = state ? state.currentPV : g.maxPV;
                  const curPM = state ? state.currentPM : g.maxPM;
                  return (
                    <div
                      key={g.id}
                      className={`p-2 rounded-xl border flex items-center justify-between gap-2 ${
                        isOut
                          ? 'bg-black/40 border-white/5 opacity-55'
                          : 'bg-[#161118] border-white/10'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className={`font-bold text-[11px] truncate ${isOut ? 'line-through text-gray-500' : 'text-white'}`}>
                          {g.label}
                        </div>
                        <div className="font-mono text-[10px] text-amber-200">
                          PV {curPV}/{g.maxPV}
                          {g.maxPM > 0 ? ` • PM ${curPM}/${g.maxPM}` : ''}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          onClick={() => (activeCombatNPCId === g.id ? closeActiveCombat() : setActiveCombatNPC(g.id))}
                          className={`p-1.5 rounded-lg cursor-pointer transition-colors ${
                            activeCombatNPCId === g.id
                              ? 'bg-[#e63946] text-white border border-[#ffd166]'
                              : 'bg-[#b91c1c]/40 hover:bg-[#b91c1c] text-[#ffd166]'
                          }`}
                          title={activeCombatNPCId === g.id ? 'Fechar arena de combate' : `Abrir combate de ${ESTEVAM_NPC_DATABASE[g.id]?.name}`}
                        >
                          <Swords className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => toggleGuardDefeated(g.id)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                            isOut
                              ? 'bg-rose-900/60 text-rose-200 border-rose-500'
                              : 'bg-white/5 text-gray-400 border-white/10 hover:text-white'
                          }`}
                          title="Riscar guarda retirado de ação (não reaparece amanhã)"
                        >
                          <Skull className="w-3 h-3 inline mr-0.5" />
                          {isOut ? 'Fora' : 'Ativo'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Fuga e Epílogo */}
            <div className="bg-[#0a0b10]/90 border border-white/10 rounded-2xl p-3 space-y-2">
              <h4 className="font-serif font-bold text-[#ffd166] text-xs uppercase tracking-wider">
                4 / Fuga e Epílogo
              </h4>
              {[
                { key: 'quemChegouAoPomar' as const, label: 'Quem chegou ao pomar', placeholder: 'Ex.: Estevam, Shaia, Breno, Lia...' },
                { key: 'quemFicouParaTras' as const, label: 'Quem ficou para trás / promessas', placeholder: 'Ex.: Orbe, compromissos...' },
                { key: 'ultimaConversaEzequias' as const, label: 'Última conversa com Ezequias', placeholder: 'Anotação do epílogo...' }
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[10px] font-bold text-gray-400 block mb-0.5">{field.label}</label>
                  <input
                    type="text"
                    value={notes[field.key]}
                    onChange={(e) => updateNote(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full bg-[#161118] border border-white/15 focus:border-[#ffd166] rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-gray-600 outline-none select-text"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================== */}
        {/* ABA 3: ROLADOR CSPRNG & AUDITORIA                     */}
        {/* ===================================================== */}
        {activeRightTab === 'dados' && <DiceRoller storeMode="estevam" />}

        {/* ===================================================== */}
        {/* ABA 4: REGRAS T20 (p. 29), GUIA (p. 6) E EXEMPLOS (30)*/}
        {/* ===================================================== */}
        {activeRightTab === 'regras' && (
          <div className="flex flex-col gap-3 text-xs">
            <div className="flex items-center gap-1 bg-[#0a0b10] border border-white/10 p-1 rounded-xl">
              <button
                onClick={() => setRulesSubTab('t20')}
                className={`flex-1 py-1 rounded-lg font-bold text-[11px] cursor-pointer ${
                  rulesSubTab === 't20' ? 'bg-[#2a9d8f] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Regras (p. 29)
              </button>
              <button
                onClick={() => setRulesSubTab('guia')}
                className={`flex-1 py-1 rounded-lg font-bold text-[11px] cursor-pointer ${
                  rulesSubTab === 'guia' ? 'bg-[#2a9d8f] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Guia (p. 6)
              </button>
              <button
                onClick={() => setRulesSubTab('exemplos')}
                className={`flex-1 py-1 rounded-lg font-bold text-[11px] cursor-pointer ${
                  rulesSubTab === 'exemplos' ? 'bg-[#2a9d8f] text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Exemplos (p. 30)
              </button>
            </div>

            {rulesSubTab === 't20' && (
              <div className="space-y-2.5">
                {ESTEVAM_T20_RULES.map((r, i) => (
                  <div key={i} className="bg-[#0a0b10]/90 border border-white/10 rounded-xl p-3 space-y-1.5">
                    <div className="font-serif font-bold text-[#ffd166] text-xs">{r.titulo}</div>
                    <div className="text-[11px] text-[#48cae4] font-semibold">{r.resumo}</div>
                    <ul className="space-y-1 text-[11px] text-gray-300">
                      {r.detalhes.map((d, j) => (
                        <li key={j} className="flex items-start gap-1.5">
                          <span className="text-[#ffd166]">›</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {rulesSubTab === 'guia' && (
              <div className="space-y-2.5">
                {ESTEVAM_GM_GUIDE.map((g, i) => (
                  <div key={i} className="bg-[#0a0b10]/90 border border-white/10 rounded-xl p-3 space-y-1">
                    <div className="font-serif font-bold text-[#ffd166] text-xs flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-[#ff8fa3]" />
                      <span>{g.parte}</span>
                    </div>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{g.texto}</p>
                  </div>
                ))}
              </div>
            )}

            {rulesSubTab === 'exemplos' && (
              <div className="space-y-3">
                {ESTEVAM_PLAY_EXAMPLES.map((ex) => (
                  <div key={ex.id} className="bg-[#0a0b10]/90 border border-[#ffd166]/25 rounded-xl p-3 space-y-1.5">
                    <div className="font-serif font-bold text-[#ffd166] text-xs">{ex.titulo}</div>
                    <div className="text-[10px] text-cyan-300 italic">{ex.subtitulo}</div>
                    <div className="space-y-1 pt-1 border-t border-white/5 text-[11px] text-gray-200">
                      {ex.etapas.map((et, j) => (
                        <p key={j} className="leading-snug">• {et}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
