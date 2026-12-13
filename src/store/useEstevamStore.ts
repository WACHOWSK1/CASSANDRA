import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  EstevamNode,
  EstevamFlags,
  EstevamMilestones,
  EstevamNotes,
  EstevamChaseState,
  EstevamCallStageState,
  EstevamWagonState,
  EstevamHistoryStep,
  KannilarLocationId,
  CreatureCombatState,
  CreatureCombatLogEntry,
  NPCStats
} from '@/types/estevam';
import {
  ESTEVAM_NODES,
  ESTEVAM_NPC_DATABASE,
  INITIAL_ESTEVAM_FLAGS,
  INITIAL_ESTEVAM_MILESTONES,
  INITIAL_ESTEVAM_NOTES
} from '@/data/estevamData';
import { formatKannilarClock } from '@/data/estevamRulesData';
import { rollD20Test } from '@/lib/diceEngine';

interface EstevamStoreState {
  currentNodeId: string;
  partView: number;
  clockMinutes: number; // Dia 1 13h00 = 780; Dia 2 15h00 = 2340
  alarmLevel: number; // 0 a 4
  currentLocation: KannilarLocationId;
  flags: EstevamFlags;
  milestones: EstevamMilestones;
  notes: EstevamNotes;
  defeatedGuards: Record<string, boolean>;
  wagonState: EstevamWagonState;
  callStageState: EstevamCallStageState;
  chaseState: EstevamChaseState;

  activeRightTab: 'relogio' | 'folha' | 'dados' | 'regras';
  activeMapTab: 'distrito' | 'cadeia' | 'praca';
  audioViewActive: boolean;

  selectedNPCForModal: string | null;
  activeCombatNPCId: string | null;
  npcModalTab: 'combate' | 'ficha' | 'taticas' | 'roleplay';
  creatureCombatStates: Record<string, CreatureCombatState>;
  customNPCs: Record<string, NPCStats>;

  selectedItemForModal: string | null;
  isEditalModalOpen: boolean;
  isExportModalOpen: boolean;

  history: EstevamHistoryStep[];
  chronicle: string[];
  diceRollResult: { total: number; breakdown: string } | null;

  // Navigation & Scene Actions
  getCurrentNode: () => EstevamNode;
  setPartView: (part: number) => void;
  chooseOption: (optionId: string) => void;
  jumpToNode: (nodeId: string) => void;
  stepBack: () => void;

  // Clock, Location & Alarm Actions
  advanceClock: (deltaMinutes: number) => void;
  setClockMinutes: (minutes: number) => void;
  moveToLocation: (loc: KannilarLocationId, costMinutes?: number) => void;
  adjustAlarm: (delta: number) => void;
  setAlarmLevel: (level: number) => void;

  // Flags, Milestones, Notes & Defeated Guards
  toggleFlag: (key: keyof EstevamFlags) => void;
  toggleMilestone: (key: keyof EstevamMilestones) => void;
  updateNote: (key: keyof EstevamNotes, value: string) => void;
  toggleGuardDefeated: (guardId: string) => void;

  // Contextual Widgets
  advanceWagon: (deltaMeters: number) => void;
  toggleWagonStopped: () => void;
  addWagonDelay: (minutes: number) => void;
  resetWagon: () => void;

  setCallStage: (stage: number) => void;
  toggleCallContested: () => void;
  toggleCallGuideShown: () => void;
  toggleCallCustodyLost: () => void;
  resetCallStage: () => void;

  registerChaseResult: (type: 'success' | 'failure', skillName?: string) => void;
  applyGaleriaChaseBonus: () => void;
  resetChase: () => void;

  // Tabs & Modals
  setActiveRightTab: (tab: 'relogio' | 'folha' | 'dados' | 'regras') => void;
  setActiveMapTab: (tab: 'distrito' | 'cadeia' | 'praca') => void;
  toggleAudioView: () => void;
  openItemModal: (itemId: string) => void;
  closeItemModal: () => void;
  setEditalModalOpen: (open: boolean) => void;
  setExportModalOpen: (open: boolean) => void;

