import { create } from 'zustand';
import { api } from '../services/api';

interface Resource {
    id: string;
    type: string;
    content: string;
    note?: string;
    tags?: string;
}

interface ResourceStore {
    resources: Resource[];
    addResource: (type: string, content: string, note?: string, tags?: string) => Promise<void>;
}

export const useResourceStore = create<ResourceStore>((set) => ({
    resources: [],
    addResource: async (type, content, note, tags) => {
        try {
            const newResource = await api.resources.create({ type, content, note, tags });
            set((state) => ({ resources: [newResource, ...state.resources] }));
        } catch (error) {
            console.error('Failed to add resource', error);
        }
    },
}));
