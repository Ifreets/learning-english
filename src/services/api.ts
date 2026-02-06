const API_URL = 'http://localhost:3001/api';

export const api = {
    tracks: {
        list: async () => {
            const res = await fetch(`${API_URL}/tracks`);
            return res.json();
        },
        create: async (data: { title: string; description?: string; icon?: string }) => {
            const res = await fetch(`${API_URL}/tracks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            return res.json();
        },
    },
    logs: {
        create: async (data: { content: string; mood?: string; duration?: number; trackId?: string }) => {
            const res = await fetch(`${API_URL}/logs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            return res.json();
        },
    },
    resources: {
        create: async (data: { type: string; content: string; note?: string; tags?: string; trackId?: string }) => {
            const res = await fetch(`${API_URL}/resources`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });
            return res.json();
        },
    },
};
