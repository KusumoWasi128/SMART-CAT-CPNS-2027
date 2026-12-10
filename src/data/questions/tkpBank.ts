import type { Question } from '../../types';
import { TkpCollector } from './tkpUtils';
import { buildTkpGroup1 } from './tkpGroup1';
import { buildTkpGroup2 } from './tkpGroup2';
import { buildTkpGroup3 } from './tkpGroup3';
import { buildTkpGroup4 } from './tkpGroup4';

function generateAllTkpQuestions(): Question[] {
  const collector = new TkpCollector();
  buildTkpGroup1(collector);
  buildTkpGroup2(collector);
  buildTkpGroup3(collector);
  buildTkpGroup4(collector);

  return collector.getItems().map((item, idx) => ({
    ...item,
    id: `TKP-${String(idx + 1).padStart(3, '0')}`,
  }));
}

export const TKP_QUESTIONS: Question[] = generateAllTkpQuestions();
