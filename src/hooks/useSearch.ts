import { useState, useMemo } from 'react';
import { Course, Concept, CaseStudy, Exercise } from '../types';

export const useSearch = (
  courses: Course[],
  concepts: Concept[],
  cases: CaseStudy[],
  exercises: Exercise[]
) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'courses' | 'concepts' | 'cases' | 'exercises'>('all');
  const [difficulty, setDifficulty] = useState<'all' | 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'master'>('all');

  const results = useMemo(() => {
    const lowerQuery = query.toLowerCase();
    
    const filteredCourses = courses.filter(course => {
      const matchesQuery = 
        course.title.toLowerCase().includes(lowerQuery) ||
        course.description.toLowerCase().includes(lowerQuery) ||
        course.keyPoints.some(point => point.toLowerCase().includes(lowerQuery));
      const matchesDifficulty = difficulty === 'all' || course.level === difficulty;
      return matchesQuery && matchesDifficulty;
    });

    const filteredConcepts = concepts.filter(concept => {
      const matchesQuery = 
        concept.title.toLowerCase().includes(lowerQuery) ||
        concept.description.toLowerCase().includes(lowerQuery);
      const matchesDifficulty = difficulty === 'all' || 
        (difficulty === 'beginner' && concept.difficulty === 'basic') ||
        (difficulty === 'intermediate' && concept.difficulty === 'intermediate') ||
        (difficulty === 'advanced' && concept.difficulty === 'advanced');
      return matchesQuery && matchesDifficulty;
    });

    const filteredCases = cases.filter(caseStudy => {
      const matchesQuery = 
        caseStudy.title.toLowerCase().includes(lowerQuery) ||
        caseStudy.description.toLowerCase().includes(lowerQuery) ||
        caseStudy.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
      const matchesDifficulty = difficulty === 'all' || caseStudy.difficulty === difficulty;
      return matchesQuery && matchesDifficulty;
    });

    const filteredExercises = exercises.filter(exercise => {
      const matchesQuery = 
        exercise.question.toLowerCase().includes(lowerQuery);
      const exerciseDifficultyMap: Record<string, string> = {
        'easy': 'beginner',
        'medium': 'intermediate',
        'hard': 'advanced'
      };
      const mappedDifficulty = exerciseDifficultyMap[exercise.difficulty];
      const matchesDifficulty = difficulty === 'all' || mappedDifficulty === difficulty;
      return matchesQuery && matchesDifficulty;
    });

    switch (filterType) {
      case 'courses':
        return { courses: filteredCourses, concepts: [], cases: [], exercises: [] };
      case 'concepts':
        return { courses: [], concepts: filteredConcepts, cases: [], exercises: [] };
      case 'cases':
        return { courses: [], concepts: [], cases: filteredCases, exercises: [] };
      case 'exercises':
        return { courses: [], concepts: [], cases: [], exercises: filteredExercises };
      default:
        return {
          courses: filteredCourses,
          concepts: filteredConcepts,
          cases: filteredCases,
          exercises: filteredExercises
        };
    }
  }, [query, filterType, difficulty, courses, concepts, cases, exercises]);

  return {
    query,
    setQuery,
    filterType,
    setFilterType,
    difficulty,
    setDifficulty,
    results
  };
};
