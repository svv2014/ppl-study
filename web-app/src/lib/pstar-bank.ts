import type { Question } from './types';
import bank from '../data/tp11919.json';

/**
 * The official PSTAR question guide, TP 11919E 7th edition (December 2022), published free by
 * Transport Canada. The real PSTAR is "50 questions selected from this guide" with a 90% pass
 * mark (TP 11919, p. 1), so practising on this bank is practising on the real pool.
 *
 * Parsed from Transport Canada's PDF and answer key by ppl-app/tools/import_tp11919.py; the copy
 * here is web-app/src/data/tp11919.json. `answer` in the JSON is 1-based (1..4), as in the key.
 * Question 7.07 is withdrawn by Transport Canada and is not in the file.
 */

export const PSTAR_EDITION: string = bank.edition;
export const PSTAR_QUESTION_COUNT = 50;
export const PSTAR_PASS_PERCENT = 90;

export interface PstarQuestion extends Question {
  /** Question number in the printed guide, e.g. "1.01" */
  number: string;
  /** Guide section, e.g. "Collision Avoidance" */
  section: string;
  /** Transport Canada's reference for the question (TC AIM / CARs) */
  reference: string;
}

interface RawQuestion {
  id: string;
  section: string;
  prompt: string;
  choices: string[];
  answer: number;
  reference: string;
}

const LETTERS = ['A', 'B', 'C', 'D'];

function toQuestion(q: RawQuestion): PstarQuestion {
  const choices: Record<string, string> = {};
  q.choices.forEach((c, i) => {
    choices[LETTERS[i]] = c;
  });
  return {
    id: `TP11919-${q.id}`,
    number: q.id,
    section: q.section,
    reference: q.reference,
    prompt: q.prompt,
    choices,
    answer: LETTERS[q.answer - 1],
    explanation: `Answer from the Transport Canada answer key, question ${q.id}. Reference: ${q.reference}.`,
  };
}

let cache: PstarQuestion[] | null = null;

export function getPstarBank(): PstarQuestion[] {
  if (!cache) cache = (bank.questions as RawQuestion[]).map(toQuestion);
  return cache;
}

export function getPstarSections(): string[] {
  const seen: string[] = [];
  for (const q of getPstarBank()) if (!seen.includes(q.section)) seen.push(q.section);
  return seen;
}
