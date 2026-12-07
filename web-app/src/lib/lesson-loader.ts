/// <reference types="vite/client" />
import jsYaml from 'js-yaml';
import type { Lesson, Question, Topic } from './types';
import { getTrack } from './exam-tracks';
// Measured once from the published files with ffprobe (seconds per lesson id).
import narrationSeconds from '../data/narration-seconds.json';

// Relative to this file (web-app/src/lib/), lessons/ is three levels up at ppl-study/lessons/
const modules = import.meta.glob('../../../lessons/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const TOPIC_ORDER: Record<string, number> = {
  'air-law': 0,
  navigation: 1,
  meteorology: 2,
  'general-knowledge': 3,
};

/**
 * Narrations that must not play, with the reason shown to the learner. The lesson file keeps its
 * audio URL (the iPhone app imports the same files); the web app just treats these as having no
 * audio, so players and playlists skip them. Remove an id once its narration is re-recorded.
 */
const AUDIO_WITHHELD: Record<string, string> = {
  // 17-second file for a full lesson: the narration was cut off when it was made.
  'AL-013': 'The narration for this lesson is being re-recorded. Read the lesson below.',
};

const RERECORD_NOTE =
  'The narration for this lesson is being re-recorded after a correction. The text below is up to date.';

/**
 * Lessons whose text was corrected after their narration was recorded: the old audio states a
 * rule that is wrong, so it is withheld until re-recorded (docs/EXAM-READINESS-REVIEW-2026-12.md).
 */
const AUDIO_OUTDATED: string[] = [
  // Air Law: FAA rules and wrong CAR figures corrected 2026-12-06.
  'AL-001', 'AL-002', 'AL-003', 'AL-004', 'AL-005', 'AL-006', 'AL-007', 'AL-008', 'AL-009',
  'AL-010', 'AL-011', 'AL-012', 'AL-014', 'AL-015', 'AL-016', 'AL-017', 'AL-018',
  // Navigation and General Knowledge, corrected 2026-12-06.
  'NAV-001', 'NAV-003', 'NAV-005', 'NAV-007', 'NAV-008', 'NAV-010', 'NAV-011', 'NAV-012',
  'NAV-013', 'NAV-014',
  'GK-002', 'GK-003', 'GK-004', 'GK-006', 'GK-007', 'GK-008', 'GK-010', 'GK-011', 'GK-012',
  'GK-014',
  // Meteorology and radio (ROC-A), corrected 2026-12-06.
  'MET-001', 'MET-002', 'MET-003', 'MET-004', 'MET-005', 'MET-006', 'MET-007', 'MET-008',
  'MET-009', 'MET-010', 'MET-011', 'MET-012', 'MET-014',
  'ROC-001', 'ROC-002', 'ROC-003', 'ROC-004', 'ROC-005', 'ROC-006', 'ROC-007', 'ROC-008',
  'ROC-009',
];

export function audioWithheldNote(id: string): string | undefined {
  if (AUDIO_WITHHELD[id]) return AUDIO_WITHHELD[id];
  if (AUDIO_OUTDATED.includes(id)) return RERECORD_NOTE;
  return undefined;
}

function audioMinutesFor(fm: Record<string, unknown>): number | null {
  const id = fm.id as string;
  if (!fm.audio || audioWithheldNote(id)) return null;
  const secs = (narrationSeconds as Record<string, number>)[id];
  return secs ? Math.max(1, Math.round(secs / 60)) : null;
}

function parseFrontmatter(raw: string): { fm: Record<string, unknown>; body: string } {
  if (!raw.startsWith('---')) {
    return { fm: {}, body: raw };
  }
  const close = raw.indexOf('\n---', 3);
  if (close === -1) {
    return { fm: {}, body: raw };
  }
  const fmText = raw.slice(3, close);
  const body = raw.slice(close + 4).trimStart();
  const fm = (jsYaml.load(fmText) ?? {}) as Record<string, unknown>;
  return { fm, body };
}

function toLesson(fm: Record<string, unknown>, body: string): Lesson {
  return {
    id: fm.id as string,
    topic: fm.topic as Topic,
    order: fm.order as number,
    slug: fm.slug as string,
    title: fm.title as string,
    duration_min: fm.duration_min as number,
    audioMinutes: audioMinutesFor(fm),
    status: fm.status as Lesson['status'],
    audio: audioWithheldNote(fm.id as string) ? null : ((fm.audio ?? null) as string | null),
    audioNote: audioWithheldNote(fm.id as string),
    visual: fm.visual as string,
    sources: (fm.sources ?? []) as string[],
    questions: (fm.questions ?? []) as Question[],
    body,
  };
}

let _cache: Lesson[] | null = null;

export function getAllLessons(): Lesson[] {
  if (_cache) return _cache;

  const lessons: Lesson[] = [];

  for (const raw of Object.values(modules)) {
    if (typeof raw !== 'string') continue;
    const { fm, body } = parseFrontmatter(raw);
    if (!fm.id) continue;
    lessons.push(toLesson(fm, body));
  }

  _cache = lessons.sort((a, b) => {
    const td = (TOPIC_ORDER[a.topic] ?? 99) - (TOPIC_ORDER[b.topic] ?? 99);
    return td !== 0 ? td : a.order - b.order;
  });

  return _cache;
}

/**
 * The lesson body as a learner should read it. The files open with a production header
 * ("# Lesson AL-003 …", Section / Lesson number / Estimated time / Source, then
 * "## Narration Script") that the audio tooling needs but that reads as boilerplate on the
 * page, and close with "*End of Lesson …*". Both are dropped for display only; the files
 * are unchanged (the narration script and the iPhone importer rely on them).
 */
export function displayBody(body: string): string {
  return body
    .replace(/^# Lesson [^\n]*\n[\s\S]*?^## Narration Script[ \t]*\n/m, '')
    .replace(/\n\*End of Lesson[^\n]*\*\s*$/, '\n')
    .trimStart();
}

export function getLessonBySlug(topic: string, slug: string): Lesson | undefined {
  return getAllLessons().find((l) => l.topic === topic && l.slug === slug);
}

export function getLessonsByTopic(topic: string): Lesson[] {
  return getAllLessons().filter((l) => l.topic === topic);
}

export function getLessonsByTrack(trackId: string): Lesson[] {
  const track = getTrack(trackId);
  if (!track) return getAllLessons();
  return getAllLessons().filter((l) => track.lessonFilter(l));
}

export function getAdjacentLessons(
  topic: string,
  slug: string,
): { prev: Lesson | null; next: Lesson | null } {
  const lessons = getLessonsByTopic(topic);
  const idx = lessons.findIndex((l) => l.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? lessons[idx - 1] : null,
    next: idx < lessons.length - 1 ? lessons[idx + 1] : null,
  };
}
