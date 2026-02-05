import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DailySession } from '../types';

interface DailyState {
    todaySession: DailySession;
    history: DailySession[];

    startNewDay: () => void;
    updateListeningTime: (minutes: number) => void;
    updateSpeakingTime: (minutes: number) => void;
    addWordLearned: () => void;
    completeDailyTask: (taskId: string) => void;
}

const getTodayString = () => new Date().toISOString().split('T')[0];

const INITIAL_SESSION: DailySession = {
    date: getTodayString(),
    listeningMinutes: 0,
    speakingMinutes: 0,
    wordsLearned: 0,
    completedTasks: [],
};

export const useDailyStore = create<DailyState>()(
    persist(
        (set, get) => ({
            todaySession: INITIAL_SESSION,
            history: [],

            startNewDay: () => {
                const today = getTodayString();
                const currentSession = get().todaySession;

                if (currentSession.date !== today) {
                    // Archive yesterday
                    set((state) => ({
                        history: [...state.history, currentSession],
                        todaySession: { ...INITIAL_SESSION, date: today },
                    }));
                }
            },

            updateListeningTime: (minutes) =>
                set((state) => ({
                    todaySession: {
                        ...state.todaySession,
                        listeningMinutes: state.todaySession.listeningMinutes + minutes,
                    },
                })),

            updateSpeakingTime: (minutes) =>
                set((state) => ({
                    todaySession: {
                        ...state.todaySession,
                        speakingMinutes: state.todaySession.speakingMinutes + minutes,
                    },
                })),

            addWordLearned: () =>
                set((state) => ({
                    todaySession: {
                        ...state.todaySession,
                        wordsLearned: state.todaySession.wordsLearned + 1,
                    },
                })),

            completeDailyTask: (taskId) =>
                set((state) => ({
                    todaySession: {
                        ...state.todaySession,
                        completedTasks: [...state.todaySession.completedTasks, taskId],
                    },
                })),
        }),
        {
            name: 'daily-storage',
        }
    )
);
