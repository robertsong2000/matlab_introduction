import { useProgress } from '../context/ProgressContext';
import { courses } from '../data';

export const useProgressStats = () => {
  const { progress } = useProgress();

  if (!progress) {
    return {
      totalCourses: courses.length,
      completedCourses: 0,
      totalLessons: courses.reduce((sum, c) => sum + c.lessons.length, 0),
      completedLessons: 0,
      totalTime: 0,
      averageScore: 0,
      totalExercises: 0,
      passedExercises: 0,
      completionRate: 0
    };
  }

  const totalCourses = courses.length;
  const completedCourses = progress.completedCourses.length;
  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = progress.completedLessons.length;
  const totalTime = progress.totalTime;
  
  const passedExercises = progress.exerciseResults.filter(r => r.passed).length;
  const totalExercises = progress.exerciseResults.length;
  const averageScore = totalExercises > 0 
    ? Math.round((passedExercises / totalExercises) * 100) 
    : 0;

  const completionRate = totalCourses > 0 
    ? Math.round((completedCourses / totalCourses) * 100) 
    : 0;

  return {
    totalCourses,
    completedCourses,
    totalLessons,
    completedLessons,
    totalTime,
    averageScore,
    totalExercises,
    passedExercises,
    completionRate
  };
};
