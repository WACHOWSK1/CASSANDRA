'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { PanelGroup, Panel, PanelResizeHandle } from 'react-resizable-panels';
import { useCampaignStore } from '@/store/useCampaignStore';
import { useAdventureStore } from '@/store/useAdventureStore';
import { HydrationGuard } from '@/components/providers/HydrationGuard';
import { AppErrorBoundary } from '@/components/providers/AppErrorBoundary';
import { CampaignSelectMenu } from '@/components/menu/CampaignSelectMenu';
import { TopHeader } from '@/components/layout/TopHeader';
import { ResourcesSidebar } from '@/components/layout/ResourcesSidebar';
import { NPCSidebar } from '@/components/layout/NPCSidebar';
import { SceneCard } from '@/components/scene/SceneCard';
import { TravelOperationsPanel } from '@/components/travel/TravelOperationsPanel';
import { AudioPlayerPanel } from '@/components/audio/AudioPlayerPanel';
import { FloatingAudioBar } from '@/components/audio/FloatingAudioBar';
import { MasterOperationsPanel } from '@/components/operations/MasterOperationsPanel';
import { NPCModal } from '@/components/modals/NPCModal';
import { ItemModal } from '@/components/modals/ItemModal';
import { ExportModal } from '@/components/modals/ExportModal';
import { GripVertical, Music } from 'lucide-react';

const ModuleLoadingScreen = ({ label }: { label: string }) => (
  <div className="flex items-center justify-center h-screen w-screen bg-[#0a0b10]">
    <div className="flex flex-col items-center gap-3 animate-pulse">
      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#9d4edd] to-[#9B1C2E] flex items-center justify-center shadow-[0_0_24px_rgba(157,78,221,0.5)]">
        <span className="text-[#ffd166] text-lg">✦</span>
      </div>
      <span className="text-[#ffd166] font-serif font-bold text-xs tracking-widest uppercase">
        {label}
      </span>
    </div>
  </div>
);

const EstevamDashboard = dynamic(
  () => import('@/components/estevam/EstevamDashboard').then((m) => m.EstevamDashboard),
  { ssr: false, loading: () => <ModuleLoadingScreen label="Carregando A Lista da Tarde..." /> }
);

const ForjaApp = dynamic(
  () => import('@/features/forja/App'),
  { ssr: false, loading: () => <ModuleLoadingScreen label="Abrindo Forja de Ameaças..." /> }
);

