import { useEffect, useMemo, useState } from 'react';
import { X, Search, Sparkles, Hammer, Gem, Plus, Check } from 'lucide-react';
import { Creature, EquippedItem, GearSlot } from '../types/t20';
import { ARMAS_OFICIAIS, ndToNumeric } from '../data/tables';
import {
  ACESSORIOS_MAGICOS,
  ARMADURAS_OFICIAIS,
  ENCANTOS_ARMADURA,
  ENCANTOS_ARMA,
  ESCUDOS_OFICIAIS,
  ESOTERICOS_OFICIAIS,
  MATERIAIS_ESPECIAIS,
  MELHORIAS_ARMADURA,
  MELHORIAS_ARMA,
  MELHORIAS_ESOTERICO,
  computeRobeArquimagoStats,
  createAccessoryItem,
  forgeGearItem,
  getMaterialEffectForSlot,
  getTierBadgeStyle,
  getTierDisplayLabel,
  isWoodenWeapon,
} from '../data/magicItems';

interface ArsenalPickerModalProps {
  creature: Creature;
  existingArsenal: EquippedItem[];
  onEquipItem: (item: EquippedItem) => void;
  onClose: () => void;
}

export function ArsenalPickerModal({
  creature,
  existingArsenal,
  onEquipItem,
  onClose,
}: ArsenalPickerModalProps) {
  const [tab, setTab] = useState<'acessorios' | 'forja'>('acessorios');
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'Todos' | 'Menor' | 'Médio' | 'Maior'>('Todos');

  // Forge state
  const [slot, setSlot] = useState<Exclude<GearSlot, 'acessorio'>>('arma');
  const [baseName, setBaseName] = useState<string>(ARMAS_OFICIAIS[9].name); // Espada longa
  const [materialId, setMaterialId] = useState<string>('');
  const [melhoriaIds, setMelhoriaIds] = useState<string[]>([]);
  const [encantoIds, setEncantoIds] = useState<string[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSlotChange = (nextSlot: Exclude<GearSlot, 'acessorio'>) => {
    setSlot(nextSlot);
    setMaterialId('');
    setMelhoriaIds([]);
    setEncantoIds([]);
    if (nextSlot === 'arma') setBaseName('Espada longa');
    else if (nextSlot === 'armadura') setBaseName('Armadura completa');
    else if (nextSlot === 'escudo') setBaseName('Escudo pesado');
    else setBaseName('Cajado arcano');
  };

  const baseOptions = useMemo(() => {
    if (slot === 'arma') {
      return ARMAS_OFICIAIS.map((w) => ({
        name: w.name,
        hint: `${w.diceCount}d${w.diceSides} ${w.damageType} (${w.category === 'Corpo a Corpo' ? 'CaC' : 'Dist.'})`,
      }));
    }
    if (slot === 'armadura') {
      return ARMADURAS_OFICIAIS.map((a) => ({ name: a.name, hint: a.defHint }));
    }
    if (slot === 'escudo') {
      return ESCUDOS_OFICIAIS.map((s) => ({ name: s.name, hint: s.defHint }));
    }
    return ESOTERICOS_OFICIAIS.map((e) => ({ name: e.name, hint: e.traditionHint }));
  }, [slot]);

  const activeArmorClass: 'leve' | 'pesada' = useMemo(() => {
    if (slot !== 'armadura') return 'leve';
    return ARMADURAS_OFICIAIS.find((a) => a.name === baseName)?.armorClass ?? 'leve';
  }, [slot, baseName]);

  const activeWeaponDef = useMemo(
    () => (slot === 'arma' ? ARMAS_OFICIAIS.find((w) => w.name === baseName) : undefined),
    [slot, baseName]
  );

  const maxArcaneCircle = useMemo(() => {
    const casterLvl = creature.conjuradorInfo?.nivel ?? Math.max(1, Math.floor(ndToNumeric(creature.nd)));
    const levelCircle =
      casterLvl >= 17 ? 5 : casterLvl >= 13 ? 4 : casterLvl >= 9 ? 3 : casterLvl >= 5 ? 2 : 1;
    const listCircle = creature.conjuradorInfo?.magias.length
      ? Math.max(...creature.conjuradorInfo.magias.map((m) => m.circle))
      : 1;
    return Math.max(levelCircle, listCircle);
  }, [creature]);

  const eligibleMaterials = useMemo(() => {
    return MATERIAIS_ESPECIAIS.filter((m) => {
      if (!m.allowedSlots.includes(slot)) return false;
      if (m.woodenOnly && slot === 'arma' && !isWoodenWeapon(baseName)) return false;
      if (m.edgeWeaponOnly && slot === 'arma' && activeWeaponDef) {
        if (activeWeaponDef.damageType !== 'corte' && activeWeaponDef.damageType !== 'perfuração') {
          return false;
        }
      }
      if (m.woodenOnly && slot === 'escudo' && baseName !== 'Escudo leve') return false;
      return true;
    });
  }, [slot, activeWeaponDef, baseName]);

  const melhoriaPool = useMemo(() => {
    if (slot === 'arma') {
      return MELHORIAS_ARMA.filter(
        (m) => !m.requiresRanged || activeWeaponDef?.category === 'À Distância'
      );
    }
    if (slot === 'esoterico') return MELHORIAS_ESOTERICO;
    return MELHORIAS_ARMADURA.filter(
      (m) => !m.requiresHeavyArmor || (slot === 'armadura' && activeArmorClass === 'pesada')
    );
  }, [slot, activeArmorClass, activeWeaponDef]);

  const encantoPool = useMemo(() => {
    if (slot === 'arma') return ENCANTOS_ARMA;
    if (slot === 'armadura' || slot === 'escudo') {
      return ENCANTOS_ARMADURA.filter((e) => !e.onlyFor || e.onlyFor === slot);
    }
    return [];
  }, [slot]);

  const usedMelhSlots = useMemo(() => {
    const matSlot = materialId ? 1 : 0;
    const mSlots = melhoriaIds.reduce((sum, id) => {
      const def = melhoriaPool.find((m) => m.id === id);
      return sum + (def?.slots ?? 0);
    }, 0);
    return matSlot + mSlots;
  }, [materialId, melhoriaIds, melhoriaPool]);

  const usedEncSlots = useMemo(() => {
    return encantoIds.reduce((sum, id) => {
      const def = encantoPool.find((e) => e.id === id);
      return sum + (def?.slots ?? 0);
    }, 0);
  }, [encantoIds, encantoPool]);

  const canSelectMelhoria = (id: string): boolean => {
    if (melhoriaIds.includes(id)) return true;
    const def = melhoriaPool.find((m) => m.id === id);
    if (!def) return false;
    // Harmonizada (Arma) prerequisite: at least 1 other melhoria or special material (JdA p. 165)
    if (def.requiresOtherMelhoria && !materialId && melhoriaIds.length === 0) {
      return false;
    }
    const cleaned = melhoriaIds.filter((existingId) => {
      const existing = melhoriaPool.find((m) => m.id === existingId);
      if (!existing) return false;
      return !(existing.conflictsWith?.includes(id) || def.conflictsWith?.includes(existingId));
    });
    const cleanedCost =
      (materialId ? 1 : 0) +
      cleaned.reduce((s, x) => s + (melhoriaPool.find((m) => m.id === x)?.slots ?? 0), 0);
    return cleanedCost + def.slots <= 4;
  };

  const toggleMelhoria = (id: string) => {
    if (melhoriaIds.includes(id)) {
      let next = melhoriaIds.filter((x) => x !== id);
      // If removing the last non-Harmonizada melhoria while no material is set, also drop Harmonizada
      if (!materialId && next.length === 1 && next[0] === 'harmonizada') {
        next = [];
      }
      setMelhoriaIds(next);
      return;
    }
    if (!canSelectMelhoria(id)) return;
    const def = melhoriaPool.find((m) => m.id === id)!;
    const cleaned = melhoriaIds.filter((existingId) => {
      const existing = melhoriaPool.find((m) => m.id === existingId);
      if (!existing) return false;
      return !(existing.conflictsWith?.includes(id) || def.conflictsWith?.includes(existingId));
    });
    setMelhoriaIds([...cleaned, id]);
  };

  const canSelectEncanto = (id: string): boolean => {
    if (encantoIds.includes(id)) return true;
    const def = encantoPool.find((e) => e.id === id);
    if (!def) return false;
    const cleaned = encantoIds.filter((existingId) => {
      const existing = encantoPool.find((e) => e.id === existingId);
      if (!existing) return false;
      return !(existing.conflictsWith?.includes(id) || def.conflictsWith?.includes(existingId));
    });
    const cleanedCost = cleaned.reduce(
      (s, x) => s + (encantoPool.find((e) => e.id === x)?.slots ?? 0),
      0
    );
    return cleanedCost + def.slots <= 3;
  };

  const toggleEncanto = (id: string) => {
    if (encantoIds.includes(id)) {
      setEncantoIds((prev) => prev.filter((x) => x !== id));
      return;
    }
    if (!canSelectEncanto(id)) return;
    const def = encantoPool.find((e) => e.id === id)!;
    const cleaned = encantoIds.filter((existingId) => {
      const existing = encantoPool.find((e) => e.id === existingId);
      if (!existing) return false;
      return !(existing.conflictsWith?.includes(id) || def.conflictsWith?.includes(existingId));
    });
    setEncantoIds([...cleaned, id]);
  };

  const forgedPreview = useMemo(
    () =>
      forgeGearItem({
        baseName,
        slot,
        armorClass: activeArmorClass,
        materialId: materialId || undefined,
        melhoriaIds,
        encantoIds,
      }),
    [baseName, slot, activeArmorClass, materialId, melhoriaIds, encantoIds]
  );

  const filteredAccessories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ACESSORIOS_MAGICOS.filter((a) => {
      if (tierFilter !== 'Todos' && a.tier !== tierFilter) return false;
      if (!q) return true;
      return a.name.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q);
    });
  }, [query, tierFilter]);

  const equippedNames = useMemo(
    () => new Set(existingArsenal.map((i) => i.baseName.toLowerCase())),
    [existingArsenal]
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[86vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-stone-800 dark:bg-[#191716]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4 dark:border-stone-800">
          <div>
            <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
              Arsenal & Itens Mágicos — Tormenta20
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Melhorias, materiais especiais, encantos e acessórios mágicos aplicados diretamente na ficha.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex gap-1 border-b border-stone-100 bg-stone-50/70 px-5 py-2 dark:border-stone-800 dark:bg-stone-900/40">
          <button
            type="button"
            onClick={() => setTab('acessorios')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'acessorios'
                ? 'bg-white text-[#9B1C2E] shadow-2xs dark:bg-stone-800 dark:text-rose-300'
                : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
            }`}
          >
            <Gem className="h-3.5 w-3.5" />
            <span>Acessórios Mágicos ({ACESSORIOS_MAGICOS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('forja')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'forja'
                ? 'bg-white text-[#9B1C2E] shadow-2xs dark:bg-stone-800 dark:text-rose-300'
                : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
            }`}
          >
            <Hammer className="h-3.5 w-3.5" />
            <span>Forjar Arma / Armadura / Esotérico</span>
          </button>
        </div>

        {/* TAB 1: ACESSÓRIOS MÁGICOS */}
        {tab === 'acessorios' && (
          <>
            <div className="flex flex-wrap items-center gap-2 border-b border-stone-100 px-5 py-3 dark:border-stone-800">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar acessório (ex: Anel, Colar, Botas, Defesa, PM...)"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
              </div>
              <div className="flex items-center gap-1 rounded-xl bg-stone-100 p-1 dark:bg-stone-900">
                {(['Todos', 'Menor', 'Médio', 'Maior'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTierFilter(t)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      tierFilter === t
                        ? 'bg-white text-stone-900 shadow-2xs dark:bg-stone-800 dark:text-white'
                        : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto px-5 py-3">
              {filteredAccessories.map((acc) => {
                const already = equippedNames.has(acc.name.toLowerCase());
                return (
                  <div
                    key={acc.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-stone-200/80 bg-stone-50/50 px-3.5 py-2.5 transition hover:border-stone-300 dark:border-stone-800 dark:bg-stone-900/40"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                          {acc.name}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getTierBadgeStyle(acc.tier)}`}
                        >
                          {getTierDisplayLabel(acc.tier)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                        {acc.id === 'robe_arquimago'
                          ? computeRobeArquimagoStats(maxArcaneCircle).summary
                          : acc.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={already}
                      onClick={() => {
                        onEquipItem(createAccessoryItem(acc, { maxArcaneCircle }));
                        onClose();
                      }}
                      className={`shrink-0 inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        already
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-[#9B1C2E] text-white hover:bg-[#7F1625]'
                      }`}
                    >
                      {already ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Equipado
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" /> Equipar
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* TAB 2: FORJA DE ARMAS / ARMADURAS / ESCUDOS / ESOTÉRICOS */}
        {tab === 'forja' && (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {/* Slot & Base Item */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300">
                    Tipo de Equipamento
                  </label>
                  <div className="grid grid-cols-4 gap-1 rounded-xl bg-stone-100 p-1 dark:bg-stone-900">
                    {(
                      [
                        { id: 'arma', label: 'Arma' },
                        { id: 'armadura', label: 'Armad.' },
                        { id: 'escudo', label: 'Escudo' },
                        { id: 'esoterico', label: 'Esotér.' },
                      ] as { id: Exclude<GearSlot, 'acessorio'>; label: string }[]
                    ).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSlotChange(s.id)}
                        className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                          slot === s.id
                            ? 'bg-white text-stone-900 shadow-2xs dark:bg-stone-800 dark:text-white'
                            : 'text-stone-500 hover:text-stone-800 dark:text-stone-400'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-stone-600 dark:text-stone-300">
                    Item Base
                  </label>
                  <select
                    value={baseName}
                    onChange={(e) => {
                      setBaseName(e.target.value);
                      setMaterialId('');
                      setMelhoriaIds([]);
                    }}
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                  >
                    {baseOptions.map((opt) => (
                      <option key={opt.name} value={opt.name}>
                        {opt.name} — {opt.hint}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Material Especial */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                    Material Especial (conta como 1 melhoria)
                  </label>
                  {materialId && (
                    <button
                      type="button"
                      onClick={() => {
                        setMaterialId('');
                        if (melhoriaIds.length === 1 && melhoriaIds[0] === 'harmonizada') {
                          setMelhoriaIds([]);
                        }
                      }}
                      className="text-[11px] font-medium text-stone-400 hover:text-[#9B1C2E]"
                    >
                      Remover material
                    </button>
                  )}
                </div>
                <select
                  value={materialId}
                  onChange={(e) => {
                    const nextMat = e.target.value;
                    if (nextMat && !materialId && usedMelhSlots >= 4) return;
                    setMaterialId(nextMat);
                    if (!nextMat && melhoriaIds.length === 1 && melhoriaIds[0] === 'harmonizada') {
                      setMelhoriaIds([]);
                    }
                  }}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 text-xs font-medium text-stone-800 outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                >
                  <option value="">Padrão (aço / couro / madeira comum)</option>
                  {eligibleMaterials.map((mat) => {
                    const eff = getMaterialEffectForSlot(mat, slot, activeArmorClass);
                    return (
                      <option key={mat.id} value={mat.id}>
                        {mat.name} ({mat.source}) — {eff?.summary ?? ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Melhorias (máx. 4 slots) */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                    Melhorias Superiores
                  </span>
                  <span className="font-mono text-[11px] text-stone-500">
                    {usedMelhSlots}/4 slots
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {melhoriaPool.map((m) => {
                    const selected = melhoriaIds.includes(m.id);
                    const disabled = !selected && !canSelectMelhoria(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => toggleMelhoria(m.id)}
                        title={m.summary}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                          selected
                            ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-200'
                            : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 disabled:opacity-40 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                        }`}
                      >
                        {m.name}
                        {m.slots === 2 && <span className="ml-1 opacity-60">(2)</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Encantos Mágicos (máx. 3 slots — apenas Arma, Armadura e Escudo) */}
              {encantoPool.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                      Encantos Mágicos (1 = Menor, 2 = Médio, 3 = Maior)
                    </span>
                    <span className="font-mono text-[11px] text-stone-500">
                      {usedEncSlots}/3 encantos
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {encantoPool.map((e) => {
                      const selected = encantoIds.includes(e.id);
                      const disabled = !selected && !canSelectEncanto(e.id);
                      return (
                        <button
                          key={e.id}
                          type="button"
                          disabled={disabled}
                          onClick={() => toggleEncanto(e.id)}
                          title={e.summary}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                            selected
                              ? 'border-[#9B1C2E]/50 bg-[#FDF2F4] text-[#9B1C2E] dark:border-rose-500/60 dark:bg-rose-950/50 dark:text-rose-200'
                              : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 disabled:opacity-40 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                          }`}
                        >
                          {e.name}
                          {e.slots === 2 && <span className="ml-1 opacity-60">(2)</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Live Forged Preview Footer */}
            <div className="border-t border-stone-200 bg-stone-50/90 px-5 py-3.5 dark:border-stone-800 dark:bg-stone-900/80">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-stone-900 dark:text-white">
                      {forgedPreview.name}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getTierBadgeStyle(forgedPreview.tier)}`}
                    >
                      {getTierDisplayLabel(forgedPreview.tier)}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-stone-600 dark:text-stone-400">
                    {forgedPreview.combatEffect}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onEquipItem(forgedPreview);
                    onClose();
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#9B1C2E] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#7F1625]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Forjar & Equipar</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
