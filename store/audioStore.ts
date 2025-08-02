import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Station } from '@/types/Station';

interface AudioStore {
  currentStation: Station | null;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  favorites: string[];
  playStation: (station: Station) => void;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  setIsMuted: (muted: boolean) => void;
  toggleFavorite: (stationId: string) => void;
}

export const useAudioStore = create<AudioStore>()(
  persist(
    (set, get) => ({
      currentStation: null,
      isPlaying: false,
      volume: 0.7,
      isMuted: false,
      favorites: [],
      
      playStation: (station: Station) => {
        set({ currentStation: station, isPlaying: true });
      },
      
      setIsPlaying: (playing: boolean) => {
        set({ isPlaying: playing });
      },
      
      setVolume: (volume: number) => {
        set({ volume });
      },
      
      setIsMuted: (muted: boolean) => {
        set({ isMuted: muted });
      },
      
      toggleFavorite: (stationId: string) => {
        const { favorites } = get();
        const newFavorites = favorites.includes(stationId)
          ? favorites.filter(id => id !== stationId)
          : [...favorites, stationId];
        set({ favorites: newFavorites });
      },
    }),
    {
      name: 'audio-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        volume: state.volume,
        isMuted: state.isMuted,
        favorites: state.favorites,
      }),
    }
  )
);