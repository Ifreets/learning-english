export interface User {
  name: string;
  avatar?: string;
  level: number;
  xp: number;
  streak: number;
  lastStudyDate?: string; // ISO date string
  goals: {
    dailyTime: number; // minutes
    weeklyValidDays: number;
  };
}

export type TaskType = 'listening' | 'speaking' | 'vocabulary' | 'grammar' | 'reading' | 'other';

export interface DayTask {
  id: string;
  title: string;
  type: TaskType;
  isCompleted: boolean;
  duration?: number; // estimated minutes
  completedAt?: number;
}

export interface RoadmapDay {
  dayNumber: number; // 1-7 (per week) or 1-56 (total)
  title?: string;
  tasks: DayTask[];
  isCompleted: boolean;
  date?: string; // locked to a specific date if started
  status: 'locked' | 'active' | 'completed' | 'skipped';
}

export interface RoadmapWeek {
  weekNumber: number;
  theme: string;
  description: string;
  goals: string[];
  isUnlocked: boolean;
  days: RoadmapDay[];
}

export interface VocabularyWord {
  id: string;
  term: string;
  definition: string;
  exampleSentence?: string;
  tags: string[]; // e.g., 'daily', 'tech', 'work'
  masteryLevel: number; // 0-5
  lastReviewDate?: number;
}

export interface DailySession {
  date: string; // ISO date YYYY-MM-DD
  listeningMinutes: number;
  speakingMinutes: number;
  wordsLearned: number;
  completedTasks: string[]; // Task IDs
}
