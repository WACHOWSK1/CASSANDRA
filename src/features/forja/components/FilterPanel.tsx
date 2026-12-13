import { useState } from 'react';
import {
  Sparkles,
  Shuffle,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Crown,
  Users,
  Shield,
  Swords,
  Wand2,
  Minus,
  Plus,
  RotateCcw,
  Info,
} from 'lucide-react';
import {
  ArsenalPolicy,
  BiomaKey,
  FuncaoNarrativa,
  GeneratorFilters,
  NDKey,
  PapelCombate,
  ResistKey,
  StatOffsets,
  TamanhoCriatura,
  TematicaKey,
  TipoCriatura,
  TreasureCategory,
} from '../types/t20';
import { getArsenalTierSpec } from '../data/magicItems';
import {
  BIOMAS_ARTON,
  FUNCOES_NARRATIVAS,
  ND_LIST,
  TAMANHO_ORDER,
  TEMATICAS,
  TIPOS_CRIATURA,
  getPatamar,
  getXPForND,
  ndToIndex,
  shiftND,
} from '../data/tables';
import { DEFAULT_OFFSETS } from '../engine/generator';

interface FilterPanelProps {
  filters: GeneratorFilters;
  sheetIsCustom: boolean;
  onChange: (next: GeneratorFilters) => void;
  onGenerate: () => void;
  onRandomizeAll: () => void;
}

const RESIST_PRESETS: { label: string; order: [ResistKey, ResistKey, ResistKey] }[] = [
  { label: 'Fort > Ref > Von', order: ['Fort', 'Ref', 'Von'] },
  { label: 'Fort > Von > Ref', order: ['Fort', 'Von', 'Ref'] },
  { label: 'Ref > Fort > Von', order: ['Ref', 'Fort', 'Von'] },
  { label: 'Ref > Von > Fort', order: ['Ref', 'Von', 'Fort'] },
  { label: 'Von > Fort > Ref', order: ['Von', 'Fort', 'Ref'] },
  { label: 'Von > Ref > Fort', order: ['Von', 'Ref', 'Fort'] },
];

