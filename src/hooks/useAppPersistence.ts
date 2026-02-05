import { useState, useEffect } from 'react';
import { Word, Task, StudySession } from '../types';

export const useAppPersistence = () => {
  // Words persistence
  const [words, setWords] = useState<Word[]>(() => {
    const saved = localStorage.getItem('eng-words');
    return saved ? JSON.parse(saved) : [];
  });

  // Tasks persistence
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('eng-tasks');
    return saved ? JSON.parse(saved) : [
      { id: '1', title: 'Học 5 từ vựng mới', isCompleted: false, category: 'Vocabulary', priority: 'High' },
      { id: '2', title: 'Xem 1 video Youtube tiếng Anh', isCompleted: false, category: 'Listening', priority: 'Medium' },
    ];
  });

  // Sessions persistence
  const [sessions, setSessions] = useState<StudySession[]>(() => {
    const saved = localStorage.getItem('eng-sessions');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('eng-words', JSON.stringify(words));
  }, [words]);

  useEffect(() => {
    localStorage.setItem('eng-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('eng-sessions', JSON.stringify(sessions));
  }, [sessions]);

  return {
    words,
    setWords,
    tasks,
    setTasks,
    sessions,
    setSessions
  };
};
