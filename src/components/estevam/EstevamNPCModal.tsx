'use client';

import React, { useState, useEffect } from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import { ESTEVAM_NPC_DATABASE } from '@/data/estevamData';
import { CreatureCombatPanel } from '@/components/combat/CreatureCombatPanel';
import {
  X,
  Users,
  Search,
  Swords,
  FileText,
  Crosshair,
  BookOpen,
  Shield,
  Heart,
  Zap,
  Dices
} from 'lucide-react';

export const EstevamNPCModal: React.FC = () => {
  const {
    selectedNPCForModal,
    openNPCModal,
    closeNPCModal,
    npcModalTab,
    setNPCModalTab,
    customNPCs,
    creatureCombatStates,
    rollDice
  } = useEstevamStore();

  const [filterCat, setFilterCat] = useState<'todos' | 'ameaca' | 'aliado' | 'forja'>('todos');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!selectedNPCForModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeNPCModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNPCForModal, closeNPCModal]);

  if (!selectedNPCForModal) return null;

  const allNpcsMap = { ...ESTEVAM_NPC_DATABASE, ...(customNPCs || {}) };
  const allNpcs = Object.values(allNpcsMap);
  const forjaCount = Object.keys(customNPCs || {}).length;
  const currentNpc = allNpcsMap[selectedNPCForModal] || allNpcs[0];
  const liveCombat = creatureCombatStates[currentNpc.id];

  const filteredNpcs = allNpcs.filter((n) => {
    if (filterCat === 'forja' && !customNPCs?.[n.id]) return false;
    if (filterCat === 'ameaca' && (customNPCs?.[n.id] || (n.category !== 'ameaca' && n.category !== 'antagonista'))) return false;
    if (filterCat === 'aliado' && (customNPCs?.[n.id] || (n.category !== 'aliado' && n.category !== 'coadjuvante'))) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        n.name.toLowerCase().includes(q) ||
        n.role.toLowerCase().includes(q) ||
        String(n.nd).toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getAttrMod = (val: number) => {
    const mod = Math.floor((val - 10) / 2);
    return mod >= 0 ? `+${mod}` : `${mod}`;
  };

  const formatSigned = (val: number | string | undefined) => {
    const num = typeof val === 'number' ? val : parseInt(String(val ?? '0'), 10) || 0;
    return num >= 0 ? `+${num}` : `${num}`;
  };

  const formatRD = (rd: string | number | undefined) => {
    if (rd === undefined || rd === null || rd === 0 || rd === '' || rd === '0') return '';
    const str = String(rd).trim();
    if (!str || str === '0') return '';
    return /^RD\b/i.test(str) ? str : `RD ${str}`;
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closeNPCModal();
      }}
      className="fixed inset-0 z-50 bg-[#06070a]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-[#161118] border border-[#e63946]/45 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Top Bar */}
        <div className="bg-[#0e0a10] border-b border-[#e63946]/30 p-3 flex flex-col gap-2 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#ffd166]" />
              <h3 className="font-serif font-bold text-sm text-[#ffd166] uppercase tracking-wider">
                Fichas T20 & Guia de Interpretação — Kannilar
              </h3>
            </div>
            <button
              onClick={closeNPCModal}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#e63946] text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1 flex-wrap">
              {[
                { id: 'todos' as const, label: `Todos (${allNpcs.length})` },
                { id: 'ameaca' as const, label: '⚔️ Guarda & Ameaças' },
                { id: 'aliado' as const, label: '🛡️ Aliados & Presos' },
                ...(forjaCount > 0 ? [{ id: 'forja' as const, label: `🔥 Forja (${forjaCount})` }] : [])
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setFilterCat(t.id)}
                  className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer ${
                    filterCat === t.id ? 'bg-[#b91c1c] text-white' : 'bg-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 bg-[#1c141d] border border-white/10 rounded-xl px-2.5 py-1">
              <Search className="w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar nome ou ND..."
                className="bg-transparent text-xs text-white placeholder-gray-500 outline-none w-36"
              />
            </div>
          </div>

          {/* Lista horizontal rápida */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
            {filteredNpcs.map((npc) => (
              <button
                key={npc.id}
                onClick={() => openNPCModal(npc.id, npcModalTab)}
                className={`px-2.5 py-1 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer ${
                  npc.id === currentNpc.id
                    ? 'bg-[#b91c1c] text-white border-[#ffd166]'
                    : 'bg-[#1a131c] text-gray-300 border-white/10 hover:border-[#ffd166]/40'
                }`}
              >
                {npc.name} {npc.nd !== '—' ? `(ND ${npc.nd})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Header da Ficha Ativa */}
        <div className="p-4 border-b border-white/10 bg-[#1a121a] flex-shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                {currentNpc.nd !== '—' && (
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#ffd166]/20 text-[#ffd166] border border-[#ffd166]/40">
                    ND {currentNpc.nd}
                  </span>
                )}
                <span className="text-xs text-gray-400 font-mono">
                  {currentNpc.tipo} • Desl. {currentNpc.deslocamento || '6m'}
                </span>
              </div>
              <h2 className="font-serif text-xl font-bold text-[#ffd166]">{currentNpc.name}</h2>
              <p className="text-xs text-[#ff8fa3] font-medium">{currentNpc.role}</p>
            </div>

            <div className="flex items-center gap-1 bg-[#0a0b10] border border-white/10 p-1 rounded-xl self-start">
              {[
                { id: 'combate' as const, label: 'Combate', icon: Swords },
                { id: 'ficha' as const, label: 'Ficha T20', icon: FileText },
                { id: 'taticas' as const, label: 'Táticas', icon: Crosshair },
                { id: 'roleplay' as const, label: 'Interpretação', icon: BookOpen }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setNPCModalTab(tab.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-serif font-bold flex items-center gap-1 cursor-pointer ${
                      npcModalTab === tab.id ? 'bg-[#b91c1c] text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">{currentNpc.description}</p>
        </div>

        {/* Corpo */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin text-xs">
          {npcModalTab === 'combate' && <CreatureCombatPanel npc={currentNpc} storeMode="estevam" onClose={closeNPCModal} />}

          {npcModalTab === 'ficha' && (
            <div className="space-y-4">
              {/* Atributos */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {(['for', 'des', 'con', 'int', 'sab', 'car'] as const).map((attr) => (
                  <div key={attr} className="bg-[#0a0b10] border border-white/10 rounded-xl p-2.5 text-center">
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">{attr}</span>
                    <span className="font-mono font-black text-base text-[#ffd166]">
                      {getAttrMod(currentNpc.atributos[attr])}
                    </span>
                    <span className="text-[10px] text-gray-500 block">({currentNpc.atributos[attr]})</span>
                  </div>
                ))}
              </div>

              {/* Combate Base */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="bg-[#0a0b10] border border-rose-500/30 rounded-xl p-2.5 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-400" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">PV {liveCombat ? '(Atual / Máx)' : ''}</span>
                    <strong className="font-mono text-white">
                      {liveCombat ? `${liveCombat.currentPV}/${liveCombat.maxPV}` : currentNpc.combatStats.pv}
                    </strong>
                  </div>
                </div>
                <div className="bg-[#0a0b10] border border-cyan-500/30 rounded-xl p-2.5 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">PM {liveCombat && liveCombat.maxPM > 0 ? '(Atual / Máx)' : ''}</span>
                    <strong className="font-mono text-white">
                      {liveCombat && liveCombat.maxPM > 0
                        ? `${liveCombat.currentPM}/${liveCombat.maxPM}`
                        : (currentNpc.combatStats.pm ?? 0)}
                    </strong>
                  </div>
                </div>
                <div className="bg-[#0a0b10] border border-amber-500/30 rounded-xl p-2.5 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-300" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">Defesa / RD</span>
                    <strong className="font-mono text-white">
                      {currentNpc.combatStats.defesa} {formatRD(currentNpc.combatStats.rd) ? `• ${formatRD(currentNpc.combatStats.rd)}` : ''}
                    </strong>
                  </div>
                </div>
                <div className="bg-[#0a0b10] border border-white/15 rounded-xl p-2.5 flex items-center gap-2">
                  <Dices className="w-4 h-4 text-[#ffd166]" />
                  <div>
                    <span className="text-[10px] text-gray-400 block">Iniciativa</span>
                    <strong className="font-mono text-white">{formatSigned(currentNpc.combatStats.iniciativa)}</strong>
                  </div>
                </div>
              </div>

              {/* Sentidos e Resistências */}
              {(currentNpc.combatStats.sentidos || (currentNpc.combatStats.resistencias && currentNpc.combatStats.resistencias.length > 0)) && (
                <div className="bg-[#0a0b10] border border-cyan-500/25 rounded-xl p-3 space-y-1.5 text-gray-300">
                  <h4 className="font-serif font-bold text-[#48cae4] uppercase text-[11px]">Sentidos & Resistências</h4>
                  {currentNpc.combatStats.sentidos && (
                    <p><strong className="text-white">Sentidos:</strong> {currentNpc.combatStats.sentidos}</p>
                  )}
                  {currentNpc.combatStats.resistencias && currentNpc.combatStats.resistencias.length > 0 && (
                    <p><strong className="text-white">Defesas / Salvaguardas:</strong> {currentNpc.combatStats.resistencias.join(' • ')}</p>
                  )}
                </div>
              )}

              {/* Ataques */}
              {currentNpc.combatStats.ataques && currentNpc.combatStats.ataques.length > 0 && (
                <div className="bg-[#0a0b10] border border-[#e63946]/30 rounded-xl p-3 space-y-2">
                  <h4 className="font-serif font-bold text-[#ff8fa3] uppercase text-[11px]">Ataques (clique para rolar ataque)</h4>
                  <div className="space-y-1.5">
                    {currentNpc.combatStats.ataques.map((atk, idx) => (
                      <div key={idx} className="bg-[#161118] p-2.5 rounded-lg border border-white/5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <strong className="text-white">{atk.nome}</strong>
                            {atk.teste && <span className="font-mono text-[10px] text-[#ffd166]">{atk.teste}</span>}
                            {atk.critico && <span className="font-mono text-[10px] text-amber-300">Crit {atk.critico}</span>}
                          </div>
                          <div className="text-gray-300 font-mono text-[11px]">Dano: {atk.dano}</div>
                          {atk.especial && <p className="text-[10px] text-amber-200/90 italic mt-0.5">★ {atk.especial}</p>}
                        </div>
                        <button
                          onClick={() => rollDice(`Ataque ${atk.nome} (${currentNpc.name})`, null, atk.mod ?? 0)}
                          className="px-2.5 py-1 rounded-lg bg-[#b91c1c] hover:bg-[#e63946] text-white font-bold text-[10px] flex-shrink-0 cursor-pointer"
                        >
                          Rolar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Perícias clicáveis */}
              {currentNpc.pericias && currentNpc.pericias.length > 0 && (
                <div className="bg-[#0a0b10] border border-white/10 rounded-xl p-3 space-y-2">
                  <h4 className="font-serif font-bold text-[#ffd166] uppercase text-[11px]">
                    Perícias & Resistências (clique para rolar d20)
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {currentNpc.pericias.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => rollDice(`${currentNpc.name}: ${p.nome}`, null, p.mod)}
                        className="px-2.5 py-1 rounded-lg bg-[#1a131c] hover:bg-[#b91c1c] border border-white/10 text-gray-200 hover:text-white font-mono text-[11px] cursor-pointer"
                      >
                        {p.nome} {p.mod >= 0 ? `+${p.mod}` : p.mod}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Habilidades */}
              {currentNpc.combatStats.habilidades && currentNpc.combatStats.habilidades.length > 0 && (
                <div className="bg-[#0a0b10] border border-white/10 rounded-xl p-3 space-y-2">
                  <h4 className="font-serif font-bold text-[#ffd166] uppercase text-[11px]">Habilidades & Poderes</h4>
                  {currentNpc.combatStats.habilidades.map((hab, idx) =>
                    typeof hab === 'string' ? (
                      <p key={idx} className="text-gray-300">• {hab}</p>
                    ) : (
                      <div key={idx} className="bg-[#161118] p-2.5 rounded-lg border border-white/5">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <strong className="text-white">{hab.nome}</strong>
                          {(hab.tipoAcao || hab.custoPM) && (
                            <span className="text-[10px] font-mono text-[#ff8fa3] flex-shrink-0">
                              {hab.tipoAcao || 'Especial'}{hab.custoPM && !String(hab.tipoAcao || '').includes('PM') ? ` • ${hab.custoPM} PM` : ''}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-300 leading-snug">{hab.desc || hab.descricao}</p>
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Magias */}
              {currentNpc.combatStats.magias && currentNpc.combatStats.magias.length > 0 && (
                <div className="bg-[#0a0b10] border border-purple-500/30 rounded-xl p-3 space-y-2">
                  <h4 className="font-serif font-bold text-[#c77dff] uppercase text-[11px]">Magias Preparadas</h4>
                  {currentNpc.combatStats.magias.map((m, idx) => (
                    <div key={idx} className="bg-[#161118] p-2.5 rounded-lg border border-white/5">
                      <div className="flex items-center justify-between mb-0.5">
                        <strong className="text-white">{m.nome}</strong>
                        <span className="font-mono text-[10px] text-cyan-300">
                          {m.custoPM} PM {m.cd ? `• CD ${m.cd}` : ''}
                        </span>
                      </div>
                      <p className="text-gray-300 leading-snug">{m.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {npcModalTab === 'taticas' && (
            <div className="bg-[#0a0b10] border border-white/10 rounded-xl p-4 space-y-3">
              <h4 className="font-serif font-bold text-[#ffd166] uppercase text-xs">Táticas de Condução em Mesa</h4>
              <p className="text-gray-200 leading-relaxed text-sm">
                {currentNpc.taticas || 'Personagem de suporte / interpretação sem rotina fixa de combate.'}
              </p>
              {currentNpc.combatStats.equipamento && currentNpc.combatStats.equipamento.length > 0 && (
                <div className="pt-2 border-t border-white/10">
                  <strong className="text-[#ff8fa3] block mb-1">Equipamentos & Itens Portados:</strong>
                  <ul className="space-y-1 text-gray-300">
                    {currentNpc.combatStats.equipamento.map((eq, i) => (
                      <li key={i}>• {eq}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {npcModalTab === 'roleplay' && (
            <div className="bg-[#0a0b10] border border-white/10 rounded-xl p-4 space-y-3">
              {currentNpc.roleplay?.citacao && (
                <div className="bg-[#1a121a] border-l-4 border-[#ffd166] rounded-r-xl p-3 italic text-[#f5ebe0] text-sm">
                  {currentNpc.roleplay.citacao}
                </div>
              )}
              {currentNpc.roleplay?.personalidade && (
                <div>
                  <strong className="text-[#ffd166] uppercase text-[11px] block">Personalidade & Voz</strong>
                  <p className="text-gray-200 leading-relaxed">{currentNpc.roleplay.personalidade}</p>
                </div>
              )}
              {currentNpc.roleplay?.motivacao && (
                <div>
                  <strong className="text-[#ffd166] uppercase text-[11px] block">Motivação</strong>
                  <p className="text-gray-200 leading-relaxed">{currentNpc.roleplay.motivacao}</p>
                </div>
              )}
              {currentNpc.roleplay?.segredos && (
                <div>
                  <strong className="text-[#ff8fa3] uppercase text-[11px] block">Segredo / Prova de Amizade</strong>
                  <p className="text-gray-200 leading-relaxed">{currentNpc.roleplay.segredos}</p>
                </div>
              )}
              {currentNpc.roleplay?.notasMestre && (
                <div className="bg-[#1b3a38]/40 border border-[#2ec4b6]/35 rounded-xl p-3 text-emerald-100">
                  <strong className="text-[#48cae4] uppercase text-[10px] block mb-0.5">Nota do Mestre</strong>
                  <p className="leading-relaxed">{currentNpc.roleplay.notasMestre}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
