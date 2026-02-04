import { create } from 'zustand';
import { ContinueWatchingItem, UserPreferences } from '../types';
import { clientStorage } from '../storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { logger } from './middleware';

interface UserState {
  // State
  continueWatching: ContinueWatchingItem[];
  preferences: UserPreferences;

  // Actions
  addToContinueWatching: (item: ContinueWatchingItem) => void;
  updateContinueWatchingProgress: (
    videoId: string,
    position: number,
    duration: number,
  ) => void;
  removeFromContinueWatching: (videoId: string) => void;
  clearContinueWatching: () => void;
  setPreferences: (preferences: Partial<UserPreferences>) => void;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  autoplayEnabled: true,
};

export const useUserStore = create<UserState>()(
  persist(
    logger((set, get) => ({
      // Initial state
      continueWatching: [],
      preferences: DEFAULT_PREFERENCES,

      // Actions
      addToContinueWatching: (item: ContinueWatchingItem) => {
        const { continueWatching } = get();
        const existingIndex = continueWatching.findIndex(
          i => i.videoId === item.videoId,
        );

        let updated: ContinueWatchingItem[];
        if (existingIndex >= 0) {
          const existing = continueWatching[existingIndex];

          // Skip update if nothing meaningful changed (position < 5s diff AND no metadata changes)
          const positionChanged =
            Math.abs(existing.position - item.position) > 5;
          const metadataChanged =
            existing.title !== item.title ||
            existing.thumbnailUrl !== item.thumbnailUrl ||
            existing.videoUrl !== item.videoUrl;

          if (!positionChanged && !metadataChanged) {
            return; // Skip redundant update
          }

          // Update existing item with new data
          updated = [...continueWatching];
          updated[existingIndex] = item;
        } else {
          // Add new item at front
          updated = [item, ...continueWatching];
        }

        set({ continueWatching: updated });
      },

      updateContinueWatchingProgress: (
        videoId: string,
        position: number,
        duration: number,
      ) => {
        const { continueWatching } = get();
        const item = continueWatching.find(i => i.videoId === videoId);

        if (item) {
          const progress = Math.min(position / duration, 1);
          const updatedItem = {
            ...item,
            position,
            duration,
            progress,
            lastWatched: Date.now(),
          };

          const updated = continueWatching.map(i =>
            i.videoId === videoId ? updatedItem : i,
          );

          set({ continueWatching: updated });
        }
      },

      removeFromContinueWatching: (videoId: string) => {
        const { continueWatching } = get();
        const updated = continueWatching.filter(i => i.videoId !== videoId);
        set({ continueWatching: updated });
      },

      clearContinueWatching: () => {
        set({ continueWatching: [] });
      },

      setPreferences: (preferences: Partial<UserPreferences>) => {
        const { preferences: current } = get();
        const updated = { ...current, ...preferences };
        set({ preferences: updated });
      },
    })),
    {
      name: 'zustand-storage-user',
      storage: createJSONStorage(() => clientStorage),
    },
  ),
);
