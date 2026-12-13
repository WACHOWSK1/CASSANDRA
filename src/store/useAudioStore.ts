import { create } from 'zustand';
import { AUDIO_CATALOG } from '@/data/audioCatalog';
import { AudioTrack, AudioCategory } from '@/types/adventure';

export const SCENE_AMBIENCE_MAP: Record<string, string[]> = {
  // Cassandra (todas mapeadas exclusivamente para categorias reais do AUDIO_CATALOG)
  "S": ["ACAMPAMENTO", "MERCADO", "TAVERNAS", "CAMPOS"],
  "C1": ["TAVERNAS", "MISTÉRIO", "CAMPOS"],
  "C2": ["BATALHAS", "RAIVA", "DESESPERO"],
  "G": ["LUTO", "DESESPERO", "MEDO", "MISTÉRIO"],
  "GS": ["ESPERANÇA", "CORAGEM", "ACAMPAMENTO"],
  "GC": ["DESESPERO", "CULPA", "MEDO"],
  "Q": ["MISTÉRIO", "TEMPLO", "OFICINA ALQUIMICA", "BIBLIOTECA"],
  "F_DECISION": ["MISTÉRIO", "OFICINA ALQUIMICA", "TEMPLO"],
  "A_CORTEJO": ["LUTO", "TEMPLO", "CASTELO"],
  "B_MERCENARIOS": ["TAVERNAS", "BATALHAS", "RAIVA"],
  "D_CANAL": ["MASMORRA", "PÂNTANO", "MEDO"],
  "X_PLANO": ["MISTÉRIO", "MASMORRA", "CASTELO"],
  "M": ["MASMORRA", "MEDO", "TEMPLO", "CASTELO"],
  "V_DESMASCARAR": ["MISTÉRIO", "MEDO", "CASTELO"],
  "VF": ["BATALHAS", "RAIVA", "CORAGEM"],
  "VE_FUGA": ["BATALHAS", "DESESPERO", "CORAGEM"],
  "RES_INTEGRA": ["ESPERANÇA", "CONTEMPLATIVO", "TEMPLO"],
  "RA_CAPELA": ["TEMPLO", "MEDO", "MISTÉRIO"],
  "RB_SAIDA": ["CORAGEM", "DESESPERO", "CAMPOS"],
  "BOSS_SEVERIAN": ["BATALHAS", "DESESPERO", "RAIVA", "TEMPLO"],
  "VER_VERDADE": ["CONTEMPLATIVO", "CULPA", "SAUDADE"],
  "E_NOME": ["ESPERANÇA", "CORAGEM", "FESTIVAL"],
  "A_ASCENSAO": ["DESESPERO", "BATALHAS", "MEDO", "COVIL DE CRIATURAS"],
  "H_ALAVANCA": ["DESESPERO", "CORAGEM", "LUTO"],
  "EX_FUGA": ["BATALHAS", "DESESPERO", "CORAGEM"],
  "ES_PERFEITO": ["ESPERANÇA", "FESTIVAL", "CORAGEM"],
  "T1_REENCONTRO": ["ESPERANÇA", "SAUDADE", "CONTEMPLATIVO"],
  "SI1_SINETE_PARTIDO": ["ESPERANÇA", "CORAGEM", "SAUDADE"],
  "END_FINAL": ["ESPERANÇA", "FESTIVAL", "ACAMPAMENTO"],
  "F1_ESCALA_S": ["BATALHAS", "DESESPERO", "MEDO", "COVIL DE CRIATURAS"],
  "BOSS_FERREN": ["BATALHAS", "DESESPERO", "MEDO", "COVIL DE CRIATURAS"],
  // A Lista da Tarde (Estevam de Sá — Kannilar)
  "P1_C1": ["OFICINA ALQUIMICA", "SAUDADE", "TAVERNAS"],
  "P1_C2": ["CAMPOS", "MISTÉRIO", "CONTEMPLATIVO"],
  "P1_C3": ["CASTELO", "MEDO", "STEAMPUNK"],
  "P1_C4": ["LUTO", "DESESPERO", "RAIVA"],
  "P2_C1": ["MERCADO", "TAVERNAS", "ESPERANÇA"],
  "P2_C2": ["STEAMPUNK", "MISTÉRIO", "CORAGEM"],
  "P2_C3": ["BIBLIOTECA", "MISTÉRIO", "CASTELO"],
  "P2_C4": ["SOLIDÃO", "MEDO", "SAUDADE"],
  "P3_C1": ["CONTEMPLATIVO", "MISTÉRIO", "ESPERANÇA"],
  "P3_C2": ["MASMORRA", "MEDO", "BATALHAS"],
  "P3_C3": ["CULPA", "SAUDADE", "ESPERANÇA"],
  "P3_C4": ["MASMORRA", "CORAGEM", "MEDO"],
  "P4_C1": ["MISTÉRIO", "CASTELO", "DESESPERO"],
  "P4_C2": ["BATALHAS", "CORAGEM", "RAIVA"],
  "P4_C3": ["DESESPERO", "CASTELO", "MEDO"],
  "P4_C4": ["BATALHAS", "DESESPERO", "CORAGEM"],
  "P5_C1": ["CORAGEM", "CAMPOS", "ESPERANÇA"],
  "P5_C2": ["BATALHAS", "DESESPERO", "CORAGEM"],
  "EPILOGO": ["ESPERANÇA", "SAUDADE", "ACAMPAMENTO"]
};

interface AudioStoreState {
  currentCategory: string;
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  isLooping: boolean;
  isShuffle: boolean;
  currentTime: number;
  duration: number;
  searchQuery: string;
  suggestedCategories: string[];

