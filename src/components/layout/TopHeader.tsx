'use client';

import React from 'react';
import { useAdventureStore } from '@/store/useAdventureStore';
import { useCampaignStore } from '@/store/useCampaignStore';
import { NPC_DATABASE } from '@/data/adventureData';
import { SESSION_ITEMS } from '@/data/itemsData';
import { 
  Sparkles, 
  RotateCcw, 
  Undo2, 
  Volume2, 
  VolumeX, 
  Scroll, 
  Plus, 
  Minus,
  AlertTriangle,
  Users,
  BookOpen,
  Package,
  Dices,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Swords
} from 'lucide-react';

interface TopHeaderProps {
  showLeftPanel?: boolean;
  onToggleLeftPanel?: () => void;
  showRightPanel?: boolean;
  onToggleRightPanel?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  showLeftPanel = true,
  onToggleLeftPanel,
  showRightPanel = true,
  onToggleRightPanel
}) => {
  const { returnToMenu } = useCampaignStore();
  const { 
    alertLevel, 
    adjustAlert, 
    stepBack, 
    resetSession, 
    soundEnabled, 
    toggleSound, 
    setExportModalOpen, 
    openNPCModal,
    openItemModal,
    setActiveRightTab,
    activeCombatNPCId,
    setActiveCombatNPC,
    closeActiveCombat,
    customNPCs,
    history 
  } = useAdventureStore();

  const totalNpcs = Object.keys(NPC_DATABASE).length + Object.keys(customNPCs || {}).length;
  const totalItems = Object.keys(SESSION_ITEMS).length;

  const getAlertColor = () => {
    if (alertLevel >= 5) return 'text-[#ff4d6d]';
    if (alertLevel >= 3) return 'text-[#ffd166]';
    return 'text-[#2ec4b6]';
  };

  return (
    <header className="bg-[#12141c]/95 backdrop-blur-md border-b border-[#9d4edd]/25 px-5 py-2.5 flex items-center justify-between z-50 shadow-2xl flex-shrink-0">
      {/* Brand / Logo + Voltar ao Menu Inicial */}
      <div className="flex items-center gap-3">
        <button
          onClick={returnToMenu}
          className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-[#9d4edd]/30 border border-[#c77dff]/30 hover:border-[#ffd166] text-xs font-bold text-gray-200 hover:text-[#ffd166] flex items-center gap-1.5 transition-all cursor-pointer"
          title="Voltar ao Menu Inicial para trocar de aventura"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden xl:inline">Aventuras</span>
        </button>

        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#9d4edd] to-[#e63946] flex items-center justify-center text-white shadow-[0_0_15px_rgba(157,78,221,0.5)] border border-[#c77dff]/50">
          <Sparkles className="w-5 h-5 text-amber-200" />
        </div>
        <div>
          <h1 className="font-serif font-bold text-sm tracking-wider text-[#ffd166] drop-shadow">
            CASSANDRA: O RESGATE
          </h1>
          <span className="text-[11px] text-[#9aa0b4] tracking-wide block">
            Painel Tático do Mestre • Next.js & Tormenta20
          </span>
        </div>
      </div>

      {/* HUD Central: Medidor de Alerta (Clique para abrir painel de Alertas) */}
      <div 
        onClick={() => setActiveRightTab('alertas')}
        className="flex items-center gap-3 bg-[#0a0b10]/90 px-4 py-1.5 rounded-full border border-[#9d4edd]/40 cursor-pointer hover:border-[#ffd166] transition-all shadow-md group"
        title="Clique para ver consequências detalhadas do Alerta no painel direito"
      >
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#9aa0b4] uppercase group-hover:text-[#ffd166]">
          <AlertTriangle className={`w-4 h-4 ${getAlertColor()}`} />
          <span>Alerta:</span>
        </div>
        <span className={`font-mono font-bold text-xs ${getAlertColor()}`}>
          Nível {alertLevel}
        </span>
        
        {/* Pips de Alerta 0-6 */}
        <div className="flex items-center gap-1">
          {[0, 1, 2, 3, 4, 5, 6].map((level) => {
            const isFilled = level <= alertLevel;
            let bgClass = "bg-[#252836] border-[#3c4055]";
            if (isFilled) {
              if (level === 0) bgClass = "bg-[#2ec4b6] border-[#48cae4] shadow-[0_0_8px_rgba(46,196,182,0.6)]";
              else if (level <= 2) bgClass = "bg-[#e0a96d] border-[#ffd166] shadow-[0_0_8px_rgba(224,169,109,0.6)]";
              else if (level <= 4) bgClass = "bg-[#d62828] border-[#e63946] shadow-[0_0_10px_rgba(214,40,40,0.7)]";
              else bgClass = "bg-[#9d0208] border-[#ff4d6d] shadow-[0_0_14px_rgba(255,77,109,0.9)] alert-pulse-animation";
            }
            return (
              <div 
                key={level} 
                className={`w-3 h-3 rounded-full border transition-all ${bgClass}`}
                title={`Alerta Nível ${level}`}
              />
            );
          })}
        </div>

        {/* Controles de Alerta */}
        <div className="flex gap-1 ml-1" onClick={(e) => e.stopPropagation()}>
          <button 
            onClick={() => {
              adjustAlert(-1);
              setActiveRightTab('alertas');
            }} 
            disabled={alertLevel <= 0}
            className="w-5 h-5 rounded bg-white/10 hover:bg-[#9d4edd] text-white flex items-center justify-center text-xs transition-colors disabled:opacity-30"
            title="Reduzir Alerta (-1)"
          >
            <Minus className="w-3 h-3" />
          </button>
          <button 
            onClick={() => {
              adjustAlert(1);
              setActiveRightTab('alertas');
            }} 
            disabled={alertLevel >= 6}
            className="w-5 h-5 rounded bg-white/10 hover:bg-[#9d4edd] text-white flex items-center justify-center text-xs transition-colors disabled:opacity-30"
            title="Aumentar Alerta (+1)"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Ações do Mestre */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {onToggleLeftPanel && (
          <button
            onClick={onToggleLeftPanel}
            className={`px-2 py-1.5 text-xs font-bold rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
              showLeftPanel
                ? 'bg-[#9d4edd]/25 border-[#c77dff]/50 text-white'
                : 'bg-white/5 border-white/15 text-gray-400 hover:text-white'
            }`}
            title={showLeftPanel ? 'Ocultar painel lateral de NPCs, Criaturas e Inventário' : 'Mostrar painel lateral de NPCs, Criaturas e Inventário'}
          >
            {showLeftPanel ? <PanelLeftClose className="w-3.5 h-3.5 text-[#ffd166]" /> : <PanelLeftOpen className="w-3.5 h-3.5 text-[#ffd166]" />}
            <span className="hidden 2xl:inline">NPCs</span>
          </button>
        )}

        <button
          onClick={() => (activeCombatNPCId ? closeActiveCombat() : setActiveCombatNPC('cassandra'))}
          className={`px-2.5 py-1.5 text-xs font-bold rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
            activeCombatNPCId
              ? 'bg-gradient-to-r from-[#e63946] to-[#9d0208] text-white border-[#ffd166] shadow-[0_0_10px_rgba(230,57,70,0.4)]'
              : 'bg-white/5 hover:bg-[#e63946]/25 border-[#e63946]/40 text-gray-200 hover:text-white'
          }`}
          title={activeCombatNPCId ? 'Fechar Arena Central de Combate' : 'Abrir Arena Central de Combate'}
        >
          <Swords className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden xl:inline">{activeCombatNPCId ? 'Fechar Arena' : 'Arena'}</span>
        </button>

        <button 
          onClick={() => openNPCModal('cassandra')}
          className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-[#9d4edd] to-[#5a189a] hover:from-[#c77dff] hover:to-[#9d4edd] text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(157,78,221,0.4)] border border-[#ffd166]/40 transition-all cursor-pointer"
          title={`Abrir Compêndio de Fichas dos Personagens (${totalNpcs} Fichas T20)`}
        >
          <Users className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden sm:inline">Fichas ({totalNpcs})</span>
        </button>

        <button 
          onClick={() => openItemModal('ordem_helena')}
          className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-[#e0a96d]/40 to-[#996515]/60 hover:from-[#ffd166]/60 hover:to-[#e0a96d]/60 text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(255,209,102,0.3)] border border-[#ffd166]/50 transition-all cursor-pointer"
          title={`Abrir Compêndio de Itens, Documentos e Artefatos (${totalItems} Itens T20)`}
        >
          <Package className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden lg:inline">Itens ({totalItems})</span>
        </button>

        <button 
          onClick={() => setActiveRightTab('documentos')}
          className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-[#2a9d8f] to-[#264653] hover:from-[#2ec4b6] hover:to-[#2a9d8f] text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(42,157,143,0.4)] border border-[#48cae4]/40 transition-all cursor-pointer"
          title="Consultar Documentos de Regras (Alerta e Antimagia)"
        >
          <BookOpen className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden xl:inline">Regras</span>
        </button>

        <button 
          onClick={() => setActiveRightTab('dados')}
          className="px-2.5 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-[#9d4edd] to-[#5a189a] hover:from-[#c77dff] hover:to-[#9d4edd] text-white flex items-center gap-1.5 shadow-[0_0_12px_rgba(157,78,221,0.5)] border border-[#ffd166]/50 transition-all cursor-pointer"
          title="Abrir Rolador de Dados e Painel de Auditoria Estatística"
        >
          <Dices className="w-3.5 h-3.5 text-[#ffd166]" />
          <span className="hidden lg:inline">Dados</span>
        </button>

        <button
          onClick={() => setExportModalOpen(true)}
          className="p-1.5 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/15 border border-[#ffd166]/35 text-[#ffd166] flex items-center gap-1 transition-all cursor-pointer"
          title="Ver / Exportar Crônica Completa da Sessão (.md)"
        >
          <Scroll className="w-3.5 h-3.5" />
        </button>

        {onToggleRightPanel && (
          <button
            onClick={onToggleRightPanel}
            className={`p-1.5 text-xs font-bold rounded-lg border flex items-center transition-all cursor-pointer ${
              showRightPanel
                ? 'bg-[#9d4edd]/25 border-[#c77dff]/50 text-white'
                : 'bg-white/5 border-white/15 text-gray-400 hover:text-white'
            }`}
            title={showRightPanel ? 'Ocultar painel direito de operações' : 'Mostrar painel direito de operações'}
          >
            {showRightPanel ? <PanelRightClose className="w-3.5 h-3.5 text-[#ffd166]" /> : <PanelRightOpen className="w-3.5 h-3.5 text-[#ffd166]" />}
          </button>
        )}

        <button 
          onClick={stepBack}
          disabled={history.length <= 1}
          className="p-1.5 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/15 border border-[#9d4edd]/30 text-[#f0f2f5] flex items-center gap-1 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          title="Desfazer último passo"
        >
          <Undo2 className="w-3.5 h-3.5 text-[#c77dff]" />
        </button>

        <button 
          onClick={toggleSound}
          className="p-1.5 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/15 border border-[#9d4edd]/30 text-[#f0f2f5] flex items-center gap-1 transition-all cursor-pointer"
          title={soundEnabled ? 'Silenciar efeitos' : 'Ativar efeitos'}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[#2ec4b6]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-gray-500" />
          )}
        </button>

        <button 
          onClick={() => {
            if (confirm("Deseja reiniciar toda a sessão do zero?")) {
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
