'use client';

import React, { useState } from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import { ESTEVAM_NPC_DATABASE } from '@/data/estevamData';
import { EstevamFlags } from '@/types/estevam';
import {
  CheckSquare,
  Square,
  Package,
  Swords,
  Users,
  BookOpen,
  FileText,
  Sparkles,
  Skull,
  ChevronDown,
  ChevronUp,
  X,
  Flame,
  Trash2
} from 'lucide-react';

const CHECKLIST_ITEMS: { key: keyof EstevamFlags; label: string; hint: string }[] = [
  { key: 'abrigoDisponivel', label: 'Abrigo de Severina', hint: 'Depósito p/ 5 + sala de farinha (p. 11)' },
  { key: 'cestasEnfermaria', label: 'Cestas da Enfermaria', hint: 'Entrada p/ 2 na recepção da prisão (p. 11)' },
  { key: 'galeriaPreparada', label: 'Galeria Preparada', hint: 'Grade aberta + elevador + 1 sucesso p. 24 (p. 12)' },
  { key: 'celaLocalizada', label: 'Cela C-7 Localizada', hint: 'Tessa, Dário ou Lídia confirmaram (p. 6)' },
  { key: 'canhotoDario', label: 'Canhoto de Dário', hint: 'Reduz registro da guia p/ 30 min (p. 13)' },
  { key: 'salaPreparada', label: 'Enfermaria Preparada', hint: 'Pacientes de Lídia atendidos (p. 15)' },
  { key: 'guiaRegistrada', label: 'Guia Médica Registrada', hint: 'Exame de 30 min ou pausa de 5 min (p. 15)' },
  { key: 'estevamLivre', label: 'Estevam Livre', hint: 'Fora da cela/custódia (p. 17–22)' },
  { key: 'carroParado', label: 'Carro-Jaula Parado', hint: 'Escolta detida na curva (p. 20)' },
  { key: 'portaoFechado', label: 'Portão Fechado (Al. 4)', hint: 'Saída somente pela Galeria F (p. 5)' }
];

const QUICK_ITEMS = [
  { id: 'comunicador_cobre', name: 'Comunicador de Cobre', badge: 'Yuvalin' },
  { id: 'edital_praca', name: 'Edital das 15h (p. 32)', badge: 'Pos. 07' },
  { id: 'cestas_severina', name: 'Cestas & Recibo', badge: 'Recepção' },
  { id: 'canhoto_dario', name: 'Canhoto Numerado', badge: '30 min' },
  { id: 'guia_medica_lidia', name: 'Guia Médica de Lídia', badge: 'Exame' },
  { id: 'molho_chaves_cadeia', name: 'Chaves das Grades', badge: 'Pátio' },
  { id: 'chave_carro_ilse', name: 'Chave do Carro/Fila', badge: 'Ilse' }
];

