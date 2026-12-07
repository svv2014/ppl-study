/// <reference types="vite/client" />
import jsYaml from 'js-yaml';
import type { Question } from './types';

/**
 * The PPL-A practice bank in question-bank/<subject>/*.yaml (format: question-bank/README.md).
 * Each question was fact-checked against its cited source before it was added.
 */

export interface BankQuestion extends Question {
  /** Subject = lesson topic slug: air-law | navigation | meteorology | general-knowledge */
  subject: string;
  /** TP 12880 syllabus area */
  area: string;
  /** Citation shown with the explanation */
  source: string;
  /** Lesson id that teaches this, if any */
  lesson?: string;
}

const modules = import.meta.glob('../../../question-bank/*/*.yaml', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

let cache: BankQuestion[] | null = null;

export function getBankQuestions(): BankQuestion[] {
  if (cache) return cache;
  const out: BankQuestion[] = [];
  for (const raw of Object.values(modules)) {
    const doc = jsYaml.load(raw) as { subject?: string; questions?: Array<Record<string, unknown>> } | null;
    if (!doc?.subject || !Array.isArray(doc.questions)) continue;
    for (const q of doc.questions) {
      out.push({
        id: q.id as string,
        subject: doc.subject,
        area: q.area as string,
        source: q.source as string,
        lesson: (q.lesson as string | undefined) ?? undefined,
        prompt: q.prompt as string,
        choices: q.choices as Record<string, string>,
        answer: q.answer as string,
        explanation: `${q.explanation as string} Source: ${q.source as string}.`,
      });
    }
  }
  cache = out;
  return out;
}

export function getBankBySubject(subject: string): BankQuestion[] {
  return getBankQuestions().filter((q) => q.subject === subject);
}
