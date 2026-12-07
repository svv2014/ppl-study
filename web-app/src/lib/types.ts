export type Topic = 'air-law' | 'navigation' | 'meteorology' | 'general-knowledge' | 'radio' | 'cpl-a' | 'helicopter' | 'night';
export type LessonStatus = 'planning' | 'draft' | 'complete';

export interface Question {
  id: string;
  prompt: string;
  choices: Record<string, string>;
  answer: string;
  explanation: string;
}

export interface Lesson {
  id: string;
  topic: Topic;
  order: number;
  slug: string;
  title: string;
  duration_min: number;
  /** Measured narration length in whole minutes (null when there is no audio). */
  audioMinutes: number | null;
  status: LessonStatus;
  audio: string | null;
  /** Why a lesson's narration is not offered (set when the audio is withheld). */
  audioNote?: string;
  visual: string;
  sources: string[];
  questions: Question[];
  body: string;
}

export interface QuizAttempt {
  lessonId: string;
  timestamp: string;
  score: number;
  total: number;
  percent: number;
  answers: Record<string, string>;
}

export interface Progress {
  completed: string[];
  lastExamScores: Record<string, number>;
  quizHistory: QuizAttempt[];
  lastUpdated: string;
}

export interface ProgressStore {
  getProgress(): Progress;
  markComplete(lessonId: string): void;
  markIncomplete(lessonId: string): void;
  recordQuizAttempt(attempt: QuizAttempt): void;
  setLastExamScore(lessonId: string, percent: number): void;
  reset(): void;
}