export const EstevamLeftSidebar: React.FC = () => {
  const {
    flags,
    toggleFlag,
    openItemModal,
    setEditalModalOpen,
    openNPCModal,
    setActiveCombatNPC,
    closeActiveCombat,
    activeCombatNPCId,
    defeatedGuards,
    creatureCombatStates,
    customNPCs,
    removeCustomNPC
  } = useEstevamStore();

  const [npcTab, setNpcTab] = useState<'ameacas' | 'aliados' | 'forja'>('ameacas');
  const [marcosOpen, setMarcosOpen] = useState(true);
  const [itensOpen, setItensOpen] = useState(true);
  const [npcsOpen, setNpcsOpen] = useState(true);

  const baseNpcs = Object.values(ESTEVAM_NPC_DATABASE);
  const forjaNpcs = Object.values(customNPCs || {});
  const totalNpcsCount = baseNpcs.length + forjaNpcs.length;
  const threatNpcs = baseNpcs.filter((n) => n.category === 'ameaca' || n.category === 'antagonista');
  const allyNpcs = baseNpcs.filter((n) => n.category === 'aliado' || n.category === 'coadjuvante');
  const displayedNpcs = npcTab === 'ameacas' ? threatNpcs : npcTab === 'aliados' ? allyNpcs : forjaNpcs;

  return (
    <div className="flex flex-col gap-4">
      {/* 1. CHECKLIST OPERACIONAL (FOLHA P. 31) */}
      <div>
        <button
          onClick={() => setMarcosOpen(!marcosOpen)}
          className="w-full flex items-center justify-between pb-1.5 mb-2 border-b border-[#e0a96d]/25 text-[#ffd166] text-xs font-serif font-bold tracking-wider uppercase cursor-pointer hover:text-white transition-colors"
          title={marcosOpen ? 'Ocultar marcos do resgate' : 'Mostrar marcos do resgate'}
        >
          <div className="flex items-center gap-1.5">
            <CheckSquare className="w-3.5 h-3.5" />
            <span>Marcos do Resgate</span>
          </div>
          <span className="text-[10px] font-mono text-gray-400 normal-case flex items-center gap-1">
            <span>{Object.values(flags).filter(Boolean).length} ativos</span>
            {marcosOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </span>
        </button>

        {marcosOpen && (
        <div className="grid grid-cols-1 gap-1">
          {CHECKLIST_ITEMS.map((item) => {
            const active = flags[item.key];
            return (
              <button
                key={item.key}
                onClick={() => toggleFlag(item.key)}
                className={`w-full px-2.5 py-1.5 rounded-lg border text-xs flex items-center justify-between gap-2 text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2a9d8f]/20 border-[#2ec4b6]/50 text-white shadow-[0_0_8px_rgba(46,196,182,0.18)]'
                    : 'bg-[#0a0b10]/60 hover:bg-[#1a151b] border-white/5 text-gray-400'
                }`}
                title={item.hint}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  {active ? (
                    <CheckSquare className="w-3.5 h-3.5 text-[#2ec4b6] flex-shrink-0" />
                  ) : (
                    <Square className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                  )}
                  <span className={`truncate font-medium ${active ? 'text-emerald-100' : 'text-gray-300'}`}>
                    {item.label}
                  </span>
                </div>
                {active && (
                  <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#2ec4b6]/20 text-[#48cae4] flex-shrink-0">
                    OK
                  </span>
                )}
              </button>
            );
          })}
        </div>
        )}
      </div>

      {/* 2. DOCUMENTOS & ITENS CHAVE */}
      <div>
        <div className="flex items-center justify-between pb-1.5 mb-2 border-b border-[#e0a96d]/25 text-[#ffd166] text-xs font-serif font-bold tracking-wider uppercase">
          <button
            onClick={() => setItensOpen(!itensOpen)}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <Package className="w-3.5 h-3.5" />
            <span>Provas & Itens</span>
            {itensOpen ? <ChevronUp className="w-3.5 h-3.5 text-gray-400" /> : <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
          </button>
          <button
            onClick={() => openItemModal('comunicador_cobre')}
            className="text-[10px] text-[#ff8fa3] hover:text-[#ffd166] hover:underline font-mono normal-case cursor-pointer"
          >
            Ver Todos ›
          </button>
        </div>

        {itensOpen && (
        <>

        <button
          onClick={() => setEditalModalOpen(true)}
          className="w-full mb-2 py-2 px-3 rounded-xl bg-gradient-to-r from-[#8b1e24]/60 to-[#5a1015]/70 hover:from-[#b91c1c]/80 hover:to-[#7f1d1d]/80 border border-[#ffd166]/45 text-white font-serif font-bold text-xs flex items-center justify-between shadow-md transition-all cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#ffd166]" />
            <span>Handout: Edital (p. 32)</span>
          </span>
          <span className="text-[10px] text-[#ffd166] font-mono">Mostrar ↗</span>
        </button>

        <div className="space-y-1">
          {QUICK_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => openItemModal(item.id)}
              className="w-full px-2.5 py-1.5 rounded-lg bg-[#0a0b10]/60 hover:bg-[#20141a] border border-white/5 hover:border-[#ffd166]/35 text-xs flex items-center justify-between text-left transition-all cursor-pointer group"
            >
              <span className="text-gray-300 group-hover:text-[#ffd166] truncate flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#e0a96d]/70 flex-shrink-0" />
                <span className="truncate">{item.name}</span>
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-400 flex-shrink-0">
                {item.badge}
              </span>
            </button>
          ))}
        </div>
        </>
        )}
      </div>

      {/* 3. GUARDA DE KANNILAR & ALIADOS (ARENA CENTRAL DE COMBATE) */}
      <div className="flex flex-col gap-2">
        <button
          onClick={() => {
            if (activeCombatNPCId) {
              closeActiveCombat();
            } else if (npcTab === 'forja' && forjaNpcs.length > 0) {
              setActiveCombatNPC(forjaNpcs[0].id);
            } else {
              setActiveCombatNPC('ilse_marven');
            }
          }}
          className={`w-full py-2 px-3 rounded-xl text-white font-serif font-bold text-xs flex items-center justify-between shadow-[0_0_15px_rgba(230,57,70,0.35)] border transition-all cursor-pointer ${
            activeCombatNPCId
              ? 'bg-gradient-to-r from-[#e63946] to-[#9d0208] border-[#ffd166]'
              : 'bg-gradient-to-r from-[#b91c1c] via-[#9d0208] to-[#5a1015] hover:from-[#e63946] hover:to-[#9d0208] border-[#ffd166]/45'
          }`}
          title={activeCombatNPCId ? 'Fechar Arena de Combate ativa' : 'Abrir Arena Central de Combate'}
        >
          <span className="flex items-center gap-1.5">
            {activeCombatNPCId ? <X className="w-4 h-4 text-[#ffd166]" /> : <Swords className="w-4 h-4 text-[#ffd166]" />}
            <span>{activeCombatNPCId ? 'Fechar Arena Ativa' : 'Abrir Arena T20'}</span>
          </span>
          <span className="text-[10px] bg-black/40 px-2 py-0.5 rounded-full text-[#ffd166] font-mono">
            {totalNpcsCount} Fichas
          </span>
        </button>

        {/* Cabeçalho Recolhível de NPCs & Ameaças */}
        <button
          onClick={() => setNpcsOpen(!npcsOpen)}
          className="w-full flex items-center justify-between pb-1 border-b border-[#e0a96d]/20 text-[#ffd166] text-xs font-serif font-bold tracking-wider uppercase cursor-pointer hover:text-white transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" />
            <span>NPCs & Criaturas ({totalNpcsCount})</span>
          </span>
          <span className="text-[10px] text-gray-400 font-sans font-normal flex items-center gap-1">
            <span>{npcsOpen ? 'Ocultar' : 'Mostrar'}</span>
            {npcsOpen ? <ChevronUp className="w-3.5 h-3.5 text-[#ffd166]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#ffd166]" />}
          </span>
        </button>

        {npcsOpen && (
        <>
        {/* Abas Guarda vs Aliados vs Forja */}
        <div className="flex items-center gap-1 bg-[#0a0b10] border border-[#e63946]/25 p-1 rounded-xl text-xs">
          <button
            onClick={() => setNpcTab('ameacas')}
            className={`flex-1 py-1 rounded-lg font-bold text-[10px] transition-all flex items-center justify-center gap-1 cursor-pointer ${
              npcTab === 'ameacas'
                ? 'bg-[#b91c1c] text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span>Guarda</span>
            <span className="text-[9px] bg-black/40 px-1 rounded font-mono">{threatNpcs.length}</span>
          </button>

          <button
            onClick={() => setNpcTab('aliados')}
            className={`flex-1 py-1 rounded-lg font-bold text-[10px] transition-all flex items-center justify-center gap-1 cursor-pointer ${
              npcTab === 'aliados'
                ? 'bg-[#2a9d8f] text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <span>Aliados</span>
            <span className="text-[9px] bg-black/40 px-1 rounded font-mono">{allyNpcs.length}</span>
          </button>

          <button
            onClick={() => setNpcTab('forja')}
            className={`flex-1 py-1 rounded-lg font-bold text-[10px] transition-all flex items-center justify-center gap-1 cursor-pointer ${
              npcTab === 'forja'
                ? 'bg-[#9B1C2E] text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
            title="Criaturas criadas na Forja de Ameaças e adicionadas a A Lista da Tarde"
          >
            <Flame className="w-3 h-3 text-[#ffd166]" />
            <span>Forja</span>
            <span className="text-[9px] bg-black/40 px-1 rounded font-mono">{forjaNpcs.length}</span>
          </button>
        </div>

        <div className="space-y-1.5">
          {npcTab === 'forja' && displayedNpcs.length === 0 && (
            <div className="rounded-xl border border-dashed border-white/15 bg-[#0a0b10]/50 p-3 text-center text-[11px] text-gray-400">
              Nenhuma criatura da Forja adicionada ainda. Abra a <strong className="text-[#ffd166]">Forja de Ameaças</strong> no Menu Inicial e clique em <strong className="text-white">+ História → A Lista da Tarde</strong>.
            </div>
          )}
          {displayedNpcs.map((npc) => {
            const isActive = activeCombatNPCId === npc.id;
            const isDefeated = !!defeatedGuards[npc.id];
            const combatState = creatureCombatStates[npc.id];
            const basePV = typeof npc.combatStats.pv === 'number' ? npc.combatStats.pv : parseInt(String(npc.combatStats.pv)) || 0;
            const maxPV = combatState ? combatState.maxPV : (npc.id === 'estevam' ? 10 : basePV);
            const currentPV = combatState ? combatState.currentPV : (npc.id === 'estevam' ? 5 : basePV);
            const isDamaged = maxPV > 0 && currentPV < maxPV;
            const isForja = npcTab === 'forja';

            return (
              <div
                key={npc.id}
                onClick={() => {
                  if (isActive) {
                    closeActiveCombat();
                  } else if (npcTab === 'ameacas' || npcTab === 'forja' || npc.id === 'estevam') {
                    setActiveCombatNPC(npc.id);
                  } else {
                    openNPCModal(npc.id, 'roleplay');
                  }
                }}
                className={`rounded-xl p-2.5 cursor-pointer transition-all border ${
                  isActive
                    ? 'bg-[#2a121a] border-2 border-[#ffd166] shadow-[0_0_14px_rgba(255,209,102,0.35)]'
                    : isDefeated
                    ? 'bg-[#0a0b10]/40 border-white/5 opacity-55 hover:opacity-85'
                    : 'bg-[#0a0b10]/65 hover:bg-[#221319] border-white/10 hover:border-[#ff758f]/60'
                }`}
                title={isActive ? 'Clique novamente para fechar a arena' : 'Clique para abrir combate ou ficha'}
              >
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span className={`font-semibold text-xs flex items-center gap-1.5 min-w-0 ${isDefeated ? 'line-through text-gray-500' : isActive ? 'text-[#ffd166]' : 'text-white'}`}>
                    {isDefeated ? (
                      <Skull className="w-3 h-3 text-rose-500 flex-shrink-0" />
                    ) : isForja ? (
                      <Flame className="w-3 h-3 text-[#ffd166] flex-shrink-0" />
                    ) : (
                      <Swords className={`w-3 h-3 flex-shrink-0 ${npcTab === 'ameacas' ? 'text-[#ff758f]' : 'text-[#48cae4]'}`} />
                    )}
                    <span className="truncate">{npc.name}</span>
                  </span>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    {npc.nd !== '—' && (
                      <span className="text-[10px] font-mono font-bold text-amber-300">
                        ND {npc.nd}
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openNPCModal(npc.id, npcTab === 'ameacas' || isForja ? 'ficha' : 'roleplay');
                      }}
                      className="p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      title="Abrir Ficha Completa & Guia de Interpretação"
                    >
                      <BookOpen className="w-3 h-3 text-cyan-300" />
                    </button>
                    {isForja && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Remover “${npc.name}” da história A Lista da Tarde?`)) {
                            removeCustomNPC(npc.id);
                          }
                        }}
                        className="p-1 rounded hover:bg-rose-900/50 text-gray-500 hover:text-rose-300 transition-colors"
                        title="Remover criatura da história"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-gray-400 gap-1">
                  <span className="truncate max-w-[125px]">{npc.role}</span>
                  {npcTab === 'ameacas' || isForja || npc.id === 'estevam' || (combatState && isDamaged) ? (
                    <span
                      className={`font-mono font-bold px-1.5 py-0.5 rounded border ${
                        isDefeated || currentPV === 0
                          ? 'bg-rose-950/70 text-rose-300 border-rose-500/50'
                          : isDamaged
                          ? 'bg-amber-950/60 text-amber-300 border-amber-500/50'
                          : 'bg-white/5 text-amber-200 border-white/10'
                      }`}
                      title="PV atual salvo"
                    >
                      {isDefeated ? 'FORA' : `PV ${currentPV}/${maxPV}`}
                    </span>
                  ) : (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#2a9d8f]/20 text-[#48cae4] font-semibold">
                      Guia p. 26
                    </span>
                  )}
                </div>

                {isActive && (
                  <div className="mt-1.5 pt-1 border-t border-[#ffd166]/20 flex items-center justify-between text-[9px] font-mono text-[#ffd166]">
                    <span className="font-bold">★ EM COMBATE</span>
                    <span className="text-rose-300 font-semibold">clique p/ fechar ✕</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </>
        )}
      </div>
    </div>
  );
};
