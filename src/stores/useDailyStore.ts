import { create } from 'zustand';
import { api } from '../services/api';

interface DailyLog {
    id: string;
    date: string;
    content: string;
    mood?: string;
    duration?: number;
    trackId?: string;
}

interface DailyStore {
    logs: DailyLog[];
    addLog: (content: string, mood?: string, duration?: number, trackId?: string) => Promise<void>;
}

export const useDailyStore = create<DailyStore>((set) => ({
    logs: [],
    addLog: async (content, mood, duration, trackId) => {
        try {
            const newLog = await api.logs.create({ content, mood, duration, trackId });
            set((state) => ({ logs: [newLog, ...state.logs] }));
        } catch (error) {
            console.error('Failed to add log', error);
        }
    },
}));