  // Actions
  selectCategory: (categoryName: string) => void;
  playTrack: (track: AudioTrack, categoryName?: string) => void;
  playFirstOfCategory: (categoryName: string) => void;
  togglePlay: () => void;
  pause: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  toggleLoop: () => void;
  toggleShuffle: () => void;
  seek: (progressFraction: number) => void;
  setSearchQuery: (query: string) => void;
  updateTime: (curr: number, dur: number) => void;
  suggestAmbienceForNode: (nodeId: string) => void;
}

let globalAudio: HTMLAudioElement | null = null;

function getAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!globalAudio) {
    globalAudio = new Audio();
    globalAudio.preload = "auto";
  }
  return globalAudio;
}

export const useAudioStore = create<AudioStoreState>((set, get) => ({
  currentCategory: AUDIO_CATALOG[0]?.category || "BATALHAS",
  currentTrack: null,
  isPlaying: false,
  volume: 0.7,
  isMuted: false,
  isLooping: true,
  isShuffle: false,
  currentTime: 0,
  duration: 0,
  searchQuery: "",
  suggestedCategories: ["ACAMPAMENTO", "MERCADO", "TAVERNAS"],

  selectCategory: (cat) => set({ currentCategory: cat }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  playTrack: (track, categoryName) => {
    const audio = getAudioElement();
    const cat = categoryName || get().currentCategory;
    if (audio) {
      audio.src = track.src.startsWith('/') ? track.src : `/${track.src}`;
      audio.loop = get().isLooping;
      audio.volume = get().isMuted ? 0 : get().volume;
      audio.play().catch(e => console.warn("Autoplay bloqueado pelo navegador:", e));

      audio.ontimeupdate = () => {
        get().updateTime(audio.currentTime, audio.duration || 0);
      };

      audio.onended = () => {
        if (!get().isLooping) {
          get().nextTrack();
        }
      };
    }
    set({
      currentTrack: track,
      currentCategory: cat,
      isPlaying: true
    });
  },

  playFirstOfCategory: (categoryName) => {
    const catObj = AUDIO_CATALOG.find(c => c.category.toUpperCase() === categoryName.toUpperCase());
    if (catObj && catObj.tracks.length > 0) {
      get().playTrack(catObj.tracks[0], catObj.category);
    }
  },

  togglePlay: () => {
    const audio = getAudioElement();
    const { isPlaying, currentTrack, currentCategory } = get();

    if (!currentTrack) {
      const catObj = AUDIO_CATALOG.find(c => c.category === currentCategory) || AUDIO_CATALOG[0];
      if (catObj && catObj.tracks.length > 0) {
        get().playTrack(catObj.tracks[0], catObj.category);
      }
      return;
    }

    if (audio) {
      if (isPlaying) {
        audio.pause();
        set({ isPlaying: false });
      } else {
        audio.play().catch(e => console.warn("Erro ao reproduzir:", e));
        set({ isPlaying: true });
      }
    }
  },

  pause: () => {
    const audio = getAudioElement();
    if (audio) audio.pause();
    set({ isPlaying: false });
  },

  nextTrack: () => {
    const { currentCategory, currentTrack, isShuffle } = get();
    const catObj = AUDIO_CATALOG.find(c => c.category === currentCategory);
    if (!catObj || catObj.tracks.length === 0) return;

    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * catObj.tracks.length);
      get().playTrack(catObj.tracks[randomIndex], currentCategory);
      return;
    }

    const currentIndex = currentTrack ? catObj.tracks.findIndex(t => t.filename === currentTrack.filename) : -1;
    const nextIndex = (currentIndex + 1) % catObj.tracks.length;
    get().playTrack(catObj.tracks[nextIndex], currentCategory);
  },

  prevTrack: () => {
    const { currentCategory, currentTrack } = get();
    const catObj = AUDIO_CATALOG.find(c => c.category === currentCategory);
    if (!catObj || catObj.tracks.length === 0) return;

    const currentIndex = currentTrack ? catObj.tracks.findIndex(t => t.filename === currentTrack.filename) : 0;
    const prevIndex = (currentIndex - 1 + catObj.tracks.length) % catObj.tracks.length;
    get().playTrack(catObj.tracks[prevIndex], currentCategory);
  },

  setVolume: (vol) => {
    const audio = getAudioElement();
    if (audio) {
      audio.volume = vol;
    }
    set({ volume: vol, isMuted: vol === 0 });
  },

  toggleMute: () => {
    const audio = getAudioElement();
    const { isMuted, volume } = get();
    const newMuted = !isMuted;
    if (audio) {
      audio.volume = newMuted ? 0 : volume;
    }
    set({ isMuted: newMuted });
  },

  toggleLoop: () => {
    const audio = getAudioElement();
    const newLoop = !get().isLooping;
    if (audio) audio.loop = newLoop;
    set({ isLooping: newLoop });
  },

  toggleShuffle: () => set((s) => ({ isShuffle: !s.isShuffle })),

  seek: (fraction) => {
    const audio = getAudioElement();
    if (audio && audio.duration) {
      const targetTime = Math.max(0, Math.min(fraction * audio.duration, audio.duration));
      audio.currentTime = targetTime;
      set({ currentTime: targetTime });
    }
  },

  updateTime: (curr, dur) => set({ currentTime: curr, duration: dur }),

  suggestAmbienceForNode: (nodeId) => {
    const suggestions = SCENE_AMBIENCE_MAP[nodeId] || ["MISTÉRIO", "MASMORRA", "BATALHAS"];
    set({ suggestedCategories: suggestions });
  }
}));
