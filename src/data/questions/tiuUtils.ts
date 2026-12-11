import type {
  Difficulty,
  ExplanationVisual,
  FiguralVisual,
  Question,
  QuestionTableData,
} from '../../types';

export type RawQuestion = Omit<Question, 'id'>;

export const KECUKUPAN_DATA_OPTIONS: [string, string, string, string, string] = [
  'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.',
  'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.',
  'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.',
  'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.',
  'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
];

export function shuffleOptions(
  correct: string,
  distractors: [string, string, string, string],
  seed: number
): { options: [string, string, string, string, string]; correctIndex: number } {
  const arr = [correct, ...distractors];
  const shift = ((seed % 5) + 5) % 5;
  const options: [string, string, string, string, string] = [
    arr[(0 + shift) % 5],
    arr[(1 + shift) % 5],
    arr[(2 + shift) % 5],
    arr[(3 + shift) % 5],
    arr[(4 + shift) % 5],
  ];
  const swapIdx = ((seed * 3 + 2) % 5 + 5) % 5;
  const tmp = options[0];
  options[0] = options[swapIdx];
  options[swapIdx] = tmp;
  return { options, correctIndex: options.indexOf(correct) };
}

export function buildNumericDistractors(
  trueVal: number,
  offsets: number[],
  formatFn: (n: number) => string
): [string, string, string, string] {
  const trueStr = formatFn(trueVal);
  const chosen: string[] = [];
  const seen = new Set<string>([trueStr]);

  for (const off of offsets) {
    const candidate = trueVal + off;
    if (candidate <= 0 && trueVal > 0) continue;
    const str = formatFn(candidate);
    if (!seen.has(str)) {
      seen.add(str);
      chosen.push(str);
    }
    if (chosen.length === 4) break;
  }

  let step = 1;
  while (chosen.length < 4) {
    const cand = trueVal + step;
    const str = formatFn(cand);
    if (!seen.has(str)) {
      seen.add(str);
      chosen.push(str);
    }
    step++;
  }

  return chosen as [string, string, string, string];
}

export function formatRp(n: number): string {
  return `Rp${Math.round(n).toLocaleString('id-ID')}`;
}

export function rotateAligned<T>(
  items: [T, T, T, T, T],
  shift: number
): { arr: [T, T, T, T, T]; zeroNewIdx: number } {
  const s = ((shift % 5) + 5) % 5;
  const arr: [T, T, T, T, T] = [
    items[(0 + s) % 5],
    items[(1 + s) % 5],
    items[(2 + s) % 5],
    items[(3 + s) % 5],
    items[(4 + s) % 5],
  ];
  return { arr, zeroNewIdx: (5 - s) % 5 };
}

export class QuestionCollector {
  private list: RawQuestion[] = [];
  private used = new Set<string>();

  pushQ(
    subcategory: string,
    difficulty: Difficulty,
    question: string,
    correct: string,
    distractors: [string, string, string, string],
    explanation: string,
    materialRef: string,
    tip: string,
    seed: number,
    figural?: FiguralVisual,
    explanationVisual?: ExplanationVisual,
    tablePrompt?: QuestionTableData
  ) {
    const q = question.trim();
    if (this.used.has(q)) return;
    this.used.add(q);
    const { options, correctIndex } = shuffleOptions(correct, distractors, seed);
    this.list.push({
      category: 'TIU',
      subcategory,
      difficulty,
      question: q,
      tablePrompt,
      options,
      correctIndex,
      explanation,
      materialRef,
      tip,
      figural,
      explanationVisual,
    });
  }

  pushSufficiencyQ(
    difficulty: Difficulty,
    question: string,
    statement1: string,
    statement2: string,
    answerLetter: 'A' | 'B' | 'C' | 'D' | 'E',
    explanation: string,
    tip: string,
    explanationVisual?: ExplanationVisual,
    caption?: string
  ) {
    const q = question.trim();
    if (this.used.has(q)) return;
    this.used.add(q);
    const letterToIndex: Record<'A' | 'B' | 'C' | 'D' | 'E', number> = {
      A: 0,
      B: 1,
      C: 2,
      D: 3,
      E: 4,
    };
    this.list.push({
      category: 'TIU',
      subcategory: 'Kecukupan Data',
      difficulty,
      question: q,
      tablePrompt: {
        variant: 'statements',
        caption:
          caption ??
          'Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:',
        rows: [
          ['(1)', statement1],
          ['(2)', statement2],
        ],
      },
      options: KECUKUPAN_DATA_OPTIONS,
      correctIndex: letterToIndex[answerLetter],
      explanation,
      materialRef: 'Kecukupan Data',
      tip,
      explanationVisual,
    });
  }

  pushAlignedQ(
    subcategory: string,
    difficulty: Difficulty,
    question: string,
    options: [string, string, string, string, string],
    correctIndex: number,
    explanation: string,
    materialRef: string,
    tip: string,
    figural: FiguralVisual,
    explanationVisual?: ExplanationVisual
  ) {
    const q = question.trim();
    if (this.used.has(q)) return;
    this.used.add(q);
    this.list.push({
      category: 'TIU',
      subcategory,
      difficulty,
      question: q,
      options,
      correctIndex,
      explanation,
      materialRef,
      tip,
      figural,
      explanationVisual,
    });
  }

  getItems(): RawQuestion[] {
    return this.list;
  }
}
