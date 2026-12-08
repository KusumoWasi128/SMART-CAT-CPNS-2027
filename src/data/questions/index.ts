import type { Question } from '../../types';
import { TWK_QUESTIONS } from './twkBank';
import { TIU_QUESTIONS } from './tiuBank';
import { TKP_QUESTIONS } from './tkpBank';

export const ALL_QUESTIONS: Question[] = [
  ...TWK_QUESTIONS,
  ...TIU_QUESTIONS,
  ...TKP_QUESTIONS,
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export { TWK_QUESTIONS, TIU_QUESTIONS, TKP_QUESTIONS };