export function FilterPanel({
  filters,
  sheetIsCustom,
  onChange,
  onGenerate,
  onRandomizeAll,
}: FilterPanelProps) {
  const [showFineTune, setShowFineTune] = useState(false);

  const ndIdx = ndToIndex(filters.nd);
  const patamar = getPatamar(filters.nd);
  const xp = getXPForND(filters.chefeFinal ? (filters.nd === '1/4' || filters.nd === '1/2' ? '2' : shiftND(filters.nd, 2)) : filters.nd);

  const update = <K extends keyof GeneratorFilters>(
    key: K,
    val: GeneratorFilters[K]
  ) => {
    onChange({ ...filters, [key]: val });
  };

  const updateOffset = (key: keyof StatOffsets, delta: number) => {
    const next = Math.max(-2, Math.min(2, filters.offsets[key] + delta));
    onChange({
      ...filters,
      offsets: { ...filters.offsets, [key]: next },
    });
  };

  const netOffset =
    filters.offsets.ataque +
    filters.offsets.dano +
    filters.offsets.defesa +
    filters.offsets.pv +
    filters.offsets.resistencias +
    filters.offsets.cd;

  const subtypeOptions =
    filters.tipo !== 'Aleatório' ? TIPOS_CRIATURA[filters.tipo].subtypes : [];

  const arsenalPreview = getArsenalTierSpec(
    filters.nd,
    filters.papel,
    filters.chefeFinal,
    filters.arsenalNivel
  );

  return (
    <aside className="no-print flex flex-col gap-4">
      {/* Aviso visível no topo quando uma ficha personalizada/salva/escalada está protegida */}
      {sheetIsCustom && (
        <div className="rounded-2xl border border-[#9B1C2E]/30 bg-[#FDF2F4]/90 p-3.5 shadow-xs dark:border-[#9B1C2E]/50 dark:bg-[#9B1C2E]/15">
          <p className="text-[11px] leading-snug text-stone-700 dark:text-stone-200">
            <strong className="font-semibold text-[#9B1C2E] dark:text-rose-300">
              Ficha atual protegida
            </strong>{' '}
            (salva, editada ou escalada). Alterar filtros abaixo não sobrescreve a ficha até você gerar uma nova.
          </p>
          <button
            type="button"
            onClick={onGenerate}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#9B1C2E] px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#7F1625] active:scale-[0.99]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Gerar Nova Criatura (ND {filters.nd})</span>
          </button>
        </div>
      )}

      {/* Primary Card: Level (ND) & Role */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
        {/* ND Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
              Nível de Desafio
            </span>
            <div className="mt-0.5 flex items-baseline gap-2.5">
              <span className="font-serif text-3xl font-bold tracking-tight text-stone-900 dark:text-white">
                ND {filters.nd}
              </span>
              <span className="rounded-full bg-[#FDF2F4] px-2.5 py-0.5 text-xs font-semibold text-[#9B1C2E] dark:bg-[#9B1C2E]/20 dark:text-rose-300">
                {patamar}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => update('nd', shiftND(filters.nd, -1))}
              disabled={ndIdx <= 0}
              aria-label="Diminuir ND"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-600 transition hover:border-stone-300 hover:bg-stone-100 disabled:opacity-35 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => update('nd', shiftND(filters.nd, 1))}
              disabled={ndIdx >= ND_LIST.length - 1}
              aria-label="Aumentar ND"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-600 transition hover:border-stone-300 hover:bg-stone-100 disabled:opacity-35 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* ND Slider */}
        <div className="mt-3.5">
          <input
            type="range"
            min={0}
            max={ND_LIST.length - 1}
            value={ndIdx}
            onChange={(e) => update('nd', ND_LIST[Number(e.target.value)])}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-stone-200 accent-[#9B1C2E] dark:bg-stone-700"
          />
          <div className="mt-2 flex items-center justify-between gap-1">
            {(
              [
                { label: 'Inic.', nd: '1' },
                { label: 'Vet.', nd: '6' },
                { label: 'Camp.', nd: '12' },
                { label: 'Lenda', nd: '18' },
                { label: 'S', nd: 'S' },
              ] as { label: string; nd: NDKey }[]
            ).map((p) => (
              <button
                key={p.label}
                onClick={() => update('nd', p.nd)}
                className={`flex-1 rounded-md py-1 text-[11px] font-medium transition ${
                  filters.nd === p.nd
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                    : 'bg-stone-100/80 text-stone-500 hover:bg-stone-200/80 hover:text-stone-800 dark:bg-stone-800/70 dark:text-stone-400'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-right font-mono text-[11px] text-stone-400 dark:text-stone-500">
            Recompensa: {xp.toLocaleString('pt-BR')} XP
          </p>
        </div>

        {/* Papel de Combate */}
        <div className="mt-4 border-t border-stone-100 pt-4 dark:border-stone-800">
          <label className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
            Papel de Combate (Tabela 2-3)
          </label>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-stone-100/90 p-1 dark:bg-stone-900">
            {(
              [
                { id: 'Solo', icon: Shield, hint: 'Equilibrado / PV alto' },
                { id: 'Lacaio', icon: Swords, hint: 'Ataque alto / PV baixo' },
                { id: 'Especial', icon: Wand2, hint: 'CD alta / Habilidades' },
              ] as { id: PapelCombate; icon: typeof Shield; hint: string }[]
            ).map(({ id, icon: Icon, hint }) => {
              const active = filters.papel === id;
              return (
                <button
                  key={id}
                  onClick={() => update('papel', id)}
                  title={hint}
                  className={`flex flex-col items-center gap-0.5 rounded-lg py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-white text-[#9B1C2E] shadow-xs dark:bg-stone-800 dark:text-rose-300'
                      : 'text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{id}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-stone-500 dark:text-stone-400">
            {filters.papel === 'Solo' && 'Feito para enfrentar o grupo sozinho (3–5 rodadas).'}
            {filters.papel === 'Lacaio' && 'Feito para agir em grupo: ataque e dano maiores, menos PV.'}
            {filters.papel === 'Especial' && 'Conjuradores, líderes e trapaceiros: CD maior e mais poderes.'}
          </p>
        </div>
      </div>

      {/* Filters Card: Identity & Theme */}
      <div className="space-y-3.5 rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
        <span className="block text-[11px] font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
          Filtros da Criatura
        </span>

        {/* Tipo & Tamanho */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
              Tipo
            </label>
            <select
              value={filters.tipo}
              onChange={(e) => {
                const nextTipo = e.target.value as TipoCriatura | 'Aleatório';
                onChange({ ...filters, tipo: nextTipo, subtipo: '' });
              }}
              className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              <option value="Aleatório">Aleatório</option>
              {(Object.keys(TIPOS_CRIATURA) as TipoCriatura[]).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
              Tamanho
            </label>
            <select
              value={filters.tamanho}
              onChange={(e) =>
                update('tamanho', e.target.value as TamanhoCriatura | 'Automático')
              }
              className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              <option value="Automático">Automático</option>
              {TAMANHO_ORDER.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Subtipo / Raça (when specific Type selected) */}
        {subtypeOptions.length > 0 && (
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
              Raça / Subtipo (opcional)
            </label>
            <select
              value={filters.subtipo}
              onChange={(e) => update('subtipo', e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              <option value="">Automático ({filters.tipo})</option>
              {subtypeOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Função / Arquétipo */}
        <div>
          <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
            Função / Arquétipo
          </label>
          <select
            value={filters.funcao}
            onChange={(e) => {
              const fn = e.target.value as FuncaoNarrativa;
              const def = FUNCOES_NARRATIVAS.find((f) => f.id === fn);
              const nextResist: [ResistKey, ResistKey, ResistKey] =
                fn === 'Conjurador Arcano' || fn === 'Conjurador Divino'
                  ? ['Von', 'Fort', 'Ref']
                  : fn === 'Trapaceiro'
                    ? ['Ref', 'Von', 'Fort']
                    : ['Fort', 'Ref', 'Von'];
              onChange({
                ...filters,
                funcao: fn,
                papel: def ? def.recommendedPapel : filters.papel,
                resistOrder: nextResist,
                numAttacks: fn === 'Assecla' || fn.startsWith('Conjurador') ? 1 : 2,
              });
            }}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
          >
            {FUNCOES_NARRATIVAS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label} — {f.desc}
              </option>
            ))}
          </select>
          {filters.tipo === 'Animal' &&
            (filters.funcao === 'Conjurador Arcano' || filters.funcao === 'Conjurador Divino') && (
              <div className="mt-2 flex items-start justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-2.5 py-2 text-[11px] text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
                <span className="flex items-start gap-1.5">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Em T20 (p. 13), animais com poderes mágicos costumam ser classificados como <strong>Monstro</strong>.
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onChange({ ...filters, tipo: 'Monstro', subtipo: 'Fera Mágica' })}
                  className="shrink-0 rounded-md bg-amber-200/70 px-2 py-0.5 font-semibold text-amber-950 hover:bg-amber-300/70 dark:bg-amber-800/60 dark:text-amber-100"
                >
                  Usar Monstro
                </button>
              </div>
            )}
        </div>

        {/* Bioma & Temática */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
              Bioma / Região de Arton
            </label>
            <select
              value={filters.bioma}
              onChange={(e) => update('bioma', e.target.value as BiomaKey)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              {BIOMAS_ARTON.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label} ({b.regionHint})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
              Temática / Elemento / Divindade
            </label>
            <select
              value={filters.tematica}
              onChange={(e) => update('tematica', e.target.value as TematicaKey)}
              className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              {TEMATICAS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                  {t.deityHint ? ` (${t.deityHint})` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Combat Style & Attacks */}
        <div className="grid grid-cols-2 gap-2.5 border-t border-stone-100 pt-3 dark:border-stone-800">
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
              Estilo de Ataque
            </label>
            <select
              value={filters.attackStyle}
              onChange={(e) =>
                update(
                  'attackStyle',
                  e.target.value as GeneratorFilters['attackStyle']
                )
              }
              className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            >
              <option value="Automático">Automático</option>
              <option value="Corpo a Corpo">Corpo a Corpo</option>
              <option value="À Distância">À Distância</option>
              <option value="Misto">Misto (CaC + Dist.)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
              Ataques / Rodada
            </label>
            <div className="grid grid-cols-3 gap-1 rounded-xl bg-stone-100 p-1 dark:bg-stone-900">
              {([1, 2, 3] as const).map((n) => (
                <button
                  key={n}
                  onClick={() => update('numAttacks', n)}
                  className={`rounded-lg py-1 text-xs font-semibold transition ${
                    filters.numAttacks === n
                      ? 'bg-white text-stone-900 shadow-xs dark:bg-stone-800 dark:text-white'
                      : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
                  }`}
                >
                  {n}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Arsenal & Itens Mágicos (Escala por ND) */}
        <div className="border-t border-stone-100 pt-3 dark:border-stone-800">
          <label className="mb-1 block text-xs font-medium text-stone-600 dark:text-stone-300">
            Arsenal, Materiais & Itens Mágicos
          </label>
          <select
            value={filters.arsenalNivel}
            onChange={(e) => update('arsenalNivel', e.target.value as ArsenalPolicy)}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
          >
            <option value="Automático">Automático por ND (Melhorias, Materiais e Mágicos)</option>
            <option value="Comum">Comum (apenas equipamento mundano)</option>
            <option value="Superior">Superior + Material Especial (sem magia)</option>
            <option value="Mágico">Mágico Garantido (Encantos + Acessórios)</option>
          </select>
          <p className="mt-1.5 rounded-lg bg-stone-50 px-2.5 py-1.5 text-[11px] text-stone-500 dark:bg-stone-900/70 dark:text-stone-400">
            <span className="font-semibold text-stone-700 dark:text-stone-200">
              ND {filters.nd}:
            </span>{' '}
            {arsenalPreview.summaryLabel}
          </p>
        </div>

        {/* Special Modes: Chefe Final & Bando */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => update('chefeFinal', !filters.chefeFinal)}
            className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              filters.chefeFinal
                ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-200'
                : 'border-stone-200 bg-stone-50/50 text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900/50 dark:text-stone-400'
            }`}
          >
            <Crown className="h-3.5 w-3.5" />
            <span>Chefe Final</span>
          </button>
          <button
            type="button"
            onClick={() => update('bando', !filters.bando)}
            className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              filters.bando
                ? 'border-[#9B1C2E]/50 bg-[#FDF2F4] text-[#9B1C2E] dark:border-[#9B1C2E] dark:bg-[#9B1C2E]/20 dark:text-rose-200'
                : 'border-stone-200 bg-stone-50/50 text-stone-600 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900/50 dark:text-stone-400'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Modo Bando</span>
          </button>
        </div>

        {/* Collapsible Fine Tuning (Passo 3 ±1/±2 ND & Resist Order & Loot) */}
        <div className="border-t border-stone-100 pt-2 dark:border-stone-800">
          <button
            type="button"
            onClick={() => setShowFineTune((v) => !v)}
            className="flex w-full items-center justify-between py-1 text-xs font-medium text-stone-500 transition hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200"
          >
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Ajuste Fino (Passo 3 • ±1/±2 ND)
              {netOffset !== 0 && (
                <span className="rounded-full bg-[#FDF2F4] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#9B1C2E] dark:bg-[#9B1C2E]/20">
                  {netOffset > 0 ? `+${netOffset}` : netOffset}
                </span>
              )}
            </span>
            {showFineTune ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          {showFineTune && (
            <div className="mt-3 space-y-3 rounded-xl bg-stone-50/80 p-3 dark:bg-stone-900/60">
              {/* Resist Order */}
              <div>
                <label className="mb-1 block text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  Ordem de Resistências (80% / 50% / 20%)
                </label>
                <select
                  value={filters.resistOrder.join('>')}
                  onChange={(e) => {
                    const found = RESIST_PRESETS.find(
                      (p) => p.order.join('>') === e.target.value
                    );
                    if (found) update('resistOrder', found.order);
                  }}
                  className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700 outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  {RESIST_PRESETS.map((p) => (
                    <option key={p.label} value={p.order.join('>')}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tesouro & Mana */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    Tesouro
                  </label>
                  <select
                    value={filters.tesouro}
                    onChange={(e) =>
                      update('tesouro', e.target.value as TreasureCategory | 'Automático')
                    }
                    className="w-full rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-xs text-stone-700 outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                  >
                    <option value="Automático">Automático</option>
                    <option value="Nenhum">Nenhum</option>
                    <option value="Metade">Metade</option>
                    <option value="Padrão">Padrão</option>
                    <option value="Dobro">Dobro</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    Pontos de Mana
                  </label>
                  <select
                    value={filters.hasMana}
                    onChange={(e) =>
                      update('hasMana', e.target.value as GeneratorFilters['hasMana'])
                    }
                    className="w-full rounded-lg border border-stone-200 bg-white px-2 py-1.5 text-xs text-stone-700 outline-none dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                  >
                    <option value="Automático">Automático</option>
                    <option value="Sim">Com PM (3/ND)</option>
                    <option value="Não">Sem PM</option>
                  </select>
                </div>
              </div>

              {/* Stat ±2 ND Nudges */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                    Deslocar parâmetros (±2 ND)
                  </span>
                  <button
                    type="button"
                    onClick={() => update('offsets', { ...DEFAULT_OFFSETS })}
                    className="flex items-center gap-1 text-[10px] font-medium text-stone-400 hover:text-[#9B1C2E]"
                  >
                    <RotateCcw className="h-3 w-3" /> Resetar
                  </button>
                </div>
                {(
                  [
                    { k: 'ataque', label: 'Ataque' },
                    { k: 'dano', label: 'Dano Médio' },
                    { k: 'defesa', label: 'Defesa' },
                    { k: 'pv', label: 'Pontos de Vida' },
                    { k: 'resistencias', label: 'Resistências' },
                    { k: 'cd', label: 'CD Habilidades' },
                  ] as { k: keyof StatOffsets; label: string }[]
                ).map(({ k, label }) => {
                  const v = filters.offsets[k];
                  return (
                    <div
                      key={k}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-stone-600 dark:text-stone-300">
                        {label}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateOffset(k, -1)}
                          disabled={v <= -2}
                          className="flex h-6 w-6 items-center justify-center rounded-md border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 disabled:opacity-30 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                        >
                          -
                        </button>
                        <span
                          className={`w-10 text-center font-mono text-[11px] font-semibold ${
                            v > 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : v < 0
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-stone-400'
                          }`}
                        >
                          {v > 0 ? `+${v}` : v} ND
                        </span>
                        <button
                          type="button"
                          onClick={() => updateOffset(k, 1)}
                          disabled={v >= 2}
                          className="flex h-6 w-6 items-center justify-center rounded-md border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 disabled:opacity-30 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
                <div className="mt-1 flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-[11px] dark:bg-stone-800">
                  <span className="text-stone-500 dark:text-stone-400">
                    Equilíbrio (Manual p. 380):
                  </span>
                  <span
                    className={`font-semibold ${
                      netOffset === 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : Math.abs(netOffset) <= 2
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-[#9B1C2E] dark:text-rose-400'
                    }`}
                  >
                    {netOffset === 0
                      ? 'Equilibrado (0)'
                      : netOffset > 0
                        ? `Mais letal (+${netOffset})`
                        : `Mais suave (${netOffset})`}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="flex flex-col gap-2">
        {sheetIsCustom && (
          <div className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-[11px] text-stone-600 dark:border-stone-800 dark:bg-stone-900/70 dark:text-stone-300">
            Ficha personalizada/salva ativa — suas edições estão protegidas. Clique abaixo para gerar uma nova criatura com estes filtros.
          </div>
        )}
        <button
          type="button"
          onClick={onGenerate}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#9B1C2E] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7F1625] active:scale-[0.99]"
        >
          <Sparkles className="h-4 w-4" />
          <span>{sheetIsCustom ? 'Gerar Nova Criatura' : 'Gerar Criatura'}</span>
        </button>
        <button
          type="button"
          onClick={onRandomizeAll}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 transition hover:border-stone-300 hover:bg-stone-50 active:scale-[0.99] dark:border-stone-800 dark:bg-[#191716] dark:text-stone-300 dark:hover:bg-stone-800"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span>Aleatorizar Filtros & Gerar</span>
        </button>
      </div>
    </aside>
  );
}
