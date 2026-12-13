'use client';

import React, { useEffect } from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import { X, Printer } from 'lucide-react';

const EDITAL_LIST = [
  { ordem: '04', nome: 'Odran', highlight: false },
  { ordem: '05', nome: 'Shaia', highlight: false },
  { ordem: '06', nome: 'Breno', highlight: false },
  { ordem: '07', nome: 'Estevam de Sá', highlight: true },
  { ordem: '08', nome: 'Tomás', highlight: false }
];

export const EstevamEditalModal: React.FC = () => {
  const { isEditalModalOpen, setEditalModalOpen } = useEstevamStore();

  useEffect(() => {
    if (!isEditalModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditalModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isEditalModalOpen, setEditalModalOpen]);

  if (!isEditalModalOpen) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setEditalModalOpen(false);
      }}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="max-w-xl w-full max-h-[92vh] overflow-y-auto rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] relative">
        {/* Barra Superior de Controle do Mestre */}
        <div className="no-print bg-[#161118] border border-white/15 rounded-t-2xl px-4 py-2.5 flex items-center justify-between text-xs">
          <span className="font-mono text-[#ffd166] font-bold">
            HANDOUT PARA OS JOGADORES • PÁGINA 32 (Edital copiado por Nara)
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold flex items-center gap-1 cursor-pointer"
              title="Imprimir Edital"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir</span>
            </button>
            <button
              onClick={() => setEditalModalOpen(false)}
              className="w-7 h-7 rounded-lg bg-white/10 hover:bg-[#e63946] text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Pergaminho Fiel à Página 32 */}
        <div className="bg-[#f7f2e7] text-[#231f20] p-6 sm:p-10 rounded-b-2xl select-text">
          <div className="border-2 border-[#7b1e24] p-1.5">
            <div className="border border-[#7b1e24]/50 px-5 sm:px-8 py-7 relative">
              {/* Losangos decorativos nos cantos */}
              <div className="w-2.5 h-2.5 bg-[#7b1e24] rotate-45 absolute -top-1.5 -left-1.5" />
              <div className="w-2.5 h-2.5 bg-[#7b1e24] rotate-45 absolute -top-1.5 -right-1.5" />
              <div className="w-2.5 h-2.5 bg-[#7b1e24] rotate-45 absolute -bottom-1.5 -left-1.5" />
              <div className="w-2.5 h-2.5 bg-[#7b1e24] rotate-45 absolute -bottom-1.5 -right-1.5" />

              {/* Cabeçalho Oficial */}
              <div className="text-center space-y-1.5">
                <div className="font-serif font-bold tracking-[0.2em] text-sm sm:text-base text-[#7b1e24] uppercase">
                  ADMINISTRAÇÃO DE KANNILAR
                </div>
                <div className="text-[11px] font-semibold tracking-[0.18em] text-[#3a4f52] uppercase">
                  SERVIÇO DE CUSTÓDIA • CÓPIA PARA AFIXAÇÃO
                </div>
              </div>

              <div className="flex items-center gap-3 my-4">
                <div className="h-[1px] flex-1 bg-[#7b1e24]/50" />
                <div className="w-2 h-2 bg-[#7b1e24] rotate-45" />
                <div className="h-[1px] flex-1 bg-[#7b1e24]/50" />
              </div>

              <div className="text-center space-y-1.5 mb-5">
                <h2 className="font-serif font-black text-2xl sm:text-3xl text-[#1e1b18] tracking-tight">
                  Cumprimento de sentenças
                </h2>
                <div className="font-serif font-bold text-sm sm:text-base tracking-widest text-[#7b1e24] uppercase">
                  AMANHÃ, ÀS 15H &nbsp;/&nbsp; PRAÇA DA CHAMADA
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#2f2b28] leading-relaxed mb-6">
                Os acessos ao tablado e os corredores de serviço deverão permanecer desimpedidos. Pedidos de
                retificação serão recebidos no Pátio das Licenças, mediante identificação do requerente.
              </p>

              {/* Tabela Extrato da Relação */}
              <div className="border-t border-b border-[#7b1e24]/40">
                <div className="grid grid-cols-[80px_1fr] py-2 border-b-2 border-[#7b1e24] text-[11px] font-bold tracking-wider uppercase text-[#7b1e24]">
                  <span>ORDEM</span>
                  <span>NOME CONSTANTE DO REGISTRO</span>
                </div>
                {EDITAL_LIST.map((row) => (
                  <div
                    key={row.ordem}
                    className={`grid grid-cols-[80px_1fr] py-2.5 border-b border-[#cbbba0] last:border-b-0 text-sm sm:text-base ${
                      row.highlight ? 'bg-[#7b1e24]/10 font-bold' : ''
                    }`}
                  >
                    <span className="font-mono font-bold text-[#1e1b18]">{row.ordem}</span>
                    <span className="font-serif text-[#1e1b18]">{row.nome}</span>
                  </div>
                ))}
              </div>

              <div className="text-right text-[10px] font-bold tracking-widest uppercase text-[#3a4f52] mt-3 mb-7">
                EXTRATO DA RELAÇÃO • POSIÇÕES 04 A 08
              </div>

              {/* Bilhete Manuscrito de Nara */}
              <div className="pt-2 border-t border-dashed border-[#cbbba0]">
                <p className="font-serif italic text-base sm:text-lg text-[#1d3557] leading-relaxed -rotate-[0.6deg]">
                  Se não me virem entre as árvores, procurem o barracão. Deixei água lá. Espero até o anoitecer
                  de amanhã. &nbsp;— <span className="font-semibold not-italic">Nara</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
