import { useEffect, useMemo, useState } from 'react';
import { Plus, Check, Search, Sparkles, X, BookOpen, Wand2 } from 'lucide-react';
import { AbilityEntry, ActionType, Creature, SpellItem } from '../types/t20';
import { ABILITY_TEMPLATES, AbilityContext, instantiateAbility } from '../data/abilities';
import { TAMANHOS, getStatRow, ndToNumeric } from '../data/tables';
import spellsData from '../data/generated/spells.json';

const ALL_SPELLS = spellsData as SpellItem[];

interface AbilityPickerModalProps {
  mode: 'ability' | 'spell';
  creature: Creature;
  onAddAbility: (ability: AbilityEntry) => void;
  onAddSpell: (spell: SpellItem) => void;
  onClose: () => void;
}

export function AbilityPickerModal({
  mode,
  creature,
  onAddAbility,
  onAddSpell,
  onClose,
}: AbilityPickerModalProps) {
  const [tab, setTab] = useState<'official' | 'custom'>('official');
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('Todas');
  const [circleFilter, setCircleFilter] = useState<number | 'all'>('all');
  const [tradFilter, setTradFilter] = useState<string>('Todas');

  // Custom ability state
  const [customName, setCustomName] = useState('');
  const [customAction, setCustomAction] = useState<ActionType>('Padrão');
  const [customMagical, setCustomMagical] = useState(false);
  const [customRecharge, setCustomRecharge] = useState('');
  const [customDesc, setCustomDesc] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const row = getStatRow(creature.papel, creature.nd);
  const ctx: AbilityContext = useMemo(
    () => ({
      name: creature.name,
      cd: creature.cd,
      ndNum: ndToNumeric(creature.nd),
      patamar: creature.patamar,
      ataque: creature.ataques[0]?.bonus ?? row.ataque,
      danoMedio: row.danoMedio,
      manobraBonus: TAMANHOS[creature.tamanho].manobras,
    }),
    [creature.name, creature.cd, creature.nd, creature.patamar, creature.ataques, creature.tamanho, row.ataque, row.danoMedio]
  );

  const existingAbilityNames = useMemo(
    () => new Set(creature.habilidades.map((h) => h.name.toLowerCase())),
    [creature.habilidades]
  );
  const existingSpellNames = useMemo(
    () => new Set((creature.conjuradorInfo?.magias ?? []).map((m) => m.name.toLowerCase())),
    [creature.conjuradorInfo]
  );

  const filteredAbilities = useMemo(() => {
    return ABILITY_TEMPLATES.filter((t) => {
      if (catFilter !== 'Todas' && t.category !== catFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          t.name.toLowerCase().includes(q) ||
          t.render(ctx).toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, catFilter, ctx]);

  const filteredSpells = useMemo(() => {
    return ALL_SPELLS.filter((s) => {
      if (circleFilter !== 'all' && s.circle !== circleFilter) return false;
      if (tradFilter !== 'Todas' && s.tradition !== tradFilter && s.tradition !== 'Universal')
        return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.school.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [query, circleFilter, tradFilter]);

  const handleAddCustom = () => {
    if (!customName.trim() || !customDesc.trim()) return;
    onAddAbility({
      id: `custom_${Date.now()}`,
      name: customName.trim(),
      action: customAction,
      isMagical: customMagical,
      recharge: customRecharge.trim() || undefined,
      description: customDesc.trim(),
      category: 'Personalizada',
    });
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-stone-700 dark:bg-[#1A1816]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            {mode === 'spell' ? (
              <Wand2 className="h-5 w-5 text-[#9B1C2E]" />
            ) : (
              <BookOpen className="h-5 w-5 text-[#9B1C2E]" />
            )}
            <div>
              <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100">
                {mode === 'spell' ? 'Adicionar Magia Oficial (T20)' : 'Adicionar Habilidade'}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {mode === 'spell'
                  ? `205 magias do Livro Básico & Ameaças de Arton • CD atual: ${creature.cd}`
                  : `Valores ajustados automaticamente para ND ${creature.nd} (CD ${creature.cd})`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sub-tabs for abilities */}
        {mode === 'ability' && (
          <div className="flex gap-1 border-b border-stone-200 bg-stone-50/70 px-5 py-2 dark:border-stone-800 dark:bg-stone-900/40">
            <button
              onClick={() => setTab('official')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'official'
                  ? 'bg-white text-stone-900 shadow-xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
              }`}
            >
              Biblioteca T20 ({ABILITY_TEMPLATES.length})
            </button>
            <button
              onClick={() => setTab('custom')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                tab === 'custom'
                  ? 'bg-white text-stone-900 shadow-xs dark:bg-stone-800 dark:text-white'
                  : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
              }`}
            >
              Criar Personalizada
            </button>
          </div>
        )}

        {/* Body */}
        {mode === 'ability' && tab === 'custom' ? (
          <div className="space-y-4 overflow-y-auto p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
                  Nome da Habilidade
                </label>
                <input
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Ex: Sopro de Cinzas"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/60 px-3 py-2 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
                  Tipo de Ação
                </label>
                <select
                  value={customAction}
                  onChange={(e) => setCustomAction(e.target.value as ActionType)}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/60 px-3 py-2 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900"
                >
                  {(['Passiva', 'Livre', 'Movimento', 'Padrão', 'Completa', 'Reação'] as ActionType[]).map(
                    (a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
                  Recarga (opcional)
                </label>
                <input
                  value={customRecharge}
                  onChange={(e) => setCustomRecharge(e.target.value)}
                  placeholder="Ex: Recarga (movimento)"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/60 px-3 py-2 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-700 dark:text-stone-300">
                  <input
                    type="checkbox"
                    checked={customMagical}
                    onChange={(e) => setCustomMagical(e.target.checked)}
                    className="h-4 w-4 accent-[#9B1C2E]"
                  />
                  <span>Habilidade mágica (✦)</span>
                </label>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
                Descrição e Mecânica (CD padrão: {creature.cd})
              </label>
              <textarea
                rows={4}
                value={customDesc}
                onChange={(e) => setCustomDesc(e.target.value)}
                placeholder={`Descreva alcance, dano, condições e teste de resistência (CD ${creature.cd})...`}
                className="w-full rounded-xl border border-stone-200 bg-stone-50/60 px-3 py-2 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={onClose}
                className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-medium text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300"
              >
                Cancelar
              </button>
              <button
                onClick={handleAddCustom}
                disabled={!customName.trim() || !customDesc.trim()}
                className="rounded-xl bg-[#9B1C2E] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#7F1625] disabled:opacity-40"
              >
                Adicionar à Ficha
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Search & filters */}
            <div className="space-y-2.5 border-b border-stone-200 p-4 dark:border-stone-800">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    mode === 'spell'
                      ? 'Buscar magia por nome, escola ou efeito...'
                      : 'Buscar habilidade (ex: Sopro, Furtivo, Veneno, Cura)...'
                  }
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/80 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900"
                />
              </div>

              {mode === 'ability' ? (
                <div className="flex flex-wrap gap-1.5">
                  {['Todas', 'Geral', 'Ofensiva', 'Controle', 'Liderança', 'Mobilidade', 'Temática'].map(
                    (cat) => (
                      <button
                        key={cat}
                        onClick={() => setCatFilter(cat)}
                        className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                          catFilter === cat
                            ? 'bg-[#9B1C2E] text-white'
                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {cat}
                      </button>
                    )
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {(['all', 1, 2, 3, 4, 5] as const).map((c) => (
                      <button
                        key={String(c)}
                        onClick={() => setCircleFilter(c)}
                        className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                          circleFilter === c
                            ? 'bg-[#9B1C2E] text-white'
                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {c === 'all' ? 'Todos' : `${c}º Círc.`}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-1">
                    {['Todas', 'Arcana', 'Divina'].map((tr) => (
                      <button
                        key={tr}
                        onClick={() => setTradFilter(tr)}
                        className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                          tradFilter === tr
                            ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                            : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                        }`}
                      >
                        {tr}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* List */}
            <div className="flex-1 space-y-2 overflow-y-auto p-4">
              {mode === 'ability'
                ? filteredAbilities.map((tpl) => {
                    const desc = tpl.render(ctx);
                    const already = existingAbilityNames.has(tpl.name.toLowerCase());
                    return (
                      <div
                        key={tpl.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-stone-200/80 p-3 transition hover:border-[#9B1C2E]/40 hover:bg-[#FDF2F4]/30 dark:border-stone-800 dark:hover:bg-stone-900/60"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                              {tpl.name}
                            </span>
                            {tpl.isMagical && <Sparkles className="h-3.5 w-3.5 text-[#9B1C2E]" />}
                            <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                              {tpl.action}
                            </span>
                            <span className="rounded-md bg-stone-100/70 px-1.5 py-0.5 text-[10px] text-stone-500 dark:bg-stone-800/70 dark:text-stone-400">
                              {tpl.category}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                            {desc}
                          </p>
                        </div>
                        <button
                          disabled={already}
                          onClick={() => {
                            onAddAbility(instantiateAbility(tpl, ctx));
                            onClose();
                          }}
                          className={`shrink-0 rounded-lg border p-2 transition ${
                            already
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border-[#9B1C2E]/30 bg-[#FDF2F4] text-[#9B1C2E] hover:bg-[#9B1C2E] hover:text-white dark:bg-[#9B1C2E]/15'
                          }`}
                          title={already ? 'Já está na ficha' : 'Adicionar habilidade'}
                        >
                          {already ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </button>
                      </div>
                    );
                  })
                : filteredSpells.map((sp) => {
                    const already = existingSpellNames.has(sp.name.toLowerCase());
                    return (
                      <div
                        key={`${sp.name}_${sp.circle}`}
                        className="flex items-start justify-between gap-3 rounded-xl border border-stone-200/80 p-3 transition hover:border-[#9B1C2E]/40 hover:bg-[#FDF2F4]/30 dark:border-stone-800 dark:hover:bg-stone-900/60"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                              {sp.name}
                            </span>
                            <span className="rounded-md bg-[#FDF2F4] px-1.5 py-0.5 text-[10px] font-semibold text-[#9B1C2E] dark:bg-[#9B1C2E]/20">
                              {sp.circle}º Círculo
                            </span>
                            <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                              {sp.tradition} • {sp.school}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                            {sp.summary}
                          </p>
                        </div>
                        <button
                          disabled={already}
                          onClick={() => {
                            onAddSpell(sp);
                            onClose();
                          }}
                          className={`shrink-0 rounded-lg border p-2 transition ${
                            already
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                              : 'border-[#9B1C2E]/30 bg-[#FDF2F4] text-[#9B1C2E] hover:bg-[#9B1C2E] hover:text-white dark:bg-[#9B1C2E]/15'
                          }`}
                          title={already ? 'Magia já está na ficha' : 'Adicionar magia'}
                        >
                          {already ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </button>
                      </div>
                    );
                  })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
