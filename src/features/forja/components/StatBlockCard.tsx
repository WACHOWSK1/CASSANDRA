import { useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  BookmarkCheck,
  Copy,
  Check,
  Printer,
  Pencil,
  Plus,
  Trash2,
  Dices,
  Sparkles,
  Crown,
  Users,
  Swords,
  Shield,
  Heart,
  Zap,
  Wand2,
  Coins,
  TrendingUp,
  RotateCcw,
  X,
  Gem,
  Hammer,
  RefreshCw,
  Scroll,
  ChevronDown,
} from 'lucide-react';
import {
  AbilityEntry,
  ActionType,
  AttackEntry,
  Attributes,
  Creature,
  DiceRollResult,
  EquippedItem,
  NDKey,
  SpellItem,
  TreasureCategory,
} from '../types/t20';
import {
  ND_LIST,
  PERICIAS_LIST,
  TAMANHOS,
  TIPOS_CRIATURA,
  calcT20AverageDamage,
  getHalfND,
  getStatRow,
  getTrainingBonus,
  ndToNumeric,
} from '../data/tables';
import { ARENAS_OFICIAIS, RECURSOS_ARENA_OFICIAIS } from '../data/bosses';
import { RolledTreasure, rollOfficialTreasure } from '../data/treasures';
import {
  formatCreatureMarkdown,
  formatSigned,
  scaleCreatureToND,
} from '../engine/generator';
import {
  applyArsenalItemToCreature,
  reEquipCreatureForND,
  removeArsenalItemFromCreature,
} from '../engine/arsenalEffects';
import { calcExtraDamageAvg, rollD20, rollDamage } from '../engine/dice';
import { getTierBadgeStyle, getTierDisplayLabel } from '../data/magicItems';
import { AbilityPickerModal } from './AbilityPickerModal';
import { ArsenalPickerModal } from './ArsenalPickerModal';

interface StatBlockCardProps {
  creature: Creature;
  isSaved: boolean;
  hasUnsavedChanges: boolean;
  onUpdate: (next: Creature, markCustom?: boolean) => void;
  onScaleND: (scaled: Creature) => void;
  onSave: (c: Creature) => void;
  onAddToEncounter: (c: Creature) => void;
  onSendToStory?: (c: Creature, story: 'cassandra' | 'estevam') => void;
  addedStories?: { cassandra: boolean; estevam: boolean };
  onRoll: (result: DiceRollResult) => void;
}

