'use client';

import React, { useState } from 'react';
import { useAdventureStore } from '@/store/useAdventureStore';
import { Users, Swords, Skull, ShieldAlert, Sparkles, BookOpen, MapPin, ChevronDown, ChevronUp, X, Flame, Trash2 } from 'lucide-react';
import { NPC_DATABASE } from '@/data/adventureData';

export const NPCSidebar: React.FC = () => {
  const {
    npcStatus,
    openNPCModal,
    setActiveCombatNPC,
    closeActiveCombat,
    activeCombatNPCId,
    creatureCombatStates,
    bossArenasState,
    bossState,
    customNPCs,
    removeCustomNPC
  } = useAdventureStore();
  const [activeGroup, setActiveGroup] = useState<'aslavi' | 'cena' | 'forja'>('aslavi');
  const [isNpcListOpen, setIsNpcListOpen] = useState<boolean>(true);

  const forjaNpcs = Object.values(customNPCs || {});
  const totalSheets = Object.keys(NPC_DATABASE).length + forjaNpcs.length;

  const getLivePVBadge = (npcId: string): { cur: number; max: number; damaged: boolean } | null => {
    if (npcId === 'ferren' && bossArenasState?.ferren) {
      const cur = Math.min(2418, bossArenasState.ferren.currentPV);
      return { cur, max: 2418, damaged: cur < 2418 };
    }
    if (npcId === 'severian' && bossArenasState?.severian) {
      const max = 260 + (bossState?.severianBonusPV || 0);
      const cur = Math.min(max, bossArenasState.severian.currentPV);
      return { cur, max, damaged: cur < max };
    }
    if (npcId === 'varek' && bossArenasState?.varek) {
      const max = bossArenasState.varek.bossScale === 'boss' ? 120 : 58;
      const cur = Math.min(max, bossArenasState.varek.currentPV);
      return { cur, max, damaged: cur < max };
    }
    const cState = creatureCombatStates[npcId];
    if (cState) {
      return { cur: cState.currentPV, max: cState.maxPV, damaged: cState.currentPV < cState.maxPV };
    }
    const npc = NPC_DATABASE[npcId] || customNPCs?.[npcId];
    if (!npc) return null;
    const max = typeof npc.combatStats?.pv === 'number' ? npc.combatStats.pv : parseInt(String(npc.combatStats?.pv)) || 0;
    if (!max) return null;
    return { cur: max, max, damaged: false };
  };

  const aslaviNpcs = [
    {
      id: "sihnion_sillion",
      name: "Sihnion & Sillion",
      role: "Gêmeos Espadachins",
      nd: "ND 5",
      badge: "Espadachins x2",
      colorClass: "bg-[#2a9d8f]/20 text-[#48cae4] border-[#2a9d8f]"
    },
    {
      id: "siora",
      name: "Siora",
      role: "Bruxa Élfica",
      nd: "ND 6",
      badge: "Bruxa • 71 PM",
      colorClass: "bg-[#9d4edd]/20 text-[#c77dff] border-[#9d4edd]"
    },
    {
      id: "guardas_aslavi",
      name: "Guardas de Aslavi",
      role: "Esqueletos & Aparição",
      nd: "ND 5",
      badge: "Portão da Torre",
      colorClass: "bg-[#e0a96d]/20 text-[#ffd166] border-[#e0a96d]"
    },
    {
      id: "enxame_papadiim",
      name: "Enxame de Papa-Dim",
      role: "Comedor de Ouro",
      nd: "ND 8",
      badge: "Enxame • 150 PV",
      colorClass: "bg-[#ffd166]/20 text-[#ffd166] border-[#ffd166]"
    },
    {
      id: "assassino_putrefato",
      name: "Assassino Putrefato",
      role: "Elite de Aslothia",
      nd: "ND 9",
      badge: "Necrótico • Trevas",
      colorClass: "bg-[#5a189a]/30 text-[#c77dff] border-[#c77dff]"
    },
    {
      id: "irmas_medusas",
      name: "Irmãs Medusas",
      role: "Cultistas de Sszzaas",
      nd: "ND 10",
      badge: "Petrificação CD 23",
      colorClass: "bg-[#2a9d8f]/30 text-[#48cae4] border-[#2a9d8f]"
    },
    {
      id: "dazan_vampiro",
      name: "Dazan, Vampiro Falido",
      role: "Vampiro Faminto",
      nd: "ND 11",
      badge: "Fatigado • Fome",
      colorClass: "bg-[#e63946]/20 text-[#ff758f] border-[#e63946]"
    },
    {
      id: "guardia_cofre",
      name: "Guardiã do Cofre",
      role: "Hidra de Bac Arat",
      nd: "ND 11",
      badge: "5 Cabeças • 220 PV",
      colorClass: "bg-[#e63946]/30 text-[#ff758f] border-[#e63946]"
    },
    {
      id: "ra_assassina",
      name: "Rà",
      role: "Assassina Ilusionista",
      nd: "ND 11",
      badge: "Boss • Distração",
      colorClass: "bg-[#9d0208]/30 text-[#ff4d6d] border-[#ff4d6d]"
    }
  ];

  const keyNpcs = [
    {
      id: "cassandra",
      name: "Cassandra Crane",
      role: "Herdeira / Conjuradora",
      nd: "ND 8",
      stateBadge: npcStatus.cassandra === 'nome_escolhido' ? 'Nome Escolhido' : npcStatus.cassandra === 'resgatada_livre' ? 'Livre / Resgatada' : 'Cativa na Cela',
      colorClass: npcStatus.cassandra === 'nome_escolhido' ? 'bg-[#9d4edd]/20 text-[#c77dff] border-[#9d4edd]' : npcStatus.cassandra === 'resgatada_livre' ? 'bg-[#2a9d8f]/20 text-[#48cae4] border-[#2a9d8f]' : 'bg-[#e0a96d]/20 text-[#ffd166] border-[#e0a96d]'
    },
    {
      id: "severian",
      name: "Inquisidor Severian",
      role: "Chefe dos Pilonos",
      nd: "ND 10",
      stateBadge: 'Boss do Ato II',
      colorClass: 'bg-[#e63946]/20 text-[#ff758f] border-[#e63946]'
    },
    {
      id: "varek",
      name: "Varek (Metamorfo)",
      role: "Espião / Assassino",
      nd: "ND 7",
      stateBadge: npcStatus.varek === 'morto' ? 'Morto' : npcStatus.varek === 'capturado' ? 'Capturado' : npcStatus.varek === 'rendido' ? 'Rendido' : npcStatus.varek === 'fugiu' ? 'Fugiu (Avisou)' : 'Oculto na Cela',
      colorClass: npcStatus.varek === 'fugiu' ? 'bg-[#e63946]/20 text-[#ff758f] border-[#e63946]' : npcStatus.varek === 'capturado' || npcStatus.varek === 'rendido' ? 'bg-[#9d4edd]/20 text-[#c77dff] border-[#9d4edd]' : npcStatus.varek === 'morto' ? 'bg-[#2a9d8f]/20 text-[#48cae4] border-[#2a9d8f]' : 'bg-[#e0a96d]/20 text-[#ffd166] border-[#e0a96d]'
    },
    {
      id: "aldren",
      name: "Aldren Crane",
      role: "Patriarca / Cavaleiro",
      nd: "ND 7",
      stateBadge: npcStatus.aldren === 'guardiao_veterano' ? 'Guardião (+3 Def)' : npcStatus.aldren === 'sacrificio_morte' ? 'Sacrifício Heroico' : npcStatus.aldren === 'primeiro_retornado' ? '1º Retornado' : npcStatus.aldren === 'resgatado_com_vida' ? 'A Salvo' : 'Cativo na Capela',
      colorClass: npcStatus.aldren === 'guardiao_veterano' || npcStatus.aldren === 'resgatado_com_vida' ? 'bg-[#2a9d8f]/20 text-[#48cae4] border-[#2a9d8f]' : npcStatus.aldren === 'sacrificio_morte' || npcStatus.aldren === 'primeiro_retornado' ? 'bg-[#9d4edd]/20 text-[#c77dff] border-[#9d4edd]' : 'bg-[#e0a96d]/20 text-[#ffd166] border-[#e0a96d]'
    },
    {
      id: "cael",
      name: "Cael",
      role: "Batedor de Yuvalin",
      nd: "ND 4",
      stateBadge: npcStatus.cael === 'disponivel' ? 'Disponível' : npcStatus.cael === 'incapacitado' ? 'Incapacitado' : 'Desconhecido',
      colorClass: npcStatus.cael === 'disponivel' ? 'bg-[#2a9d8f]/20 text-[#48cae4] border-[#2a9d8f]' : npcStatus.cael === 'incapacitado' ? 'bg-[#e63946]/20 text-[#ff758f] border-[#e63946]' : 'bg-[#e0a96d]/20 text-[#ffd166] border-[#e0a96d]'
    },
    {
      id: "ferren",
      name: "Arquilich Ferren Asloth",
      role: "Soberano de Aslothia",
      nd: "ND S",
      stateBadge: 'Boss III (Escala S)',
      colorClass: 'bg-[#9d0208]/30 text-[#ff4d6d] border-[#ff4d6d]'
    }
  ];

  const forjaSidebarList = forjaNpcs.map((npc) => ({
    id: npc.id,
    name: npc.name,
    role: npc.role,
    nd: `ND ${npc.nd}`,
    badge: 'Forja T20',
    isForja: true,
    colorClass: 'bg-amber-950/40 text-[#ffd166] border-[#e0a96d]/60'
  }));

  const currentList = activeGroup === 'aslavi' ? aslaviNpcs : activeGroup === 'cena' ? keyNpcs : forjaSidebarList;

  return (
    <div className="flex flex-col gap-2.5">
      {/* Botão de Destaque: Abrir ou Fechar Arena Central */}
      <button
        onClick={() => {
          if (activeCombatNPCId) {
            closeActiveCombat();
          } else if (activeGroup === 'forja' && forjaNpcs.length > 0) {
            setActiveCombatNPC(forjaNpcs[0].id);
          } else {
            setActiveCombatNPC(activeGroup === 'aslavi' ? 'sihnion_sillion' : 'cassandra');
          }
        }}
        className={`w-full py-2 px-3 rounded-xl text-white font-serif font-bold text-xs flex items-center justify-between border transition-all hover:scale-[1.01] cursor-pointer ${
          activeCombatNPCId
            ? 'bg-gradient-to-r from-[#9d0208] to-[#e63946] border-[#ffd166] shadow-[0_0_15px_rgba(230,57,70,0.5)]'
            : 'bg-gradient-to-r from-[#e63946] via-[#9d4edd] to-[#5a189a] hover:from-[#ff4d6d] hover:to-[#9d4edd] border-[#ffd166]/50 shadow-[0_0_15px_rgba(230,57,70,0.35)]'
        }`}
        title={activeCombatNPCId ? 'Fechar a Arena de Combate ativa' : 'Abrir Arena de Combate Central'}
      >
        <div className="flex items-center gap-1.5">
          {activeCombatNPCId ? (
            <X className="w-4 h-4 text-[#ffd166]" />
          ) : (
            <Swords className="w-4 h-4 text-[#ffd166]" />
          )}
          <span>{activeCombatNPCId ? 'Fechar Arena Ativa' : 'Abrir Arena de Combate'}</span>
        </div>
        <span className="text-[10px] bg-black/40 px-2 py-0.5 rounded-full text-[#ffd166] font-mono border border-white/10">
          {totalSheets} Fichas T20
        </span>
      </button>

      {/* Cabeçalho Recolhível de NPCs & Criaturas */}
      <button
        onClick={() => setIsNpcListOpen(!isNpcListOpen)}
        className="w-full flex items-center justify-between pb-1 border-b border-[#e0a96d]/20 text-[#ffd166] text-xs font-serif font-bold tracking-wider uppercase cursor-pointer hover:text-white transition-colors"
        title={isNpcListOpen ? 'Ocultar lista de NPCs e criaturas' : 'Mostrar lista de NPCs e criaturas'}
      >
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          <span>NPCs & Criaturas ({totalSheets})</span>
        </div>
        <span className="text-[10px] text-gray-400 font-sans font-normal flex items-center gap-1">
          <span>{isNpcListOpen ? 'Ocultar' : 'Mostrar'}</span>
          {isNpcListOpen ? <ChevronUp className="w-3.5 h-3.5 text-[#ffd166]" /> : <ChevronDown className="w-3.5 h-3.5 text-[#ffd166]" />}
        </span>
      </button>

      {isNpcListOpen && (
        <>
      {/* Abas Rápidas da Barra Lateral */}
      <div className="flex items-center gap-1 bg-[#0a0b10] border border-[#9d4edd]/20 p-1 rounded-xl text-xs">
        <button
          onClick={() => setActiveGroup('aslavi')}
          className={`flex-1 py-1 rounded-lg font-bold text-[10px] transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeGroup === 'aslavi'
              ? 'bg-[#e63946] text-white shadow-[0_0_8px_rgba(230,57,70,0.5)]'
              : 'text-gray-400 hover:text-white'
          }`}
          title="Novas criaturas: Leilão de Aslavi / Mansão Bac Arat"
        >
          <span>Aslavi</span>
          <span className="text-[9px] bg-black/40 px-1 py-0.5 rounded font-mono">{aslaviNpcs.length}</span>
        </button>

        <button
          onClick={() => setActiveGroup('cena')}
          className={`flex-1 py-1 rounded-lg font-bold text-[10px] transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeGroup === 'cena'
              ? 'bg-[#9d4edd] text-white shadow-[0_0_8px_rgba(157,78,221,0.5)]'
              : 'text-gray-400 hover:text-white'
          }`}
          title="Personagens da Campanha Cassandra"
        >
          <span>Cassandra</span>
          <span className="text-[9px] bg-black/40 px-1 py-0.5 rounded font-mono">{keyNpcs.length}</span>
        </button>

        <button
          onClick={() => setActiveGroup('forja')}
          className={`flex-1 py-1 rounded-lg font-bold text-[10px] transition-all flex items-center justify-center gap-1 cursor-pointer ${
            activeGroup === 'forja'
              ? 'bg-[#9B1C2E] text-white shadow-[0_0_8px_rgba(155,28,46,0.6)]'
              : 'text-gray-400 hover:text-white'
          }`}
          title="Criaturas criadas na Forja de Ameaças e adicionadas a Cassandra"
        >
          <Flame className="w-3 h-3 text-[#ffd166]" />
          <span>Forja</span>
          <span className="text-[9px] bg-black/40 px-1 py-0.5 rounded font-mono">{forjaNpcs.length}</span>
        </button>
      </div>

      {/* Lista de Criaturas com Toggle (clique p/ abrir ou fechar na Tela Central) */}
      <div className="space-y-2">
        {activeGroup === 'forja' && currentList.length === 0 && (
          <div className="rounded-xl border border-dashed border-white/15 bg-[#0a0b10]/50 p-3 text-center text-[11px] text-gray-400">
            Nenhuma criatura da Forja adicionada ainda. Abra a <strong className="text-[#ffd166]">Forja de Ameaças</strong> no Menu Inicial e clique em <strong className="text-white">+ História → Cassandra</strong>.
          </div>
        )}
        {currentList.map((npc) => {
          const isActive = activeCombatNPCId === npc.id;
          const pvInfo = getLivePVBadge(npc.id);
          const isForjaItem = Boolean('isForja' in npc && npc.isForja);
          return (
            <div 
              key={npc.id} 
              onClick={() => (isActive ? closeActiveCombat() : setActiveCombatNPC(npc.id))}
              className={`rounded-xl p-2.5 cursor-pointer transition-all relative overflow-hidden group ${
                isActive
                  ? 'bg-[#201533] border-2 border-[#ffd166] shadow-[0_0_15px_rgba(255,209,102,0.4)]'
                  : 'bg-[#0a0b10]/60 hover:bg-[#1c1626] border border-[#9d4edd]/25 hover:border-[#ff758f] hover:shadow-[0_0_12px_rgba(230,57,70,0.3)]'
              }`}
              title={isActive ? 'Clique novamente para fechar a arena desta criatura' : 'Clique para abrir a arena de combate desta criatura'}
            >
              <div className="flex items-center justify-between mb-1 gap-1">
                <span className={`font-semibold text-xs transition-colors flex items-center gap-1.5 min-w-0 ${
                  isActive ? 'text-[#ffd166]' : 'text-white group-hover:text-[#ffd166]'
                }`}>
                  <Swords className={`w-3 h-3 flex-shrink-0 ${isActive ? 'text-[#ffd166]' : 'text-[#ff758f] opacity-80 group-hover:scale-110'} transition-transform`} />
                  <span className="truncate">{npc.name}</span>
                </span>
                
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-[10px] font-mono font-bold text-amber-300">
                    {npc.nd}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openNPCModal(npc.id, 'ficha');
                    }}
                    className="p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    title="Ver Ficha Lore & Biografia no Modal"
                  >
                    <BookOpen className="w-3 h-3 text-cyan-300" />
                  </button>
                  {isForjaItem && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Remover “${npc.name}” da história Cassandra?`)) {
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

              <div className="flex items-center justify-between text-[11px] gap-1">
                <span className="text-gray-400 text-[10px] truncate max-w-[115px]">{npc.role}</span>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {pvInfo && (
                    <span
                      className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                        pvInfo.cur === 0
                          ? 'bg-rose-950/70 text-rose-300 border-rose-500/50'
                          : pvInfo.damaged
                          ? 'bg-amber-950/60 text-amber-300 border-amber-500/50'
                          : 'bg-white/5 text-gray-300 border-white/10'
                      }`}
                      title="PV atual salvo"
                    >
                      PV {pvInfo.cur}/{pvInfo.max}
                    </span>
                  )}
                  <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full border ${npc.colorClass}`}>
                    {'badge' in npc ? npc.badge : (npc as any).stateBadge}
                  </span>
                </div>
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
  );
};

