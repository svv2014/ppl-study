/**
 * Question bank validator: every file under question-bank/<subject>/*.yaml must parse, every
 * question must have a unique id, four choices A-D, an answer among them, an explanation and
 * a source, and any `lesson:` must name a real lesson. Exits 1 on the first file with errors.
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import yaml from 'js-yaml';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(__dirname, '../..');
const bankDir = join(root, 'question-bank');
const SUBJECTS = { 'air-law': 'ALQ', navigation: 'NVQ', meteorology: 'MTQ', 'general-knowledge': 'GKQ' };

const lessonIds = new Set();
for (const topic of readdirSync(join(root, 'lessons'))) {
  for (const f of readdirSync(join(root, 'lessons', topic))) {
    const m = readFileSync(join(root, 'lessons', topic, f), 'utf8').match(/^id:\s*(\S+)/m);
    if (m) lessonIds.add(m[1]);
  }
}

const errors = [];
const ids = new Set();
const prompts = new Map();
const counts = {};
if (existsSync(bankDir)) {
  for (const subject of readdirSync(bankDir)) {
    const dir = join(bankDir, subject);
    if (!statSync(dir).isDirectory()) continue;
    if (!SUBJECTS[subject]) { errors.push(`${subject}/: unknown subject folder`); continue; }
    for (const f of readdirSync(dir).filter((x) => x.endsWith('.yaml'))) {
      const where = `${subject}/${f}`;
      let doc;
      try { doc = yaml.load(readFileSync(join(dir, f), 'utf8')); } catch (e) { errors.push(`${where}: YAML: ${e.message}`); continue; }
      if (doc?.subject !== subject) errors.push(`${where}: subject must be '${subject}'`);
      for (const q of doc?.questions ?? []) {
        const at = `${where} ${q?.id ?? '(no id)'}`;
        if (!q?.id || !new RegExp(`^${SUBJECTS[subject]}-\\d{4}$`).test(q.id)) errors.push(`${at}: bad id`);
        if (ids.has(q.id)) errors.push(`${at}: duplicate id`);
        ids.add(q.id);
        for (const k of ['area', 'prompt', 'explanation', 'source']) {
          if (typeof q[k] !== 'string' || !q[k].trim()) errors.push(`${at}: missing ${k}`);
        }
        const keys = Object.keys(q.choices ?? {});
        if (keys.join() !== 'A,B,C,D') errors.push(`${at}: choices must be exactly A-D`);
        if (keys.some((k) => typeof q.choices[k] !== 'string' || !q.choices[k].trim())) errors.push(`${at}: empty choice`);
        if (new Set(Object.values(q.choices ?? {}).map((v) => String(v).trim().toLowerCase())).size !== keys.length) errors.push(`${at}: duplicate choice text`);
        if (!keys.includes(q.answer)) errors.push(`${at}: answer '${q.answer}' not in choices`);
        if (q.lesson && !lessonIds.has(q.lesson)) errors.push(`${at}: unknown lesson ${q.lesson}`);
        if (/<[a-z][^>]*>/i.test(`${q.prompt} ${Object.values(q.choices ?? {}).join(' ')}`)) errors.push(`${at}: HTML in question`);
        const p = String(q.prompt).trim().toLowerCase();
        if (prompts.has(p)) errors.push(`${at}: same prompt as ${prompts.get(p)}`);
        prompts.set(p, q.id);
        counts[subject] = (counts[subject] ?? 0) + 1;
      }
    }
  }
}

for (const [s, n] of Object.entries(counts)) console.log(`✓ ${s}: ${n} bank questions`);
if (errors.length) {
  console.error(`\n${errors.length} question bank error(s):`);
  for (const e of errors.slice(0, 50)) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('Question bank OK');
