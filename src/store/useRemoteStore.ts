import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { RemoteProfile, HistoryEntry, AppSettings } from '../types';

const STORAGE_KEYS = {
  REMOTES: '@remotes',
  HISTORY: '@history',
  SETTINGS: '@settings',
};

interface RemoteStore {
  remotes: RemoteProfile[];
  history: HistoryEntry[];
  settings: AppSettings;
  activeRemoteId: string | null;
  isLoading: boolean;

  // Actions
  loadData: () => Promise<void>;
  addRemote: (remote: RemoteProfile) => Promise<void>;
  updateRemote: (id: string, updates: Partial<RemoteProfile>) => Promise<void>;
  deleteRemote: (id: string) => Promise<void>;
  setActiveRemote: (id: string | null) => void;
  toggleFavorite: (id: string) => Promise<void>;
  addHistoryEntry: (entry: HistoryEntry) => Promise<void>;
  clearHistory: () => Promise<void>;
  updateSettings: (settings: Partial<AppSettings>) => Promise<void>;
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  vibration: true,
  sound: true,
  language: 'fr',
  buttonSize: 'medium',
};

export const useRemoteStore = create<RemoteStore>((set, get) => ({
  remotes: [],
  history: [],
  settings: DEFAULT_SETTINGS,
  activeRemoteId: null,
  isLoading: true,

  loadData: async () => {
    try {
      const [remotesJson, historyJson, settingsJson] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.REMOTES),
        AsyncStorage.getItem(STORAGE_KEYS.HISTORY),
        AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
      ]);
      set({
        remotes: remotesJson ? JSON.parse(remotesJson) : [],
        history: historyJson ? JSON.parse(historyJson) : [],
        settings: settingsJson ? { ...DEFAULT_SETTINGS, ...JSON.parse(settingsJson) } : DEFAULT_SETTINGS,
        isLoading: false,
      });
    } catch {
      set({ isLoading: false });
    }
  },

  addRemote: async (remote) => {
    const remotes = [...get().remotes, remote];
    set({ remotes });
    await AsyncStorage.setItem(STORAGE_KEYS.REMOTES, JSON.stringify(remotes));
  },

  updateRemote: async (id, updates) => {
    const remotes = get().remotes.map(r =>
      r.id === id ? { ...r, ...updates, updatedAt: Date.now() } : r
    );
    set({ remotes });
    await AsyncStorage.setItem(STORAGE_KEYS.REMOTES, JSON.stringify(remotes));
  },

  deleteRemote: async (id) => {
    const remotes = get().remotes.filter(r => r.id !== id);
    set({ remotes });
    await AsyncStorage.setItem(STORAGE_KEYS.REMOTES, JSON.stringify(remotes));
  },

  setActiveRemote: (id) => set({ activeRemoteId: id }),

  toggleFavorite: async (id) => {
    const remotes = get().remotes.map(r =>
      r.id === id ? { ...r, isFavorite: !r.isFavorite } : r
    );
    set({ remotes });
    await AsyncStorage.setItem(STORAGE_KEYS.REMOTES, JSON.stringify(remotes));
  },

  addHistoryEntry: async (entry) => {
    const history = [entry, ...get().history].slice(0, 100);
    set({ history });
    await AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  },

  clearHistory: async () => {
    set({ history: [] });
    await AsyncStorage.removeItem(STORAGE_KEYS.HISTORY);
  },

  updateSettings: async (newSettings) => {
    const settings = { ...get().settings, ...newSettings };
    set({ settings });
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },
}));
