import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ListEntry, Platform } from "@/types";

interface InfluencerState {
  // Search state
  platform: Platform;
  searchQuery: string;

  // Selected influencer list (persisted)
  selectedList: ListEntry[];

  // Actions
  setPlatform: (platform: Platform) => void;
  setSearchQuery: (query: string) => void;
  addToList: (entry: ListEntry) => void;
  removeFromList: (userId: string) => void;
  clearList: () => void;
  isInList: (userId: string) => boolean;
}

export const useInfluencerStore = create<InfluencerState>()(
  persist(
    (set, get) => ({
      platform: "instagram",
      searchQuery: "",
      selectedList: [],

      setPlatform: (platform) =>
        set({ platform, searchQuery: "" }), // reset search on platform change

      setSearchQuery: (searchQuery) => set({ searchQuery }),

      addToList: (entry) => {
        const { selectedList } = get();
        // Prevent duplicates by user_id
        const alreadyExists = selectedList.some(
          (e) => e.user_id === entry.user_id
        );
        if (alreadyExists) return;
        set({ selectedList: [...selectedList, { ...entry, addedAt: Date.now() }] });
      },

      removeFromList: (userId) =>
        set((state) => ({
          selectedList: state.selectedList.filter((e) => e.user_id !== userId),
        })),

      clearList: () => set({ selectedList: [] }),

      isInList: (userId) =>
        get().selectedList.some((e) => e.user_id === userId),
    }),
    {
      name: "wobb-influencer-list", // localStorage key
      // Only persist the selected list, not transient search state
      partialize: (state) => ({ selectedList: state.selectedList }),
    }
  )
);
