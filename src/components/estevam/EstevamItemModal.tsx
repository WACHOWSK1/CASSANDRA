'use client';

import React, { useState, useEffect } from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import { ESTEVAM_ITEMS } from '@/data/estevamItemsData';
import { X, Package, Search, CheckCircle2, Sparkles } from 'lucide-react';

export const EstevamItemModal: React.FC = () => {
  const { selectedItemForModal, closeItemModal, openItemModal, flags, toggleFlag } = useEstevamStore();
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!selectedItemForModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeItemModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItemForModal, closeItemModal]);

  if (!selectedItemForModal) return null;

  const allItems = Object.values(ESTEVAM_ITEMS);
  const currentItem = ESTEVAM_ITEMS[selectedItemForModal] || allItems[0];
  const filtered = allItems.filter(
    (it) =>
      it.nome.toLowerCase().includes(search.toLowerCase()) ||
      it.subtitulo.toLowerCase().includes(search.toLowerCase())
  );

  const isOwned = currentItem.flagKey ? flags[currentItem.flagKey] : false;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) closeItemModal();
      }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-[#141016] border-2 border-[#e63946]/45 rounded-3xl w-full max-w-4xl h-[86vh] max-h-[760px] flex flex-col overflow-hidden text-xs shadow-2xl">
        {/* Top Bar */}
        <div className="p-3.5 px-5 bg-[#1b1218] border-b border-white/10 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#b91c1c] to-[#7f1d1d] flex items-center justify-center text-[#ffd166]">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-base text-[#ffd166]">
                Itens, Documentos & Chaves — A Lista da Tarde
              </h2>
              <span className="text-[10px] text-gray-400">
                Comunicador de Ezequias, Edital, Canhoto, Guia Médica e Chaves da Prisão
              </span>
            </div>
          </div>
          <button
            onClick={closeItemModal}
            className="w-8 h-8 rounded-xl bg-white/5 hover:bg-[#e63946] text-gray-300 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Corpo em 2 colunas */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          <div className="w-full md:w-72 bg-[#0c0a0f] border-r border-white/10 flex flex-col flex-shrink-0">
            <div className="p-2.5 border-b border-white/5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filtrar item..."
                  className="w-full bg-[#16121a] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-gray-500 outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
              {filtered.map((item) => {
                const selected = item.id === currentItem.id;
                const activeFlag = item.flagKey ? flags[item.flagKey] : false;
                return (
                  <button
                    key={item.id}
                    onClick={() => openItemModal(item.id)}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#b91c1c]/30 border-[#ffd166] text-white'
                        : 'bg-[#141016] border-white/5 text-gray-300 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <strong className="text-xs truncate">{item.nome}</strong>
                      {activeFlag && <CheckCircle2 className="w-3.5 h-3.5 text-[#2ec4b6] flex-shrink-0" />}
                    </div>
                    <span className="text-[10px] text-gray-400 block truncate">{item.subtitulo}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#e63946]/20 text-[#ff8fa3] border border-[#e63946]/40">
                  {currentItem.categoria}
                </span>
                <h3 className="font-serif font-bold text-xl text-[#ffd166] mt-1">{currentItem.nome}</h3>
                <p className="text-xs text-gray-400">{currentItem.subtitulo}</p>
                <p className="text-[11px] text-amber-200/90 mt-1">📍 {currentItem.portadorOuLocal}</p>
              </div>

              {currentItem.flagKey && (
                <button
                  onClick={() => toggleFlag(currentItem.flagKey!)}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs border cursor-pointer flex-shrink-0 ${
                    isOwned
                      ? 'bg-emerald-700 text-white border-emerald-400'
                      : 'bg-white/5 text-gray-300 border-white/15 hover:border-[#ffd166]'
                  }`}
                >
                  {isOwned ? '✓ Marcado como Obtido' : 'Marcar como Obtido'}
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div className="bg-[#0c0a0f] border border-white/10 rounded-xl p-3">
                <strong className="text-[#ffd166] uppercase text-[10px] block mb-1">Aparência</strong>
                <p className="text-gray-200 leading-relaxed">{currentItem.aparencia}</p>
              </div>

              <div className="bg-[#0c0a0f] border border-white/10 rounded-xl p-3">
                <strong className="text-[#ffd166] uppercase text-[10px] block mb-1">Função Narrativa</strong>
                <p className="text-gray-200 leading-relaxed">{currentItem.funcaoNarrativa}</p>
              </div>

              <div className="bg-[#1b3a38]/40 border border-[#2ec4b6]/40 rounded-xl p-3">
                <strong className="text-[#48cae4] uppercase text-[10px] block mb-1">Mecânica Tormenta20</strong>
                <p className="text-emerald-100 leading-relaxed">{currentItem.mecanicaT20}</p>
              </div>

              {currentItem.testesEPericias && currentItem.testesEPericias.length > 0 && (
                <div className="bg-[#0c0a0f] border border-amber-500/30 rounded-xl p-3 space-y-1.5">
                  <strong className="text-amber-300 uppercase text-[10px] block">Testes & Perícias Associados</strong>
                  {currentItem.testesEPericias.map((t, i) => (
                    <div key={i} className="text-gray-200">
                      <span className="font-mono font-bold text-[#ffd166]">{t.pericia} ({t.cd}):</span> {t.efeito}
                    </div>
                  ))}
                </div>
              )}

              {currentItem.limitesECustos && (
                <div className="bg-rose-950/30 border border-rose-500/30 rounded-xl p-3">
                  <strong className="text-rose-300 uppercase text-[10px] block mb-1">Limites & Restrições</strong>
                  <p className="text-rose-100 leading-relaxed">{currentItem.limitesECustos}</p>
                </div>
              )}

              {currentItem.dicaMestre && (
                <div className="bg-[#0c0a0f] border border-dashed border-[#ffd166]/40 rounded-xl p-3 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-[#ffd166] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#ffd166] uppercase text-[10px] block mb-0.5">Dica do Mestre</strong>
                    <p className="text-gray-300 leading-relaxed">{currentItem.dicaMestre}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