function capitalizeSentence(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function StatBlockCard({
  creature,
  isSaved,
  hasUnsavedChanges,
  onUpdate,
  onScaleND,
  onSave,
  onAddToEncounter,
  onSendToStory,
  addedStories,
  onRoll,
}: StatBlockCardProps) {
  const [editMode, setEditMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [pickerMode, setPickerMode] = useState<'ability' | 'spell' | null>(null);
  const [showArsenalPicker, setShowArsenalPicker] = useState(false);
  const [rolledLoot, setRolledLoot] = useState<RolledTreasure | null>(null);
  const [showScaleMenu, setShowScaleMenu] = useState(false);
  const [showStoryMenu, setShowStoryMenu] = useState(false);
  const [newSkillName, setNewSkillName] = useState('Atletismo');
  const [newResourceId, setNewResourceId] = useState('');
  const scaleMenuRef = useRef<HTMLDivElement>(null);
  const storyMenuRef = useRef<HTMLDivElement>(null);

  // Close Scale ND / Send to Story popovers on outside click or Escape
  useEffect(() => {
    if (!showScaleMenu && !showStoryMenu) return;
    const handleClick = (e: MouseEvent) => {
      if (scaleMenuRef.current && !scaleMenuRef.current.contains(e.target as Node)) {
        setShowScaleMenu(false);
      }
      if (storyMenuRef.current && !storyMenuRef.current.contains(e.target as Node)) {
        setShowStoryMenu(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowScaleMenu(false);
        setShowStoryMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [showScaleMenu, showStoryMenu]);

  // Clear old rolled loot when creature ID or ND changes
  useEffect(() => {
    setRolledLoot(null);
  }, [creature.id, creature.nd]);

  // Exit edit mode and close popovers when switching to a different creature
  useEffect(() => {
    setEditMode(false);
    setShowScaleMenu(false);
    setShowStoryMenu(false);
    setNewResourceId('');
  }, [creature.id]);

  const pvAtual = creature.pvAtual ?? creature.pv;
  const pvPct = Math.max(0, Math.min(100, Math.round((pvAtual / Math.max(1, creature.pv)) * 100)));
  const pmAtual = creature.pmAtual ?? creature.pm ?? 0;

  const baseRow = getStatRow(creature.papel, creature.nd);
  const primaryAttack = creature.ataques[0];
  const primaryAvgTotal = primaryAttack
    ? (calcT20AverageDamage(
        primaryAttack.diceCount,
        primaryAttack.diceSides,
        primaryAttack.damageBonus
      ) +
        calcExtraDamageAvg(primaryAttack.extraDamage)) *
      primaryAttack.count
    : 0;

  const handleCopy = async () => {
    const md = formatCreatureMarkdown(creature);
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = md;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } catch {
        // Clipboard indisponível neste ambiente
      }
    }
  };

  // Live PV/PM tracking during combat does NOT mark the sheet design as dirty
  const adjustPV = (delta: number) => {
    const next = Math.max(0, Math.min(creature.pv * 2, pvAtual + delta));
    onUpdate({ ...creature, pvAtual: next }, false);
  };

  const adjustPM = (delta: number) => {
    if (creature.pm === null) return;
    const next = Math.max(0, Math.min(creature.pm * 2, pmAtual + delta));
    onUpdate({ ...creature, pmAtual: next }, false);
  };

  const handleAddAbility = (ab: AbilityEntry) => {
    onUpdate({ ...creature, habilidades: [...creature.habilidades, ab] }, true);
  };

  const handleUpdateAbility = (id: string, patch: Partial<AbilityEntry>) => {
    onUpdate(
      {
        ...creature,
        habilidades: creature.habilidades.map((h) => (h.id === id ? { ...h, ...patch } : h)),
      },
      true
    );
  };

  const handleRemoveAbility = (id: string) => {
    onUpdate(
      {
        ...creature,
        habilidades: creature.habilidades.filter((h) => h.id !== id),
      },
      true
    );
  };

  const handleAddSpell = (sp: SpellItem) => {
    const existing = creature.conjuradorInfo;
    if (existing) {
      if (existing.magias.some((m) => m.name === sp.name)) return;
      onUpdate(
        {
          ...creature,
          conjuradorInfo: {
            ...existing,
            magias: [...existing.magias, sp].sort(
              (a, b) => a.circle - b.circle || a.name.localeCompare(b.name)
            ),
          },
        },
        true
      );
    } else {
      const nivel = Math.max(1, Math.floor(ndToNumeric(creature.nd)));
      const pmVal = creature.pm ?? nivel * 5 + 4;
      onUpdate(
        {
          ...creature,
          pm: pmVal,
          pmAtual: pmVal,
          conjuradorInfo: {
            tradition: sp.tradition === 'Divina' ? 'Divina' : 'Arcana',
            label: sp.tradition === 'Divina' ? 'clérigo' : 'arcanista',
            nivel,
            cd: creature.cd,
            limitePM: nivel,
            magias: [sp],
          },
        },
        true
      );
    }
  };

  const handleRemoveSpell = (name: string) => {
    if (!creature.conjuradorInfo) return;
    const rest = creature.conjuradorInfo.magias.filter((m) => m.name !== name);
    onUpdate(
      {
        ...creature,
        conjuradorInfo: rest.length
          ? { ...creature.conjuradorInfo, magias: rest }
          : undefined,
      },
      true
    );
  };

  const handleUpdateAttack = (id: string, patch: Partial<AttackEntry>) => {
    onUpdate(
      {
        ...creature,
        ataques: creature.ataques.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      },
      true
    );
  };

  const handleAddAttack = () => {
    const newAtk: AttackEntry = {
      id: `atk_${Date.now()}`,
      category: 'Corpo a Corpo',
      name: 'Ataque Adicional',
      count: 1,
      bonus: baseRow.ataque,
      diceCount: 1,
      diceSides: 8,
      damageBonus: Math.max(0, baseRow.danoMedio - 4),
      damageType: 'corte',
      critMargin: 20,
      critMult: 2,
    };
    onUpdate({ ...creature, ataques: [...creature.ataques, newAtk] }, true);
  };

  const handleRemoveAttack = (id: string) => {
    const nextArsenal = creature.arsenal?.map((item) =>
      item.linkedAttackId === id ? { ...item, linkedAttackId: undefined } : item
    );
    onUpdate(
      {
        ...creature,
        ataques: creature.ataques.filter((a) => a.id !== id),
        arsenal: nextArsenal,
      },
      true
    );
  };

  const handleUpdateCD = (nextCD: number) => {
    const clamped = Math.max(10, nextCD);
    const oldCD = creature.cd;
    const cdRegex = new RegExp(`\\bCD\\s+${oldCD}\\b`, 'g');
    onUpdate(
      {
        ...creature,
        cd: clamped,
        habilidades:
          oldCD !== clamped
            ? creature.habilidades.map((h) => ({
                ...h,
                description: h.description.replace(cdRegex, `CD ${clamped}`),
              }))
            : creature.habilidades,
        conjuradorInfo: creature.conjuradorInfo
          ? { ...creature.conjuradorInfo, cd: clamped }
          : undefined,
      },
      true
    );
  };

  const handleUpdateAttr = (key: keyof Attributes, raw: string) => {
    const normalized = raw.trim().replace(/^—(?=\d)/, '-');
    const val = normalized === '' || normalized === '-' || normalized === '—' ? null : Number(normalized);
    if (val !== null && Number.isNaN(val)) return;
    onUpdate(
      {
        ...creature,
        atributos: { ...creature.atributos, [key]: val },
      },
      true
    );
  };

  const handleAddSkill = () => {
    if (creature.pericias.some((p) => p.name === newSkillName)) return;
    const def = PERICIAS_LIST.find((p) => p.name === newSkillName);
    if (!def) return;
    const attrVal = creature.atributos[def.attr] ?? 0;
    let bonus = getHalfND(creature.nd) + attrVal + getTrainingBonus(creature.nd);
    if (def.name === 'Furtividade') bonus += TAMANHOS[creature.tamanho].furtividade;
    const next = [...creature.pericias, { name: def.name, bonus, attr: def.attr }].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    onUpdate({ ...creature, pericias: next }, true);
  };

  const handleRemoveSkill = (name: string) => {
    onUpdate(
      {
        ...creature,
        pericias: creature.pericias.filter((p) => p.name !== name),
      },
      true
    );
  };

  const handleUpdateSkillBonus = (name: string, bonus: number) => {
    onUpdate(
      {
        ...creature,
        pericias: creature.pericias.map((p) => (p.name === name ? { ...p, bonus } : p)),
      },
      true
    );
  };

  const handleRollLoot = () => {
    const ndForLoot = creature.bossData
      ? creature.bossData.effectiveTreasureND
      : creature.nd;
    setRolledLoot(rollOfficialTreasure(ndForLoot, creature.tesouro));
  };

  const handleScaleND = (targetND: NDKey) => {
    onScaleND(scaleCreatureToND(creature, targetND));
    setShowScaleMenu(false);
    setRolledLoot(null);
  };

  const handleEquipItem = (item: EquippedItem) => {
    onUpdate(applyArsenalItemToCreature(creature, item, { createAttackIfMissing: true }), true);
  };

  const handleRemoveArsenalItem = (itemId: string) => {
    onUpdate(removeArsenalItemFromCreature(creature, itemId), true);
  };

  const handleReEquipForND = () => {
    onUpdate(reEquipCreatureForND(creature), true);
  };

  const sizeInfo = TAMANHOS[creature.tamanho];
  const typeNote = TIPOS_CRIATURA[creature.tipo].inherentNote;
  const activeArena = creature.bossData
    ? ARENAS_OFICIAIS.find((a) => a.id === creature.bossData!.arenaId)
    : undefined;
  const availableBossResources = creature.bossData
    ? RECURSOS_ARENA_OFICIAIS.filter((r) => !creature.bossData!.resourceIds.includes(r.id))
    : [];

  return (
    <div className="flex flex-col gap-3">
      {/* Clean Action Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200/90 bg-white px-4 py-2.5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => onSave(creature)}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              isSaved && !hasUnsavedChanges
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'bg-[#9B1C2E] text-white hover:bg-[#7F1625]'
            }`}
          >
            {isSaved && !hasUnsavedChanges ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" />
                <span>Salva no Grimório</span>
              </>
            ) : isSaved && hasUnsavedChanges ? (
              <>
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>Atualizar</span>
              </>
            ) : (
              <>
                <BookmarkPlus className="h-3.5 w-3.5" />
                <span>Salvar</span>
              </>
            )}
          </button>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                <span>Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar</span>
              </>
            )}
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Imprimir / PDF</span>
          </button>

          {/* Scale ND Dropdown ("Como Modificar Criaturas", p. 387) */}
          <div className="relative" ref={scaleMenuRef}>
            <button
              onClick={() => setShowScaleMenu((v) => !v)}
              className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
              title="Ajustar ND preservando modificadores (Manual p. 387)"
            >
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Escalar ND</span>
            </button>
            {showScaleMenu && (
              <div className="absolute left-0 top-full z-30 mt-1.5 w-56 rounded-xl border border-stone-200 bg-white p-2.5 shadow-xl dark:border-stone-700 dark:bg-[#1E1C1A]">
                <p className="mb-2 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                  Escalar ficha + arsenal p/ novo ND (p. 387):
                </p>
                <div className="grid grid-cols-6 gap-1">
                  {ND_LIST.map((ndOpt) => (
                    <button
                      key={ndOpt}
                      onClick={() => handleScaleND(ndOpt)}
                      className={`rounded-md py-1 font-mono text-[11px] font-semibold transition ${
                        creature.nd === ndOpt
                          ? 'bg-[#9B1C2E] text-white'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300'
                      }`}
                    >
                      {ndOpt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => onAddToEncounter(creature)}
            className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            <Swords className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">+ Encontro</span>
          </button>

          {/* Adicionar criatura a alguma história (Cassandra ou A Lista da Tarde) */}
          {onSendToStory && (
            <div className="relative" ref={storyMenuRef}>
              <button
                onClick={() => setShowStoryMenu((v) => !v)}
                className="flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                title="Adicionar esta criatura à história Cassandra ou A Lista da Tarde"
              >
                <Scroll className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">+ História</span>
                <ChevronDown className="h-3 w-3 opacity-60" />
              </button>

              {showStoryMenu && (
                <div className="absolute left-0 top-full z-30 mt-1.5 w-64 rounded-xl border border-stone-200 bg-white p-2 shadow-xl dark:border-stone-700 dark:bg-[#1E1C1A]">
                  <p className="px-2 py-1 text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                    Adicionar criatura à história:
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    <button
                      onClick={() => {
                        onSendToStory(creature, 'cassandra');
                        setShowStoryMenu(false);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition hover:bg-stone-100 dark:hover:bg-stone-800"
                    >
                      <div>
                        <span className="block font-semibold text-stone-800 dark:text-stone-100">
                          Cassandra: O Resgate
                        </span>
                        <span className="block text-[10px] text-stone-500 dark:text-stone-400">
                          Milothiann & Ascensão Profana
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          addedStories?.cassandra
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-[#FDF2F4] text-[#9B1C2E] dark:bg-[#9B1C2E]/25 dark:text-rose-200'
                        }`}
                      >
                        {addedStories?.cassandra ? 'Atualizar' : 'Adicionar'}
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        onSendToStory(creature, 'estevam');
                        setShowStoryMenu(false);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition hover:bg-stone-100 dark:hover:bg-stone-800"
                    >
                      <div>
                        <span className="block font-semibold text-stone-800 dark:text-stone-100">
                          A Lista da Tarde
                        </span>
                        <span className="block text-[10px] text-stone-500 dark:text-stone-400">
                          Resgate de Estevam • Kannilar
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          addedStories?.estevam
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-[#FDF2F4] text-[#9B1C2E] dark:bg-[#9B1C2E]/25 dark:text-rose-200'
                        }`}
                      >
                        {addedStories?.estevam ? 'Atualizar' : 'Adicionar'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={() => setEditMode((v) => !v)}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            editMode
              ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
              : 'border border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
          }`}
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>{editMode ? 'Concluir Edição' : 'Editar Ficha'}</span>
        </button>
      </div>

      {/* Main Stat Block Sheet */}
      <article className="print-only-card overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm dark:border-stone-800 dark:bg-[#191716]">
        {/* Top Crimson Accent Line */}
        <div className="print-accent-bar h-1.5 w-full bg-gradient-to-r from-[#9B1C2E] via-[#B8253A] to-[#9B1C2E]/70" />

        <div className="p-6 sm:p-8">
          {/* HEADER */}
          <header className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5 dark:border-stone-800">
            <div className="min-w-0 flex-1">
              {editMode ? (
                <input
                  value={creature.name}
                  onChange={(e) => onUpdate({ ...creature, name: e.target.value }, true)}
                  className="w-full rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1 font-serif text-3xl font-bold text-stone-900 outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900 dark:text-white"
                />
              ) : (
                <h1 className="font-serif text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl dark:text-stone-50">
                  {creature.name}
                </h1>
              )}

              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-stone-600 dark:text-stone-300">
                <span className="font-medium">
                  {creature.tipo}
                  {creature.subtipo ? ` (${creature.subtipo})` : ''} {creature.tamanho}
                </span>
                <span className="text-stone-300 dark:text-stone-600">•</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-semibold text-stone-700 dark:bg-stone-800 dark:text-stone-200">
                  {creature.papel}
                </span>
                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600 dark:bg-stone-800 dark:text-stone-300">
                  {creature.patamar}
                </span>
                {creature.bando && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F4] px-2.5 py-0.5 text-xs font-semibold text-[#9B1C2E] dark:bg-[#9B1C2E]/20 dark:text-rose-300">
                    <Users className="h-3 w-3" /> Bando
                  </span>
                )}
                {creature.chefeFinal && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200">
                    <Crown className="h-3 w-3" /> Chefe Final
                  </span>
                )}
              </div>

              <p className="mt-1.5 text-xs text-stone-400 dark:text-stone-500">
                Espaço/Alcance {sizeInfo.spaceReach} • Manobras {formatSigned(sizeInfo.manobras)} • Furtividade{' '}
                {formatSigned(sizeInfo.furtividade)} • {creature.xp.toLocaleString('pt-BR')} XP
              </p>
            </div>

            {/* ND Seal */}
            <div className="print-badge flex shrink-0 flex-col items-center justify-center rounded-2xl border border-[#9B1C2E]/20 bg-[#FDF2F4] px-5 py-2.5 text-center dark:border-[#9B1C2E]/40 dark:bg-[#9B1C2E]/15">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#9B1C2E]/80 dark:text-rose-300">
                Nível de Desafio
              </span>
              <span className="font-serif text-3xl font-bold leading-none text-[#9B1C2E] dark:text-rose-200">
                ND {creature.nd}
              </span>
            </div>
          </header>

          {/* VITALS STRIP (Defesa, PV + Tracker, PM, CD) */}
          <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {/* Defesa */}
            <div className="rounded-xl border border-stone-200/80 bg-stone-50/60 p-3.5 dark:border-stone-800 dark:bg-stone-900/40">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <Shield className="h-3.5 w-3.5 text-[#9B1C2E]" />
                <span>Defesa</span>
              </div>
              {editMode ? (
                <input
                  type="number"
                  value={creature.defesa}
                  onChange={(e) => onUpdate({ ...creature, defesa: Number(e.target.value) || 0 }, true)}
                  className="mt-1 w-20 rounded-md border border-stone-300 bg-white px-2 py-0.5 font-mono text-2xl font-bold dark:border-stone-700 dark:bg-stone-800"
                />
              ) : (
                <p className="mt-1 font-mono text-2xl font-bold text-stone-900 dark:text-white">
                  {creature.defesa}
                </p>
              )}
              <p className="mt-0.5 text-[10px] text-stone-400">
                Ref. Tab. 2-3: {baseRow.defesa}
              </p>
            </div>

            {/* Pontos de Vida + Live Tracker */}
            <div className="col-span-2 rounded-xl border border-stone-200/80 bg-stone-50/60 p-3.5 sm:col-span-1 dark:border-stone-800 dark:bg-stone-900/40">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <Heart className="h-3.5 w-3.5 text-[#9B1C2E]" />
                  <span>PV</span>
                </span>
                {pvAtual !== creature.pv && (
                  <button
                    onClick={() => onUpdate({ ...creature, pvAtual: creature.pv }, false)}
                    title="Restaurar PV máximo"
                    className="no-print text-stone-400 hover:text-stone-700"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
              </div>
              {editMode ? (
                <input
                  type="number"
                  value={creature.pv}
                  onChange={(e) => {
                    const v = Math.max(1, Number(e.target.value) || 1);
                    onUpdate({ ...creature, pv: v, pvAtual: v }, true);
                  }}
                  className="mt-1 w-24 rounded-md border border-stone-300 bg-white px-2 py-0.5 font-mono text-2xl font-bold dark:border-stone-700 dark:bg-stone-800"
                />
              ) : (
                <div className="mt-1 flex items-baseline gap-1 font-mono">
                  <span className="text-2xl font-bold text-stone-900 dark:text-white">
                    {pvAtual}
                  </span>
                  <span className="text-xs text-stone-400">/ {creature.pv}</span>
                </div>
              )}
              <p className="mt-0.5 text-[10px] text-stone-400">
                Ref. Tab. 2-3: {creature.chefeFinal ? `${baseRow.pv * 2} (2×)` : baseRow.pv}
              </p>
              <div className="no-print mt-1 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
                <div
                  className={`h-full transition-all ${
                    pvPct > 50 ? 'bg-emerald-500' : pvPct > 25 ? 'bg-amber-500' : 'bg-[#9B1C2E]'
                  }`}
                  style={{ width: `${pvPct}%` }}
                />
              </div>
              <div className="no-print mt-1.5 flex gap-1">
                {[-10, -5, -1, 5].map((d) => (
                  <button
                    key={d}
                    onClick={() => adjustPV(d)}
                    className="flex-1 rounded-md border border-stone-200 bg-white py-0.5 font-mono text-[10px] font-medium text-stone-600 hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                  >
                    {d > 0 ? `+${d}` : d}
                  </button>
                ))}
              </div>
            </div>

            {/* Pontos de Mana */}
            <div className="rounded-xl border border-stone-200/80 bg-stone-50/60 p-3.5 dark:border-stone-800 dark:bg-stone-900/40">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  <Zap className="h-3.5 w-3.5 text-sky-600" />
                  <span>Mana (PM)</span>
                </span>
                {creature.pm !== null && pmAtual !== creature.pm && (
                  <button
                    onClick={() => onUpdate({ ...creature, pmAtual: creature.pm ?? undefined }, false)}
                    title="Restaurar PM máximo"
                    className="no-print text-stone-400 hover:text-stone-700"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
              </div>
              {editMode ? (
                <input
                  type="number"
                  value={creature.pm ?? ''}
                  placeholder="—"
                  onChange={(e) => {
                    const v = e.target.value === '' ? null : Math.max(0, Number(e.target.value) || 0);
                    onUpdate({ ...creature, pm: v, pmAtual: v ?? undefined }, true);
                  }}
                  className="mt-1 w-20 rounded-md border border-stone-300 bg-white px-2 py-0.5 font-mono text-2xl font-bold dark:border-stone-700 dark:bg-stone-800"
                />
              ) : creature.pm !== null ? (
                <>
                  <div className="mt-1 flex items-baseline gap-1 font-mono">
                    <span className="text-2xl font-bold text-stone-900 dark:text-white">
                      {pmAtual}
                    </span>
                    <span className="text-xs text-stone-400">/ {creature.pm}</span>
                  </div>
                  <div className="no-print mt-2 flex gap-1">
                    {[-5, -1, 1, 5].map((d) => (
                      <button
                        key={d}
                        onClick={() => adjustPM(d)}
                        className="flex-1 rounded-md border border-stone-200 bg-white py-0.5 font-mono text-[10px] font-medium text-stone-600 hover:border-sky-400 hover:text-sky-600 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {d > 0 ? `+${d}` : d}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <p className="mt-1 font-mono text-2xl font-bold text-stone-300 dark:text-stone-600">
                    —
                  </p>
                  <p className="mt-0.5 text-[10px] text-stone-400">
                    {creature.conjuradorInfo?.semCusto ? 'Magias sem custo' : 'Sem gestão de PM'}
                  </p>
                </>
              )}
            </div>

            {/* CD de Habilidades */}
            <div className="rounded-xl border border-stone-200/80 bg-stone-50/60 p-3.5 dark:border-stone-800 dark:bg-stone-900/40">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <Sparkles className="h-3.5 w-3.5 text-[#9B1C2E]" />
                <span>CD Padrão</span>
              </div>
              {editMode ? (
                <input
                  type="number"
                  value={creature.cd}
                  onChange={(e) => handleUpdateCD(Number(e.target.value) || 10)}
                  className="mt-1 w-20 rounded-md border border-stone-300 bg-white px-2 py-0.5 font-mono text-2xl font-bold dark:border-stone-700 dark:bg-stone-800"
                />
              ) : (
                <p className="mt-1 font-mono text-2xl font-bold text-stone-900 dark:text-white">
                  {creature.cd}
                </p>
              )}
              <p className="mt-0.5 text-[10px] text-stone-400">
                Ref. Tab. 2-3: {baseRow.cd}
              </p>
            </div>
          </section>

          {/* CLICKABLE ROLL BAR: Iniciativa, Percepção, Fort, Ref, Von */}
          <section className="mt-4 flex flex-wrap gap-2">
            {(
              [
                { label: 'Iniciativa', key: 'iniciativa', val: creature.iniciativa },
                { label: 'Percepção', key: 'percepcao', val: creature.percepcao },
                { label: 'Fortitude', key: 'fortitude', val: creature.fortitude },
                { label: 'Reflexos', key: 'reflexos', val: creature.reflexos },
                { label: 'Vontade', key: 'vontade', val: creature.vontade },
              ] as const
            ).map(({ label, key, val }) => (
              <div
                key={key}
                className="flex items-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-3 py-1.5 text-xs dark:border-stone-800 dark:bg-stone-900/60"
              >
                <span className="font-semibold text-stone-600 dark:text-stone-300">
                  {label}
                </span>
                {editMode ? (
                  <input
                    type="number"
                    value={val}
                    onChange={(e) =>
                      onUpdate({ ...creature, [key]: Number(e.target.value) || 0 }, true)
                    }
                    className="w-14 rounded border border-stone-300 px-1.5 py-0.5 font-mono text-xs font-bold dark:border-stone-700 dark:bg-stone-800"
                  />
                ) : (
                  <button
                    onClick={() => onRoll(rollD20(label, val))}
                    title={`Rolar ${label} (1d20${formatSigned(val)})`}
                    className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 font-mono font-bold text-stone-900 transition hover:bg-[#9B1C2E] hover:text-white dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-[#9B1C2E]"
                  >
                    {formatSigned(val)}
                  </button>
                )}
              </div>
            ))}
          </section>

          {/* SENTIDOS, DEFESAS ESPECIAIS & DESLOCAMENTO */}
          <section className="mt-4 space-y-2 border-b border-stone-200 pb-5 text-sm text-stone-700 dark:border-stone-800 dark:text-stone-300">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-semibold text-stone-900 dark:text-stone-100">
                Deslocamento:
              </span>
              {editMode ? (
                <input
                  value={creature.deslocamento}
                  onChange={(e) => onUpdate({ ...creature, deslocamento: e.target.value }, true)}
                  className="flex-1 rounded-md border border-stone-300 bg-stone-50 px-2 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                />
              ) : (
                <span>{creature.deslocamento}</span>
              )}
            </div>

            {(editMode || creature.sentidos.length > 0) && (
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  Sentidos:
                </span>
                {editMode ? (
                  <input
                    value={creature.sentidos.join(', ')}
                    placeholder="Ex: visão no escuro, faro"
                    onChange={(e) =>
                      onUpdate(
                        {
                          ...creature,
                          sentidos: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                        true
                      )
                    }
                    className="flex-1 rounded-md border border-stone-300 bg-stone-50 px-2 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                  />
                ) : (
                  <span>{capitalizeSentence(creature.sentidos.join(', '))}</span>
                )}
              </div>
            )}

            {(editMode || creature.defesasEspeciais.length > 0) && (
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  Defesas Especiais:
                </span>
                {editMode ? (
                  <input
                    value={creature.defesasEspeciais.join('; ')}
                    placeholder="Separar por ponto e vírgula (;)"
                    onChange={(e) =>
                      onUpdate(
                        {
                          ...creature,
                          defesasEspeciais: e.target.value
                            .split(';')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                        true
                      )
                    }
                    className="flex-1 rounded-md border border-stone-300 bg-stone-50 px-2 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                  />
                ) : (
                  <span>{capitalizeSentence(creature.defesasEspeciais.join('; '))}.</span>
                )}
              </div>
            )}

            {typeNote && (
              <p className="text-xs italic text-stone-500 dark:text-stone-400">
                Traço de {creature.tipo}: {typeNote}
              </p>
            )}
          </section>

          {/* ATAQUES */}
          <section className="mt-5 border-b border-stone-200 pb-5 dark:border-stone-800">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#9B1C2E] dark:text-rose-300">
                  Ataques
                </h2>
                {primaryAttack && (
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 font-mono text-[10px] text-stone-500 dark:bg-stone-800 dark:text-stone-400">
                    Dano médio: {primaryAvgTotal} (Tab. 2-3: {baseRow.danoMedio})
                  </span>
                )}
              </div>
              {editMode && (
                <button
                  onClick={handleAddAttack}
                  className="no-print flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-300"
                >
                  <Plus className="h-3.5 w-3.5" /> Ataque
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {creature.ataques.map((atk) => {
                const dmgBonus =
                  atk.damageBonus > 0
                    ? `+${atk.damageBonus}`
                    : atk.damageBonus < 0
                      ? `${atk.damageBonus}`
                      : '';
                const critParts: string[] = [];
                if (atk.critMargin < 20) critParts.push(`${atk.critMargin}`);
                if (atk.critMult > 2) critParts.push(`x${atk.critMult}`);
                const critLabel = critParts.length ? `, ${critParts.join('/')}` : '';

                if (editMode) {
                  return (
                    <div
                      key={atk.id}
                      className="space-y-2 rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-xs dark:border-stone-700 dark:bg-stone-900/50"
                    >
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-6">
                        <input
                          value={atk.name}
                          onChange={(e) => handleUpdateAttack(atk.id, { name: e.target.value })}
                          placeholder="Arma"
                          className="col-span-2 rounded-lg border border-stone-200 bg-white px-2 py-1 font-medium dark:border-stone-700 dark:bg-stone-800"
                        />
                        <select
                          value={atk.category}
                          onChange={(e) =>
                            handleUpdateAttack(atk.id, {
                              category: e.target.value as AttackEntry['category'],
                            })
                          }
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-800"
                        >
                          <option value="Corpo a Corpo">CaC</option>
                          <option value="À Distância">Dist.</option>
                        </select>
                        <input
                          type="number"
                          value={atk.count}
                          min={1}
                          max={6}
                          title="Quantidade de ataques"
                          onChange={(e) =>
                            handleUpdateAttack(atk.id, { count: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 font-mono dark:border-stone-700 dark:bg-stone-800"
                        />
                        <input
                          type="number"
                          value={atk.bonus}
                          title="Bônus de ataque"
                          onChange={(e) =>
                            handleUpdateAttack(atk.id, { bonus: Number(e.target.value) || 0 })
                          }
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 font-mono dark:border-stone-700 dark:bg-stone-800"
                        />
                        <div className="flex items-center justify-end">
                          <button
                            onClick={() => handleRemoveAttack(atk.id)}
                            title="Remover ataque"
                            className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-6">
                        <div className="col-span-2 flex items-center gap-1">
                          <input
                            type="number"
                            min={1}
                            value={atk.diceCount}
                            onChange={(e) =>
                              handleUpdateAttack(atk.id, {
                                diceCount: Math.max(1, Number(e.target.value) || 1),
                              })
                            }
                            className="w-12 rounded-lg border border-stone-200 bg-white px-1.5 py-1 font-mono dark:border-stone-700 dark:bg-stone-800"
                          />
                          <span>d</span>
                          <select
                            value={atk.diceSides}
                            onChange={(e) =>
                              handleUpdateAttack(atk.id, { diceSides: Number(e.target.value) })
                            }
                            className="rounded-lg border border-stone-200 bg-white px-1.5 py-1 font-mono dark:border-stone-700 dark:bg-stone-800"
                          >
                            {[4, 6, 8, 10, 12].map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <span>+</span>
                          <input
                            type="number"
                            value={atk.damageBonus}
                            onChange={(e) =>
                              handleUpdateAttack(atk.id, { damageBonus: Number(e.target.value) || 0 })
                            }
                            className="w-16 rounded-lg border border-stone-200 bg-white px-1.5 py-1 font-mono dark:border-stone-700 dark:bg-stone-800"
                          />
                        </div>
                        <input
                          value={atk.damageType}
                          onChange={(e) => handleUpdateAttack(atk.id, { damageType: e.target.value })}
                          placeholder="Tipo (corte)"
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-800"
                        />
                        <div className="flex items-center gap-1" title="Margem / Multiplicador de Crítico">
                          <input
                            type="number"
                            min={15}
                            max={20}
                            value={atk.critMargin}
                            onChange={(e) =>
                              handleUpdateAttack(atk.id, {
                                critMargin: Math.min(20, Math.max(15, Number(e.target.value) || 20)),
                              })
                            }
                            className="w-12 rounded-lg border border-stone-200 bg-white px-1.5 py-1 font-mono dark:border-stone-700 dark:bg-stone-800"
                          />
                          <span>/x</span>
                          <input
                            type="number"
                            min={2}
                            max={5}
                            value={atk.critMult}
                            onChange={(e) =>
                              handleUpdateAttack(atk.id, {
                                critMult: Math.min(5, Math.max(2, Number(e.target.value) || 2)),
                              })
                            }
                            className="w-10 rounded-lg border border-stone-200 bg-white px-1.5 py-1 font-mono dark:border-stone-700 dark:bg-stone-800"
                          />
                        </div>
                        <input
                          value={atk.extraDamage ?? ''}
                          onChange={(e) =>
                            handleUpdateAttack(atk.id, { extraDamage: e.target.value || undefined })
                          }
                          placeholder="Extra (ex: 1d6 fogo)"
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-800"
                        />
                        <input
                          value={atk.range ?? ''}
                          onChange={(e) =>
                            handleUpdateAttack(atk.id, { range: e.target.value || undefined })
                          }
                          placeholder="Alcance (Médio)"
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-800"
                        />
                      </div>
                      <input
                        value={atk.extraEffect ?? ''}
                        onChange={(e) =>
                          handleUpdateAttack(atk.id, { extraEffect: e.target.value || undefined })
                        }
                        placeholder="Efeito especial da arma (ex: ignora RD 10; sangramento)"
                        className="w-full rounded-lg border border-stone-200 bg-white px-2 py-1 text-xs dark:border-stone-700 dark:bg-stone-800"
                      />
                    </div>
                  );
                }

                return (
                  <div
                    key={atk.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200/75 bg-stone-50/50 px-3.5 py-2.5 dark:border-stone-800 dark:bg-stone-900/40"
                  >
                    <div className="min-w-0 text-sm">
                      <span className="mr-2 rounded-md bg-stone-200/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                        {atk.category === 'Corpo a Corpo' ? 'CaC' : 'Dist.'}
                      </span>
                      {creature.bando && (
                        <span className="mr-1.5 font-mono text-xs font-semibold text-[#9B1C2E]">
                          [Bando]
                        </span>
                      )}
                      <span className="font-semibold text-stone-900 dark:text-stone-100">
                        {atk.count > 1 ? `${atk.count}x ` : ''}
                        {atk.name}
                      </span>
                      <span className="ml-2 text-stone-600 dark:text-stone-400">
                        ({atk.diceCount}d{atk.diceSides}
                        {dmgBonus} {atk.damageType}
                        {critLabel}
                        {atk.extraDamage ? ` + ${atk.extraDamage}` : ''})
                        {atk.range ? ` • ${atk.range}` : ''}
                      </span>
                      {atk.extraEffect && (
                        <span className="ml-2 inline-block rounded-md bg-[#FDF2F4]/80 px-1.5 py-0.5 text-[11px] font-medium text-[#9B1C2E] dark:bg-[#9B1C2E]/20 dark:text-rose-200">
                          {atk.extraEffect}
                        </span>
                      )}
                    </div>

                    <div className="no-print flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          onRoll(rollD20(`Ataque: ${atk.name}`, atk.bonus, atk.critMargin))
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-2.5 py-1 font-mono text-xs font-semibold text-white transition hover:bg-[#9B1C2E] dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-[#9B1C2E] dark:hover:text-white"
                        title="Rolar teste de ataque"
                      >
                        <Dices className="h-3 w-3" />
                        {formatSigned(atk.bonus)}
                      </button>
                      <button
                        onClick={() => onRoll(rollDamage(atk, false))}
                        className="rounded-lg border border-stone-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-stone-700 transition hover:border-[#9B1C2E] hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                        title={`Rolar dano normal${atk.explodingDice ? ' (Quitina Razza: dados máximos explodem!)' : ''}`}
                      >
                        {atk.diceCount}d{atk.diceSides}
                        {dmgBonus}
                        {atk.extraDamage ? '+' : ''}
                      </button>
                      <button
                        onClick={() => onRoll(rollDamage(atk, true))}
                        className="rounded-lg border border-amber-300/80 bg-amber-50 px-2 py-1 font-mono text-[11px] font-semibold text-amber-800 transition hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200"
                        title={`Rolar crítico (x${atk.critMult}${atk.critStepBoost ? `, +${atk.critStepBoost} passos` : ''}${atk.critMultiplyFlat ? ', Lancinante' : atk.critFlatBonus ? `, +${atk.critFlatBonus}` : ''})`}
                      >
                        Crit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* HABILIDADES */}
          <section
            className={`mt-5 border-b border-stone-200 pb-5 dark:border-stone-800 ${
              creature.habilidades.length === 0 && !creature.conjuradorInfo ? 'no-print' : ''
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#9B1C2E] dark:text-rose-300">
                Habilidades ({creature.habilidades.length})
              </h2>
              <div className="no-print flex items-center gap-1.5">
                <button
                  onClick={() => setPickerMode('ability')}
                  className="flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50/70 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <Plus className="h-3.5 w-3.5" /> Habilidade
                </button>
                <button
                  onClick={() => setPickerMode('spell')}
                  className="flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50/70 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <Wand2 className="h-3.5 w-3.5" /> Magia
                </button>
              </div>
            </div>

            {creature.habilidades.length === 0 ? (
              <p className="text-xs italic text-stone-400">
                Nenhuma habilidade especial adicionada. Clique em “+ Habilidade” para escolher da biblioteca T20.
              </p>
            ) : (
              <div className="space-y-3">
                {creature.habilidades.map((hab) =>
                  editMode ? (
                    <div
                      key={hab.id}
                      className="space-y-2 rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-xs dark:border-stone-700 dark:bg-stone-900/50"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          value={hab.name}
                          onChange={(e) => handleUpdateAbility(hab.id, { name: e.target.value })}
                          className="min-w-[140px] flex-1 rounded-lg border border-stone-200 bg-white px-2 py-1 font-semibold dark:border-stone-700 dark:bg-stone-800"
                        />
                        <select
                          value={hab.action}
                          onChange={(e) =>
                            handleUpdateAbility(hab.id, { action: e.target.value as ActionType })
                          }
                          className="rounded-lg border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-800"
                        >
                          {(['Passiva', 'Livre', 'Movimento', 'Padrão', 'Completa', 'Reação'] as ActionType[]).map(
                            (a) => (
                              <option key={a} value={a}>
                                {a}
                              </option>
                            )
                          )}
                        </select>
                        <input
                          value={hab.recharge ?? ''}
                          onChange={(e) =>
                            handleUpdateAbility(hab.id, { recharge: e.target.value || undefined })
                          }
                          placeholder="Recarga"
                          className="w-32 rounded-lg border border-stone-200 bg-white px-2 py-1 dark:border-stone-700 dark:bg-stone-800"
                        />
                        <label className="flex items-center gap-1 text-[11px]">
                          <input
                            type="checkbox"
                            checked={Boolean(hab.isMagical)}
                            onChange={(e) =>
                              handleUpdateAbility(hab.id, { isMagical: e.target.checked })
                            }
                            className="accent-[#9B1C2E]"
                          />
                          ✦
                        </label>
                        <button
                          onClick={() => handleRemoveAbility(hab.id)}
                          title="Remover habilidade"
                          className="rounded-lg p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={hab.description}
                        onChange={(e) =>
                          handleUpdateAbility(hab.id, { description: e.target.value })
                        }
                        className="w-full rounded-lg border border-stone-200 bg-white px-2 py-1.5 leading-relaxed dark:border-stone-700 dark:bg-stone-800"
                      />
                    </div>
                  ) : (
                    <div
                      key={hab.id}
                      className="group relative rounded-xl border border-stone-100 bg-stone-50/40 px-3.5 py-2.5 dark:border-stone-800/80 dark:bg-stone-900/30"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                          <strong className="font-semibold text-stone-900 dark:text-stone-100">
                            {hab.name}
                            {hab.action !== 'Passiva' && (
                              <span className="ml-1 font-normal text-stone-500 dark:text-stone-400">
                                ({hab.action}
                                {hab.pmCost ? `, ${hab.pmCost} PM` : ''})
                              </span>
                            )}
                          </strong>
                          {hab.isMagical && (
                            <span
                              title="Habilidade mágica (sujeita a Campo Antimagia e ignora RD/mágico)"
                              className="ml-1 text-[#9B1C2E] dark:text-rose-400"
                            >
                              ✦
                            </span>
                          )}{' '}
                          {hab.description}
                          {hab.recharge && (
                            <span className="ml-1.5 font-medium italic text-stone-500 dark:text-stone-400">
                              {hab.recharge}.
                            </span>
                          )}
                        </p>
                        <button
                          onClick={() => handleRemoveAbility(hab.id)}
                          title="Remover habilidade"
                          className="no-print shrink-0 rounded-md p-1 text-stone-300 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:text-stone-600 dark:hover:bg-red-950/40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}

            {/* MAGIAS (Conjuradores) */}
            {creature.conjuradorInfo && (
              <div className="mt-4 rounded-xl border border-[#9B1C2E]/15 bg-[#FDF2F4]/40 p-4 dark:border-[#9B1C2E]/30 dark:bg-[#9B1C2E]/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                    Magias{' '}
                    <span className="font-normal text-stone-600 dark:text-stone-300">
                      — Como um {creature.conjuradorInfo.label} de{' '}
                      {creature.conjuradorInfo.nivel}º nível (CD {creature.conjuradorInfo.cd}
                      {creature.conjuradorInfo.semCusto ? ', sem custo em PM' : ''}, limite{' '}
                      {creature.conjuradorInfo.limitePM} PM)
                    </span>
                  </p>
                </div>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {creature.conjuradorInfo.magias.map((sp) => (
                    <div
                      key={sp.name}
                      className="group flex items-start justify-between gap-2 rounded-lg border border-stone-200/70 bg-white/90 px-3 py-2 text-xs dark:border-stone-800 dark:bg-stone-900/70"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-stone-900 dark:text-stone-100">
                            {sp.name}
                          </span>
                          <span className="rounded bg-[#FDF2F4] px-1.5 py-0.2 font-mono text-[10px] font-semibold text-[#9B1C2E] dark:bg-[#9B1C2E]/25 dark:text-rose-200">
                            {sp.circle}º
                          </span>
                          <span className="text-[10px] text-stone-400">{sp.school}</span>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-snug text-stone-600 dark:text-stone-400">
                          {sp.summary}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemoveSpell(sp.name)}
                        title="Remover magia"
                        className="no-print shrink-0 rounded p-0.5 text-stone-300 opacity-0 transition hover:text-red-600 group-hover:opacity-100"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* CHEFE FINAL: REI DA ARENA (Ameaças de Arton pp. 368-370) */}
          {creature.chefeFinal && creature.bossData && (
            <section className="mt-5 border-b border-stone-200 pb-5 dark:border-stone-800">
              <div className="rounded-xl border border-amber-300/70 bg-amber-50/50 p-4 dark:border-amber-800/60 dark:bg-amber-950/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Crown className="h-4 w-4 text-amber-700 dark:text-amber-400" />
                    <h2 className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-200">
                      Chefe Final — Rei da Arena (Recompensa ND {creature.bossData.effectiveTreasureND})
                    </h2>
                  </div>
                  <select
                    value={creature.bossData.arenaId}
                    onChange={(e) =>
                      onUpdate(
                        {
                          ...creature,
                          bossData: { ...creature.bossData!, arenaId: e.target.value },
                        },
                        true
                      )
                    }
                    className="no-print rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-800 outline-none dark:border-amber-700 dark:bg-stone-900 dark:text-stone-100"
                  >
                    {ARENAS_OFICIAIS.map((ar) => (
                      <option key={ar.id} value={ar.id}>
                        Arena: {ar.name}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="mt-1.5 text-[11px] text-amber-900/80 dark:text-amber-200/80">
                  No fim do turno de cada PJ, o chefe recebe 1 ação de movimento exclusiva para ativar um recurso (máx. 1x por recurso/rodada).
                </p>

                {activeArena && (
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                    <strong className="font-semibold">Arena — {activeArena.name}: </strong>
                    {activeArena.renderEffect(creature.patamar, creature.cd)}
                  </p>
                )}

                <div className="mt-3 space-y-2">
                  {creature.bossData.resourceIds.map((rid) => {
                    const res = RECURSOS_ARENA_OFICIAIS.find((r) => r.id === rid);
                    if (!res) return null;
                    return (
                      <div
                        key={rid}
                        className="group flex items-start justify-between gap-2 rounded-lg border border-amber-200/80 bg-white/85 px-3 py-2 text-xs leading-relaxed text-stone-700 dark:border-amber-900/50 dark:bg-stone-900/60 dark:text-stone-300"
                      >
                        <div>
                          <strong className="font-semibold text-stone-900 dark:text-stone-100">
                            {res.name}
                            {res.isMagical ? ' ✦' : ''}:{' '}
                          </strong>
                          {res.renderEffect(creature.patamar, creature.cd)}
                        </div>
                        <button
                          onClick={() =>
                            onUpdate(
                              {
                                ...creature,
                                bossData: {
                                  ...creature.bossData!,
                                  resourceIds: creature.bossData!.resourceIds.filter((x) => x !== rid),
                                },
                              },
                              true
                            )
                          }
                          title="Remover recurso"
                          className="no-print shrink-0 rounded p-0.5 text-stone-300 opacity-0 transition hover:text-red-600 group-hover:opacity-100"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {availableBossResources.length > 0 && (
                  <div className="no-print mt-3 flex items-center gap-2">
                    <select
                      value={
                        availableBossResources.some((r) => r.id === newResourceId)
                          ? newResourceId
                          : availableBossResources[0].id
                      }
                      onChange={(e) => setNewResourceId(e.target.value)}
                      className="flex-1 rounded-lg border border-amber-300/80 bg-white px-2.5 py-1.5 text-xs text-stone-800 outline-none dark:border-amber-800 dark:bg-stone-900 dark:text-stone-100"
                    >
                      {availableBossResources.map((r) => (
                        <option key={r.id} value={r.id}>
                          + Recurso: {r.name}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => {
                        const toAdd = availableBossResources.some((r) => r.id === newResourceId)
                          ? newResourceId
                          : availableBossResources[0]?.id;
                        if (!toAdd || creature.bossData!.resourceIds.includes(toAdd)) return;
                        onUpdate(
                          {
                            ...creature,
                            bossData: {
                              ...creature.bossData!,
                              resourceIds: [...creature.bossData!.resourceIds, toAdd],
                            },
                          },
                          true
                        );
                        setNewResourceId('');
                      }}
                      className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-800"
                    >
                      Adicionar
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ATRIBUTOS & PERÍCIAS */}
          <section className="mt-5 border-b border-stone-200 pb-5 dark:border-stone-800">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#9B1C2E] dark:text-rose-300">
              Atributos & Perícias
            </h2>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {(
                [
                  { k: 'for', label: 'FOR' },
                  { k: 'des', label: 'DES' },
                  { k: 'con', label: 'CON' },
                  { k: 'int', label: 'INT' },
                  { k: 'sab', label: 'SAB' },
                  { k: 'car', label: 'CAR' },
                ] as { k: keyof Attributes; label: string }[]
              ).map(({ k, label }) => {
                const val = creature.atributos[k];
                return (
                  <div
                    key={k}
                    className="flex flex-col items-center rounded-xl border border-stone-200/80 bg-stone-50/60 py-2.5 dark:border-stone-800 dark:bg-stone-900/40"
                  >
                    <span className="text-[10px] font-bold tracking-widest text-stone-400">
                      {label}
                    </span>
                    {editMode ? (
                      <input
                        value={val === null ? '—' : String(val)}
                        onChange={(e) => handleUpdateAttr(k, e.target.value)}
                        className="mt-1 w-12 rounded border border-stone-300 bg-white text-center font-mono text-sm font-bold dark:border-stone-700 dark:bg-stone-800"
                      />
                    ) : val === null ? (
                      <span className="mt-0.5 font-mono text-lg font-bold text-stone-300 dark:text-stone-600">
                        —
                      </span>
                    ) : (
                      <button
                        onClick={() => onRoll(rollD20(`Teste de ${label}`, val))}
                        title={`Rolar teste de ${label}`}
                        className="mt-0.5 rounded-lg px-2 py-0.5 font-mono text-lg font-bold text-stone-900 transition hover:bg-[#9B1C2E] hover:text-white dark:text-stone-100 dark:hover:bg-[#9B1C2E]"
                      >
                        {formatSigned(val)}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {(editMode || creature.pericias.length > 0) && (
              <div className="mt-3 space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs font-semibold text-stone-600 dark:text-stone-400">
                    Perícias:
                  </span>
                  {creature.pericias.map((p) =>
                    editMode ? (
                      <div
                        key={p.name}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                      >
                        <span>{p.name}</span>
                        <input
                          type="number"
                          value={p.bonus}
                          onChange={(e) =>
                            handleUpdateSkillBonus(p.name, Number(e.target.value) || 0)
                          }
                          className="w-12 rounded border border-stone-300 bg-white px-1 text-center font-mono text-xs font-bold dark:border-stone-700 dark:bg-stone-800"
                        />
                        <button
                          onClick={() => handleRemoveSkill(p.name)}
                          className="text-stone-400 hover:text-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        key={p.name}
                        onClick={() => onRoll(rollD20(`Perícia: ${p.name}`, p.bonus))}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200/80 bg-stone-50/70 px-2.5 py-1 text-xs text-stone-700 transition hover:border-[#9B1C2E]/40 hover:bg-[#FDF2F4] hover:text-[#9B1C2E] dark:border-stone-800 dark:bg-stone-900/60 dark:text-stone-300"
                      >
                        <span>{p.name}</span>
                        <span className="font-mono font-bold">{formatSigned(p.bonus)}</span>
                      </button>
                    )
                  )}
                </div>

                {editMode && (
                  <div className="no-print flex items-center gap-2 pt-1">
                    <select
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs outline-none dark:border-stone-700 dark:bg-stone-900"
                    >
                      {PERICIAS_LIST.map((p) => (
                        <option key={p.name} value={p.name}>
                          {p.name} ({p.attr.toUpperCase()})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleAddSkill}
                      className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                    >
                      <Plus className="h-3 w-3" /> Adicionar Perícia
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* ARSENAL & ITENS MÁGICOS */}
          <section
            className={`mt-5 border-b border-stone-200 pb-5 dark:border-stone-800 ${
              (creature.arsenal?.length ?? 0) === 0 && creature.equipamento.length === 0
                ? 'no-print'
                : ''
            }`}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#9B1C2E] dark:text-rose-300">
                Arsenal & Itens Mágicos ({creature.arsenal?.length ?? creature.equipamento.length})
              </h2>
              <div className="no-print flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReEquipForND}
                  title={`Gerar novamente melhorias, materiais e itens mágicos para ND ${creature.nd}`}
                  className="flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50/70 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Reequipar p/ ND {creature.nd}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowArsenalPicker(true)}
                  className="flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50/70 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:border-[#9B1C2E]/40 hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <Hammer className="h-3.5 w-3.5" />
                  <span>+ Item / Forjar</span>
                </button>
              </div>
            </div>

            {creature.arsenal && creature.arsenal.length > 0 ? (
              <div className="space-y-2">
                {creature.arsenal.map((item) => {
                  const SlotIcon =
                    item.slot === 'arma'
                      ? Swords
                      : item.slot === 'armadura' || item.slot === 'escudo'
                        ? Shield
                        : item.slot === 'esoterico'
                          ? Wand2
                          : Gem;
                  return (
                    <div
                      key={item.id}
                      className="group flex items-start justify-between gap-2 rounded-xl border border-stone-200/75 bg-stone-50/45 px-3.5 py-2.5 dark:border-stone-800/80 dark:bg-stone-900/35"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <SlotIcon className="h-3.5 w-3.5 shrink-0 text-[#9B1C2E] dark:text-rose-400" />
                          <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                            {item.name}
                          </span>
                          <span
                            className={`rounded-full border px-2 py-0.2 text-[10px] font-semibold ${getTierBadgeStyle(item.tier)}`}
                          >
                            {getTierDisplayLabel(item.tier)}
                          </span>
                          {item.material && (
                            <span className="rounded-full bg-stone-200/80 px-2 py-0.2 text-[10px] font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                              {item.material}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                          {item.combatEffect}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveArsenalItem(item.id)}
                        title="Remover item e reverter bônus na ficha"
                        className="no-print shrink-0 rounded-md p-1 text-stone-300 opacity-0 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:text-stone-600 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : creature.equipamento.length > 0 ? (
              <div className="flex flex-wrap items-baseline gap-2 text-sm text-stone-700 dark:text-stone-300">
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  Equipamento:
                </span>
                {editMode ? (
                  <input
                    value={creature.equipamento.join(', ')}
                    placeholder="Separar itens por vírgula"
                    onChange={(e) =>
                      onUpdate(
                        {
                          ...creature,
                          equipamento: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        },
                        true
                      )
                    }
                    className="flex-1 rounded-md border border-stone-300 bg-stone-50 px-2 py-1 text-xs dark:border-stone-700 dark:bg-stone-900"
                  />
                ) : (
                  <span>{creature.equipamento.join(', ')}.</span>
                )}
              </div>
            ) : (
              <p className="no-print text-xs italic text-stone-400">
                Criatura sem itens equipados (ataques naturais). Clique em “+ Item / Forjar” para adicionar acessórios mágicos ou forjar equipamento.
              </p>
            )}
          </section>

          {/* RECURSOS NATURAIS & TESOURO */}
          <section className="mt-5 space-y-2.5 text-sm text-stone-700 dark:text-stone-300">

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                  Tesouro:
                </span>
                {editMode ? (
                  <select
                    value={creature.tesouro}
                    onChange={(e) =>
                      onUpdate({ ...creature, tesouro: e.target.value as TreasureCategory }, true)
                    }
                    className="rounded-lg border border-stone-300 bg-stone-50 px-2 py-1 text-xs font-medium dark:border-stone-700 dark:bg-stone-900"
                  >
                    <option value="Nenhum">Nenhum</option>
                    <option value="Metade">Metade</option>
                    <option value="Padrão">Padrão</option>
                    <option value="Dobro">Dobro</option>
                  </select>
                ) : (
                  <span className="font-medium">{creature.tesouro}</span>
                )}
                {creature.recursoNatural && (
                  <span className="text-stone-600 dark:text-stone-400">
                    • {creature.recursoNatural.quantity}x{' '}
                    <strong>{creature.recursoNatural.type}</strong> (CD{' '}
                    {creature.recursoNatural.extractCD} p/ extrair •{' '}
                    {creature.recursoNatural.valueLabel})
                  </span>
                )}
              </div>

              {creature.tesouro !== 'Nenhum' && (
                <button
                  onClick={handleRollLoot}
                  className="no-print inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#9B1C2E]/40 hover:bg-[#FDF2F4] hover:text-[#9B1C2E] dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                >
                  <Coins className="h-3.5 w-3.5" />
                  <span>Rolar Tesouro (Tabela 8-1)</span>
                </button>
              )}
            </div>

            {creature.recursoNatural && (
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Recurso Natural ({creature.recursoNatural.type}):{' '}
                {creature.recursoNatural.description}
              </p>
            )}

            {/* Rolled Official Loot Result */}
            {rolledLoot && rolledLoot.rolls.length > 0 && (
              <div className="no-print mt-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-semibold text-emerald-900 dark:text-emerald-200">
                    Tesouro Gerado — Tabela 8-1 & 8-2 (ND {rolledLoot.ndUsed} • {rolledLoot.category})
                  </span>
                  <button
                    onClick={handleRollLoot}
                    className="font-medium text-emerald-700 underline hover:text-emerald-900 dark:text-emerald-300"
                  >
                    Rolar novamente
                  </button>
                </div>
                <div className="space-y-1.5">
                  {rolledLoot.rolls.map((r, i) => (
                    <div
                      key={i}
                      className="rounded-lg bg-white/80 px-2.5 py-1.5 text-stone-700 dark:bg-stone-900/70 dark:text-stone-200"
                    >
                      <p>
                        <strong>Dinheiro (d% = {r.dMoney}):</strong> {r.moneyText}
                      </p>
                      <p>
                        <strong>Itens (d% = {r.dItem}):</strong> {r.itemText}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </article>

      {/* Modal for Abilities / Spells */}
      {pickerMode && (
        <AbilityPickerModal
          mode={pickerMode}
          creature={creature}
          onAddAbility={handleAddAbility}
          onAddSpell={handleAddSpell}
          onClose={() => setPickerMode(null)}
        />
      )}

      {/* Modal for Magic Accessories & Custom Forge */}
      {showArsenalPicker && (
        <ArsenalPickerModal
          creature={creature}
          existingArsenal={creature.arsenal ?? []}
          onEquipItem={handleEquipItem}
          onClose={() => setShowArsenalPicker(false)}
        />
      )}
    </div>
  );
}
