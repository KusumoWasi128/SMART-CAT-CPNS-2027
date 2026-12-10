import type { Difficulty, Question } from '../../types';

export type TkpRaw = Omit<Question, 'id'>;

export interface TkpScenarioSpec {
  sub: string;
  d: Difficulty;
  ref: string;
  tip: string;
  q: string;
  r5: string;
  r4: string;
  r3: string;
  r2: string;
  r1: string;
  why: string;
}

export function buildShuffledTkp(spec: TkpScenarioSpec, seed: number): TkpRaw {
  const ranked: [string, string, string, string, string] = [
    spec.r5,
    spec.r4,
    spec.r3,
    spec.r2,
    spec.r1,
  ];
  const baseWeights: [number, number, number, number, number] = [5, 4, 3, 2, 1];

  const shift = ((seed % 5) + 5) % 5;
  const swapA = (((seed * 2 + 1) % 5) + 5) % 5;
  const swapB = (((seed * 3 + 2) % 5) + 5) % 5;

  const indices = [0, 1, 2, 3, 4].map((k) => (k + shift) % 5);
  const tmp = indices[swapA];
  indices[swapA] = indices[swapB];
  indices[swapB] = tmp;

  const options = indices.map((origIdx) => ranked[origIdx]) as [
    string,
    string,
    string,
    string,
    string,
  ];
  const tkpWeights = indices.map((origIdx) => baseWeights[origIdx]) as [
    number,
    number,
    number,
    number,
    number,
  ];

  const letters = ['A', 'B', 'C', 'D', 'E'];
  const breakdown = options
    .map((_, idx) => `${letters[idx]} (Skor ${tkpWeights[idx]})`)
    .join(' · ');

  return {
    category: 'TKP',
    subcategory: spec.sub,
    difficulty: spec.d,
    question: spec.q.trim(),
    options,
    tkpWeights,
    explanation: `${spec.why} Distribusi bobot: ${breakdown}.`,
    tkpRationale: spec.why,
    materialRef: spec.ref,
    tip: spec.tip,
  };
}

export class TkpCollector {
  private list: TkpRaw[] = [];
  private used = new Set<string>();

  push(spec: TkpScenarioSpec, seed: number) {
    const cleanQ = spec.q.trim();
    if (this.used.has(cleanQ)) return;
    this.used.add(cleanQ);
    this.list.push(buildShuffledTkp(spec, seed));
  }

  getItems(): TkpRaw[] {
    return this.list;
  }
}
