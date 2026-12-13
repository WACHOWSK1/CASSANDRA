'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Flame,
  BookMarked,
  Swords,
  BookOpen,
  Moon,
  Sun,
  LayoutGrid,
} from 'lucide-react';
import {
  BiomaKey,
  Creature,
  DiceRollResult,
  FuncaoNarrativa,
  GeneratorFilters,
  NDKey,
  PapelCombate,
  StatOffsets,
  TematicaKey,
  TipoCriatura,
} from './types/t20';
import {
  BIOMAS_ARTON,
  FUNCOES_NARRATIVAS,
  ND_LIST,
  TAMANHO_ORDER,
  TEMATICAS,
  TIPOS_CRIATURA,
} from './data/tables';
import {
  DEFAULT_FILTERS,
  DEFAULT_OFFSETS,
  creatureToFilters,
  generateCreature,
} from './engine/generator';
import { EncounterThreat } from './engine/encounterCalc';
import { rollDie } from './engine/dice';
import { convertForjaCreatureToNPC, getForjaNPCId } from './engine/toCampaignNPC';
import { useAdventureStore } from '@/store/useAdventureStore';
import { useEstevamStore } from '@/store/useEstevamStore';
import { FilterPanel } from './components/FilterPanel';
import { StatBlockCard } from './components/StatBlockCard';
import { GrimoireView } from './components/GrimoireView';
import { EncounterView } from './components/EncounterView';
import { ReferenceView } from './components/ReferenceView';
import { DiceTray } from './components/DiceTray';

type TabKey = 'creator' | 'grimoire' | 'encounters' | 'reference';

const STORAGE_GRIMOIRE = 'forja_t20_grimoire_v1';
const STORAGE_ENCOUNTER = 'forja_t20_encounter_v1';
const STORAGE_THEME = 'forja_t20_theme_v1';
const STORAGE_ACTIVE_SESSION = 'forja_t20_active_session_v1';
const EMPTY_CUSTOM_NPCS: Record<string, unknown> = {};

interface StoredForjaSession {
  creature?: Creature;
  filters?: GeneratorFilters;
  sheetIsCustom?: boolean;
}

function isValidStoredCreature(c: unknown): c is Creature {
  if (!c || typeof c !== 'object') return false;
  const obj = c as Partial<Creature>;
  return (
    typeof obj.id === 'string' &&
    typeof obj.name === 'string' &&
    typeof obj.nd === 'string' &&
    typeof obj.pv === 'number' &&
    typeof obj.defesa === 'number' &&
    Boolean(obj.atributos && typeof obj.atributos === 'object') &&
    Array.isArray(obj.ataques) &&
    Array.isArray(obj.habilidades) &&
    Array.isArray(obj.sentidos) &&
    Array.isArray(obj.defesasEspeciais) &&
    Array.isArray(obj.pericias) &&
    Array.isArray(obj.equipamento)
  );
}

