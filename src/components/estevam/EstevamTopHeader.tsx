'use client';

import React from 'react';
import { useCampaignStore } from '@/store/useCampaignStore';
import { useEstevamStore } from '@/store/useEstevamStore';
import { formatKannilarClock, ESTEVAM_ALARM_RULES } from '@/data/estevamRulesData';
import { ESTEVAM_NPC_DATABASE } from '@/data/estevamData';
import {
  LayoutGrid,
  Scroll,
  Clock,
  AlertTriangle,
  Plus,
  Minus,
  Users,
  Package,
  FileText,
  Undo2,
  RotateCcw,
  Download,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Swords
} from 'lucide-react';

interface EstevamTopHeaderProps {
  showLeftPanel?: boolean;
  onToggleLeftPanel?: () => void;
  showRightPanel?: boolean;
  onToggleRightPanel?: () => void;
}

export const EstevamTopHeader: React.FC<EstevamTopHeaderProps> = ({
  showLeftPanel = true,
  onToggleLeftPanel,
  showRightPanel = true,
  onToggleRightPanel
}) => {
  const { returnToMenu } = useCampaignStore();
  const {
    clockMinutes,
    advanceClock,
    alarmLevel,
    adjustAlarm,
    setActiveRightTab,
    openNPCModal,
    openItemModal,
    setEditalModalOpen,
    setExportModalOpen,
    activeCombatNPCId,
    setActiveCombatNPC,
    closeActiveCombat,
    stepBack,
    resetSession,
    history,
    customNPCs
  } = useEstevamStore();

  const totalNpcs = Object.keys(ESTEVAM_NPC_DATABASE).length + Object.keys(customNPCs || {}).length;

  const clockFmt = formatKannilarClock(clockMinutes);
  const alarmRule = ESTEVAM_ALARM_RULES[alarmLevel] || ESTEVAM_ALARM_RULES[0];

  const getAlarmColor = () => {
    if (alarmLevel >= 4) return 'text-[#ff4d6d]';
    if (alarmLevel === 3) return 'text-orange-400';
    if (alarmLevel >= 1) return 'text-[#ffd166]';
    return 'text-[#2ec4b6]';
  };

  return (
    <header className="bg-[#161015]/95 backdrop-blur-md border-b border-[#e63946]/30 px-4 py-2 flex items-center justify-between gap-2 z-50 shadow-2xl flex-shrink-0 flex-wrap">
      {/* Esquerda: Voltar ao Menu + Marca */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={returnToMenu}
          className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-[#e63946]/30 border border-[#ffd166]/30 hover:border-[#ffd166] text-xs font-bold text-gray-200 hover:text-[#ffd166] flex items-center gap-1.5 transition-all cursor-pointer"
          title="Voltar ao Menu Inicial para trocar de aventura"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden xl:inline">Aventuras</span>
        </button>

        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#9d0208] to-[#5a1015] flex items-center justify-center text-[#ffd166] shadow-[0_0_15px_rgba(230,57,70,0.45)] border border-[#ffd166]/45 flex-shrink-0">
          <Scroll className="w-5 h-5" />
        </div>

        <div>
          <h1 className="font-serif font-bold text-sm tracking-wider text-[#ffd166] drop-shadow leading-tight">
            A LISTA DA TARDE
          </h1>
          <span className="text-[11px] text-[#e0b8bd] tracking-wide block">
            Resgate de Estevam de Sá • Kannilar (T20 • 7º Nível)
          </span>
        </div>
      </div>

      {/* Centro: Relógio de 26h + Alarme 0–4 */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Relógio de Kannilar */}
        <div
          onClick={() => setActiveRightTab('relogio')}
          className="flex items-center gap-2 bg-[#0a0b10]/90 px-3 py-1.5 rounded-full border border-[#ffd166]/35 cursor-pointer hover:border-[#ffd166] transition-all shadow-md"
          title="Clique para abrir controle completo do Relógio e Marcos"
        >
          <Clock className={`w-4 h-4 ${clockFmt.isPastExecution ? 'text-[#ff4d6d] alert-pulse-animation' : 'text-[#ffd166]'}`} />
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono font-bold text-xs text-white">
              Dia {clockFmt.day} • {clockFmt.time}
            </span>
            <span className="text-[10px] font-mono text-amber-300/90 hidden md:inline">
              ({clockFmt.remainingText})
            </span>
          </div>

          <div className="flex items-center gap-1 ml-1" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => advanceClock(15)}
              className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-[#e0a96d] hover:text-gray-950 text-[10px] font-mono font-bold text-amber-200 transition-colors"
              title="Avançar +15 min (1 linha no mapa)"
            >
              +15m
            </button>
            <button
              onClick={() => advanceClock(30)}
              className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-[#e0a96d] hover:text-gray-950 text-[10px] font-mono font-bold text-amber-200 transition-colors"
              title="Avançar +30 min (visita / entrada)"
            >
              +30m
            </button>
          </div>
        </div>

        {/* Medidor de Alarme Purista (0–4) */}
        <div
          onClick={() => setActiveRightTab('relogio')}
          className="flex items-center gap-2 bg-[#0a0b10]/90 px-3 py-1.5 rounded-full border border-[#e63946]/40 cursor-pointer hover:border-[#ffd166] transition-all shadow-md"
          title={`Alarme ${alarmLevel}/4 (${alarmRule.nome}) — Rota do carro: ${alarmRule.tabuleta}`}
        >
          <AlertTriangle className={`w-4 h-4 ${getAlarmColor()}`} />
          <span className={`font-mono font-bold text-xs ${getAlarmColor()}`}>
            Alarme {alarmLevel}/4
          </span>
          <span className="text-[10px] text-gray-400 hidden lg:inline">
            • {alarmRule.nome}
          </span>

          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4].map((lvl) => {
              const isFilled = lvl <= alarmLevel;
              let bgClass = 'bg-[#252836] border-[#3c4055]';
              if (isFilled) {
                if (lvl === 0) bgClass = 'bg-[#2ec4b6] border-[#48cae4]';
                else if (lvl <= 2) bgClass = 'bg-[#e0a96d] border-[#ffd166]';
                else if (lvl === 3) bgClass = 'bg-orange-500 border-orange-300 shadow-[0_0_8px_rgba(249,115,22,0.7)]';
                else bgClass = 'bg-[#9d0208] border-[#ff4d6d] shadow-[0_0_12px_rgba(255,77,109,0.9)] alert-pulse-animation';
              }
              return (
                <div
                  key={lvl}
                  className={`w-2.5 h-2.5 rounded-full border transition-all ${bgClass}`}
                  title={`Alarme ${lvl}: ${ESTEVAM_ALARM_RULES[lvl].nome}`}
                />
              );
            })}
          </div>

          <div className="flex gap-1 ml-0.5" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => adjustAlarm(-1)}
              disabled={alarmLevel <= 0}
              className="w-5 h-5 rounded bg-white/10 hover:bg-[#e63946] text-white flex items-center justify-center disabled:opacity-30 transition-colors"
              title="Reduzir Alarme (-1)"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              onClick={() => adjustAlarm(1)}
              disabled={alarmLevel >= 4}
              className="w-5 h-5 rounded bg-white/10 hover:bg-[#e63946] text-white flex items-center justify-center disabled:opacity-30 transition-colors"
              title="Aumentar Alarme (+1)"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Direita: Ações Rápidas do Mestre */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {onToggleLeftPanel && (
          <button
            onClick={onToggleLeftPanel}
            className={`px-2 py-1.5 text-xs font-bold rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
              showLeftPanel
                ? 'bg-[#b91c1c]/30 border-[#ffd166]/45 text-white'
                : 'bg-white/5 border-white/15 text-gray-400 hover:text-white'
            }`}
            title={showLeftPanel ? 'Ocultar painel lateral de NPCs, Guarda e Marcos' : 'Mostrar painel lateral de NPCs, Guarda e Marcos'}
          >
            {showLeftPanel ? <PanelLeftClose className="w-3.5 h-3.5 text-[#ffd166]" /> : <PanelLeftOpen className="w-3.5 h-3.5 text-[#ffd166]" />}
            <span className="hidden 2xl:inline">NPCs</span>
          </button>
        )}

        <button
          onClick={() => (activeCombatNPCId ? closeActiveCombat() : setActiveCombatNPC('ilse_marven'))}
          className={`px-2.5 py-1.5 text-xs font-bold rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
            activeCombatNPCId
              ? 'bg-gradient-to-r from-[#e63946] to-[#9d0208] text-white border-[#ffd166] shadow'
              : 'bg-white/5 hover:bg-[#b91c1c]/35 border-[#e63946]/40 text-gray-200 hover:text-white'
          }`}
          title={activeCombatNPCId ? 'Fechar Arena Central de Combate' : 'Abrir Arena Central de Combate'}
        >
          <Swords className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden xl:inline">{activeCombatNPCId ? 'Fechar Arena' : 'Arena'}</span>
        </button>

        <button
          onClick={() => setEditalModalOpen(true)}
          className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-[#b91c1c] to-[#7f1d1d] hover:from-[#e63946] hover:to-[#9d0208] text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(230,57,70,0.4)] border border-[#ffd166]/50 transition-all cursor-pointer"
          title="Abrir Edital da Praça da Chamada para entregar/mostrar aos jogadores (p. 32)"
        >
          <FileText className="w-3.5 h-3.5 text-[#ffd166]" />
          <span>Edital p. 32</span>
        </button>

        <button
          onClick={() => openNPCModal('ilse_marven', 'combate')}
          className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-[#9d4edd]/80 to-[#5a189a]/80 hover:from-[#c77dff] hover:to-[#9d4edd] text-white flex items-center gap-1.5 border border-[#ffd166]/35 transition-all cursor-pointer"
          title={`Abrir Acervo de Fichas T20 & Guia de Interpretação (${totalNpcs} Fichas)`}
        >
          <Users className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden sm:inline">Fichas ({totalNpcs})</span>
        </button>

        <button
          onClick={() => openItemModal('comunicador_cobre')}
          className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-[#e0a96d]/35 to-[#996515]/55 hover:from-[#ffd166]/55 hover:to-[#e0a96d]/55 text-white flex items-center gap-1.5 border border-[#ffd166]/45 transition-all cursor-pointer"
          title="Abrir Itens, Documentos & Chaves de Kannilar"
        >
          <Package className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden lg:inline">Itens</span>
        </button>

        <button
          onClick={() => setExportModalOpen(true)}
          className="p-1.5 text-xs rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-[#ffd166] transition-all cursor-pointer"
          title="Exportar Folha do Mestre & Crônica (.md)"
        >
          <Download className="w-4 h-4" />
        </button>

        {onToggleRightPanel && (
          <button
            onClick={onToggleRightPanel}
            className={`p-1.5 text-xs font-bold rounded-lg border flex items-center transition-all cursor-pointer ${
              showRightPanel
                ? 'bg-[#b91c1c]/30 border-[#ffd166]/45 text-white'
                : 'bg-white/5 border-white/15 text-gray-400 hover:text-white'
            }`}
            title={showRightPanel ? 'Ocultar painel direito (Relógio, Folha p. 31, Dados)' : 'Mostrar painel direito (Relógio, Folha p. 31, Dados)'}
          >
            {showRightPanel ? <PanelRightClose className="w-3.5 h-3.5 text-[#ffd166]" /> : <PanelRightOpen className="w-3.5 h-3.5 text-[#ffd166]" />}
          </button>
        )}

        <button
          onClick={stepBack}
          disabled={history.length <= 1}
          className="p-1.5 text-xs rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-gray-200 transition-all disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          title="Desfazer último passo"
        >
          <Undo2 className="w-4 h-4 text-[#ffd166]" />
        </button>

        <button
          onClick={() => {
            if (confirm('Deseja reiniciar toda a sessão de A LISTA DA TARDE do zero?')) {
              resetSession();
            }
          }}
          className="p-1.5 text-xs rounded-lg bg-[#e63946]/20 hover:bg-[#e63946] text-[#ff758f] hover:text-white border border-[#e63946]/40 transition-all cursor-pointer"
          title="Reiniciar Sessão"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
