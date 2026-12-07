import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import LinearProgress from '@mui/material/LinearProgress';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { scoreQuiz } from '../lib/quiz';
import type { QuizResult } from '../lib/quiz';
import {
  getPstarBank,
  PSTAR_EDITION,
  PSTAR_PASS_PERCENT,
  PSTAR_QUESTION_COUNT,
} from '../lib/pstar-bank';
import type { PstarQuestion } from '../lib/pstar-bank';
import QuizRunner from '../components/QuizRunner';

type Phase = 'intro' | 'exam' | 'results';

const TP11919_URL =
  'https://tc.canada.ca/en/aviation/publications/student-pilot-permit-private-pilot-licence-foreign-military-applicants-aviation-regulations-tp-11919';

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function PSTARExam() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [elapsed, setElapsed] = useState(0);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const examQuestionsRef = useRef<PstarQuestion[]>([]);

  const pool = getPstarBank();

  useEffect(() => {
    if (phase !== 'exam') return;
    const id = setInterval(() => setElapsed((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  function handleStartExam() {
    examQuestionsRef.current = shuffle(pool).slice(0, Math.min(PSTAR_QUESTION_COUNT, pool.length));
    setElapsed(0);
    setQuizResult(null);
    setPhase('exam');
    window.scrollTo({ top: 0 });
  }

  function handleQuizComplete(answers: Record<string, string>) {
    setQuizResult(scoreQuiz(answers, examQuestionsRef.current));
    setPhase('results');
    window.scrollTo({ top: 0 });
  }

  function sectionBreakdown() {
    if (!quizResult) return [];
    const map = new Map<string, { section: string; correct: number; total: number }>();
    quizResult.perQuestion.forEach((pq, i) => {
      const section = examQuestionsRef.current[i]?.section ?? 'Other';
      if (!map.has(section)) map.set(section, { section, correct: 0, total: 0 });
      const entry = map.get(section)!;
      entry.total += 1;
      if (pq.isCorrect) entry.correct += 1;
    });
    return Array.from(map.values()).sort((a, b) => a.correct / a.total - b.correct / b.total);
  }

  const missed = quizResult
    ? quizResult.perQuestion
        .map((pq, i) => ({ pq, q: examQuestionsRef.current[i] }))
        .filter(({ pq }) => !pq.isCorrect)
    : [];

  // The real PSTAR needs 45 of 50: compare raw counts, never a rounded percentage.
  const isPassing = quizResult
    ? quizResult.correct * 100 >= PSTAR_PASS_PERCENT * quizResult.total
    : false;

  return (
    <Container id="main-content" tabIndex={-1} maxWidth="md" sx={{ py: 4, px: { xs: 2, sm: 3 } }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        PSTAR Practice Exam
      </Typography>

      {phase === 'intro' && (
        <Box>
          <Typography variant="body1" sx={{ mb: 2 }}>
            The real PSTAR is {PSTAR_QUESTION_COUNT} questions picked from Transport Canada's
            published PSTAR guide, and you need <strong>{PSTAR_PASS_PERCENT}%</strong> to pass
            (45 of 50). This practice exam draws {PSTAR_QUESTION_COUNT} questions at random from
            the same guide: all {pool.length} official questions, with Transport Canada's answers.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Source: {PSTAR_EDITION},{' '}
            <Link href={TP11919_URL} target="_blank" rel="noopener noreferrer">
              free on the Transport Canada site
            </Link>
            .
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Transport Canada does not publish a time limit, so this practice is untimed; a clock
            shows how long you take. After the real test, your instructor goes over every wrong
            answer with you until you have it right. Here, your misses are listed at the end.
          </Typography>
          <Button variant="contained" onClick={handleStartExam} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            Begin Exam
          </Button>
        </Box>
      )}

      {phase === 'exam' && (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="subtitle1" color="text.secondary">
              TP 11919 questions
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              aria-label={`Elapsed time ${formatElapsed(elapsed)}`}
              sx={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {formatElapsed(elapsed)}
            </Typography>
          </Box>
          <QuizRunner questions={examQuestionsRef.current} onComplete={handleQuizComplete} />
        </Box>
      )}

      {phase === 'results' && quizResult && (
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
              <CircularProgress
                variant="determinate"
                value={quizResult.percent}
                size={80}
                thickness={5}
                color={isPassing ? 'success' : 'error'}
              />
              <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="caption" component="div" color="text.secondary">
                  {quizResult.percent}%
                </Typography>
              </Box>
            </Box>
            <Box>
              <Typography variant="h5">
                {quizResult.correct}/{quizResult.total}
              </Typography>
              <Typography variant="h6" color={isPassing ? 'success.main' : 'error.main'}>
                {isPassing ? 'PASS' : 'NOT YET'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Pass mark {PSTAR_PASS_PERCENT}% · time {formatElapsed(elapsed)}
              </Typography>
            </Box>
          </Box>

          <Button variant="outlined" onClick={() => setPhase('intro')} sx={{ mb: 3, width: { xs: '100%', sm: 'auto' } }}>
            New 50 questions
          </Button>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" sx={{ mb: 2 }}>
            By section
          </Typography>
          {sectionBreakdown().map(({ section, correct, total }) => {
            const pct = Math.round((correct / total) * 100);
            return (
              <Box key={section} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mb: 0.5 }}>
                  <Typography variant="body2">{section}</Typography>
                  <Typography variant="body2" sx={{ fontVariantNumeric: 'tabular-nums', flexShrink: 0 }}>
                    {correct}/{total}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={pct}
                  color={pct >= PSTAR_PASS_PERCENT ? 'success' : 'error'}
                />
              </Box>
            );
          })}

          {missed.length > 0 && (
            <>
              <Divider sx={{ my: 3 }} />
              <Typography variant="h6" sx={{ mb: 1 }}>
                Correct to 100%
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                The {missed.length} question{missed.length === 1 ? '' : 's'} you missed, with the
                right answer and where Transport Canada says to read up.
              </Typography>
              {missed.map(({ pq, q }) => (
                <Box key={pq.questionId} sx={{ mb: 2.5 }}>
                  <Typography variant="body2" color="text.secondary">
                    {q.number} · {q.section}
                  </Typography>
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-line', mb: 0.5 }}>
                    {q.prompt}
                  </Typography>
                  {pq.userAnswer && (
                    <Typography variant="body2" color="error.main">
                      Your answer: {pq.userAnswer}. {q.choices[pq.userAnswer]}
                    </Typography>
                  )}
                  <Typography variant="body2" color="success.main">
                    Correct: {q.answer}. {q.choices[q.answer]}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Read: {q.reference}
                  </Typography>
                </Box>
              ))}
            </>
          )}

          <Alert severity="info" sx={{ mt: 3 }}>
            Weak sections? The <Link component={RouterLink} to="/pstar">PSTAR path</Link> lists the
            Air Law lessons that cover them.
          </Alert>
        </Box>
      )}
    </Container>
  );
}
