'use client';

import React, { useState } from 'react';
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';
import { useEstevamStore } from '@/store/useEstevamStore';
import { ESTEVAM_PARTS } from '@/data/estevamData';
import { EstevamTopHeader } from './EstevamTopHeader';
import { EstevamLeftSidebar } from './EstevamLeftSidebar';
import { EstevamSceneCard } from './EstevamSceneCard';
import { EstevamMapsPanel } from './EstevamMapsPanel';
import { EstevamRightPanel } from './EstevamRightPanel';
import { EstevamEditalModal } from './EstevamEditalModal';
import { EstevamNPCModal } from './EstevamNPCModal';
import { EstevamItemModal } from './EstevamItemModal';
import { EstevamExportModal } from './EstevamExportModal';
import { AudioPlayerPanel } from '@/components/audio/AudioPlayerPanel';
import { FloatingAudioBar } from '@/components/audio/FloatingAudioBar';
import { GripVertical, Music } from 'lucide-react';

export const EstevamDashboard: React.FC = () => {
  const { partView, setPartView, audioViewActive, toggleAudioView, jumpToNode } = useEstevamStore();
  const [showLeftPanel, setShowLeftPanel] = useState(true);
  const [showRightPanel, setShowRightPanel] = useState(true);

  const handleSelectPart = (partId: number) => {
    setPartView(partId);
    const found = ESTEVAM_PARTS.find((p) => p.id === partId);
    if (found) {
      jumpToNode(found.firstNodeId);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0c090e]">
      {/* Header Tático de Kannilar */}
      <EstevamTopHeader
        showLeftPanel={showLeftPanel}
        onToggleLeftPanel={() => setShowLeftPanel((v) => !v)}
        showRightPanel={showRightPanel}
        onToggleRightPanel={() => setShowRightPanel((v) => !v)}
      />

      {/* Workspace Redimensionável de 3 Colunas */}
      <main className="flex-1 overflow-hidden p-2.5">
        <PanelGroup direction="horizontal" className="h-full gap-1">
          {/* PAINEL ESQUERDO: MARCOS, PROVAS & GUARDA/ALIADOS */}
          {showLeftPanel && (
            <>
              <Panel id="estevam-left" order={1} defaultSize={20} minSize={15} maxSize={30}>
                <div className="bg-[#161118]/90 backdrop-blur-xl border border-[#e63946]/25 rounded-2xl p-3 flex flex-col gap-4 overflow-y-auto h-full shadow-xl scrollbar-thin">
                  <EstevamLeftSidebar />
                </div>
              </Panel>

              <PanelResizeHandle className="w-1.5 hover:w-2 bg-transparent hover:bg-[#e63946]/40 rounded-full transition-all flex items-center justify-center cursor-col-resize group">
                <GripVertical className="w-3 h-3 text-gray-600 group-hover:text-[#ffd166] transition-colors" />
              </PanelResizeHandle>
            </>
          )}

          {/* PAINEL CENTRAL: ABAS DAS 5 PARTES + CENA ATUAL + MAPAS TÁTICOS / MÚSICAS */}
          <Panel id="estevam-center" order={2} defaultSize={54} minSize={35} className="flex flex-col">
            <div className="flex flex-col gap-2.5 overflow-y-auto h-full px-1 scrollbar-thin">
              {/* Abas das 5 Partes + Epílogo + Banco de Músicas */}
              <div className="flex gap-1 bg-[#140f16]/95 border border-[#e63946]/25 p-1 rounded-xl flex-shrink-0 overflow-x-auto scrollbar-thin">
                {ESTEVAM_PARTS.map((part) => {
                  const isActive = partView === part.id && !audioViewActive;
                  return (
                    <button
                      key={part.id}
                      onClick={() => handleSelectPart(part.id)}
                      className={`flex-1 py-1.5 px-2 text-[11px] font-serif font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#b91c1c]/80 to-[#7f1d1d]/90 text-[#ffd166] border border-[#ffd166]/70 shadow-[0_0_12px_rgba(230,57,70,0.35)]'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {part.shortLabel}
                    </button>
                  );
                })}

                <button
                  onClick={toggleAudioView}
                  className={`px-2.5 py-1.5 text-[11px] font-serif font-bold rounded-lg flex items-center gap-1 whitespace-nowrap transition-all cursor-pointer ${
                    audioViewActive
                      ? 'bg-gradient-to-r from-[#9d4edd] to-[#5a189a] text-white border border-[#c77dff] shadow'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Music className="w-3.5 h-3.5 text-[#ffd166]" />
                  <span>Músicas</span>
                </button>
              </div>

              {/* Card Principal da Cena Atual */}
              <EstevamSceneCard />

              {/* Painel de Músicas ou Mapas Táticos de Kannilar */}
              {audioViewActive ? <AudioPlayerPanel /> : <EstevamMapsPanel />}
            </div>
          </Panel>

          {/* PAINEL DIREITO: RELÓGIO & ALARME, FOLHA P. 31, DADOS CSPRNG & REGRAS */}
          {showRightPanel && (
            <>
              <PanelResizeHandle className="w-1.5 hover:w-2 bg-transparent hover:bg-[#e63946]/40 rounded-full transition-all flex items-center justify-center cursor-col-resize group">
                <GripVertical className="w-3 h-3 text-gray-600 group-hover:text-[#ffd166] transition-colors" />
              </PanelResizeHandle>

              <Panel id="estevam-right" order={3} defaultSize={26} minSize={18} maxSize={38}>
                <div className="bg-[#161118]/90 backdrop-blur-xl border border-[#e63946]/25 rounded-2xl p-3 flex flex-col gap-3 overflow-y-auto h-full shadow-xl scrollbar-thin">
                  <EstevamRightPanel />
                </div>
              </Panel>
            </>
          )}
        </PanelGroup>
      </main>

      {/* Player de Áudio Flutuante Compartilhado */}
      <FloatingAudioBar />

      {/* Modais de A Lista da Tarde */}
      <EstevamEditalModal />
      <EstevamNPCModal />
      <EstevamItemModal />
      <EstevamExportModal />
    </div>
  );
};