function CassandraDashboard() {
  const {
    actView,
    setActView,
    audioViewActive,
    toggleAudioView,
    jumpToNode
  } = useAdventureStore();
  const [showLeftPanel, setShowLeftPanel] = useState(true);
  const [showRightPanel, setShowRightPanel] = useState(true);

  const handleSelectAct = (actNum: number) => {
    setActView(actNum);
    const actFirstNodes: Record<number, string> = {
      1: 'S',
      2: 'M',
      3: 'VER_VERDADE'
    };
    const targetNodeId = actFirstNodes[actNum];
    if (targetNodeId) {
      jumpToNode(targetNodeId);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#0a0b10]">
      {/* Top Header HUD */}
      <TopHeader
        showLeftPanel={showLeftPanel}
        onToggleLeftPanel={() => setShowLeftPanel((v) => !v)}
        showRightPanel={showRightPanel}
        onToggleRightPanel={() => setShowRightPanel((v) => !v)}
      />

      {/* Main Resizable Workspace */}
      <main className="flex-1 overflow-hidden p-2.5">
        <PanelGroup direction="horizontal" className="h-full gap-1">
          {showLeftPanel && (
            <>
              <Panel id="cassandra-left" order={1} defaultSize={20} minSize={14} maxSize={30}>
                <div className="bg-[#141724]/90 backdrop-blur-xl border border-[#9d4edd]/25 rounded-2xl p-3 flex flex-col gap-4 overflow-y-auto h-full shadow-xl scrollbar-thin">
                  <ResourcesSidebar />
                  <NPCSidebar />
                </div>
              </Panel>

              {/* Divisor Redimensionável 1 */}
              <PanelResizeHandle className="w-1.5 hover:w-2 bg-transparent hover:bg-[#9d4edd]/40 rounded-full transition-all flex items-center justify-center cursor-col-resize group">
                <GripVertical className="w-3 h-3 text-gray-600 group-hover:text-[#c77dff] transition-colors" />
              </PanelResizeHandle>
            </>
          )}

          {/* PAINEL CENTRAL: NAVEGAÇÃO, CENA ATUAL, EXPEDIÇÃO DE VIAGEM & MÚSICAS */}
          <Panel id="cassandra-center" order={2} defaultSize={56} minSize={35} className="flex flex-col">
            <div className="flex flex-col gap-2.5 overflow-y-auto h-full px-1 scrollbar-thin">
              {/* Abas de Navegação dos Atos, Viagem e Banco de Músicas */}
              <div className="flex gap-1.5 bg-[#12141c]/90 border border-[#9d4edd]/25 p-1 rounded-xl flex-shrink-0">
                <button
                  onClick={() => handleSelectAct(1)}
                  className={`flex-1 py-1.5 text-xs font-serif font-bold rounded-lg transition-all cursor-pointer ${
                    actView === 1 && !audioViewActive
                      ? 'bg-gradient-to-r from-[#9d4edd]/40 to-[#264653]/50 text-[#ffd166] border border-[#c77dff] shadow-[0_0_12px_rgba(157,78,221,0.3)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Ato I: A Jornada
                </button>

                <button
                  onClick={() => handleSelectAct(2)}
                  className={`flex-1 py-1.5 text-xs font-serif font-bold rounded-lg transition-all cursor-pointer ${
                    actView === 2 && !audioViewActive
                      ? 'bg-gradient-to-r from-[#9d4edd]/40 to-[#264653]/50 text-[#ffd166] border border-[#c77dff] shadow-[0_0_12px_rgba(157,78,221,0.3)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Ato II: O Resgate
                </button>

                <button
                  onClick={() => handleSelectAct(3)}
                  className={`flex-1 py-1.5 text-xs font-serif font-bold rounded-lg transition-all cursor-pointer ${
                    actView === 3 && !audioViewActive
                      ? 'bg-gradient-to-r from-[#9d4edd]/40 to-[#264653]/50 text-[#ffd166] border border-[#c77dff] shadow-[0_0_12px_rgba(157,78,221,0.3)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Ato III: A Verdade & Fuga
                </button>

                <button
                  onClick={toggleAudioView}
                  className={`px-3 py-1.5 text-xs font-serif font-bold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer ${
                    audioViewActive
                      ? 'bg-gradient-to-r from-[#9d4edd] to-[#5a189a] text-white border border-[#c77dff] shadow-[0_0_12px_rgba(157,78,221,0.5)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Music className="w-3.5 h-3.5 text-[#ffd166]" />
                  <span>Banco de Músicas (32 Categorias)</span>
                </button>
              </div>

              {/* Condução da Cena Atual */}
              <SceneCard />

              {/* Painel de Músicas ou Status & Eventos de Viagem */}
              {audioViewActive ? <AudioPlayerPanel /> : <TravelOperationsPanel />}
            </div>
          </Panel>

          {showRightPanel && (
            <>
              {/* Divisor Redimensionável 2 */}
              <PanelResizeHandle className="w-1.5 hover:w-2 bg-transparent hover:bg-[#9d4edd]/40 rounded-full transition-all flex items-center justify-center cursor-col-resize group">
                <GripVertical className="w-3 h-3 text-gray-600 group-hover:text-[#c77dff] transition-colors" />
              </PanelResizeHandle>

              {/* PAINEL DIREITO: OPERAÇÕES DO MESTRE */}
              <Panel id="cassandra-right" order={3} defaultSize={26} minSize={18} maxSize={38}>
                <div className="bg-[#141724]/90 backdrop-blur-xl border border-[#9d4edd]/25 rounded-2xl p-3 flex flex-col gap-3 overflow-y-auto h-full shadow-xl scrollbar-thin">
                  <MasterOperationsPanel />
                </div>
              </Panel>
            </>
          )}
        </PanelGroup>
      </main>

      {/* Barra Inferior Flutuante do Player de Áudio */}
      <FloatingAudioBar />

      {/* Modais Globais */}
      <NPCModal />
      <ItemModal />
      <ExportModal />
    </div>
  );
}

export default function MasterDashboardPage() {
  const { activeCampaign, returnToMenu } = useCampaignStore();

  useEffect(() => {
    if (activeCampaign === 'cassandra') {
      document.title = 'CASSANDRA: O Resgate e a Ascensão Profana | Painel do Mestre';
    } else if (activeCampaign === 'estevam') {
      document.title = 'A LISTA DA TARDE: Resgate de Estevam de Sá | Painel do Mestre';
    } else if (activeCampaign === 'forja') {
      document.title = 'Forja de Ameaças — Criador de Criaturas Tormenta20';
    } else {
      document.title = 'Painel do Mestre Tormenta20 | Selecionar Aventura';
    }
  }, [activeCampaign]);

  return (
    <HydrationGuard>
      <AppErrorBoundary onReturnToMenu={returnToMenu}>
        {activeCampaign === null && <CampaignSelectMenu />}
        {activeCampaign === 'cassandra' && <CassandraDashboard />}
        {activeCampaign === 'estevam' && <EstevamDashboard />}
        {activeCampaign === 'forja' && <ForjaApp onReturnToMenu={returnToMenu} />}
      </AppErrorBoundary>
    </HydrationGuard>
  );
}
