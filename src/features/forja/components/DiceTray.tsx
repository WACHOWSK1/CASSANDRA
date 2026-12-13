import { useEffect, useRef, useState } from 'react';
import { Dices, Trash2, X, ChevronDown, ChevronUp } from 'lucide-react';
import { DiceRollResult } from '../types/t20';

interface DiceTrayProps {
  rolls: DiceRollResult[];
  onClear: () => void;
  onQuickRoll: (sides: number) => void;
}

export function DiceTray({ rolls, onClear, onQuickRoll }: DiceTrayProps) {
  const [expanded, setExpanded] = useState(true);
  // Start minimized as a clean pill so it never obscures the stat block on initial load
  const [minimized, setMinimized] = useState(true);
  const prevTopId = useRef<string | null>(null);

  // Auto-open cleanly whenever a new roll arrives
  useEffect(() => {
    const topId = rolls[0]?.id ?? null;
    if (topId && topId !== prevTopId.current) {
      setMinimized(false);
      setExpanded(true);
    }
    prevTopId.current = topId;
  }, [rolls]);

  const latest = rolls[0];

  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="no-print fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#1C1917] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:bg-[#9B1C2E] dark:bg-[#292524] dark:hover:bg-[#9B1C2E]"
      >
        <Dices className="h-4 w-4" />
        <span>Dados</span>
        {latest && (
          <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-xs">
            {latest.total}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="no-print fixed bottom-5 right-5 z-40 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-stone-200/90 bg-white/95 shadow-xl backdrop-blur-md dark:border-stone-700/80 dark:bg-[#1C1A18]/95">
      <div className="flex items-center justify-between border-b border-stone-200/80 px-3.5 py-2.5 dark:border-stone-800">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
          <Dices className="h-4 w-4 text-[#9B1C2E]" />
          <span>Rolagem Rápida</span>
        </div>
        <div className="flex items-center gap-1">
          {rolls.length > 0 && (
            <button
              onClick={onClear}
              title="Limpar histórico"
              className="rounded-md p-1 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            onClick={() => setExpanded((v) => !v)}
            title={expanded ? 'Recolher' : 'Expandir'}
            className="rounded-md p-1 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
          >
            {expanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          </button>
          <button
            onClick={() => setMinimized(true)}
            title="Minimizar"
            className="rounded-md p-1 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1 border-b border-stone-100 bg-stone-50/70 px-3 py-2 dark:border-stone-800/80 dark:bg-stone-900/50">
        {[4, 6, 8, 10, 12, 20, 100].map((d) => (
          <button
            key={d}
            onClick={() => onQuickRoll(d)}
            className="rounded-lg border border-stone-200/80 bg-white px-2 py-1 font-mono text-[11px] font-medium text-stone-700 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] active:scale-95 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-[#9B1C2E]"
          >
            d{d}
          </button>
        ))}
      </div>

      {expanded && (
        <div className="max-h-60 overflow-y-auto p-3">
          {rolls.length === 0 ? (
            <p className="py-3 text-center text-xs text-stone-400 dark:text-stone-500">
              Clique em qualquer ataque, dano, resistência ou perícia na ficha para rolar.
            </p>
          ) : (
            <div className="space-y-2">
              {rolls.slice(0, 8).map((r, idx) => (
                <div
                  key={r.id}
                  className={`rounded-xl border px-3 py-2 transition ${
                    idx === 0
                      ? r.isCrit
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/40'
                        : r.isFumble
                          ? 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/40'
                          : 'border-[#9B1C2E]/30 bg-[#FDF2F4]/60 dark:border-[#9B1C2E]/40 dark:bg-[#9B1C2E]/10'
                      : 'border-stone-100 bg-stone-50/60 opacity-80 dark:border-stone-800 dark:bg-stone-900/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-stone-800 dark:text-stone-100">
                        {r.label}
                      </p>
                      <p className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                        {r.formula} → [{r.rolls.join(', ')}]
                        {r.modifier !== 0 ? (r.modifier > 0 ? ` +${r.modifier}` : ` ${r.modifier}`) : ''}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-lg px-2 py-0.5 font-mono text-base font-bold ${
                        r.isCrit
                          ? 'bg-emerald-600 text-white'
                          : r.isFumble
                            ? 'bg-red-600 text-white'
                            : 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                      }`}
                    >
                      {r.total}
                    </span>
                  </div>
                  {r.detail && (
                    <p
                      className={`mt-1 text-[11px] font-medium ${
                        r.isCrit
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : r.isFumble
                            ? 'text-red-700 dark:text-red-300'
                            : 'text-stone-500 dark:text-stone-400'
                      }`}
                    >
                      {r.detail}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
