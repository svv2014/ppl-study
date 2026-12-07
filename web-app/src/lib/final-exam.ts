import type { Question } from './types';
import { scoreQuiz } from './quiz';
import { getAllLessons } from './lesson-loader';
import { TOPIC_LABELS } from './curriculum';
import { getTrack } from './exam-tracks';
import { getBankQuestions, getAllLessonsById } from './exam-sources';

export type { QuizResult } from './quiz';

export interface ExamQuestion extends Question {
  lessonId: string;
  lessonSlug: string;
  lessonTopic: string;
}

export interface ExamPerQuestion {
  questionId: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string;
  lessonId: string;
  lessonSlug: string;
  lessonTopic: string;
}

export interface TopicBreakdown {
  topic: string;
  label: string;
  correct: number;
  total: number;
  percent: number;
}

export interface ExamResult {
  correct: number;
  total: number;
  percent: number;
  /** 60% overall AND 60% in every subject — a full pass on the real PPAER. */
  passed: boolean;
  /** 60% overall but one or more subjects under 60%: TC grants a partial pass and the
   * candidate rewrites only those subjects as supplementary exams. */
  partialPass: boolean;
  /** Subjects under 60% (labels). */
  failedSubjects: string[];
  hitTarget: boolean;
  perQuestion: ExamPerQuestion[];
  perTopic: TopicBreakdown[];
}

/**
 * Share of the mock exam drawn from each subject. TP 12880 (6th ed., May 2025) does not state
 * how the 100 PPAER questions split, but it does publish the supplementary exam for each
 * subject: Air Law 20, Navigation 20, Meteorology 30, General Knowledge 30 questions, which add
 * up to the 100 of the main exam. The mock exam uses that split. The pass rule is 60% overall
 * AND 60% in each subject (see SUBJECT_PASS_PERCENT).
 */
export const TOPIC_WEIGHTS: Record<string, number> = {
  'air-law': 20,
  'navigation': 20,
  'meteorology': 30,
  'general-knowledge': 30,
};

export const PASS_PERCENT = 60;
export const SUBJECT_PASS_PERCENT = 60;

export const POOL_CONFIGS = {
  // PPAER: 100 questions, 3 hours, 60% (TP 12880, 6th ed., May 2025)
  full: { count: 100, minutes: 180 },
  quick: { count: 50, minutes: 90 },
} as const;