  // Combat & NPCs (compatible with CreatureCombatPanel)
  openNPCModal: (npcId: string, tab?: 'combate' | 'ficha' | 'taticas' | 'roleplay') => void;
  closeNPCModal: () => void;
  setNPCModalTab: (tab: 'combate' | 'ficha' | 'taticas' | 'roleplay') => void;
  setActiveCombatNPC: (npcId: string | null) => void;
  closeActiveCombat: () => void;
  getOrCreateCreatureCombat: (npcId: string) => CreatureCombatState;
  modifyCreaturePV: (npcId: string, delta: number) => void;
  modifyCreaturePM: (npcId: string, delta: number) => void;
  setCreaturePV: (npcId: string, value: number) => void;
  setCreaturePM: (npcId: string, value: number) => void;
  toggleCreatureCondicao: (npcId: string, condicao: string) => void;
  setCreatureDefesaMod: (npcId: string, delta: number) => void;
  addCreatureCombatLog: (npcId: string, log: Omit<CreatureCombatLogEntry, 'id' | 'time'>) => void;
  setCreatureCustomCounter: (npcId: string, key: string, value: number | boolean) => void;
  advanceCreatureRound: (npcId: string) => void;
  resetCreatureCombat: (npcId: string) => void;
  addCustomNPC: (npc: NPCStats, initialPV?: number, initialPM?: number, forceSyncVitals?: boolean) => void;
  removeCustomNPC: (npcId: string) => void;

  // Dice & Reset
  rollDice: (skillName?: string, cd?: number | null, mod?: number) => void;
  resetSession: () => void;
}

const DEFAULT_CLOCK = 13 * 60; // Dia 1, 13h00

