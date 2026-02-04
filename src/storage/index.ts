import { createMMKV } from 'react-native-mmkv';
import { StateStorage } from 'zustand/middleware';

// Create MMKV instance
export const storage = createMMKV({
  id: 'app-storage',
  // encryptionKey: STORAGE_ENCRYPTION_KEY,
  mode: 'multi-process',
});

// Storage keys
export const STORAGE_KEYS = {
  CONTINUE_WATCHING: 'continue_watching',
  VIDEO_PROGRESS: 'video_progress',
  USER_PREFERENCES: 'user_preferences',
} as const;

export const clientStorage: StateStorage = {
  setItem: (name, value) => {
    return storage.set(name, value);
  },
  getItem: name => {
    const value = storage.getString(name);
    return value ?? null;
  },
  removeItem: name => {
    return storage.remove(name);
  },
};
