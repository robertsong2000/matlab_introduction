import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProgress, StudyGoal } from '../types';

interface ProgressContextType {
  progress: UserProgress | null;
  updateProgress: (updates: Partial<UserProgress>) => void;
  addCompletedCourse: (courseId: string) => void;
  addCompletedLesson: (lessonId: string) => void;
  addExerciseResult: (exerciseId: string, passed: boolean, timeSpent: number) => void;
  addGoal: (goal: StudyGoal) => void;
  updateGoal: (goalId: string, current: number) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('userProgress');
    if (saved) {
      setProgress(JSON.parse(saved));
    } else {
      const initialProgress: UserProgress = {
        userId: 'user-' + Date.now(),
        completedCourses: [],
        completedLessons: [],
        exerciseResults: [],
        totalTime: 0,
        lastStudyDate: new Date(),
        goals: []
      };
      setProgress(initialProgress);
      localStorage.setItem('userProgress', JSON.stringify(initialProgress));
    }
  }, []);

  const updateProgress = (updates: Partial<UserProgress>) => {
    if (!progress) return;
    const newProgress = { ...progress, ...updates };
    setProgress(newProgress);
    localStorage.setItem('userProgress', JSON.stringify(newProgress));
  };

  const addCompletedCourse = (courseId: string) => {
    if (!progress) return;
    if (!progress.completedCourses.includes(courseId)) {
      updateProgress({
        completedCourses: [...progress.completedCourses, courseId]
      });
    }
  };

  const addCompletedLesson = (lessonId: string) => {
    if (!progress) return;
    if (!progress.completedLessons.includes(lessonId)) {
      updateProgress({
        completedLessons: [...progress.completedLessons, lessonId]
      });
    }
  };

  const addExerciseResult = (exerciseId: string, passed: boolean, timeSpent: number) => {
    if (!progress) return;
    const existingResult = progress.exerciseResults.find(r => r.exerciseId === exerciseId);
    
    if (existingResult) {
      const updatedResults = progress.exerciseResults.map(r =>
        r.exerciseId === exerciseId
          ? { ...r, attempts: r.attempts + 1, passed, timeSpent: r.timeSpent + timeSpent, date: new Date() }
          : r
      );
      updateProgress({ exerciseResults: updatedResults });
    } else {
      const newResult = {
        exerciseId,
        attempts: 1,
        passed,
        timeSpent,
        date: new Date()
      };
      updateProgress({
        exerciseResults: [...progress.exerciseResults, newResult]
      });
    }
  };

  const addGoal = (goal: StudyGoal) => {
    if (!progress) return;
    updateProgress({ goals: [...progress.goals, goal] });
  };

  const updateGoal = (goalId: string, current: number) => {
    if (!progress) return;
    const updatedGoals = progress.goals.map(g =>
      g.id === goalId ? { ...g, current } : g
    );
    updateProgress({ goals: updatedGoals });
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        updateProgress,
        addCompletedCourse,
        addCompletedLesson,
        addExerciseResult,
        addGoal,
        updateGoal
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
