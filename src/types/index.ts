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
  type: 'sequence' | 'analogy' | 'odd-one-out';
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

export interface Question {
  id: string;
  category: Category;
  subcategory: string;
  difficulty: Difficulty;
  question: string;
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
}

export interface StudyExample {
  question: string;
  options: string[];
  answerLabel: string;
  explanation: string;
}

export interface StudyModule {
  id: string;
  category: Category;
  title: string;
  group?: string; // e.g., Verbal, Numerik, Figural for TIU
  isTechnicalRule?: boolean;
  summary: string;
  objectives: string[];
  concepts: string[];
  keyPoints: string[];
  formulasOrStrategies?: string[];
  examples: string[];
  sampleQuestion: StudyExample;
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
