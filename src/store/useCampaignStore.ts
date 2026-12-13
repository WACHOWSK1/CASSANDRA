import { create } from 'zustand';
import { CampaignId } from '@/types/estevam';

interface CampaignStoreState {
  activeCampaign: CampaignId | null;
  selectCampaign: (id: CampaignId) => void;
  returnToMenu: () => void;
}

export const useCampaignStore = create<CampaignStoreState>((set) => ({
  activeCampaign: null,
  selectCampaign: (id) => set({ activeCampaign: id }),
  returnToMenu: () => set({ activeCampaign: null }),
}));
