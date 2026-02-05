import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { RoadmapWeek, RoadmapDay, DayTask } from '../types';

interface RoadmapState {
    weeks: RoadmapWeek[];
    currentWeekIndex: number;
    currentDayIndex: number; // 0-6 relative to week

    initializeRoadmap: () => void; // Generate 8-week plan
    completeTask: (weekIdx: number, dayIdx: number, taskId: string) => void;
    unlockNextWeek: () => void;
}

const MOCK_WEEKS: RoadmapWeek[] = Array.from({ length: 8 }).map((_, i) => ({
    weekNumber: i + 1,
    theme: i < 2 ? 'Habit Building' : i < 4 ? 'Listening Focus' : i < 6 ? 'Speaking Focus' : 'Real-world Application',
    description: `Week ${i + 1} focus and goals description...`,
    goals: ['Complete 5 days', 'Learn 20 words'],
    isUnlocked: i === 0,
    days: Array.from({ length: 7 }).map((__, d) => ({
        dayNumber: d + 1,
        title: `Day ${d + 1}`,
        status: d === 0 && i === 0 ? 'active' : 'locked',
        isCompleted: false,
        tasks: [
            { id: `w${i}d${d}-1`, title: 'Active Listening', type: 'listening', isCompleted: false, duration: 30 },
            { id: `w${i}d${d}-2`, title: 'Shadowing Practice', type: 'speaking', isCompleted: false, duration: 10 },
            { id: `w${i}d${d}-3`, title: 'Vocabulary Review', type: 'vocabulary', isCompleted: false, duration: 10 },
        ],
    })),
}));

export const useRoadmapStore = create<RoadmapState>()(
    persist(
        (set, get) => ({
            weeks: MOCK_WEEKS,
            currentWeekIndex: 0,
            currentDayIndex: 0,

            initializeRoadmap: () => {
                // In a real app, might fetch or generate dynamically
                if (get().weeks.length === 0) {
                    set({ weeks: MOCK_WEEKS });
                }
            },

            completeTask: (weekIdx, dayIdx, taskId) =>
                set((state) => {
                    const newWeeks = [...state.weeks];
                    const day = newWeeks[weekIdx].days[dayIdx];
                    const task = day.tasks.find((t) => t.id === taskId);
                    if (task) {
                        task.isCompleted = true;
                    }

                    // Check if day is complete
                    if (day.tasks.every(t => t.isCompleted)) {
                        day.isCompleted = true;
                        day.status = 'completed';
                        // Unlock next day logic could go here
                    }

                    return { weeks: newWeeks };
                }),

            unlockNextWeek: () =>
                set((state) => {
                    const nextIndex = state.currentWeekIndex + 1;
                    if (nextIndex < state.weeks.length) {
                        const newWeeks = [...state.weeks];
                        newWeeks[nextIndex].isUnlocked = true;
                        return {
                            weeks: newWeeks,
                            currentWeekIndex: nextIndex,
                            currentDayIndex: 0,
                        };
                    }
                    return state;
                }),
        }),
        {
            name: 'roadmap-storage',
        }
    )
);
