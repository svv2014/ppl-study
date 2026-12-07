import { getAllLessons } from './lesson-loader';
import type { Lesson } from './types';

export { getBankQuestions } from './question-bank';

let byId: Map<string, Lesson> | null = null;

export function getAllLessonsById(): Map<string, Lesson> {
  if (!byId) byId = new Map(getAllLessons().map((l) => [l.id, l]));
  return byId;
}
