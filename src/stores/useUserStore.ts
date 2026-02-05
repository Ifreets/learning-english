import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';

interface UserState {
    user: User;
    updateUser: (updates: Partial<User>) => void;
    addXP: (amount: number) => void;
    incrementStreak: () => void;
    resetStreak: () => void;
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            user: {
                name: 'Learner',
                level: 1,
                xp: 0,
                streak: 0,
                goals: {
                    dailyTime: 45,
                    weeklyValidDays: 5,
                },
            },
            updateUser: (updates) =>
                set((state) => ({ user: { ...state.user, ...updates } })),
            addXP: (amount) =>
                set((state) => {
                    const newXP = state.user.xp + amount;
                    const newLevel = Math.floor(newXP / 1000) + 1; // Simple level formula
                    return { user: { ...state.user, xp: newXP, level: newLevel } };
                }),
            incrementStreak: () =>
                set((state) => ({ user: { ...state.user, streak: state.user.streak + 1 } })),
            resetStreak: () =>
                set((state) => ({ user: { ...state.user, streak: 0 } })),
        }),
        {
            name: 'user-storage',
        }
    )
);
