import { useMemo, useState } from 'react';
import { Search, Table2, BookOpen, AlertTriangle, Plus, Gem } from 'lucide-react';
import { BestiaryReference, ConditionItem, NDKey, PapelCombate } from '../types/t20';
import { ND_LIST, TAMANHOS, TAMANHO_ORDER, getStatTable } from '../data/tables';
import { MATERIAIS_ESPECIAIS } from '../data/magicItems';
import bestiaryJson from '../data/generated/bestiary_index.json';
import conditionsJson from '../data/generated/conditions.json';

const BESTIARY = bestiaryJson as BestiaryReference[];
const CONDITIONS = conditionsJson as ConditionItem[];

interface ReferenceViewProps {
  onAddBestiaryToEncounter: (name: string, nd: NDKey, source: string) => void;
}

export function ReferenceView({ onAddBestiaryToEncounter }: ReferenceViewProps) {
  const [subTab, setSubTab] = useState<'table23' | 'bestiary' | 'conditions' | 'materials'>('table23');
  const [papelTab, setPapelTab] = useState<PapelCombate>('Solo');
  const [bestiaryQuery, setBestiaryQuery] = useState('');
  const [conditionQuery, setConditionQuery] = useState('');
  const [materialQuery, setMaterialQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('Todos');
  const [ndFilter, setNdFilter] = useState('Todos');

  const rows = useMemo(() => {
    const tbl = getStatTable(papelTab);
    return ND_LIST.map((nd) => tbl[nd]);
  }, [papelTab]);

  const filteredBestiary = useMemo(() => {
    const q = bestiaryQuery.trim().toLowerCase();
    return BESTIARY.filter((b) => {
      if (sourceFilter !== 'Todos' && b.source !== sourceFilter) return false;
      if (ndFilter !== 'Todos' && b.nd !== ndFilter) return false;
      if (q) {
        return (
          b.name.toLowerCase().includes(q) ||
          b.group.toLowerCase().includes(q) ||
          b.source.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [bestiaryQuery, sourceFilter, ndFilter]);

  const filteredConditions = useMemo(() => {
    const q = conditionQuery.trim().toLowerCase();
    if (!q) return CONDITIONS;
    return CONDITIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [conditionQuery]);

  const filteredMaterials = useMemo(() => {
    const q = materialQuery.trim().toLowerCase();
    if (!q) return MATERIAIS_ESPECIAIS;
    return MATERIAIS_ESPECIAIS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.source.toLowerCase().includes(q) ||
        (m.arma?.summary.toLowerCase().includes(q) ?? false) ||
        (m.armaduraPesada?.summary.toLowerCase().includes(q) ?? false) ||
        (m.esoterico?.summary.toLowerCase().includes(q) ?? false)
    );
  }, [materialQuery]);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSubTab('table23')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              subTab === 'table23'
                ? 'bg-[#9B1C2E] text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
            }`}
          >
            <Table2 className="h-3.5 w-3.5" />
            Tabela 2-3 (Parâmetros)
          </button>
          <button
            onClick={() => setSubTab('bestiary')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              subTab === 'bestiary'
                ? 'bg-[#9B1C2E] text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Índice de Ameaças ({BESTIARY.length})
          </button>
          <button
            onClick={() => setSubTab('conditions')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              subTab === 'conditions'
                ? 'bg-[#9B1C2E] text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Condições ({CONDITIONS.length})
          </button>
          <button
            onClick={() => setSubTab('materials')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              subTab === 'materials'
                ? 'bg-[#9B1C2E] text-white'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
            }`}
          >
            <Gem className="h-3.5 w-3.5" />
            Materiais ({MATERIAIS_ESPECIAIS.length})
          </button>
        </div>

        {subTab === 'table23' && (
          <div className="flex gap-1 rounded-xl bg-stone-100 p-1 dark:bg-stone-900">
            {(['Solo', 'Lacaio', 'Especial'] as PapelCombate[]).map((p) => (
              <button
                key={p}
                onClick={() => setPapelTab(p)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  papelTab === p
                    ? 'bg-white text-[#9B1C2E] shadow-xs dark:bg-stone-800 dark:text-rose-300'
                    : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: TABELA 2-3 + TABELA 1-1 TAMANHOS */}
      {subTab === 'table23' && (
        <div className="space-y-5">
          <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs dark:border-stone-800 dark:bg-[#191716]">
            <div className="border-b border-stone-100 px-5 py-3.5 dark:border-stone-800">
              <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-white">
                Tabela 2-3: Parâmetros de Criaturas — {papelTab}s
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Fonte: Ameaças de Arton, pp. 382–384.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-400">
                    <th className="px-4 py-3">Patamar</th>
                    <th className="px-3 py-3">ND</th>
                    <th className="px-3 py-3 text-right">Ataque</th>
                    <th className="px-3 py-3 text-right">Dano Médio</th>
                    <th className="px-3 py-3 text-right">Defesa</th>
                    <th className="px-3 py-3 text-right">Res. Forte (80%)</th>
                    <th className="px-3 py-3 text-right">Res. Média (50%)</th>
                    <th className="px-3 py-3 text-right">Res. Fraca (20%)</th>
                    <th className="px-3 py-3 text-right">PV</th>
                    <th className="px-4 py-3 text-right">CD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 font-mono dark:divide-stone-800/80">
                  {rows.map((r) => (
                    <tr
                      key={r.nd}
                      className="transition hover:bg-[#FDF2F4]/40 dark:hover:bg-stone-900/50"
                    >
                      <td className="px-4 py-2 font-sans text-xs font-medium text-stone-500 dark:text-stone-400">
                        {r.patamar}
                      </td>
                      <td className="px-3 py-2 font-bold text-[#9B1C2E] dark:text-rose-300">
                        {r.nd}
                      </td>
                      <td className="px-3 py-2 text-right">+{r.ataque}</td>
                      <td className="px-3 py-2 text-right">{r.danoMedio}</td>
                      <td className="px-3 py-2 text-right font-semibold">{r.defesa}</td>
                      <td className="px-3 py-2 text-right text-emerald-700 dark:text-emerald-400">
                        +{r.resForte}
                      </td>
                      <td className="px-3 py-2 text-right">+{r.resMedia}</td>
                      <td className="px-3 py-2 text-right text-stone-500">
                        {r.resFraca >= 0 ? `+${r.resFraca}` : r.resFraca}
                      </td>
                      <td className="px-3 py-2 text-right font-bold">{r.pv}</td>
                      <td className="px-4 py-2 text-right font-semibold">{r.cd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs dark:border-stone-800 dark:bg-[#191716]">
            <div className="border-b border-stone-100 px-5 py-3.5 dark:border-stone-800">
              <h2 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
                Tabela 1-1: Tamanho de Criaturas
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Fonte: Ameaças de Arton, p. 13.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-400">
                    <th className="px-4 py-2.5">Tamanho</th>
                    <th className="px-3 py-2.5">Exemplos</th>
                    <th className="px-3 py-2.5">Espaço / Alcance</th>
                    <th className="px-3 py-2.5 text-right">Furtividade</th>
                    <th className="px-3 py-2.5 text-right">Manobras</th>
                    <th className="px-4 py-2.5 text-right">Passos de Dano</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800/80">
                  {TAMANHO_ORDER.map((sz) => {
                    const info = TAMANHOS[sz];
                    return (
                      <tr key={sz}>
                        <td className="px-4 py-2 font-semibold text-stone-900 dark:text-stone-100">
                          {info.name}
                        </td>
                        <td className="px-3 py-2 text-stone-500 dark:text-stone-400">
                          {info.examples}
                        </td>
                        <td className="px-3 py-2 font-mono">{info.spaceReach}</td>
                        <td className="px-3 py-2 text-right font-mono">
                          {info.furtividade >= 0 ? `+${info.furtividade}` : info.furtividade}
                        </td>
                        <td className="px-3 py-2 text-right font-mono">
                          {info.manobras >= 0 ? `+${info.manobras}` : info.manobras}
                        </td>
                        <td className="px-4 py-2 text-right font-mono">
                          {info.damageStepShift > 0
                            ? `+${info.damageStepShift}`
                            : info.damageStepShift}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BESTIARY INDEX */}
      {subTab === 'bestiary' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2.5">
            <div className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={bestiaryQuery}
                onChange={(e) => setBestiaryQuery(e.target.value)}
                placeholder="Pesquisar entre 584 ameaças por nome ou grupo..."
                className="w-full rounded-xl border border-stone-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-800 dark:bg-[#191716]"
              />
            </div>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium outline-none dark:border-stone-800 dark:bg-[#191716]"
            >
              <option value="Todos">Todos os Livros</option>
              <option value="Ameaças de Arton">Ameaças de Arton</option>
              <option value="Livro Básico (JdA)">Livro Básico (JdA)</option>
              <option value="Deuses de Arton">Deuses de Arton</option>
            </select>
            <select
              value={ndFilter}
              onChange={(e) => setNdFilter(e.target.value)}
              className="rounded-xl border border-stone-200 bg-white px-3 py-2 font-mono text-xs font-medium outline-none dark:border-stone-800 dark:bg-[#191716]"
            >
              <option value="Todos">Todos NDs</option>
              {ND_LIST.map((n) => (
                <option key={n} value={n}>
                  ND {n}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs dark:border-stone-800 dark:bg-[#191716]">
            <div className="max-h-[600px] overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-stone-50 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:bg-stone-900 dark:text-stone-400">
                  <tr>
                    <th className="px-4 py-3">Ameaça</th>
                    <th className="px-3 py-3">ND</th>
                    <th className="px-3 py-3">Grupo / Facção</th>
                    <th className="px-3 py-3">Livro & Página</th>
                    <th className="px-4 py-3 text-right">Encontro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                  {filteredBestiary.map((b, i) => (
                    <tr
                      key={`${b.name}_${b.source}_${i}`}
                      className="transition hover:bg-stone-50/80 dark:hover:bg-stone-900/50"
                    >
                      <td className="px-4 py-2.5 font-semibold text-stone-900 dark:text-stone-100">
                        {b.name}
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold text-[#9B1C2E] dark:text-rose-300">
                        {b.nd}
                      </td>
                      <td className="px-3 py-2.5 text-stone-600 dark:text-stone-300">
                        {b.group}
                      </td>
                      <td className="px-3 py-2.5 text-stone-500 dark:text-stone-400">
                        {b.source}, p. {b.page}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          onClick={() =>
                            onAddBestiaryToEncounter(
                              b.name,
                              b.nd as NDKey,
                              `${b.source} p.${b.page}`
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2 py-1 text-[11px] font-medium text-stone-600 transition hover:border-[#9B1C2E] hover:bg-[#9B1C2E] hover:text-white dark:border-stone-700 dark:text-stone-300"
                        >
                          <Plus className="h-3 w-3" /> Encontro
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CONDITIONS */}
      {subTab === 'conditions' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              value={conditionQuery}
              onChange={(e) => setConditionQuery(e.target.value)}
              placeholder="Buscar condição (ex: Abalado, Enredado, Paralisado, Medo)..."
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-800 dark:bg-[#191716]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredConditions.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-[#191716]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                    {c.name}
                  </h3>
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    {c.type}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: MATERIAIS ESPECIAIS (Livro Básico + Ameaças de Arton) */}
      {subTab === 'materials' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              value={materialQuery}
              onChange={(e) => setMaterialQuery(e.target.value)}
              placeholder="Buscar material especial (ex: Adamante, Aço-rubi, Kraken, Kaiju, RD, crítico)..."
              className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-800 dark:bg-[#191716]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredMaterials.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs dark:border-stone-800 dark:bg-[#191716]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                    {m.name}
                  </h3>
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-semibold text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                    {m.source}
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                  {m.arma && (
                    <p>
                      <strong className="text-stone-800 dark:text-stone-100">Arma:</strong> {m.arma.summary}
                    </p>
                  )}
                  {(m.armaduraLeve || m.armaduraPesada) && (
                    <p>
                      <strong className="text-stone-800 dark:text-stone-100">Armadura:</strong>{' '}
                      {m.armaduraLeve && m.armaduraPesada && m.armaduraLeve.summary !== m.armaduraPesada.summary
                        ? `Leve: ${m.armaduraLeve.summary} Pesada: ${m.armaduraPesada.summary}`
                        : (m.armaduraPesada?.summary ?? m.armaduraLeve?.summary)}
                    </p>
                  )}
                  {m.escudo && !m.armaduraLeve && (
                    <p>
                      <strong className="text-stone-800 dark:text-stone-100">Escudo:</strong> {m.escudo.summary}
                    </p>
                  )}
                  {m.esoterico && (
                    <p>
                      <strong className="text-stone-800 dark:text-stone-100">Esotérico:</strong> {m.esoterico.summary}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
