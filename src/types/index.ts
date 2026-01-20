export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'master';
  category: string;
  duration: number;
  objectives: string[];
  keyPoints: string[];
  difficulties: string[];
  prerequisites?: string[];
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  duration: number;
  codeExamples?: CodeExample[];
  exercises?: Exercise[];
}

export interface CodeExample {
  id: string;
  title: string;
  code: string;
  explanation: string;
  output?: string;
}

export interface Concept {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
  content: string;
  diagrams?: string[];
  examples: CodeExample[];
  relatedConcepts: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  domain: 'scientific' | 'data-analysis' | 'signal-processing' | 'image-processing' | 'control-system' | 'machine-learning';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  background: string;
  solution: string;
  code: string;
  results: string;
  tags: string[];
}

export interface Exercise {
  id: string;
  type: 'multiple-choice' | 'fill-blank' | 'programming';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  testCases?: TestCase[];
}

export interface TestCase {
  input: any;
  expectedOutput: any;
  description: string;
}

export interface UserProgress {
  userId: string;
  completedCourses: string[];
  completedLessons: string[];
  exerciseResults: ExerciseResult[];
  totalTime: number;
  lastStudyDate: Date;
  goals: StudyGoal[];
}

export interface ExerciseResult {
  exerciseId: string;
  attempts: number;
  passed: boolean;
  timeSpent: number;
  date: Date;
}

export interface StudyGoal {
  id: string;
  type: 'course' | 'time' | 'exercises';
  target: number;
  current: number;
  deadline: Date;
}
