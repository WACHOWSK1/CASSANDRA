import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Trash2,
  ExternalLink,
  Copy,
  Swords,
  Download,
  Upload,
  Crown,
  Users,
  BookMarked,
  Sparkles,
  Scroll,
} from 'lucide-react';
import { Creature, TipoCriatura } from '../types/t20';
import { TIPOS_CRIATURA, getPatamar, getXPForND, ndToIndex } from '../data/tables';
import { DEFAULT_OFFSETS } from '../engine/generator';
import { getForjaNPCId } from '../engine/toCampaignNPC';

interface GrimoireViewProps {
  creatures: Creature[];
  onOpen: (c: Creature) => void;
  onDuplicate: (c: Creature) => void;
  onDelete: (id: string) => void;
  onAddToEncounter: (c: Creature) => void;
  onSendToStory?: (c: Creature, story: 'cassandra' | 'estevam') => void;
  cassandraStoryIds?: Record<string, unknown>;
  estevamStoryIds?: Record<string, unknown>;
  onImport: (imported: Creature[]) => void;
  onImportError: (msg: string) => void;
}

export function GrimoireView({
  creatures,
  onOpen,
  onDuplicate,
  onDelete,
  onAddToEncounter,
  onSendToStory,
  cassandraStoryIds,
  estevamStoryIds,
  onImport,
  onImportError,
}: GrimoireViewProps) {
  const [query, setQuery] = useState('');
  const [tipoFilter, setTipoFilter] = useState<string>('Todos');
  const [sortBy, setSortBy] = useState<'recent' | 'nd' | 'name'>('recent');
  const [openStoryCardId, setOpenStoryCardId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Fecha o popover "+ História" ao clicar fora ou pressionar Escape
  useEffect(() => {
    if (!openStoryCardId) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-story-popover]')) {
        setOpenStoryCardId(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenStoryCardId(null);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [openStoryCardId]);

  const filtered = useMemo(() => {
    const list = creatures.filter((c) => {
      if (tipoFilter !== 'Todos' && c.tipo !== tipoFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.subtipo.toLowerCase().includes(q) ||
          c.nd.toLowerCase().includes(q) ||
          c.papel.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'nd') {
      return [...list].sort((a, b) => ndToIndex(a.nd) - ndToIndex(b.nd));
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...list].sort((a, b) => b.createdAt - a.createdAt);
  }, [creatures, query, tipoFilter, sortBy]);

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(creatures, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `grimorio-t20-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) {
          onImportError('Arquivo JSON inválido: esperado uma lista de criaturas.');
          return;
        }
        const valid = parsed
          .filter(
            (item): item is Creature =>
              Boolean(
                item &&
                  typeof item === 'object' &&
                  typeof item.id === 'string' &&
                  typeof item.name === 'string' &&
                  typeof item.nd === 'string' &&
                  typeof item.pv === 'number' &&
                  typeof item.defesa === 'number' &&
                  Array.isArray(item.ataques) &&
                  Array.isArray(item.habilidades) &&
                  item.atributos &&
                  typeof item.atributos === 'object'
              )
          )
          .map((item): Creature => ({
            ...item,
            createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
            patamar: item.patamar ?? getPatamar(item.nd),
            subtipo: typeof item.subtipo === 'string' ? item.subtipo : '',
            sentidos: Array.isArray(item.sentidos) ? item.sentidos : [],
            defesasEspeciais: Array.isArray(item.defesasEspeciais) ? item.defesasEspeciais : [],
            pericias: Array.isArray(item.pericias) ? item.pericias : [],
            equipamento: Array.isArray(item.equipamento) ? item.equipamento : [],
            resistOrder:
              Array.isArray(item.resistOrder) && item.resistOrder.length === 3
                ? item.resistOrder
                : ['Fort', 'Ref', 'Von'],
            offsets: item.offsets ? { ...DEFAULT_OFFSETS, ...item.offsets } : { ...DEFAULT_OFFSETS },
            tesouro: item.tesouro ?? 'Padrão',
            arsenalNivel: item.arsenalNivel ?? 'Automático',
            xp: typeof item.xp === 'number' ? item.xp : getXPForND(item.nd),
          }));
        if (valid.length === 0) {
          onImportError('Nenhuma criatura válida encontrada no arquivo JSON.');
          return;
        }
        onImport(valid);
      } catch {
        onImportError('Erro ao ler o arquivo JSON. Verifique a formatação.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
        <div>
          <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
            Grimório de Ameaças
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {creatures.length} criatura(s) salva(s) localmente neste navegador.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Importar JSON</span>
          </button>
          <button
            onClick={handleExportJSON}
            disabled={creatures.length === 0}
            className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100 disabled:opacity-40 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exportar JSON</span>
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar por nome, raça, papel ou ND..."
            className="w-full rounded-xl border border-stone-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-800 dark:bg-[#191716]"
          />
        </div>

        <select
          value={tipoFilter}
          onChange={(e) => setTipoFilter(e.target.value)}
          className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 outline-none dark:border-stone-800 dark:bg-[#191716] dark:text-stone-200"
        >
          <option value="Todos">Todos os Tipos</option>
          {(Object.keys(TIPOS_CRIATURA) as TipoCriatura[]).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'recent' | 'nd' | 'name')}
          className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-700 outline-none dark:border-stone-800 dark:bg-[#191716] dark:text-stone-200"
        >
          <option value="recent">Mais recentes</option>
          <option value="nd">Por ND</option>
          <option value="name">Alfabética</option>
        </select>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white/60 py-16 text-center dark:border-stone-700 dark:bg-[#191716]/60">
          <BookMarked className="h-10 w-10 text-stone-300 dark:text-stone-600" />
          <h3 className="mt-3 text-sm font-semibold text-stone-700 dark:text-stone-200">
            {creatures.length === 0
              ? 'Seu Grimório está vazio'
              : 'Nenhuma criatura encontrada com estes filtros'}
          </h3>
          <p className="mt-1 max-w-sm text-xs text-stone-500 dark:text-stone-400">
            Crie criaturas na aba Criador e clique em “Salvar” para montar o bestiário personalizado da sua campanha.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs transition hover:border-[#9B1C2E]/40 dark:border-stone-800 dark:bg-[#191716]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate font-serif text-xl font-bold text-stone-900 dark:text-stone-50">
                      {c.name}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {c.tipo}
                      {c.subtipo ? ` (${c.subtipo})` : ''} • {c.tamanho}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-[#FDF2F4] px-2.5 py-1 font-mono text-xs font-bold text-[#9B1C2E] dark:bg-[#9B1C2E]/20 dark:text-rose-200">
                    ND {c.nd}
                  </span>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    {c.papel}
                  </span>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    {c.patamar}
                  </span>
                  {c.chefeFinal && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                      <Crown className="h-2.5 w-2.5" /> Chefe
                    </span>
                  )}
                  {c.bando && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FDF2F4] px-2 py-0.5 text-[10px] font-semibold text-[#9B1C2E] dark:bg-[#9B1C2E]/20 dark:text-rose-200">
                      <Users className="h-2.5 w-2.5" /> Bando
                    </span>
                  )}
                  {c.arsenal && c.arsenal.some((i) => i.tier !== 'Comum') && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-800 dark:bg-violet-950/50 dark:text-violet-200">
                      <Sparkles className="h-2.5 w-2.5" />
                      {c.arsenal.filter((i) => i.tier !== 'Comum').length}{' '}
                      {c.arsenal.some((i) => i.tier === 'Maior' || i.tier === 'Médio' || i.tier === 'Menor')
                        ? 'mág.'
                        : 'sup.'}
                    </span>
                  )}
                </div>

                <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-stone-50 p-2 text-center font-mono text-xs dark:bg-stone-900/60">
                  <div>
                    <span className="block text-[9px] uppercase text-stone-400">Def</span>
                    <span className="font-bold text-stone-800 dark:text-stone-100">{c.defesa}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-stone-400">PV</span>
                    <span className={`font-bold ${c.pvAtual !== undefined && c.pvAtual < c.pv ? 'text-[#9B1C2E] dark:text-rose-400' : 'text-stone-800 dark:text-stone-100'}`}>
                      {c.pvAtual !== undefined && c.pvAtual !== c.pv ? `${c.pvAtual}/${c.pv}` : c.pv}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-stone-400">CD</span>
                    <span className="font-bold text-stone-800 dark:text-stone-100">{c.cd}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-1.5 border-t border-stone-100 pt-3 dark:border-stone-800">
                <button
                  onClick={() => onOpen(c)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-stone-900 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9B1C2E] dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-[#9B1C2E] dark:hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Abrir
                </button>
                <button
                  onClick={() => onAddToEncounter(c)}
                  title="Adicionar ao Encontro"
                  className="rounded-xl border border-stone-200 p-1.5 text-stone-600 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:text-stone-300"
                >
                  <Swords className="h-3.5 w-3.5" />
                </button>
                {onSendToStory && (
                  <div className="relative" data-story-popover="true">
                    <button
                      onClick={() => setOpenStoryCardId((prev) => (prev === c.id ? null : c.id))}
                      title="Adicionar a uma história (Cassandra ou A Lista da Tarde)"
                      className="rounded-xl border border-stone-200 p-1.5 text-stone-600 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:text-stone-300"
                    >
                      <Scroll className="h-3.5 w-3.5" />
                    </button>
                    {openStoryCardId === c.id && (
                      <div className="absolute bottom-full right-0 z-30 mb-1.5 w-52 rounded-xl border border-stone-200 bg-white p-1.5 shadow-xl dark:border-stone-700 dark:bg-[#1E1C1A]">
                        <p className="px-2 py-1 text-[10px] font-semibold text-stone-500 dark:text-stone-400">
                          Enviar para história:
                        </p>
                        <button
                          onClick={() => {
                            onSendToStory(c, 'cassandra');
                            setOpenStoryCardId(null);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs font-medium text-stone-800 hover:bg-stone-100 dark:text-stone-100 dark:hover:bg-stone-800"
                        >
                          <span>Cassandra</span>
                          {Boolean(cassandraStoryIds?.[getForjaNPCId(c.id)]) && (
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400">✓</span>
                          )}
                        </button>
                        <button
                          onClick={() => {
                            onSendToStory(c, 'estevam');
                            setOpenStoryCardId(null);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-xs font-medium text-stone-800 hover:bg-stone-100 dark:text-stone-100 dark:hover:bg-stone-800"
                        >
                          <span>A Lista da Tarde</span>
                          {Boolean(estevamStoryIds?.[getForjaNPCId(c.id)]) && (
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400">✓</span>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}
                <button
                  onClick={() => onDuplicate(c)}
                  title="Duplicar"
                  className="rounded-xl border border-stone-200 p-1.5 text-stone-600 transition hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onDelete(c.id)}
                  title="Excluir"
                  className="rounded-xl border border-stone-200 p-1.5 text-stone-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-stone-700 dark:hover:bg-red-950/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
