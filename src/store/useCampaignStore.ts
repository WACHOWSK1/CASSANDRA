import { create } from 'zustand';
import { CampaignId } from '@/types/estevam';
import { useAudioStore } from './useAudioStore';

interface CampaignStoreState {
  activeCampaign: CampaignId | null;
  selectCampaign: (id: CampaignId) => void;
  returnToMenu: () => void;
}

export const useCampaignStore = create<CampaignStoreState>((set) => ({
  activeCampaign: null,
  selectCampaign: (id) => {
    if (id === 'forja') {
      useAudioStore.getState().pause();
    }
    set({ activeCampaign: id });
  },
  returnToMenu: () => {
    useAudioStore.getState().pause();
    set({ activeCampaign: null });
  },
}));