function sanitizeFilters(raw?: Partial<GeneratorFilters> | null): GeneratorFilters {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_FILTERS, offsets: { ...DEFAULT_OFFSETS }, resistOrder: [...DEFAULT_FILTERS.resistOrder] };
  const validND = ND_LIST.includes(raw.nd as NDKey) ? (raw.nd as NDKey) : DEFAULT_FILTERS.nd;
  const validPapel: PapelCombate =
    raw.papel === 'Solo' || raw.papel === 'Lacaio' || raw.papel === 'Especial'
      ? raw.papel
      : DEFAULT_FILTERS.papel;
  const validTipo: TipoCriatura | 'Aleatório' =
    raw.tipo === 'Aleatório' || (raw.tipo && raw.tipo in TIPOS_CRIATURA)
      ? (raw.tipo as TipoCriatura | 'Aleatório')
      : DEFAULT_FILTERS.tipo;
  const validTamanho =
    raw.tamanho === 'Automático' || TAMANHO_ORDER.includes(raw.tamanho as (typeof TAMANHO_ORDER)[number])
      ? raw.tamanho!
      : DEFAULT_FILTERS.tamanho;
  const validFuncao = FUNCOES_NARRATIVAS.some((f) => f.id === raw.funcao)
    ? (raw.funcao as FuncaoNarrativa)
    : DEFAULT_FILTERS.funcao;
  const validBioma = BIOMAS_ARTON.some((b) => b.id === raw.bioma)
    ? (raw.bioma as BiomaKey)
    : DEFAULT_FILTERS.bioma;
  const validTematica = TEMATICAS.some((t) => t.id === raw.tematica)
    ? (raw.tematica as TematicaKey)
    : DEFAULT_FILTERS.tematica;
  const rawOffsets: Partial<StatOffsets> =
    raw.offsets && typeof raw.offsets === 'object' ? raw.offsets : {};
  const clampOff = (v: unknown) => {
    const n = typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : 0;
    return Math.max(-2, Math.min(2, n));
  };
  const validRes =
    Array.isArray(raw.resistOrder) &&
    raw.resistOrder.length === 3 &&
    raw.resistOrder.every((r) => r === 'Fort' || r === 'Ref' || r === 'Von')
      ? ([...raw.resistOrder] as GeneratorFilters['resistOrder'])
      : ([...DEFAULT_FILTERS.resistOrder] as GeneratorFilters['resistOrder']);
  const validNumAtk = raw.numAttacks === 1 || raw.numAttacks === 2 || raw.numAttacks === 3 ? raw.numAttacks : DEFAULT_FILTERS.numAttacks;
  const validStyle =
    raw.attackStyle === 'Automático' ||
    raw.attackStyle === 'Corpo a Corpo' ||
    raw.attackStyle === 'À Distância' ||
    raw.attackStyle === 'Misto'
      ? raw.attackStyle
      : DEFAULT_FILTERS.attackStyle;
  const validArsenal =
    raw.arsenalNivel === 'Automático' ||
    raw.arsenalNivel === 'Comum' ||
    raw.arsenalNivel === 'Superior' ||
    raw.arsenalNivel === 'Mágico'
      ? raw.arsenalNivel
      : DEFAULT_FILTERS.arsenalNivel;
  const validHasMana =
    raw.hasMana === 'Automático' || raw.hasMana === 'Sim' || raw.hasMana === 'Não'
      ? raw.hasMana
      : DEFAULT_FILTERS.hasMana;
  const validTesouro =
    raw.tesouro === 'Automático' ||
    raw.tesouro === 'Nenhum' ||
    raw.tesouro === 'Metade' ||
    raw.tesouro === 'Padrão' ||
    raw.tesouro === 'Dobro'
      ? raw.tesouro
      : DEFAULT_FILTERS.tesouro;

  return {
    nd: validND,
    papel: validPapel,
    tipo: validTipo,
    subtipo: typeof raw.subtipo === 'string' ? raw.subtipo : '',
    tamanho: validTamanho,
    funcao: validFuncao,
    bioma: validBioma,
    tematica: validTematica,
    bando: Boolean(raw.bando),
    chefeFinal: Boolean(raw.chefeFinal),
    offsets: {
      ataque: clampOff(rawOffsets.ataque),
      dano: clampOff(rawOffsets.dano),
      defesa: clampOff(rawOffsets.defesa),
      pv: clampOff(rawOffsets.pv),
      resistencias: clampOff(rawOffsets.resistencias),
      cd: clampOff(rawOffsets.cd),
    },
    resistOrder: validRes,
    numAttacks: validNumAtk,
    attackStyle: validStyle,
    includeSecondaryAttack: Boolean(raw.includeSecondaryAttack),
    hasMana: validHasMana,
    tesouro: validTesouro,
    includeNaturalResource:
      typeof raw.includeNaturalResource === 'boolean'
        ? raw.includeNaturalResource
        : DEFAULT_FILTERS.includeNaturalResource,
    arsenalNivel: validArsenal,
  };
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined') return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignora QuotaExceededError ou restrições de armazenamento privado
  }
}

// Ignore transient combat tracker values (pvAtual, pmAtual) when checking for unsaved design changes
function stripCombatState(c: Creature): Omit<Creature, 'pvAtual' | 'pmAtual'> {
  const { pvAtual: _pv, pmAtual: _pm, ...rest } = c;
  return rest;
}

interface ForjaAppProps {
  onReturnToMenu?: () => void;
}