export const useEstevamStore = create<EstevamStoreState>()(
  persist(
    (set, get) => ({
      currentNodeId: 'P1_C1',
      partView: 1,
      clockMinutes: DEFAULT_CLOCK,
      alarmLevel: 0,
      currentLocation: 'POMAR',
      flags: { ...INITIAL_ESTEVAM_FLAGS },
      milestones: { ...INITIAL_ESTEVAM_MILESTONES },
      notes: { ...INITIAL_ESTEVAM_NOTES },
      defeatedGuards: {},
      wagonState: {
        positionMeters: 0,
        stopped: false,
        route: 'D-C-E',
        delayMinutes: 0
      },
      callStageState: {
        stage: 0,
        contested: false,
        guideShown: false,
        custodyLost: false
      },
      chaseState: {
        successes: 0,
        failures: 0,
        usedSkills: [],
        galeriaBonusApplied: false
      },

      activeRightTab: 'relogio',
      activeMapTab: 'distrito',
      audioViewActive: false,

      selectedNPCForModal: null,
      activeCombatNPCId: null,
      npcModalTab: 'combate',
      creatureCombatStates: {},
      customNPCs: {},

      selectedItemForModal: null,
      isEditalModalOpen: false,
      isExportModalOpen: false,

      history: [
        {
          nodeId: 'P1_C1',
          timestamp: '--:--:--',
          clockLabel: 'Dia 1 • 13h00',
          choiceLabel: 'Início: A Lista da Tarde (Oficina de Ezequias)'
        }
      ],
      chronicle: [
        'Aventura iniciada: A Lista da Tarde — O Resgate de Estevam de Sá em Kannilar.'
      ],
      diceRollResult: null,

      getCurrentNode: () => {
        const id = get().currentNodeId;
        return ESTEVAM_NODES[id] || ESTEVAM_NODES.P1_C1;
      },

      setPartView: (part) => set({ partView: part, audioViewActive: false }),

      chooseOption: (optionId) => {
        const currentNode = get().getCurrentNode();
        const option = currentNode.options.find((o) => o.id === optionId);
        if (!option) return;
        const targetNode = ESTEVAM_NODES[option.target];
        if (!targetNode) return;

        const nowTime = new Date().toLocaleTimeString();
        const eff = option.effects || {};

        set((state) => {
          let newClock = state.clockMinutes;
          if (typeof eff.setClockMinutes === 'number') {
            newClock = eff.setClockMinutes;
          } else if (typeof eff.advanceMinutes === 'number') {
            newClock = Math.max(0, state.clockMinutes + eff.advanceMinutes);
          }

          let newAlarm = state.alarmLevel;
          if (typeof eff.alarmLevel === 'number') {
            newAlarm = Math.min(4, Math.max(0, eff.alarmLevel));
          } else if (typeof eff.alarmDelta === 'number') {
            newAlarm = Math.min(4, Math.max(0, state.alarmLevel + eff.alarmDelta));
          }

          const newFlags: EstevamFlags = {
            ...state.flags,
            ...(eff.flags || {}),
            portaoFechado: newAlarm >= 4 ? true : (eff.flags?.portaoFechado ?? state.flags.portaoFechado)
          };

          const newMilestones: EstevamMilestones = {
            ...state.milestones,
            ...(eff.milestones || {})
          };

          const newLoc = eff.location || targetNode.location || state.currentLocation;
          const clockFmt = formatKannilarClock(newClock);
          const clockStr = `Dia ${clockFmt.day} • ${clockFmt.time}`;

          const nextChronicle = [...state.chronicle];
          if (eff.log) {
            nextChronicle.push(`[${clockStr}] ${eff.log}`);
          } else {
            nextChronicle.push(`[${clockStr}] Avançou para: ${targetNode.title}`);
          }

          let nextMapTab = state.activeMapTab;
          if (targetNode.id === 'P3_C1' || targetNode.id === 'P3_C2' || targetNode.id === 'P3_C4') {
            nextMapTab = 'cadeia';
          } else if (targetNode.id === 'P1_C4' || targetNode.id === 'P4_C3' || targetNode.id === 'P4_C4') {
            nextMapTab = 'praca';
          } else if (targetNode.id === 'P4_C1' || targetNode.id === 'P1_C2' || targetNode.id === 'P5_C1') {
            nextMapTab = 'distrito';
          }

          const nextChase =
            targetNode.id === 'P5_C2' && !state.chaseState.galeriaBonusApplied && newFlags.galeriaPreparada
              ? {
                  ...state.chaseState,
                  successes: Math.max(1, state.chaseState.successes),
                  galeriaBonusApplied: true
                }
              : state.chaseState;

          const routeLocked = state.clockMinutes >= 24 * 60 + 14 * 60 + 30;
          return {
            currentNodeId: targetNode.id,
            partView: targetNode.part,
            clockMinutes: newClock,
            alarmLevel: newAlarm,
            currentLocation: newLoc,
            flags: newFlags,
            milestones: newMilestones,
            activeMapTab: nextMapTab,
            chaseState: nextChase,
            wagonState: {
              ...state.wagonState,
              route: routeLocked ? state.wagonState.route : (newAlarm >= 3 ? 'D-F-E' : 'D-C-E')
            },
            history: [
              ...state.history,
              {
                nodeId: targetNode.id,
                timestamp: nowTime,
                clockLabel: clockStr,
                choiceLabel: option.label
              }
            ],
            chronicle: nextChronicle
          };
        });
      },

      jumpToNode: (nodeId) => {
        const targetNode = ESTEVAM_NODES[nodeId];
        if (!targetNode) return;
        const nowTime = new Date().toLocaleTimeString();

        set((state) => {
          const clockFmt = formatKannilarClock(state.clockMinutes);
          const clockStr = `Dia ${clockFmt.day} • ${clockFmt.time}`;

          let nextMapTab = state.activeMapTab;
          if (targetNode.id === 'P3_C1' || targetNode.id === 'P3_C2' || targetNode.id === 'P3_C4') {
            nextMapTab = 'cadeia';
          } else if (targetNode.id === 'P1_C4' || targetNode.id === 'P4_C3' || targetNode.id === 'P4_C4') {
            nextMapTab = 'praca';
          }

          return {
            currentNodeId: targetNode.id,
            partView: targetNode.part,
            currentLocation: targetNode.location || state.currentLocation,
            activeMapTab: nextMapTab,
            audioViewActive: false,
            history: [
              ...state.history,
              {
                nodeId: targetNode.id,
                timestamp: nowTime,
                clockLabel: clockStr,
                choiceLabel: `Salto manual: ${targetNode.title}`
              }
            ],
            chronicle: [...state.chronicle, `[${clockStr}] Salto para cena: ${targetNode.title} (${targetNode.pageRef})`]
          };
        });
      },

      stepBack: () => {
        const { history } = get();
        if (history.length <= 1) return;
        const nextHistory = [...history];
        nextHistory.pop();
        const prev = nextHistory[nextHistory.length - 1];
        const targetNode = ESTEVAM_NODES[prev.nodeId] || ESTEVAM_NODES.P1_C1;

        set((state) => ({
          history: nextHistory,
          currentNodeId: targetNode.id,
          partView: targetNode.part,
          chronicle: [...state.chronicle, `(Desfazer) Retornou para: ${targetNode.title}`]
        }));
      },

      advanceClock: (deltaMinutes) => {
        set((state) => {
          const nextClock = Math.max(0, state.clockMinutes + deltaMinutes);
          const fmt = formatKannilarClock(nextClock);
          const sign = deltaMinutes >= 0 ? `+${deltaMinutes} min` : `${deltaMinutes} min`;
          return {
            clockMinutes: nextClock,
            chronicle: [...state.chronicle, `[Dia ${fmt.day} • ${fmt.time}] ⏱️ Relógio ajustado (${sign}).`]
          };
        });
      },

      setClockMinutes: (minutes) => {
        set((state) => {
          const safe = Math.max(0, minutes);
          const fmt = formatKannilarClock(safe);
          return {
            clockMinutes: safe,
            chronicle: [...state.chronicle, `[Dia ${fmt.day} • ${fmt.time}] ⏱️ Horário definido manualmente.`]
          };
        });
      },

      moveToLocation: (loc, costMinutes = 0) => {
        set((state) => {
          const nextClock = costMinutes > 0 ? state.clockMinutes + costMinutes : state.clockMinutes;
          const fmt = formatKannilarClock(nextClock);
          return {
            currentLocation: loc,
            clockMinutes: nextClock,
            chronicle: [
              ...state.chronicle,
              `[Dia ${fmt.day} • ${fmt.time}] 🗺️ Grupo deslocou-se para ponto [${loc}]${costMinutes > 0 ? ` (+${costMinutes} min)` : ''}.`
            ]
          };
        });
      },

      adjustAlarm: (delta) => {
        set((state) => {
          const next = Math.min(4, Math.max(0, state.alarmLevel + delta));
          const fmt = formatKannilarClock(state.clockMinutes);
          const routeLocked = state.clockMinutes >= 24 * 60 + 14 * 60 + 30;
          const routeChanged = !routeLocked && next >= 3 && state.alarmLevel < 3;
          const portaoClosed = next >= 4;
          const msg =
            delta > 0
              ? `[Dia ${fmt.day} • ${fmt.time}] 🚨 Alarme subiu para ${next}/4.${routeChanged ? ' Tabuleta vira p/ Roda Dentada (Galeria)!' : ''}${portaoClosed ? ' Portão do Platô FECHADO!' : ''}`
              : `[Dia ${fmt.day} • ${fmt.time}] ✅ Alarme reduzido para ${next}/4.`;
          return {
            alarmLevel: next,
            flags: {
              ...state.flags,
              portaoFechado: portaoClosed
            },
            wagonState: {
              ...state.wagonState,
              route: routeLocked ? state.wagonState.route : (next >= 3 ? 'D-F-E' : 'D-C-E')
            },
            chronicle: [...state.chronicle, msg]
          };
        });
      },

      setAlarmLevel: (level) => {
        const clamped = Math.min(4, Math.max(0, level));
        set((state) => {
          const fmt = formatKannilarClock(state.clockMinutes);
          const routeLocked = state.clockMinutes >= 24 * 60 + 14 * 60 + 30;
          return {
            alarmLevel: clamped,
            flags: {
              ...state.flags,
              portaoFechado: clamped >= 4
            },
            wagonState: {
              ...state.wagonState,
              route: routeLocked ? state.wagonState.route : (clamped >= 3 ? 'D-F-E' : 'D-C-E')
            },
            chronicle: [...state.chronicle, `[Dia ${fmt.day} • ${fmt.time}] 🚨 Alarme definido em ${clamped}/4.`]
          };
        });
      },

      toggleFlag: (key) => {
        set((state) => ({
          flags: {
            ...state.flags,
            [key]: !state.flags[key]
          }
        }));
      },

      toggleMilestone: (key) => {
        set((state) => ({
          milestones: {
            ...state.milestones,
            [key]: !state.milestones[key]
          }
        }));
      },

      updateNote: (key, value) => {
        set((state) => ({
          notes: {
            ...state.notes,
            [key]: value
          }
        }));
      },

      toggleGuardDefeated: (guardId) => {
        set((state) => {
          const nextVal = !state.defeatedGuards[guardId];
          const npc = ESTEVAM_NPC_DATABASE[guardId] || state.customNPCs?.[guardId];
          const fmt = formatKannilarClock(state.clockMinutes);
          return {
            defeatedGuards: {
              ...state.defeatedGuards,
              [guardId]: nextVal
            },
            chronicle: [
              ...state.chronicle,
              `[Dia ${fmt.day} • ${fmt.time}] ${nextVal ? '☠️ Retirado de ação:' : '🔄 Restaurado:'} ${npc?.name || guardId}`
            ]
          };
        });
      },

      advanceWagon: (deltaMeters) => {
        set((state) => ({
          wagonState: {
            ...state.wagonState,
            positionMeters: Math.min(24, Math.max(0, state.wagonState.positionMeters + deltaMeters))
          }
        }));
      },

      toggleWagonStopped: () => {
        set((state) => {
          const nextStopped = !state.wagonState.stopped;
          return {
            wagonState: { ...state.wagonState, stopped: nextStopped },
            flags: { ...state.flags, carroParado: nextStopped }
          };
        });
      },

      addWagonDelay: (minutes) => {
        set((state) => ({
          wagonState: {
            ...state.wagonState,
            delayMinutes: Math.max(0, state.wagonState.delayMinutes + minutes)
          }
        }));
      },

      resetWagon: () => {
        set((state) => ({
          wagonState: {
            positionMeters: 0,
            stopped: false,
            route: state.alarmLevel >= 3 ? 'D-F-E' : 'D-C-E',
            delayMinutes: 0
          }
        }));
      },

      setCallStage: (stage) => {
        set((state) => ({
          callStageState: {
            ...state.callStageState,
            stage: Math.min(4, Math.max(0, stage))
          }
        }));
      },

      toggleCallContested: () => {
        set((state) => ({
          callStageState: {
            ...state.callStageState,
            contested: !state.callStageState.contested
          }
        }));
      },

      toggleCallGuideShown: () => {
        set((state) => ({
          callStageState: {
            ...state.callStageState,
            guideShown: !state.callStageState.guideShown
          }
        }));
      },

      toggleCallCustodyLost: () => {
        set((state) => ({
          callStageState: {
            ...state.callStageState,
            custodyLost: !state.callStageState.custodyLost
          }
        }));
      },

      resetCallStage: () => {
        set({
          callStageState: {
            stage: 0,
            contested: false,
            guideShown: false,
            custodyLost: false
          }
        });
      },

      registerChaseResult: (type, skillName) => {
        set((state) => {
          const fmt = formatKannilarClock(state.clockMinutes);
          const nextSkills =
            skillName && !state.chaseState.usedSkills.includes(skillName)
              ? [...state.chaseState.usedSkills, skillName]
              : state.chaseState.usedSkills;

          const nextSuccesses = type === 'success' ? Math.min(5, state.chaseState.successes + 1) : state.chaseState.successes;
          const nextFailures = type === 'failure' ? Math.min(3, state.chaseState.failures + 1) : state.chaseState.failures;

          return {
            chaseState: {
              ...state.chaseState,
              successes: nextSuccesses,
              failures: nextFailures,
              usedSkills: nextSkills
            },
            chronicle: [
              ...state.chronicle,
              `[Dia ${fmt.day} • ${fmt.time}] 🏃 Perseguição (${skillName || 'Manual'}): ${type === 'success' ? `Sucesso (${nextSuccesses}/5)` : `Falha (${nextFailures}/3)`}.`
            ]
          };
        });
      },

      applyGaleriaChaseBonus: () => {
        set((state) => {
          if (state.chaseState.galeriaBonusApplied) return state;
          return {
            chaseState: {
              ...state.chaseState,
              successes: Math.min(5, state.chaseState.successes + 1),
              galeriaBonusApplied: true
            }
          };
        });
      },

      resetChase: () => {
        set((state) => ({
          chaseState: {
            successes: state.flags.galeriaPreparada ? 1 : 0,
            failures: 0,
            usedSkills: [],
            galeriaBonusApplied: state.flags.galeriaPreparada
          }
        }));
      },

      setActiveRightTab: (tab) => set({ activeRightTab: tab }),
      setActiveMapTab: (tab) => set({ activeMapTab: tab }),
      toggleAudioView: () => set((s) => ({ audioViewActive: !s.audioViewActive })),
      openItemModal: (itemId) => set({ selectedItemForModal: itemId }),
      closeItemModal: () => set({ selectedItemForModal: null }),
      setEditalModalOpen: (open) => set({ isEditalModalOpen: open }),
      setExportModalOpen: (open) => set({ isExportModalOpen: open }),

      // Combat & NPCs (mirrors useAdventureStore API)
      getOrCreateCreatureCombat: (npcId) => {
        const existing = get().creatureCombatStates[npcId];
        if (existing) return existing;

        const npc = ESTEVAM_NPC_DATABASE[npcId] || get().customNPCs?.[npcId];
        const rawPV = npc?.combatStats?.pv;
        const maxPV = npcId === 'estevam' ? 10 : (typeof rawPV === 'number' ? rawPV : parseInt(String(rawPV)) || 30);
        const startPV = npcId === 'estevam' ? 5 : maxPV;
        const rawPM = npc?.combatStats?.pm;
        const maxPM = typeof rawPM === 'number' ? rawPM : parseInt(String(rawPM)) || 0;

        const newState: CreatureCombatState = {
          currentPV: startPV,
          maxPV,
          currentPM: maxPM,
          maxPM,
          tempPV: 0,
          condicoes: [],
          defesaMod: 0,
          rdMod: 0,
          round: 1,
          combatLog: [
            {
              id: `est-log-${Date.now()}`,
              time: new Date().toLocaleTimeString(),
              text: `Painel de combate pronto para ${npc?.name || npcId} (ND ${npc?.nd ?? '?'}).`,
              type: 'info'
            }
          ]
        };

        set((s) => ({
          creatureCombatStates: {
            ...s.creatureCombatStates,
            [npcId]: newState
          }
        }));

        return newState;
      },

      openNPCModal: (npcId, tab = 'combate') => {
        get().getOrCreateCreatureCombat(npcId);
        set({ selectedNPCForModal: npcId, npcModalTab: tab });
      },

      closeNPCModal: () => set({ selectedNPCForModal: null }),
      setNPCModalTab: (tab) => set({ npcModalTab: tab }),

      setActiveCombatNPC: (npcId) => {
        if (npcId) {
          get().getOrCreateCreatureCombat(npcId);
        }
        set({ activeCombatNPCId: npcId, selectedNPCForModal: null, audioViewActive: false });
      },

      closeActiveCombat: () => set({ activeCombatNPCId: null }),

      modifyCreaturePV: (npcId, delta) => {
        if (!delta) return;
        const current = get().getOrCreateCreatureCombat(npcId);
        const upperLimit = Math.max(current.maxPV + current.tempPV, current.currentPV);
        const newPV =
          delta < 0
            ? Math.max(0, current.currentPV + delta)
            : Math.min(upperLimit, current.currentPV + delta);
        const deltaStr = delta > 0 ? `+${delta} PV (Cura)` : `${delta} PV (Dano)`;

        set((s) => {
          const c = s.creatureCombatStates[npcId] || current;
          const nextDefeated = { ...s.defeatedGuards };
          if (['ilse_marven', 'blindado_escolta', 'blindado_patio', 'blindado_c7', 'arcano_1', 'arcano_2'].includes(npcId)) {
            if (newPV === 0) nextDefeated[npcId] = true;
            else if (newPV > 0 && nextDefeated[npcId]) nextDefeated[npcId] = false;
          }
          return {
            defeatedGuards: nextDefeated,
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: {
                ...c,
                currentPV: newPV,
                combatLog: [
                  {
                    id: `log-${Date.now()}-${Math.random()}`,
                    time: new Date().toLocaleTimeString(),
                    text: `${deltaStr} ➔ PV Atual: ${newPV}/${c.maxPV}`,
                    type: delta > 0 ? 'cura' : 'dano'
                  },
                  ...c.combatLog.slice(0, 40)
                ]
              }
            }
          };
        });
      },

      modifyCreaturePM: (npcId, delta) => {
        if (!delta) return;
        const current = get().getOrCreateCreatureCombat(npcId);
        const upperLimit = Math.max(current.maxPM, current.currentPM);
        const newPM =
          delta < 0
            ? Math.max(0, current.currentPM + delta)
            : Math.min(upperLimit, current.currentPM + delta);
        const deltaStr = delta > 0 ? `+${delta} PM` : `${delta} PM gasto`;

        set((s) => {
          const c = s.creatureCombatStates[npcId] || current;
          return {
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: {
                ...c,
                currentPM: newPM,
                combatLog: [
                  {
                    id: `log-${Date.now()}-${Math.random()}`,
                    time: new Date().toLocaleTimeString(),
                    text: `${deltaStr} ➔ PM Atual: ${newPM}/${c.maxPM}`,
                    type: 'info'
                  },
                  ...c.combatLog.slice(0, 40)
                ]
              }
            }
          };
        });
      },

      setCreaturePV: (npcId, value) => {
        const current = get().getOrCreateCreatureCombat(npcId);
        const safeVal = Math.max(0, value);
        set((s) => {
          const nextDefeated = { ...s.defeatedGuards };
          if (['ilse_marven', 'blindado_escolta', 'blindado_patio', 'blindado_c7', 'arcano_1', 'arcano_2'].includes(npcId)) {
            if (safeVal === 0) nextDefeated[npcId] = true;
            else if (safeVal > 0 && nextDefeated[npcId]) nextDefeated[npcId] = false;
          }
          return {
            defeatedGuards: nextDefeated,
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: { ...(s.creatureCombatStates[npcId] || current), currentPV: safeVal }
            }
          };
        });
      },

      setCreaturePM: (npcId, value) => {
        const current = get().getOrCreateCreatureCombat(npcId);
        set((s) => ({
          creatureCombatStates: {
            ...s.creatureCombatStates,
            [npcId]: { ...(s.creatureCombatStates[npcId] || current), currentPM: Math.max(0, value) }
          }
        }));
      },

      toggleCreatureCondicao: (npcId, condicao) => {
        const current = get().getOrCreateCreatureCombat(npcId);
        const exists = current.condicoes.includes(condicao);
        const nextCondicoes = exists
          ? current.condicoes.filter((c) => c !== condicao)
          : [...current.condicoes, condicao];

        set((s) => {
          const c = s.creatureCombatStates[npcId] || current;
          return {
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: {
                ...c,
                condicoes: nextCondicoes,
                combatLog: [
                  {
                    id: `log-${Date.now()}-${Math.random()}`,
                    time: new Date().toLocaleTimeString(),
                    text: exists ? `Condição removida: [${condicao}]` : `Condição aplicada: [${condicao}]`,
                    type: 'condicao'
                  },
                  ...c.combatLog.slice(0, 40)
                ]
              }
            }
          };
        });
      },

      setCreatureDefesaMod: (npcId, delta) => {
        const current = get().getOrCreateCreatureCombat(npcId);
        set((s) => {
          const c = s.creatureCombatStates[npcId] || current;
          return {
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: {
                ...c,
                defesaMod: c.defesaMod + delta,
                combatLog: [
                  {
                    id: `log-${Date.now()}-${Math.random()}`,
                    time: new Date().toLocaleTimeString(),
                    text: `Modificador de Defesa: ${delta >= 0 ? `+${delta}` : delta} (Total mod: ${c.defesaMod + delta})`,
                    type: 'info'
                  },
                  ...c.combatLog.slice(0, 40)
                ]
              }
            }
          };
        });
      },

      addCreatureCombatLog: (npcId, log) => {
        const current = get().getOrCreateCreatureCombat(npcId);
        set((s) => {
          const c = s.creatureCombatStates[npcId] || current;
          return {
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: {
                ...c,
                combatLog: [
                  {
                    id: `log-${Date.now()}-${Math.random()}`,
                    time: new Date().toLocaleTimeString(),
                    text: log.text,
                    type: log.type
                  },
                  ...c.combatLog.slice(0, 40)
                ]
              }
            }
          };
        });
      },

      setCreatureCustomCounter: (npcId, key, value) => {
        const current = get().getOrCreateCreatureCombat(npcId);
        set((s) => {
          const c = s.creatureCombatStates[npcId] || current;
          return {
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: {
                ...c,
                customCounters: {
                  ...(c.customCounters || {}),
                  [key]: value
                }
              }
            }
          };
        });
      },

      advanceCreatureRound: (npcId) => {
        const current = get().getOrCreateCreatureCombat(npcId);
        const nextRound = current.round + 1;
        set((s) => {
          const c = s.creatureCombatStates[npcId] || current;
          return {
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npcId]: {
                ...c,
                round: nextRound,
                combatLog: [
                  {
                    id: `log-${Date.now()}-${Math.random()}`,
                    time: new Date().toLocaleTimeString(),
                    text: `Início da Rodada ${nextRound}`,
                    type: 'info'
                  },
                  ...c.combatLog.slice(0, 40)
                ]
              }
            }
          };
        });
      },

      resetCreatureCombat: (npcId) => {
        const npc = ESTEVAM_NPC_DATABASE[npcId] || get().customNPCs?.[npcId];
        const rawPV = npc?.combatStats?.pv;
        const maxPV = npcId === 'estevam' ? 10 : (typeof rawPV === 'number' ? rawPV : parseInt(String(rawPV)) || 30);
        const startPV = npcId === 'estevam' ? 5 : maxPV;
        const rawPM = npc?.combatStats?.pm;
        const maxPM = typeof rawPM === 'number' ? rawPM : parseInt(String(rawPM)) || 0;

        set((s) => ({
          defeatedGuards: { ...s.defeatedGuards, [npcId]: false },
          creatureCombatStates: {
            ...s.creatureCombatStates,
            [npcId]: {
              currentPV: startPV,
              maxPV,
              currentPM: maxPM,
              maxPM,
              tempPV: 0,
              condicoes: [],
              defesaMod: 0,
              rdMod: 0,
              round: 1,
              combatLog: [
                {
                  id: `log-${Date.now()}`,
                  time: new Date().toLocaleTimeString(),
                  text: `Combate reiniciado. PV (${startPV}/${maxPV}) e PM (${maxPM}) restaurados.`,
                  type: 'info'
                }
              ]
            }
          }
        }));
      },

      addCustomNPC: (npc, initialPV, initialPM, forceSyncVitals = false) => {
        const rawPV = npc.combatStats?.pv;
        const maxPV = typeof rawPV === 'number' ? rawPV : parseInt(String(rawPV)) || 30;
        const rawPM = npc.combatStats?.pm;
        const maxPM = typeof rawPM === 'number' ? rawPM : parseInt(String(rawPM)) || 0;
        const startPV = initialPV !== undefined ? Math.max(0, initialPV) : maxPV;
        const startPM = initialPM !== undefined ? Math.max(0, initialPM) : maxPM;
        const fmt = formatKannilarClock(get().clockMinutes);

        set((s) => {
          const existingCombat = s.creatureCombatStates[npc.id];
          const shouldSyncPV = forceSyncVitals || (initialPV !== undefined && initialPV !== maxPV);
          const shouldSyncPM = forceSyncVitals || (initialPM !== undefined && initialPM !== maxPM);
          return {
            customNPCs: {
              ...(s.customNPCs || {}),
              [npc.id]: npc
            },
            creatureCombatStates: {
              ...s.creatureCombatStates,
              [npc.id]: existingCombat
                ? {
                    ...existingCombat,
                    maxPV,
                    maxPM,
                    currentPV: shouldSyncPV
                      ? startPV
                      : existingCombat.currentPV === existingCombat.maxPV
                      ? maxPV
                      : Math.min(existingCombat.currentPV, maxPV),
                    currentPM: shouldSyncPM
                      ? startPM
                      : existingCombat.currentPM === existingCombat.maxPM
                      ? maxPM
                      : Math.min(existingCombat.currentPM, maxPM)
                  }
                : {
                    currentPV: startPV,
                    maxPV,
                    currentPM: startPM,
                    maxPM,
                    tempPV: 0,
                    condicoes: [],
                    defesaMod: 0,
                    rdMod: 0,
                    round: 1,
                    combatLog: [
                      {
                        id: `est-log-${Date.now()}`,
                        time: new Date().toLocaleTimeString(),
                        text: `Criatura importada da Forja de Ameaças: ${npc.name} (ND ${npc.nd}).`,
                        type: 'info'
                      }
                    ]
                  }
            },
            chronicle: [
              ...s.chronicle,
              `[Dia ${fmt.day} • ${fmt.time}] 🔥 Criatura da Forja ${existingCombat ? 'atualizada' : 'adicionada'} na história: ${npc.name} (ND ${npc.nd}).`
            ]
          };
        });
      },

      removeCustomNPC: (npcId) => {
        set((s) => {
          const nextCustom = { ...s.customNPCs };
          delete nextCustom[npcId];
          const nextCombat = { ...s.creatureCombatStates };
          delete nextCombat[npcId];
          return {
            customNPCs: nextCustom,
            creatureCombatStates: nextCombat,
            activeCombatNPCId: s.activeCombatNPCId === npcId ? null : s.activeCombatNPCId,
            selectedNPCForModal: s.selectedNPCForModal === npcId ? null : s.selectedNPCForModal
          };
        });
      },

      rollDice: (skillName = '', cd = null, mod = 0) => {
        const result = rollD20Test({ mod, cd });
        const { total, breakdown } = result;
        const fmt = formatKannilarClock(get().clockMinutes);
        set((state) => ({
          diceRollResult: { total, breakdown: (skillName ? `${skillName}: ` : '') + breakdown },
          chronicle: [
            ...state.chronicle,
            `[Dia ${fmt.day} • ${fmt.time}] 🎲 CSPRNG: ${skillName ? `${skillName} — ` : ''}${breakdown}`
          ]
        }));
      },

      resetSession: () =>
        set({
          currentNodeId: 'P1_C1',
          partView: 1,
          clockMinutes: DEFAULT_CLOCK,
          alarmLevel: 0,
          currentLocation: 'POMAR',
          flags: { ...INITIAL_ESTEVAM_FLAGS },
          milestones: { ...INITIAL_ESTEVAM_MILESTONES },
          notes: { ...INITIAL_ESTEVAM_NOTES },
          defeatedGuards: {},
          wagonState: {
            positionMeters: 0,
            stopped: false,
            route: 'D-C-E',
            delayMinutes: 0
          },
          callStageState: {
            stage: 0,
            contested: false,
            guideShown: false,
            custodyLost: false
          },
          chaseState: {
            successes: 0,
            failures: 0,
            usedSkills: [],
            galeriaBonusApplied: false
          },
          activeRightTab: 'relogio',
          activeMapTab: 'distrito',
          audioViewActive: false,
          selectedNPCForModal: null,
          activeCombatNPCId: null,
          creatureCombatStates: {},
          selectedItemForModal: null,
          isEditalModalOpen: false,
          isExportModalOpen: false,
          diceRollResult: null,
          history: [
            {
              nodeId: 'P1_C1',
              timestamp: new Date().toLocaleTimeString(),
              clockLabel: 'Dia 1 • 13h00',
              choiceLabel: 'Sessão reiniciada: A Lista da Tarde'
            }
          ],
          chronicle: ['Sessão reiniciada: A Lista da Tarde — O Resgate de Estevam de Sá em Kannilar.']
        })
    }),
    {
      name: 'estevam-rpg-gamestate-v1',
      merge: (persistedState, currentState) => {
        const persisted = (persistedState || {}) as Partial<EstevamStoreState>;
        return {
          ...currentState,
          ...persisted,
          flags: { ...currentState.flags, ...(persisted.flags || {}) },
          milestones: { ...currentState.milestones, ...(persisted.milestones || {}) },
          notes: { ...currentState.notes, ...(persisted.notes || {}) },
          wagonState: { ...currentState.wagonState, ...(persisted.wagonState || {}) },
          callStageState: { ...currentState.callStageState, ...(persisted.callStageState || {}) },
          chaseState: { ...currentState.chaseState, ...(persisted.chaseState || {}) },
          defeatedGuards: persisted.defeatedGuards || {},
          creatureCombatStates: persisted.creatureCombatStates || {},
          customNPCs: persisted.customNPCs || {},
          history: Array.isArray(persisted.history) && persisted.history.length > 0 ? persisted.history : currentState.history,
          chronicle: Array.isArray(persisted.chronicle) ? persisted.chronicle : currentState.chronicle
        };
      }
    }
  )
);
