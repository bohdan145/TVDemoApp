import { create } from 'zustand';
import { HomeContent, Section, Item } from '../types';
import { clientStorage } from '../storage';
import { createJSONStorage, persist } from 'zustand/middleware';
import { logger } from './middleware';

interface ContentState {
  activeItemId?: string;
  // State
  sections: Section[];
  isLoading: boolean;
  error: string | null;
  allVideos: Record<string, Item>;

  // Actions
  setContent: (content: HomeContent) => void;
  setLoading: (loading: boolean) => void;
  setActiveItemId: (id: string | undefined) => void;
  setError: (error: string | null) => void;
  clearContent: () => void;
}

export const useContentStore = create<ContentState>()(
  persist(
    logger(set => ({
      // Initial state
      activeItem: undefined,
      sections: [],
      allVideos: {},
      isLoading: false,
      error: null,

      // Actions
      setContent: (content: HomeContent) => {
        // Extract all videos from sections into a Record<string, Item>
        const allVideos: Record<string, Item> = {};
        for (const section of content.sections) {
          for (const item of section.items) {
            allVideos[item.id] = item;
          }
        }

        set({
          sections: content.sections,
          allVideos,
          error: null,
        });
      },
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
      setError: (error: string | null) => {
        set({ error, isLoading: false });
      },
      setActiveItemId: (activeItemId: string | undefined) => {
        set({ activeItemId });
      },
      setAllVideos: (allVideos: Record<string, Item>) => {
        set({ allVideos });
      },

      clearContent: () => {
        set({
          sections: [],
          error: null,
        });
      },
    })),
    {
      name: 'zustand-storage-content',
      storage: createJSONStorage(() => clientStorage),
    },
  ),
);