export default function App({ onReturnToMenu }: ForjaAppProps = {}) {
  const [activeTab, setActiveTab] = useState<TabKey>('creator');
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    loadJSON(STORAGE_THEME, false)
  );
  const initialSession = useMemo(
    () => loadJSON<StoredForjaSession | null>(STORAGE_ACTIVE_SESSION, null),
    []
  );
  const [filters, setFilters] = useState<GeneratorFilters>(() =>
    sanitizeFilters(initialSession?.filters)
  );
  const [creature, setCreature] = useState<Creature>(() =>
    isValidStoredCreature(initialSession?.creature)
      ? initialSession.creature
      : generateCreature(DEFAULT_FILTERS)
  );
  // When true, changing left filters will NOT overwrite custom edits until user clicks "Gerar"
  const [sheetIsCustom, setSheetIsCustom] = useState<boolean>(
    () => Boolean(isValidStoredCreature(initialSession?.creature) && initialSession?.sheetIsCustom)
  );
  const scrollRootRef = useRef<HTMLDivElement | null>(null);

  // Subscreve listas de criaturas importadas nas histórias com referência estável (React 19 + Zustand v5)
  const cassandraCustomNPCs = useAdventureStore((s) => s.customNPCs) ?? EMPTY_CUSTOM_NPCS;
  const estevamCustomNPCs = useEstevamStore((s) => s.customNPCs) ?? EMPTY_CUSTOM_NPCS;

  const [grimoire, setGrimoire] = useState<Creature[]>(() => {
    const loaded = loadJSON<unknown>(STORAGE_GRIMOIRE, []);
    return Array.isArray(loaded) ? (loaded as Creature[]).filter(isValidStoredCreature) : [];
  });
  const [encounterThreats, setEncounterThreats] = useState<EncounterThreat[]>(() => {
    const loaded = loadJSON<unknown>(STORAGE_ENCOUNTER, []);
    return Array.isArray(loaded) ? (loaded as EncounterThreat[]) : [];
  });
  const [diceHistory, setDiceHistory] = useState<DiceRollResult[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    saveJSON(STORAGE_THEME, darkMode);
  }, [darkMode]);

  // Limpa a classe .dark ao sair da Forja para não interferir no restante do painel
  useEffect(() => {
    return () => {
      document.documentElement.classList.remove('dark');
    };
  }, []);

  useEffect(() => {
    saveJSON(STORAGE_GRIMOIRE, grimoire);
  }, [grimoire]);

  useEffect(() => {
    saveJSON(STORAGE_ENCOUNTER, encounterThreats);
  }, [encounterThreats]);

  // Persiste a criatura ativa (incluindo pvAtual/pmAtual) para que não se perca ao sair da Forja
  useEffect(() => {
    saveJSON(STORAGE_ACTIVE_SESSION, {
      creature,
      filters,
      sheetIsCustom,
    });
  }, [creature, filters, sheetIsCustom]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  };

  const handleGenerate = (customFilters?: GeneratorFilters) => {
    const safeFilters = sanitizeFilters(customFilters ?? filters);
    try {
      const nextCreature = generateCreature(safeFilters);
      setFilters(safeFilters);
      setCreature(nextCreature);
      setSheetIsCustom(false);
      scrollRootRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`Nova criatura gerada: “${nextCreature.name}” (ND ${nextCreature.nd})`);
    } catch (err) {
      console.error('[Forja] Erro ao gerar criatura:', err);
      const fallbackCreature = generateCreature(DEFAULT_FILTERS);
      setFilters(DEFAULT_FILTERS);
      setCreature(fallbackCreature);
      setSheetIsCustom(false);
      showToast('Filtros restaurados para o padrão e nova criatura gerada.');
    }
  };

  const handleFiltersChange = (next: GeneratorFilters) => {
    const safeNext = sanitizeFilters(next);
    setFilters(safeNext);
    if (!sheetIsCustom) {
      try {
        setCreature(generateCreature(safeNext));
      } catch (err) {
        console.error('[Forja] Erro ao atualizar criatura pelos filtros:', err);
        showToast('Erro ao gerar com estes filtros. Tente clicar em Gerar Criatura.');
      }
    }
  };

  const handleRandomizeAll = () => {
    const funcoes = FUNCOES_NARRATIVAS;
    const fnObj = funcoes[Math.floor(Math.random() * funcoes.length)];
    const isCasterFn =
      fnObj.id === 'Conjurador Arcano' || fnObj.id === 'Conjurador Divino';
    const eligibleTipos = (Object.keys(TIPOS_CRIATURA) as TipoCriatura[]).filter(
      (t) => !(isCasterFn && t === 'Animal')
    );
    const tipo = eligibleTipos[Math.floor(Math.random() * eligibleTipos.length)];
    const bioma = BIOMAS_ARTON[Math.floor(Math.random() * BIOMAS_ARTON.length)].id as BiomaKey;
    const tematica = TEMATICAS[Math.floor(Math.random() * TEMATICAS.length)].id as TematicaKey;

    const next = sanitizeFilters({
      ...filters,
      tipo,
      subtipo: '',
      tamanho: 'Automático',
      funcao: fnObj.id as FuncaoNarrativa,
      papel: fnObj.recommendedPapel as PapelCombate,
      bioma,
      tematica,
      bando: Math.random() < 0.12,
      chefeFinal: Math.random() < 0.15,
      offsets: { ...DEFAULT_OFFSETS },
      numAttacks:
        fnObj.id === 'Assecla' || isCasterFn
          ? 1
          : ((Math.floor(Math.random() * 2) + 1) as 1 | 2),
    });
    try {
      const nextCreature = generateCreature(next);
      setFilters(next);
      setCreature(nextCreature);
      setSheetIsCustom(false);
      scrollRootRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`Criatura aleatória gerada: “${nextCreature.name}” (ND ${nextCreature.nd})`);
    } catch (err) {
      console.error('[Forja] Erro ao aleatorizar criatura:', err);
      showToast('Não foi possível gerar esta combinação aleatória.');
    }
  };

  const savedEntry = useMemo(
    () => grimoire.find((g) => g.id === creature.id),
    [grimoire, creature.id]
  );
  const isCreatureSaved = Boolean(savedEntry);
  const hasUnsavedChanges = useMemo(() => {
    if (!savedEntry) return false;
    return (
      JSON.stringify(stripCombatState(savedEntry)) !==
      JSON.stringify(stripCombatState(creature))
    );
  }, [savedEntry, creature]);

  const handleUpdateCreature = (next: Creature, markCustom = true) => {
    setCreature(next);
    if (markCustom) {
      setSheetIsCustom(true);
    } else {
      // Sincroniza PV/PM ao vivo no Grimório para que não se perca ao trocar de criatura ou fechar
      setGrimoire((prev) => {
        const idx = prev.findIndex((x) => x.id === next.id);
        if (idx < 0) return prev;
        const copy = [...prev];
        copy[idx] = { ...copy[idx], pvAtual: next.pvAtual, pmAtual: next.pmAtual };
        return copy;
      });
    }
  };

  const handleSendToStory = (c: Creature, story: 'cassandra' | 'estevam') => {
    const npc = convertForjaCreatureToNPC(c);
    if (story === 'cassandra') {
      const existed = Boolean(useAdventureStore.getState().customNPCs?.[npc.id]);
      useAdventureStore.getState().addCustomNPC(npc, c.pvAtual, c.pmAtual);
      showToast(
        existed
          ? `“${c.name}” (ND ${c.nd}) atualizada em Cassandra!`
          : `“${c.name}” (ND ${c.nd}) adicionada à história Cassandra!`
      );
    } else {
      const existed = Boolean(useEstevamStore.getState().customNPCs?.[npc.id]);
      useEstevamStore.getState().addCustomNPC(npc, c.pvAtual, c.pmAtual);
      showToast(
        existed
          ? `“${c.name}” (ND ${c.nd}) atualizada em A Lista da Tarde!`
          : `“${c.name}” (ND ${c.nd}) adicionada à história A Lista da Tarde!`
      );
    }
  };

  const handleScaleND = (scaled: Creature) => {
    setCreature(scaled);
    setFilters(creatureToFilters(scaled));
    setSheetIsCustom(true);
    showToast(`Ficha e arsenal escalados para ND ${scaled.nd}.`);
  };

  const handleSaveCreature = (c: Creature) => {
    const alreadyExists = grimoire.some((x) => x.id === c.id);
    setGrimoire((prev) => {
      const idx = prev.findIndex((x) => x.id === c.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = c;
        return copy;
      }
      return [c, ...prev];
    });
    setSheetIsCustom(true);
    showToast(
      alreadyExists
        ? `“${c.name}” atualizada no Grimório!`
        : `“${c.name}” salva no Grimório!`
    );
  };

  const handleAddCreatureToEncounter = (c: Creature) => {
    setEncounterThreats((prev) => {
      const existing = prev.find((t) => t.name === c.name && t.nd === c.nd);
      if (existing) {
        return prev.map((t) =>
          t.id === existing.id ? { ...t, quantity: t.quantity + 1 } : t
        );
      }
      return [
        ...prev,
        {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name: c.name,
          nd: c.nd,
          quantity: 1,
          source: 'Criador',
        },
      ];
    });
    showToast(`“${c.name}” (ND ${c.nd}) adicionada ao Encontro!`);
  };

  const handleAddBestiaryToEncounter = (name: string, nd: NDKey, source: string) => {
    setEncounterThreats((prev) => {
      const existing = prev.find((t) => t.name === name && t.nd === nd);
      if (existing) {
        return prev.map((t) =>
          t.id === existing.id ? { ...t, quantity: t.quantity + 1 } : t
        );
      }
      return [
        ...prev,
        {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name,
          nd,
          quantity: 1,
          source,
        },
      ];
    });
    showToast(`“${name}” (ND ${nd}) adicionada ao Encontro!`);
  };

  const handleRoll = (res: DiceRollResult) => {
    setDiceHistory((prev) => [res, ...prev].slice(0, 15));
  };

  const handleQuickDie = (sides: number) => {
    const val = rollDie(sides);
    handleRoll({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      timestamp: Date.now(),
      label: `Rolagem livre (d${sides})`,
      formula: `1d${sides}`,
      rolls: [val],
      modifier: 0,
      total: val,
      isCrit: sides === 20 && val === 20,
      isFumble: sides === 20 && val === 1,
    });
  };

  return (
    <div
      ref={scrollRootRef}
      className="forja-root h-screen w-screen overflow-y-auto select-text bg-[#FAF8F5] text-[#1C1917] antialiased selection:bg-[#9B1C2E]/15 selection:text-[#9B1C2E] transition-colors dark:bg-[#121110] dark:text-[#F5F2EE]"
    >
      <div className="min-h-full bg-[#FAF8F5] text-[#1C1917] transition-colors dark:bg-[#121110] dark:text-[#F5F2EE]">
      {/* Minimal Clean Navbar */}
      <header className="no-print sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/90 backdrop-blur-md dark:border-stone-800/80 dark:bg-[#121110]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Brand */}
          <button
            onClick={() => setActiveTab('creator')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#9B1C2E] text-white shadow-xs">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-serif text-lg font-bold leading-tight tracking-tight text-stone-900 dark:text-white">
                Forja de Ameaças
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-widest text-stone-400">
                Tormenta20 • Mestre
              </span>
            </div>
          </button>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 rounded-xl bg-stone-200/60 p-1 dark:bg-stone-900">
            {(
              [
                { id: 'creator', label: 'Criador', icon: Flame },
                {
                  id: 'grimoire',
                  label: 'Grimório',
                  icon: BookMarked,
                  badge: grimoire.length || undefined,
                },
                {
                  id: 'encounters',
                  label: 'Encontros',
                  icon: Swords,
                  badge:
                    encounterThreats.reduce((s, t) => s + t.quantity, 0) || undefined,
                },
                { id: 'reference', label: 'Referência', icon: BookOpen },
              ] as {
                id: TabKey;
                label: string;
                icon: typeof Flame;
                badge?: number;
              }[]
            ).map(({ id, label, icon: Icon, badge }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-white text-[#9B1C2E] shadow-2xs dark:bg-stone-800 dark:text-rose-300'
                      : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                  {badge !== undefined && (
                    <span
                      className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                        active
                          ? 'bg-[#FDF2F4] text-[#9B1C2E] dark:bg-[#9B1C2E]/30 dark:text-rose-200'
                          : 'bg-stone-300/60 text-stone-700 dark:bg-stone-800 dark:text-stone-300'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Voltar ao Menu + Dark Mode Toggle */}
          <div className="flex items-center gap-2">
            {onReturnToMenu && (
              <button
                onClick={onReturnToMenu}
                title="Voltar ao Menu Inicial"
                className="flex h-9 items-center gap-1.5 rounded-xl border border-stone-200/90 bg-white px-2.5 text-xs font-semibold text-stone-600 transition hover:bg-stone-100 dark:border-stone-800 dark:bg-[#191716] dark:text-stone-300 dark:hover:bg-stone-800"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Menu</span>
              </button>
            )}
            <button
              onClick={() => setDarkMode((v) => !v)}
              title={darkMode ? 'Modo Claro' : 'Modo Escuro'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200/90 bg-white text-stone-600 transition hover:bg-stone-100 dark:border-stone-800 dark:bg-[#191716] dark:text-stone-300 dark:hover:bg-stone-800"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        {activeTab === 'creator' && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 xl:col-span-4">
              <FilterPanel
                filters={filters}
                sheetIsCustom={sheetIsCustom}
                onChange={handleFiltersChange}
                onGenerate={() => handleGenerate()}
                onRandomizeAll={handleRandomizeAll}
              />
            </div>
            <div className="lg:col-span-8 xl:col-span-8">
              <StatBlockCard
                creature={creature}
                isSaved={isCreatureSaved}
                hasUnsavedChanges={hasUnsavedChanges}
                onUpdate={handleUpdateCreature}
                onScaleND={handleScaleND}
                onSave={handleSaveCreature}
                onAddToEncounter={handleAddCreatureToEncounter}
                onSendToStory={handleSendToStory}
                addedStories={{
                  cassandra: Boolean(cassandraCustomNPCs[getForjaNPCId(creature.id)]),
                  estevam: Boolean(estevamCustomNPCs[getForjaNPCId(creature.id)]),
                }}
                onRoll={handleRoll}
              />
            </div>
          </div>
        )}

        {activeTab === 'grimoire' && (
          <GrimoireView
            creatures={grimoire}
            onOpen={(c) => {
              setCreature(c);
              setFilters(creatureToFilters(c));
              setSheetIsCustom(true);
              setActiveTab('creator');
              scrollRootRef.current?.scrollTo({ top: 0 });
            }}
            onDuplicate={(c) => {
              const copy: Creature = {
                ...c,
                id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
                createdAt: Date.now(),
                name: `${c.name} (Cópia)`,
                pvAtual: c.pv,
                pmAtual: c.pm ?? undefined,
              };
              setGrimoire((prev) => [copy, ...prev]);
              showToast('Criatura duplicada no Grimório.');
            }}
            onDelete={(id) => {
              setGrimoire((prev) => prev.filter((x) => x.id !== id));
              if (id === creature.id) {
                setSheetIsCustom(false);
              }
              showToast('Criatura removida do Grimório.');
            }}
            onAddToEncounter={handleAddCreatureToEncounter}
            onSendToStory={handleSendToStory}
            cassandraStoryIds={cassandraCustomNPCs}
            estevamStoryIds={estevamCustomNPCs}
            onImport={(imported) => {
              setGrimoire((prev) => {
                const map = new Map(prev.map((x) => [x.id, x]));
                imported.forEach((item) => map.set(item.id, item));
                return Array.from(map.values());
              });
              showToast(`${imported.length} criatura(s) importada(s)!`);
            }}
            onImportError={(msg) => showToast(msg)}
          />
        )}

        {activeTab === 'encounters' && (
          <EncounterView
            threats={encounterThreats}
            savedCreatures={grimoire}
            onChangeThreats={setEncounterThreats}
          />
        )}

        {activeTab === 'reference' && (
          <ReferenceView onAddBestiaryToEncounter={handleAddBestiaryToEncounter} />
        )}
      </main>

      {/* Subtle Toast */}
      {toast && (
        <div className="no-print fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-stone-900 px-4 py-2 text-xs font-medium text-white shadow-lg dark:bg-stone-100 dark:text-stone-900">
          {toast}
        </div>
      )}

      {/* Floating Mini Dice Tray */}
      <DiceTray
        rolls={diceHistory}
        onClear={() => setDiceHistory([])}
        onQuickRoll={handleQuickDie}
      />
      </div>
    </div>
  );
}
