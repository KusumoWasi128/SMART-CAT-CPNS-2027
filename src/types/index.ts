export type Category = 'TWK' | 'TIU' | 'TKP';

export type Difficulty = 'Mudah' | 'Menengah' | 'Sulit';

export type NavTab =
  | 'dashboard'
  | 'materi'
  | 'bank-soal'
  | 'simulasi'
  | 'statistik'
  | 'pengaturan';

export type OwlMood = 'happy' | 'thinking' | 'encourage' | 'proud' | 'advise';

export interface FiguralVisual {
  type: 'sequence' | 'analogy' | 'odd-one-out' | 'matrix';
  promptShapes: Array<{
    shape: 'circle' | 'square' | 'triangle' | 'diamond' | 'pentagon' | 'hexagon' | 'star' | 'cross';
    rotation: number;
    fill: 'solid' | 'outline' | 'striped';
    dots: number;
    inner?: 'dot' | 'line' | 'none';
  }>;
  optionShapes: Array<{
    shape: 'circle' | 'square' | 'triangle' | 'diamond' | 'pentagon' | 'hexagon' | 'star' | 'cross';
    rotation: number;
    fill: 'solid' | 'outline' | 'striped';
    dots: number;
    inner?: 'dot' | 'line' | 'none';
  }>;
}

export type ExplanationVisual =
  | {
      kind: 'figural-breakdown';
      title: string;
      deltas?: string[];
      stepLabels?: string[];
      sharedRule?: string;
      anomalyReason?: string;
      matrixNotes?: string[];
    }
  | {
      kind: 'series-arcs';
      title: string;
      mode: 'single' | 'interleaved' | 'fibonacci' | 'formula';
      terms: string[];
      answerIndices: number[];
      arcs?: Array<{ from: number; to: number; label: string; lane?: 'top' | 'bottom' | 'third' }>;
      secondTier?: Array<{ from: number; to: number; label: string }>;
      formulaLabels?: string[];
      note?: string;
    }
  | {
      kind: 'venn';
      title: string;
      mode: 'subset-point' | 'nested-overlap' | 'two-set';
      universalLabel?: string;
      sets: Array<{ label: string; count?: string }>;
      intersectionLabel?: string;
      onlyLeft?: string;
      onlyRight?: string;
      outside?: string;
      pointLabel?: string;
      conclusion: string;
    }
  | {
      kind: 'logic-flow';
      title: string;
      steps: Array<{ label: string; sub?: string }>;
      contrapositive?: Array<{ label: string; sub?: string }>;
      conclusion: string;
    }
  | {
      kind: 'order-slots';
      title: string;
      orientation: 'horizontal' | 'vertical';
      slots: Array<{ pos: string; label: string; highlight?: boolean }>;
      constraints: string[];
    }
  | {
      kind: 'round-table';
      title: string;
      seats: Array<{ label: string; highlight?: boolean; note?: string }>;
      oppositePairs?: Array<[number, number]>;
      note: string;
    }
  | {
      kind: 'selection-matrix';
      title: string;
      candidates: Array<{ name: string; status: 'yes' | 'no' | 'either'; reason?: string }>;
      rules: string[];
      conclusion: string;
    }
  | {
      kind: 'geometry';
      title: string;
      shape:
        | 'rect'
        | 'circle-in-square'
        | 'circle-compare'
        | 'square-vs-triangle'
        | 'right-triangle'
        | 'perimeter-trees';
      labels: Record<string, string>;
      formula: string;
    }
  | {
      kind: 'motion-track';
      title: string;
      mode: 'meet' | 'overtake' | 'trip' | 'inverse-ratio';
      leftLabel: string;
      rightLabel: string;
      totalDist?: string;
      segments: Array<{ label: string; detail?: string }>;
      meetLabel: string;
    }
  | {
      kind: 'number-line';
      title: string;
      rows: Array<{
        label: string;
        minLabel: string;
        maxLabel: string;
        leftClosed: boolean;
        rightClosed: boolean;
        spanText?: string;
      }>;
      conclusion: string;
    }
  | {
      kind: 'civics-diagram';
      title: string;
      variant:
        | 'hierarchy-pyramid'
        | 'judicial-review'
        | 'state-branches'
        | 'flow-steps'
        | 'maritime-zones'
        | 'sishankamrata'
        | 'center-region';
      highlight?: string;
      steps?: Array<{ label: string; detail?: string }>;
      conclusion: string;
    };

export interface QuestionTableData {
  caption?: string;
  headers?: string[];
  rows: string[][];
  /** Optional [rowIdx, colIdx] pairs (0-based into rows) highlighted as target cells */
  highlightCells?: Array<[number, number]>;
  /** 'statements' renders structured Pernyataan (1) & (2) cards for Kecukupan Data */
  variant?: 'table' | 'statements';
}

