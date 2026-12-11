import type { Question } from '../../types';
import { buildTiuVerbal } from './tiuVerbal';
import { buildTiuNumerik } from './tiuNumerik';
import { buildTiuFigural } from './tiuFigural';
import { buildTiuLatestHots } from './tiuLatestHots';
import { TIU_NUMERIC_VISUALS } from './tiuNumericVisuals';

const RAW_TIU_QUESTIONS = [
  ...buildTiuVerbal(),
  ...buildTiuNumerik(),
  ...buildTiuFigural(),
  ...buildTiuLatestHots(),
];

export const TIU_QUESTIONS: Question[] = RAW_TIU_QUESTIONS.map((q, idx) => {
  const id = `TIU-${String(idx + 1).padStart(3, '0')}`;
  return {
    ...q,
    id,
    explanationVisual: q.explanationVisual ?? TIU_NUMERIC_VISUALS[id],
  };
});
