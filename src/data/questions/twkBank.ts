import type { Question } from '../../types';
import { TwkCollector, buildTwkCore } from './twkCore';
import { buildTwkHotsPart1 } from './twkHotsCasesPart1';
import { buildTwkHotsPart2 } from './twkHotsCasesPart2';
import { TWK_EXPLANATION_VISUALS } from './twkExplanationVisuals';

function generateAllTwkQuestions(): Question[] {
  const collector = new TwkCollector();
  buildTwkCore(collector);
  buildTwkHotsPart1(collector);
  buildTwkHotsPart2(collector);

  return collector.getItems().map((item, idx) => {
    const id = `TWK-${String(idx + 1).padStart(3, '0')}`;
    return {
      ...item,
      id,
      explanationVisual: TWK_EXPLANATION_VISUALS[id],
    };
  });
}

export const TWK_QUESTIONS: Question[] = generateAllTwkQuestions();