export interface Question {
  id: string;
  category: Category;
  subcategory: string;
  difficulty: Difficulty;
  question: string;
  /** Optional structured data table or statements block (Deret Tabel, Kecukupan Data, Perbandingan Biaya) */
  tablePrompt?: QuestionTableData;
  options: [string, string, string, string, string];
  /** For TWK & TIU: index 0..4 of the correct option */
  correctIndex?: number;
  /** For TKP: score weights 1..5 corresponding to options A..E */
  tkpWeights?: [number, number, number, number, number];
  explanation: string;
  /** For TKP: rationale for why scores range 5 down to 1 */
  tkpRationale?: string;
  materialRef: string;
  tip: string;
  /** Optional deterministic SVG visual for TIU Figural questions */
  figural?: FiguralVisual;
  /** Optional targeted visual diagram rendered in explanation / answer key when visually clarifying */
  explanationVisual?: ExplanationVisual;
}

export interface StudyExample {
  question: string;
  tablePrompt?: QuestionTableData;
  options: string[];
  answerLabel: string;
  explanation: string;
  correctIndex?: number;
  tkpWeights?: [number, number, number, number, number];
  figural?: FiguralVisual;
  explanationVisual?: ExplanationVisual;
}

export interface ConceptVisualItem {
  caption: string;
  tablePrompt?: QuestionTableData;
  visual?: ExplanationVisual;
  figural?: FiguralVisual;
  correctIndex?: number;
}

export interface StudyModule {
  id: string;
  category: Category;
  subcategory?: string;
  title: string;
  group?: string; // e.g., Verbal, Numerik, Figural for TIU
  isTechnicalRule?: boolean;
  summary: string;
  objectives: string[];
  concepts: string[];
  conceptVisuals?: ConceptVisualItem[];
  keyPoints: string[];
  formulasOrStrategies?: string[];
  examples: string[];
  sampleQuestion: StudyExample;
  extraSampleQuestions?: StudyExample[];
  referenceSource: string;
  estimatedMinutes: number;
}

export interface QuestionAttempt {
  questionId: string;
  category: Category;
  subcategory: string;
  selectedOption: number;
  isCorrect: boolean;
  scoreEarned: number;
  maxScore: number;
  attempts: number;
  wrongAttempts: number;
  lastAttemptAt: string;
  bookmarked: boolean;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  questionsSolved: number;
  correctCount: number;
  studyMinutes: number;
}

export interface SimulationConfig {
  mode: 'SKD' | 'TWK' | 'TIU' | 'TKP';
  twkCount: number;
  tiuCount: number;
  tkpCount: number;
  durationMinutes: number;
  passingGradeTWK: number;
  passingGradeTIU: number;
  passingGradeTKP: number;
  twkCorrectPoints: number;
  tiuCorrectPoints: number;
  ruleLabel: string;
}

export interface ActiveSimulationSession {
  id: string;
  startedAt: string;
  config: SimulationConfig;
  questionIds: string[];
  answers: Record<string, number>;
  flaggedIds: string[];
  currentIndex: number;
  remainingSeconds: number;
  lastUpdatedAt: string;
}

export interface SimulationHistoryItem {
  id: string;
  completedAt: string;
  mode: 'SKD' | 'TWK' | 'TIU' | 'TKP';
  ruleLabel: string;
  totalQuestions: number;
  answeredCount: number;
  unansweredCount: number;
  twkCorrect: number;
  twkWrong: number;
  twkTotal: number;
  twkScore: number;
  tiuCorrect: number;
  tiuWrong: number;
  tiuTotal: number;
  tiuScore: number;
  tkpScore: number;
  tkpMaxScore: number;
  tkpTotal: number;
  totalScore: number;
  maxTotalScore: number;
  accuracyPercent: number;
  durationUsedSeconds: number;
  durationLimitSeconds: number;
  passedPassingGrade: boolean;
  passingBreakdown: {
    twk: boolean;
    tiu: boolean;
    tkp: boolean;
  };
  passingTargets?: {
    twk: number;
    tiu: number;
    tkp: number;
  };
  questionIds: string[];
  answers: Record<string, number>;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  textScale: 'small' | 'normal' | 'large';
  soundEnabled: boolean;
  dailyQuestionTarget: number;
  instantExplanation: boolean;
  userName: string;
  examConfig: SimulationConfig;
}

export interface BackupPayload {
  appName: 'SMART CAT CPNS 2027';
  schemaVersion: number;
  exportedAt: string;
  settings: AppSettings;
  attempts: QuestionAttempt[];
  completedModules: string[];
  bookmarkedModules: string[];
  dailyActivities: DailyActivity[];
  simulations: SimulationHistoryItem[];
}
