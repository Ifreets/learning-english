import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { VocabularyWord } from '../types';

interface VocabularyState {
    words: VocabularyWord[];
    addWord: (word: VocabularyWord) => void;
    removeWord: (id: string) => void;
    updateMastery: (id: string, newLevel: number) => void;
}

export const useVocabularyStore = create<VocabularyState>()(
    persist(
        (set) => ({
            words: [],
            addWord: (word) =>
                set((state) => ({ words: [word, ...state.words] })),
            removeWord: (id) =>
                set((state) => ({ words: state.words.filter((w) => w.id !== id) })),
            updateMastery: (id, newLevel) =>
                set((state) => ({
                    words: state.words.map((w) =>
                        w.id === id ? { ...w, masteryLevel: newLevel, lastReviewDate: Date.now() } : w
                    ),
                })),
        }),
        {
            name: 'vocab-storage',
        }
    )
);
