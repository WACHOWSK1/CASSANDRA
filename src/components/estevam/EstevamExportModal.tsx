'use client';

import React, { useEffect } from 'react';
import { useEstevamStore } from '@/store/useEstevamStore';
import { ESTEVAM_NODES, ESTEVAM_NPC_DATABASE } from '@/data/estevamData';
import { formatKannilarClock, ESTEVAM_ALARM_RULES } from '@/data/estevamRulesData';
import { X, Download, Scroll } from 'lucide-react';

export const EstevamExportModal: React.FC = () => {
  const {
    isExportModalOpen,
    setExportModalOpen,
    currentNodeId,
    clockMinutes,
    alarmLevel,
    flags,
    notes,
    defeatedGuards,
    customNPCs,
    chronicle
  } = useEstevamStore();

  useEffect(() => {
    if (!isExportModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExportModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isExportModalOpen, setExportModalOpen]);

  if (!isExportModalOpen) return null;

  const node = ESTEVAM_NODES[currentNodeId] || ESTEVAM_NODES.P1_C1;
  const clockFmt = formatKannilarClock(clockMinutes);
  const alarmRule = ESTEVAM_ALARM_RULES[alarmLevel] || ESTEVAM_ALARM_RULES[0];

  const generateReport = () => `# Folha de Controle & Crônica — A LISTA DA TARDE (Estevam de Sá)
**Data de Exportação:** ${new Date().toLocaleString()}
**Cena Atual:** ${node.title} (${node.pageRef})
**Relógio em Kannilar:** Dia ${clockFmt.day} • ${clockFmt.time} (${clockFmt.remainingText})
**Alarme Purista:** Nível ${alarmLevel} / 4 (${alarmRule.nome}) — Rota do Carro: ${alarmRule.tabuleta}

---

## 📋 Pessoas, Favores e Pistas (Folha p. 31)
- **Lembrança da estalagem:** ${notes.lembrancaEstalagem || '(não preenchido)'}
- **Por que se afastaram:** ${notes.porQueSeAfastaram || '(não preenchido)'}
- **Quem saiu na véspera:** ${notes.quemSaiuNaVespera || '(não preenchido)'}
- **Descrição comunicada à guarda:** ${notes.descricaoComunicada || '(nenhuma)'}
- **Exame de Lídia (Início / Fim):** ${notes.exameInicio || '—'} / ${notes.exameFim || '—'}

## ✅ Marcos Alcançados
- Abrigo de Severina: ${flags.abrigoDisponivel ? 'Sim' : 'Não'}
- Galeria preparada: ${flags.galeriaPreparada ? 'Sim' : 'Não'}
- Cela C-7 localizada: ${flags.celaLocalizada ? 'Sim' : 'Não'}
- Canhoto de Dário: ${flags.canhotoDario ? 'Sim' : 'Não'}
- Enfermaria preparada: ${flags.salaPreparada ? 'Sim' : 'Não'}
- Guia registrada: ${flags.guiaRegistrada ? 'Sim' : 'Não'}
- Estevam livre: ${flags.estevamLivre ? 'Sim' : 'Não'}
- Carro-jaula parado: ${flags.carroParado ? 'Sim' : 'Não'}
- Portão fechado: ${flags.portaoFechado ? 'Sim' : 'Não'}
- Saldo T$ 2.400 pago em Yuvalin: ${flags.saldoYuvalinPago ? 'Sim' : 'Não'}

## ⚔️ Defensores Retirados de Ação
${Object.entries(defeatedGuards)
  .filter(([, v]) => v)
  .map(([k]) => `- ${(ESTEVAM_NPC_DATABASE[k] || customNPCs?.[k])?.name || k}`)
  .join('\n') || '- Nenhum defensor retirado de ação.'}

## 🏁 Epílogo
- **Quem chegou ao pomar:** ${notes.quemChegouAoPomar || '(não preenchido)'}
- **Quem ficou para trás:** ${notes.quemFicouParaTras || '(não preenchido)'}
- **Última conversa com Ezequias:** ${notes.ultimaConversaEzequias || '(não preenchido)'}

---

## 📜 Crônica da Sessão
${chronicle.map((c) => `- ${c}`).join('\n')}
`;

  const handleDownload = () => {
    const blob = new Blob([generateReport()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CRONICA_A_LISTA_DA_TARDE_${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) setExportModalOpen(false);
      }}
      className="fixed inset-0 z-50 bg-[#0a0b10]/85 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="bg-[#161118] border border-[#ffd166]/40 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-5 shadow-2xl flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-[#ffd166]/20 pb-2">
          <div className="flex items-center gap-2">
            <Scroll className="w-5 h-5 text-[#ffd166]" />
            <h3 className="font-serif font-bold text-base text-[#ffd166]">
              Exportar Folha do Mestre & Crônica — A Lista da Tarde
            </h3>
          </div>
          <button
            onClick={() => setExportModalOpen(false)}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#0a0b10] border border-white/10 rounded-xl p-3.5 font-mono text-xs text-gray-300 overflow-y-auto max-h-96 whitespace-pre-wrap leading-relaxed select-text">
          {generateReport()}
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
          <button
            onClick={() => setExportModalOpen(false)}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 cursor-pointer"
          >
            Fechar
          </button>
          <button
            onClick={handleDownload}
            className="px-4 py-2 text-xs font-bold rounded-lg bg-gradient-to-r from-[#d4af37] to-[#996515] hover:from-[#ffd166] hover:to-[#d4af37] text-gray-950 flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Baixar Markdown (.md)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
