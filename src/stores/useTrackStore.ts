import { create } from 'zustand';
import { api } from '../services/api';

interface Track {
    id: string;
    title: string;
    description?: string;
    icon?: string;
}

interface TrackStore {
    tracks: Track[];
    isLoading: boolean;
    fetchTracks: () => Promise<void>;
    createTrack: (title: string, description?: string) => Promise<void>;
}

export const useTrackStore = create<TrackStore>((set, get) => ({
    tracks: [],
    isLoading: false,
    fetchTracks: async () => {
        set({ isLoading: true });
        try {
            const tracks = await api.tracks.list();
            set({ tracks });
        } catch (error) {
            console.error('Failed to fetch tracks', error);
        } finally {
            set({ isLoading: false });
        }
    },
    createTrack: async (title, description) => {
        try {
            const newTrack = await api.tracks.create({ title, description });
            set((state) => ({ tracks: [newTrack, ...state.tracks] }));
        } catch (error) {
            console.error('Failed to create track', error);
        }
    },
}));