function seededRng(seed: number): () => number {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Builds a shuffled pool of questions for Practice Oral mode.
 * Draws from lessons filtered by the given trackId's lessonFilter (e.g. 'night').
 * Does NOT apply TOPIC_WEIGHTS — all matching questions are treated equally.
 */
export function buildPracticeOralPool(trackId: string, count: number, seed?: number): ExamQuestion[] {
  const track = getTrack(trackId);
  const rng = seededRng(seed !== undefined ? seed : (Date.now() >>> 0));
  const allLessons = getAllLessons().filter((l) => (track ? track.lessonFilter(l) : true) && l.questions.length > 0);

  const pool: ExamQuestion[] = [];
  for (const lesson of allLessons) {
    for (const q of lesson.questions) {
      pool.push({
        ...q,
        // Lesson question ids repeat (q1..q5 in every lesson); answers are keyed by id.
        id: `${lesson.id}-${q.id}`,
        lessonId: lesson.id,
        lessonSlug: lesson.slug,
        lessonTopic: lesson.topic,
      });
    }
  }

  const shuffled = shuffle(pool, rng);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function buildExamPool(totalCount: number, seed?: number): ExamQuestion[] {
  const rng = seededRng(seed !== undefined ? seed : (Date.now() >>> 0));
  const lessons = getAllLessons().filter((l) => l.questions.length > 0);

  const byTopic: Record<string, ExamQuestion[]> = {};
  for (const lesson of lessons) {
    if (!byTopic[lesson.topic]) byTopic[lesson.topic] = [];
    for (const q of lesson.questions) {
      byTopic[lesson.topic].push({
        ...q,
        // Lesson question ids repeat (q1..q5 in every lesson); answers are keyed by id.
        id: `${lesson.id}-${q.id}`,
        lessonId: lesson.id,
        lessonSlug: lesson.slug,
        lessonTopic: lesson.topic,
      });
    }
  }

  // The practice bank (question-bank/<subject>/*.yaml). A bank question links to the lesson
  // that teaches it when it names one, so "Review lesson" still works.
  const lessonsById = getAllLessonsById();
  for (const q of getBankQuestions()) {
    if (!byTopic[q.subject]) byTopic[q.subject] = [];
    const lesson = q.lesson ? lessonsById.get(q.lesson) : undefined;
    byTopic[q.subject].push({
      id: q.id,
      prompt: q.prompt,
      choices: q.choices,
      answer: q.answer,
      explanation: q.explanation,
      lessonId: lesson?.id ?? '',
      lessonSlug: lesson?.slug ?? '',
      lessonTopic: q.subject,
    });
  }

  const topics = Object.keys(TOPIC_WEIGHTS);
  const totalWeight = topics.reduce((sum, t) => sum + (TOPIC_WEIGHTS[t] ?? 0), 0);

  const result: ExamQuestion[] = [];
  let remaining = totalCount;

  topics.forEach((topic, i) => {
    const available = shuffle(byTopic[topic] ?? [], rng);
    const isLast = i === topics.length - 1;
    const requested = isLast
      ? remaining
      : Math.round(((TOPIC_WEIGHTS[topic] ?? 0) / totalWeight) * totalCount);
    const take = Math.min(requested, available.length);

    for (let j = 0; j < take; j++) {
      result.push(available[j]);
    }

    if (!isLast) remaining -= take;
  });

  return shuffle(result, rng);
}

export function scoreExam(answers: Record<string, string>, questions: ExamQuestion[]): ExamResult {
  const base = scoreQuiz(answers, questions as Question[]);

  const topicMap: Record<string, { correct: number; total: number }> = {};
  questions.forEach((q, i) => {
    const pq = base.perQuestion[i];
    if (!pq) return;
    if (!topicMap[q.lessonTopic]) topicMap[q.lessonTopic] = { correct: 0, total: 0 };
    topicMap[q.lessonTopic].total++;
    if (pq.isCorrect) topicMap[q.lessonTopic].correct++;
  });

  const perTopic: TopicBreakdown[] = Object.entries(topicMap).map(([topic, { correct, total }]) => ({
    topic,
    label: TOPIC_LABELS[topic] ?? topic,
    correct,
    total,
    percent: total > 0 ? Math.round((correct / total) * 100) : 0,
  }));

  // Compare raw counts so 59.5% never rounds up into a pass.
  const overallPass = base.correct * 100 >= PASS_PERCENT * base.total;
  const failedSubjects = perTopic
    .filter((t) => t.total > 0 && t.correct * 100 < SUBJECT_PASS_PERCENT * t.total)
    .map((t) => t.label);

  const perQuestion: ExamPerQuestion[] = base.perQuestion.map((pq, i) => ({
    ...pq,
    lessonId: questions[i]?.lessonId ?? '',
    lessonSlug: questions[i]?.lessonSlug ?? '',
    lessonTopic: questions[i]?.lessonTopic ?? '',
  }));

  return {
    correct: base.correct,
    total: base.total,
    percent: base.percent,
    passed: overallPass && failedSubjects.length === 0,
    partialPass: overallPass && failedSubjects.length > 0,
    failedSubjects,
    hitTarget: base.percent >= 80,
    perQuestion,
    perTopic,
  };
}

export function formatTime(totalSeconds: number): string {
  if (totalSeconds <= 0) return '0:00';
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m}:${s.toString().padStart(2, '0')}`;
}
