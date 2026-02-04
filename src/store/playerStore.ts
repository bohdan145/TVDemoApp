import { create } from 'zustand';

interface PlayerState {
  // State
  isPlaying: boolean;
  currentVideoId: string | null;
  currentVideoUrl: string | null;
  currentPosition: number; // in seconds
  duration: number; // in seconds
  isLoading: boolean;
  error: string | null;

  // Actions
  setPlaying: (playing: boolean) => void;
  setCurrentVideo: (videoId: string, videoUrl: string) => void;
  setPosition: (position: number) => void;
  setDuration: (duration: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  // Initial state
  isPlaying: false,
  currentVideoId: null,
  currentVideoUrl: null,
  currentPosition: 0,
  duration: 0,
  isLoading: false,
  error: null,

  // Actions
  setPlaying: (playing: boolean) => {
    set({ isPlaying: playing });
  },

  setCurrentVideo: (videoId: string, videoUrl: string) => {
    set({
      currentVideoId: videoId,
      currentVideoUrl: videoUrl,
      currentPosition: 0,
      duration: 0,
      error: null,
    });
  },

  setPosition: (position: number) => {
    set({ currentPosition: position });
  },

  setDuration: (duration: number) => {
    set({ duration });
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  setError: (error: string | null) => {
    set({ error, isPlaying: false });
  },

  reset: () => {
    set({
      isPlaying: false,
      currentVideoId: null,
      currentVideoUrl: null,
      currentPosition: 0,
      duration: 0,
      isLoading: false,
      error: null,
    });
  },
}));
