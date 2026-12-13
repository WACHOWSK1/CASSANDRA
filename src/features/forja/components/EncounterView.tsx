import { useMemo, useState } from 'react';
import {
  Plus,
  Minus,
  Trash2,
  Swords,
  Dices,
  Search,
  Users,
  Compass,
} from 'lucide-react';
import { BestiaryReference, Creature, NDKey, Patamar } from '../types/t20';
import { ND_LIST } from '../data/tables';
import {
  EncounterThreat,
  calculateEncounter,
} from '../engine/encounterCalc';
import {
  ENCOUNTER_TABLES,
  RolledEncounter,
  rollRandomEncounter,
} from '../data/encounters';
import bestiaryJson from '../data/generated/bestiary_index.json';

const BESTIARY = bestiaryJson as BestiaryReference[];

interface EncounterViewProps {
  threats: EncounterThreat[];
  savedCreatures: Creature[];
  onChangeThreats: (next: EncounterThreat[]) => void;
}

export function EncounterView({
  threats,
  savedCreatures,
  onChangeThreats,
}: EncounterViewProps) {
  const [partySize, setPartySize] = useState(4);
  const [partyLevel, setPartyLevel] = useState(5);
  const [customName, setCustomName] = useState('');
  const [customND, setCustomND] = useState<NDKey>('5');
  const [searchOfficial, setSearchOfficial] = useState('');

  // Random encounter roller (Apêndice D)
  const [terrainId, setTerrainId] = useState('masmorra');
  const [encPatamar, setEncPatamar] = useState<Patamar>('Veterano');
  const [rolledEnc, setRolledEnc] = useState<RolledEncounter | null>(null);

  const analysis = useMemo(
    () => calculateEncounter(threats, partySize, partyLevel),
    [threats, partySize, partyLevel]
  );

  const officialMatches = useMemo(() => {
    const q = searchOfficial.trim().toLowerCase();
    if (!q) return BESTIARY.slice(0, 12);
    return BESTIARY.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.group.toLowerCase().includes(q) ||
        b.nd.toLowerCase() === q
    ).slice(0, 18);
  }, [searchOfficial]);

  const addThreat = (name: string, nd: NDKey, source?: string) => {
    const existing = threats.find((t) => t.name === name && t.nd === nd);
    if (existing) {
      onChangeThreats(
        threats.map((t) =>
          t.id === existing.id ? { ...t, quantity: t.quantity + 1 } : t
        )
      );
    } else {
      onChangeThreats([
        ...threats,
        {
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          name,
          nd,
          quantity: 1,
          source,
        },
      ]);
    }
  };

  const updateQty = (id: string, delta: number) => {
    onChangeThreats(
      threats
        .map((t) => (t.id === id ? { ...t, quantity: t.quantity + delta } : t))
        .filter((t) => t.quantity > 0)
    );
  };

  const toneStyles: Record<typeof analysis.difficultyTone, string> = {
    easy: 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300',
    balanced:
      'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300',
    hard: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300',
    deadly:
      'border-[#9B1C2E]/30 bg-[#FDF2F4] text-[#9B1C2E] dark:border-[#9B1C2E]/50 dark:bg-[#9B1C2E]/20 dark:text-rose-200',
    epic: 'border-purple-300 bg-purple-50 text-purple-900 dark:border-purple-800 dark:bg-purple-950/40 dark:text-purple-200',
  };

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Encounter Builder & Calculator */}
      <div className="space-y-5 lg:col-span-7">
        {/* Party + Result Summary */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-4 dark:border-stone-800">
            <div>
              <h1 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                Calculadora de Encontros (T20)
              </h1>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Regras oficiais de múltiplas ameaças (Ameaças de Arton, pp. 9–10).
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-300">
                <Users className="h-3.5 w-3.5" />
                <span>PJs:</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={partySize}
                  onChange={(e) =>
                    setPartySize(Math.max(1, Math.min(12, Number(e.target.value) || 4)))
                  }
                  className="w-12 rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-center font-mono text-xs font-bold dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
              <label className="flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-stone-300">
                <span>Nível:</span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={partyLevel}
                  onChange={(e) =>
                    setPartyLevel(Math.max(1, Math.min(20, Number(e.target.value) || 1)))
                  }
                  className="w-12 rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-center font-mono text-xs font-bold dark:border-stone-700 dark:bg-stone-800"
                />
              </label>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-900/60">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                ND do Encontro
              </span>
              <p className="mt-1 font-serif text-3xl font-bold text-[#9B1C2E] dark:text-rose-300">
                {analysis.encounterNDLabel}
              </p>
            </div>
            <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-900/60">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                XP Efetiva
              </span>
              <p className="mt-1 font-mono text-xl font-bold text-stone-900 dark:text-white">
                {analysis.effectiveXP.toLocaleString('pt-BR')}
              </p>
              {analysis.irrelevantCount > 0 && (
                <span className="block text-[10px] text-amber-600 dark:text-amber-400">
                  ({analysis.irrelevantCount} irrelevante{analysis.irrelevantCount > 1 ? 's' : ''})
                </span>
              )}
            </div>
            <div className="rounded-xl bg-stone-50 p-3 text-center dark:bg-stone-900/60">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                XP / Jogador
              </span>
              <p className="mt-1 font-mono text-xl font-bold text-stone-900 dark:text-white">
                {analysis.xpPerPlayer.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${toneStyles[analysis.difficultyTone]}`}
            >
              Avaliação para {partySize} PJs Nível {partyLevel}: {analysis.difficultyLabel}
            </span>
            {threats.length > 0 && (
              <button
                onClick={() => onChangeThreats([])}
                className="text-xs font-medium text-stone-400 hover:text-red-600"
              >
                Limpar encontro
              </button>
            )}
          </div>
          {analysis.irrelevantCount > 0 && (
            <p className="mt-1.5 text-[11px] text-amber-700 dark:text-amber-300">
              Regra de Desafios Irrelevantes (Livro Básico, p. 326): ameaças com ND 5+ pontos abaixo do nível do grupo não rendem XP (bruto seria {analysis.totalXP.toLocaleString('pt-BR')} XP).
            </p>
          )}
          {analysis.breakdown.length > 0 && (
            <p className="mt-2 font-mono text-[11px] text-stone-400">
              Cálculo: {analysis.breakdown.join(' • ')}
            </p>
          )}
        </div>

        {/* Active Threats List */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
            Ameaças no Encontro ({threats.reduce((s, t) => s + t.quantity, 0)})
          </h2>

          {threats.length === 0 ? (
            <div className="rounded-xl border border-dashed border-stone-200 py-8 text-center text-xs text-stone-400 dark:border-stone-800">
              Adicione criaturas do seu Grimório, do Bestiário Oficial ao lado ou manualmente abaixo.
            </div>
          ) : (
            <div className="space-y-2">
              {threats.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-stone-200/80 bg-stone-50/50 px-3.5 py-2.5 dark:border-stone-800 dark:bg-stone-900/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      ND {t.nd} {t.source ? `• ${t.source}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => updateQty(t.id, -1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-7 text-center font-mono text-sm font-bold">
                      {t.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(t.id, 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => onChangeThreats(threats.filter((x) => x.id !== t.id))}
                      className="ml-1 rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Custom Threat Add */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
            <input
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Adicionar ameaça manual (ex: Armadilha de Fosso)"
              className="min-w-[180px] flex-1 rounded-xl border border-stone-200 bg-stone-50/70 px-3 py-2 text-xs outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900"
            />
            <select
              value={customND}
              onChange={(e) => setCustomND(e.target.value as NDKey)}
              className="rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 py-2 font-mono text-xs font-semibold outline-none dark:border-stone-700 dark:bg-stone-900"
            >
              {ND_LIST.map((n) => (
                <option key={n} value={n}>
                  ND {n}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                if (!customName.trim()) return;
                addThreat(customName.trim(), customND, 'Personalizada');
                setCustomName('');
              }}
              className="flex items-center gap-1 rounded-xl bg-[#9B1C2E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#7F1625]"
            >
              <Plus className="h-3.5 w-3.5" /> Incluir
            </button>
          </div>
        </div>

        {/* Random Encounter Roller (Apêndice D) */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#9B1C2E]" />
            <h2 className="text-sm font-bold text-stone-900 dark:text-white">
              Encontros Aleatórios de Arton (Apêndice D)
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
            Rola 1d% + bônus de patamar (+0 / +30 / +70 / +110) nas tabelas do Ameaças de Arton.
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <select
              value={terrainId}
              onChange={(e) => setTerrainId(e.target.value)}
              className="min-w-[180px] flex-1 rounded-xl border border-stone-200 bg-stone-50/80 px-3 py-2 text-xs font-medium outline-none dark:border-stone-700 dark:bg-stone-900"
            >
              <optgroup label="Terrenos (11)">
                {ENCOUNTER_TABLES.filter((t) => t.group === 'Terreno').map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Regiões de Arton (7)">
                {ENCOUNTER_TABLES.filter((t) => t.group === 'Região').map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </optgroup>
            </select>
            <select
              value={encPatamar}
              onChange={(e) => setEncPatamar(e.target.value as Patamar)}
              className="rounded-xl border border-stone-200 bg-stone-50/80 px-3 py-2 text-xs font-medium outline-none dark:border-stone-700 dark:bg-stone-900"
            >
              <option value="Iniciante">Iniciante (+0)</option>
              <option value="Veterano">Veterano (+30)</option>
              <option value="Campeão">Campeão (+70)</option>
              <option value="Lenda">Lenda (+110)</option>
            </select>
            <button
              onClick={() => setRolledEnc(rollRandomEncounter(terrainId, encPatamar))}
              className="flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#9B1C2E] dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-[#9B1C2E] dark:hover:text-white"
            >
              <Dices className="h-3.5 w-3.5" /> Rolar d%
            </button>
          </div>

          {rolledEnc && (
            <div
              className={`mt-3 rounded-xl border p-3.5 text-xs ${
                rolledEnc.isRhandomm
                  ? 'border-purple-300 bg-purple-50 text-purple-900 dark:border-purple-700 dark:bg-purple-950/40 dark:text-purple-200'
                  : 'border-[#9B1C2E]/25 bg-[#FDF2F4]/50 text-stone-800 dark:border-[#9B1C2E]/40 dark:bg-[#9B1C2E]/10 dark:text-stone-100'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-stone-500 dark:text-stone-400">
                <span>
                  {rolledEnc.terrain} • {rolledEnc.patamar}
                </span>
                <span>
                  d% ({rolledEnc.rawD100}) + {rolledEnc.bonus} ={' '}
                  <strong className="text-stone-900 dark:text-white">{rolledEnc.total}</strong>
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold">{rolledEnc.result}</p>
            </div>
          )}
        </div>
      </div>

      {/* Right: Quick Add from Grimoire & 584 Official Threats */}
      <div className="space-y-5 lg:col-span-5">
        {savedCreatures.length > 0 && (
          <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#9B1C2E] dark:text-rose-300">
              Do Seu Grimório ({savedCreatures.length})
            </h2>
            <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
              {savedCreatures.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-stone-100 bg-stone-50/60 px-3 py-2 text-xs dark:border-stone-800 dark:bg-stone-900/50"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-stone-800 dark:text-stone-100">
                      {c.name}
                    </p>
                    <p className="text-[10px] text-stone-400">
                      ND {c.nd} • {c.papel}
                    </p>
                  </div>
                  <button
                    onClick={() => addThreat(c.name, c.nd, 'Grimório')}
                    className="shrink-0 rounded-lg bg-white p-1.5 text-stone-600 shadow-2xs ring-1 ring-stone-200 hover:bg-[#9B1C2E] hover:text-white dark:bg-stone-800 dark:text-stone-300 dark:ring-stone-700"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-stone-800 dark:bg-[#191716]">
          <div className="mb-3 flex items-center gap-2">
            <Swords className="h-4 w-4 text-[#9B1C2E]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300">
              Ameaças Oficiais ({BESTIARY.length})
            </h2>
          </div>

          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
            <input
              value={searchOfficial}
              onChange={(e) => setSearchOfficial(e.target.value)}
              placeholder="Buscar ameaça oficial (ex: Dragão, Goblin, Lich, 5)..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50/80 py-2 pl-8 pr-3 text-xs outline-none focus:border-[#9B1C2E] dark:border-stone-700 dark:bg-stone-900"
            />
          </div>

          <div className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1">
            {officialMatches.map((b, i) => (
              <div
                key={`${b.name}_${b.nd}_${i}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-stone-100 bg-stone-50/50 px-3 py-2 text-xs transition hover:border-[#9B1C2E]/30 dark:border-stone-800 dark:bg-stone-900/40"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-stone-800 dark:text-stone-100">
                    {b.name}
                  </p>
                  <p className="truncate text-[10px] text-stone-400">
                    ND {b.nd} • {b.group} • {b.source} (p. {b.page})
                  </p>
                </div>
                <button
                  onClick={() => addThreat(b.name, b.nd as NDKey, `${b.source} p.${b.page}`)}
                  className="shrink-0 rounded-lg border border-stone-200 bg-white p-1.5 text-stone-600 hover:border-[#9B1C2E] hover:bg-[#9B1C2E] hover:text-white dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
