import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import { DEFAULT_EXAM_CONFIG, EXAM_RULE_PRESETS, OFFICIAL_DISCLAIMER } from '../data/config';
import { QUESTION_MAP, TKP_QUESTIONS, TIU_QUESTIONS, TWK_QUESTIONS } from '../data/questions';
import { soundFX } from '../lib/sound';
import type {
  ActiveSimulationSession,
  Question,
  SimulationConfig,
  SimulationHistoryItem,
} from '../types';
import { ExplanationDiagram } from './ExplanationDiagram';
import { FiguralDiagram } from './FiguralDiagram';
import { BrandLogo, OwlMascot } from './OwlMascot';
import { QuestionTable } from './QuestionTable';

interface SimulasiCATViewProps {
  defaultConfig: SimulationConfig;
  activeSession: ActiveSimulationSession | null;
  soundEnabled: boolean;
  onUpdateActiveSession: (session: ActiveSimulationSession | null) => void;
  onCompleteSimulation: (result: SimulationHistoryItem) => void;
  onGoToMaterials: () => void;
}

function pickRandomIds(pool: Question[], count: number): string[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, Math.min(count, copy.length)).map((q) => q.id);
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const SimulasiCATView: React.FC<SimulasiCATViewProps> = ({
  defaultConfig,
  activeSession,
  soundEnabled,
  onUpdateActiveSession,
  onCompleteSimulation,
  onGoToMaterials,
}) => {
  const [config, setConfig] = useState<SimulationConfig>(defaultConfig);
  const [showCustomConfig, setShowCustomConfig] = useState(false);
  const [confirmFinishModal, setConfirmFinishModal] = useState(false);
  const [finishedResult, setFinishedResult] = useState<SimulationHistoryItem | null>(null);
  const [reviewQuestionIdx, setReviewQuestionIdx] = useState<number | null>(null);

  useEffect(() => {
    setConfig(defaultConfig);
  }, [defaultConfig]);

  const finalizeExam = useCallback(
    (session: ActiveSimulationSession) => {
      let twkCorrect = 0;
      let twkWrong = 0;
      let twkTotal = 0;
      let tiuCorrect = 0;
      let tiuWrong = 0;
      let tiuTotal = 0;
      let tkpScore = 0;
      let tkpTotal = 0;
      let answeredCount = 0;

      for (const qId of session.questionIds) {
        const q = QUESTION_MAP[qId];
        if (!q) continue;
        const ans = session.answers[qId];
        const isAnswered = typeof ans === 'number';
        if (isAnswered) answeredCount++;

        if (q.category === 'TWK') {
          twkTotal++;
          if (isAnswered) {
            if (ans === q.correctIndex) twkCorrect++;
            else twkWrong++;
          }
        } else if (q.category === 'TIU') {
          tiuTotal++;
          if (isAnswered) {
            if (ans === q.correctIndex) tiuCorrect++;
            else tiuWrong++;
          }
        } else {
          tkpTotal++;
          if (isAnswered && q.tkpWeights) {
            tkpScore += q.tkpWeights[ans] ?? 0;
          }
        }
      }

      const totalQuestions = session.questionIds.length;
      const unansweredCount = totalQuestions - answeredCount;
      const twkScore = twkCorrect * session.config.twkCorrectPoints;
      const tiuScore = tiuCorrect * session.config.tiuCorrectPoints;
      const tkpMaxScore = tkpTotal * 5;
      const maxTotalScore =
        twkTotal * session.config.twkCorrectPoints +
        tiuTotal * session.config.tiuCorrectPoints +
        tkpMaxScore;
      const totalScore = twkScore + tiuScore + tkpScore;

      const accuracyBase = twkTotal + tiuTotal;
      const accuracyPercent =
        accuracyBase > 0
          ? Math.round(((twkCorrect + tiuCorrect) / accuracyBase) * 100)
          : tkpMaxScore > 0
          ? Math.round((tkpScore / tkpMaxScore) * 100)
          : 0;

      const passTWK = twkTotal === 0 || twkScore >= session.config.passingGradeTWK;
      const passTIU = tiuTotal === 0 || tiuScore >= session.config.passingGradeTIU;
      const passTKP = tkpTotal === 0 || tkpScore >= session.config.passingGradeTKP;

      const durationLimitSeconds = session.config.durationMinutes * 60;
      const durationUsedSeconds = Math.max(1, durationLimitSeconds - session.remainingSeconds);

      const item: SimulationHistoryItem = {
        id: session.id,
        completedAt: new Date().toISOString(),
        mode: session.config.mode,
        ruleLabel: session.config.ruleLabel,
        totalQuestions,
        answeredCount,
        unansweredCount,
        twkCorrect,
        twkWrong,
        twkTotal,
        twkScore,
        tiuCorrect,
        tiuWrong,
        tiuTotal,
        tiuScore,
        tkpScore,
        tkpMaxScore,
        tkpTotal,
        totalScore,
        maxTotalScore,
        accuracyPercent,
        durationUsedSeconds,
        durationLimitSeconds,
        passedPassingGrade: passTWK && passTIU && passTKP,
        passingBreakdown: { twk: passTWK, tiu: passTIU, tkp: passTKP },
        passingTargets: {
          twk: session.config.passingGradeTWK,
          tiu: session.config.passingGradeTIU,
          tkp: session.config.passingGradeTKP,
        },
        questionIds: session.questionIds,
        answers: session.answers,
      };

      soundFX.complete(soundEnabled);
      onUpdateActiveSession(null);
      onCompleteSimulation(item);
      setConfirmFinishModal(false);
      setFinishedResult(item);
      setReviewQuestionIdx(0);
    },
    [onCompleteSimulation, onUpdateActiveSession, soundEnabled]
  );

  const activeSessionRef = useRef<ActiveSimulationSession | null>(activeSession);
  const finalizeExamRef = useRef(finalizeExam);
  const hasActiveSession = Boolean(activeSession);

  useEffect(() => {
    activeSessionRef.current = activeSession;
  }, [activeSession]);

  useEffect(() => {
    finalizeExamRef.current = finalizeExam;
  }, [finalizeExam]);

  // Countdown timer effect for active session (ref-backed to avoid interval reset on clicks)
  useEffect(() => {
    if (!hasActiveSession) return;
    if (activeSessionRef.current && activeSessionRef.current.remainingSeconds <= 0) {
      finalizeExamRef.current(activeSessionRef.current);
      return;
    }

    const timer = window.setInterval(() => {
      const curr = activeSessionRef.current;
      if (!curr) return;
      const nextRem = curr.remainingSeconds - 1;
      if (nextRem === 300 || nextRem === 60) {
        soundFX.warning(soundEnabled);
      }
      if (nextRem <= 0) {
        window.clearInterval(timer);
        finalizeExamRef.current({ ...curr, remainingSeconds: 0 });
      } else {
        onUpdateActiveSession({
          ...curr,
          remainingSeconds: nextRem,
          lastUpdatedAt: new Date().toISOString(),
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [hasActiveSession, onUpdateActiveSession, soundEnabled]);

  const startSimulation = (modeOverride?: 'SKD' | 'TWK' | 'TIU' | 'TKP') => {
    const mode = modeOverride || config.mode;
    let twkC = mode === 'SKD' ? config.twkCount : mode === 'TWK' ? config.twkCount : 0;
    let tiuC = mode === 'SKD' ? config.tiuCount : mode === 'TIU' ? config.tiuCount : 0;
    let tkpC = mode === 'SKD' ? config.tkpCount : mode === 'TKP' ? config.tkpCount : 0;
    let dur = config.durationMinutes;

    if (mode !== 'SKD') {
      if (mode === 'TWK') {
        twkC = Math.max(10, config.twkCount);
        dur = Math.max(15, Math.round(twkC * 0.9));
      } else if (mode === 'TIU') {
        tiuC = Math.max(10, config.tiuCount);
        dur = Math.max(20, Math.round(tiuC * 1.1));
      } else {
        tkpC = Math.max(10, config.tkpCount);
        dur = Math.max(20, Math.round(tkpC * 0.9));
      }
    }

    const qIds = [
      ...pickRandomIds(TWK_QUESTIONS, twkC),
      ...pickRandomIds(TIU_QUESTIONS, tiuC),
      ...pickRandomIds(TKP_QUESTIONS, tkpC),
    ];

    const sessionConfig: SimulationConfig = {
      ...config,
      mode,
      twkCount: twkC,
      tiuCount: tiuC,
      tkpCount: tkpC,
      durationMinutes: dur,
    };

    const newSession: ActiveSimulationSession = {
      id: `SIM-${Date.now()}`,
      startedAt: new Date().toISOString(),
      config: sessionConfig,
      questionIds: qIds,
      answers: {},
      flaggedIds: [],
      currentIndex: 0,
      remainingSeconds: dur * 60,
      lastUpdatedAt: new Date().toISOString(),
    };

    soundFX.click(soundEnabled);
    setFinishedResult(null);
    setReviewQuestionIdx(null);
    onUpdateActiveSession(newSession);
  };

  // RESULT VIEW
  if (finishedResult) {
    const reviewQId =
      reviewQuestionIdx !== null ? finishedResult.questionIds[reviewQuestionIdx] : undefined;
    const reviewQ = reviewQId ? QUESTION_MAP[reviewQId] : undefined;
    const reviewAns = reviewQId ? finishedResult.answers[reviewQId] : undefined;

    return (
      <div className="space-y-6">
        <div className="neu-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[var(--neu-border)] pb-6">
            <div className="flex items-center gap-4">
              <OwlMascot mood={finishedResult.passedPassingGrade ? 'proud' : 'encourage'} size={92} />
              <div className="space-y-1.5">
                <BrandLogo variant="horizontal" mood={finishedResult.passedPassingGrade ? 'proud' : 'encourage'} size="sm" />
                <h1 className="text-2xl font-extrabold text-[var(--neu-text)]">
                  {finishedResult.passedPassingGrade
                    ? 'Melampaui Ambang Batas Simulasi!'
                    : 'Simulasi Selesai — Terus Tingkatkan!'}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--neu-text-muted)]">
                  Mode: {finishedResult.mode} · {finishedResult.ruleLabel} · Durasi:{' '}
                  <span className="font-mono-num font-semibold">
                    {formatClock(finishedResult.durationUsedSeconds)}
                  </span>
                </p>
              </div>
            </div>

            <div className="neu-inset p-5 rounded-2xl text-center min-w-[190px]">
              <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Skor Total Simulasi</p>
              <p className="font-mono-num text-4xl font-extrabold text-[#176B45] dark:text-[#2EB875] mt-1">
                {finishedResult.totalScore}
              </p>
              <p className="font-mono-num text-xs text-[var(--neu-text-muted)] mt-0.5">
                dari maksimal {finishedResult.maxTotalScore}
              </p>
            </div>
          </div>

          {/* Score Breakdown */}
          {(() => {
            const matchedPreset = EXAM_RULE_PRESETS.find(
              (p) => p.config.ruleLabel === finishedResult.ruleLabel
            )?.config;
            const pgTargets = finishedResult.passingTargets ?? {
              twk: matchedPreset?.passingGradeTWK ?? DEFAULT_EXAM_CONFIG.passingGradeTWK,
              tiu: matchedPreset?.passingGradeTIU ?? DEFAULT_EXAM_CONFIG.passingGradeTIU,
              tkp: matchedPreset?.passingGradeTKP ?? DEFAULT_EXAM_CONFIG.passingGradeTKP,
            };

            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {finishedResult.twkTotal > 0 && (
                  <div className="neu-card-sm p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Nilai TWK</p>
                    <p className="font-mono-num text-2xl font-extrabold text-[var(--neu-text)]">
                      {finishedResult.twkScore}
                    </p>
                    <p className="text-xs text-[var(--neu-text-muted)] font-mono-num">
                      Benar {finishedResult.twkCorrect} · Salah {finishedResult.twkWrong}
                    </p>
                    <p className="text-xs font-mono-num">
                      <span className="text-[var(--neu-text-muted)]">
                        Skor Min. PG: <strong className="text-[var(--neu-text)]">{pgTargets.twk}</strong> ·{' '}
                      </span>
                      <span
                        className={`font-bold ${
                          finishedResult.passingBreakdown.twk
                            ? 'text-[#176B45] dark:text-[#7CE0AD]'
                            : 'text-[#C8641E] dark:text-[#F4A261]'
                        }`}
                      >
                        {finishedResult.passingBreakdown.twk ? 'Memenuhi PG' : 'Di bawah PG'}
                      </span>
                    </p>
                  </div>
                )}

                {finishedResult.tiuTotal > 0 && (
                  <div className="neu-card-sm p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Nilai TIU</p>
                    <p className="font-mono-num text-2xl font-extrabold text-[var(--neu-text)]">
                      {finishedResult.tiuScore}
                    </p>
                    <p className="text-xs text-[var(--neu-text-muted)] font-mono-num">
                      Benar {finishedResult.tiuCorrect} · Salah {finishedResult.tiuWrong}
                    </p>
                    <p className="text-xs font-mono-num">
                      <span className="text-[var(--neu-text-muted)]">
                        Skor Min. PG: <strong className="text-[var(--neu-text)]">{pgTargets.tiu}</strong> ·{' '}
                      </span>
                      <span
                        className={`font-bold ${
                          finishedResult.passingBreakdown.tiu
                            ? 'text-[#176B45] dark:text-[#7CE0AD]'
                            : 'text-[#C8641E] dark:text-[#F4A261]'
                        }`}
                      >
                        {finishedResult.passingBreakdown.tiu ? 'Memenuhi PG' : 'Di bawah PG'}
                      </span>
                    </p>
                  </div>
                )}

                {finishedResult.tkpTotal > 0 && (
                  <div className="neu-card-sm p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-[var(--neu-text-muted)]">
                      Nilai TKP (Bobot 1–5)
                    </p>
                    <p className="font-mono-num text-2xl font-extrabold text-[var(--neu-text)]">
                      {finishedResult.tkpScore}
                    </p>
                    <p className="text-xs text-[var(--neu-text-muted)] font-mono-num">
                      Maks {finishedResult.tkpMaxScore} dari {finishedResult.tkpTotal} soal
                    </p>
                    <p className="text-xs font-mono-num">
                      <span className="text-[var(--neu-text-muted)]">
                        Skor Min. PG: <strong className="text-[var(--neu-text)]">{pgTargets.tkp}</strong> ·{' '}
                      </span>
                      <span
                        className={`font-bold ${
                          finishedResult.passingBreakdown.tkp
                            ? 'text-[#176B45] dark:text-[#7CE0AD]'
                            : 'text-[#C8641E] dark:text-[#F4A261]'
                        }`}
                      >
                        {finishedResult.passingBreakdown.tkp ? 'Memenuhi PG' : 'Di bawah PG'}
                      </span>
                    </p>
                  </div>
                )}

                <div className="neu-card-sm p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[var(--neu-text-muted)]">
                    Ringkasan Pengerjaan
                  </p>
                  <p className="font-mono-num text-2xl font-extrabold text-[#269B63]">
                    {finishedResult.accuracyPercent}%
                  </p>
                  <p className="text-xs text-[var(--neu-text-muted)] font-mono-num">
                    Dijawab {finishedResult.answeredCount}/{finishedResult.totalQuestions} · Kosong{' '}
                    {finishedResult.unansweredCount}
                  </p>
                </div>
              </div>
            );
          })()}

          <div className="neu-inset p-4 rounded-xl text-xs text-[var(--neu-text-muted)] leading-relaxed">
            <strong className="text-[var(--neu-text)]">Catatan Penting:</strong> Skor di atas adalah
            hasil simulasi latihan internal berdasarkan konfigurasi acuan yang dipilih dan{' '}
            <strong className="text-[var(--neu-text)]">bukan merupakan hasil seleksi resmi CPNS 2027</strong>.
            Ambang batas resmi ditetapkan oleh Pemerintah saat pengumuman seleksi dibuka.
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setFinishedResult(null);
                setReviewQuestionIdx(null);
              }}
              className="neu-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Simulasi Baru</span>
            </button>
            <button
              type="button"
              onClick={onGoToMaterials}
              className="neu-btn px-5 py-2.5 text-sm font-semibold"
            >
              Pelajari Materi Terkait
            </button>
          </div>
        </div>

        {/* Post-Simulation Answer & Explanation Review */}
        {reviewQ && reviewQuestionIdx !== null && (
          <div className="neu-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[var(--neu-text)]">
                Tinjauan Pembahasan Simulasi ({reviewQuestionIdx + 1}/{finishedResult.questionIds.length})
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={reviewQuestionIdx <= 0}
                  onClick={() => setReviewQuestionIdx((i) => Math.max(0, (i ?? 0) - 1))}
                  className="neu-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={reviewQuestionIdx >= finishedResult.questionIds.length - 1}
                  onClick={() =>
                    setReviewQuestionIdx((i) =>
                      Math.min(finishedResult.questionIds.length - 1, (i ?? 0) + 1)
                    )
                  }
                  className="neu-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-xs text-[var(--neu-text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[5px] neu-nav-answered inline-block shrink-0" aria-hidden="true" />
                Dijawab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[5px] neu-nav-review inline-block shrink-0" aria-hidden="true" />
                Meninjau
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded-[5px] neu-btn inline-block shrink-0" aria-hidden="true" />
                Kosong
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-1">
              {finishedResult.questionIds.map((qId, idx) => {
                const ans = finishedResult.answers[qId];
                const isReviewing = idx === reviewQuestionIdx;
                const isAnswered = ans !== undefined;
                return (
                  <button
                    key={qId}
                    type="button"
                    onClick={() => setReviewQuestionIdx(idx)}
                    className={`font-mono-num w-8 h-8 rounded-lg text-xs font-bold ${
                      isReviewing
                        ? 'neu-nav-review'
                        : isAnswered
                        ? 'neu-nav-answered'
                        : 'neu-btn'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3 border-t border-[var(--neu-border)] pt-4">
              <p className="text-xs font-semibold text-[#269B63]">
                {reviewQ.id} · {reviewQ.category} · {reviewQ.subcategory}
              </p>
              <p className="text-sm sm:text-base font-medium text-[var(--neu-text)]">{reviewQ.question}</p>
              {reviewQ.tablePrompt && <QuestionTable data={reviewQ.tablePrompt} />}
              {reviewQ.figural && <FiguralDiagram figural={reviewQ.figural} />}

              <div className="space-y-2">
                {reviewQ.options.map((opt, optIdx) => {
                  const isUser = reviewAns === optIdx;
                  const isCorrect =
                    reviewQ.category === 'TKP'
                      ? reviewQ.tkpWeights?.[optIdx] === 5
                      : reviewQ.correctIndex === optIdx;
                  return (
                    <div
                      key={optIdx}
                      className={`px-4 py-2.5 rounded-xl text-sm flex items-center justify-between gap-3 ${
                        isCorrect
                          ? 'neu-inset ring-2 ring-[#279B65] font-semibold'
                          : isUser
                          ? 'neu-inset ring-2 ring-[#D9534F]'
                          : 'neu-card-sm'
                      }`}
                    >
                      <span>
                        <strong>{String.fromCharCode(65 + optIdx)}.</strong> {opt}
                      </span>
                      <span className="text-xs font-mono-num shrink-0">
                        {reviewQ.category === 'TKP'
                          ? `Skor ${reviewQ.tkpWeights?.[optIdx]}${isUser ? ' (Pilihan Anda)' : ''}`
                          : isCorrect
                          ? 'Kunci'
                          : isUser
                          ? 'Pilihan Anda'
                          : ''}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="neu-inset p-4 rounded-xl text-sm text-[var(--neu-text)] space-y-1.5">
                <p className="font-bold text-[#176B45] dark:text-[#7CE0AD]">Pembahasan:</p>
                <p>{reviewQ.explanation}</p>
                {reviewQ.explanationVisual && (
                  <ExplanationDiagram
                    visual={reviewQ.explanationVisual}
                    figural={reviewQ.figural}
                    correctIndex={reviewQ.correctIndex}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ACTIVE CAT EXAM INTERFACE
  if (activeSession) {
    const qId = activeSession.questionIds[activeSession.currentIndex];
    const currentQ = QUESTION_MAP[qId];
    const selectedOpt = activeSession.answers[qId];
    const isFlagged = activeSession.flaggedIds.includes(qId);
    const answeredCount = Object.keys(activeSession.answers).length;
    const isLowTime = activeSession.remainingSeconds <= 300;

    const setAnswer = (optIdx: number) => {
      soundFX.click(soundEnabled);
      onUpdateActiveSession({
        ...activeSession,
        answers: { ...activeSession.answers, [qId]: optIdx },
        lastUpdatedAt: new Date().toISOString(),
      });
    };

    const clearAnswer = () => {
      soundFX.click(soundEnabled);
      const nextAnswers = { ...activeSession.answers };
      delete nextAnswers[qId];
      onUpdateActiveSession({
        ...activeSession,
        answers: nextAnswers,
        lastUpdatedAt: new Date().toISOString(),
      });
    };

    const toggleFlag = () => {
      soundFX.click(soundEnabled);
      const exists = activeSession.flaggedIds.includes(qId);
      const nextFlags = exists
        ? activeSession.flaggedIds.filter((id) => id !== qId)
        : [...activeSession.flaggedIds, qId];
      onUpdateActiveSession({
        ...activeSession,
        flaggedIds: nextFlags,
        lastUpdatedAt: new Date().toISOString(),
      });
    };

    const goToIndex = (nextIdx: number) => {
      soundFX.click(soundEnabled);
      onUpdateActiveSession({
        ...activeSession,
        currentIndex: Math.max(0, Math.min(activeSession.questionIds.length - 1, nextIdx)),
        lastUpdatedAt: new Date().toISOString(),
      });
    };

    return (
      <div className="space-y-5">
        {/* Sticky Top Exam Header */}
        <div className="neu-card p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <OwlMascot mood="thinking" size={44} />
            <div>
              <p className="text-sm font-extrabold text-[var(--neu-text)]">
                Simulasi CAT {activeSession.config.mode}
              </p>
              <p className="text-xs text-[var(--neu-text-muted)] font-mono-num">
                Terjawab {answeredCount}/{activeSession.questionIds.length} · Ditandai{' '}
                {activeSession.flaggedIds.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`neu-inset px-4 py-2 rounded-xl flex items-center gap-2 font-mono-num text-base font-extrabold ${
                isLowTime ? 'text-[#D9534F]' : 'text-[#176B45] dark:text-[#7CE0AD]'
              }`}
              aria-live="polite"
            >
              <Clock className="w-4 h-4" />
              <span>{formatClock(activeSession.remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={() => setConfirmFinishModal(true)}
              className="neu-btn-primary px-4 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap"
            >
              Akhiri Ujian
            </button>
          </div>
        </div>

        {/* Main Exam Grid */}
        {currentQ && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8 neu-card p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--neu-border)] pb-3">
                <div className="text-xs font-bold text-[#269B63]">
                  Soal No. {activeSession.currentIndex + 1} · {currentQ.category} ·{' '}
                  <span className="text-[var(--neu-text-muted)] font-semibold">
                    {currentQ.subcategory}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleFlag}
                  className={`neu-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold ${
                    isFlagged ? 'neu-btn-active text-[#B87314] dark:text-[#F6C873]' : ''
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{isFlagged ? 'Ditandai Tinjau' : 'Tandai Soal'}</span>
                </button>
              </div>

              <p className="text-base sm:text-lg font-medium leading-relaxed text-[var(--neu-text)]">
                {currentQ.question}
              </p>

              {currentQ.tablePrompt && <QuestionTable data={currentQ.tablePrompt} />}
              {currentQ.figural && <FiguralDiagram figural={currentQ.figural} />}

              <div className="space-y-3">
                {currentQ.options.map((optText, optIdx) => {
                  const chosen = selectedOpt === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setAnswer(optIdx)}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl flex items-start gap-3 text-sm sm:text-base transition ${
                        chosen
                          ? 'neu-btn-active ring-2 ring-[#269B63] font-semibold text-[#176B45] dark:text-[#7CE0AD]'
                          : 'neu-btn'
                      }`}
                    >
                      <span
                        className={`font-mono-num font-bold shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs ${
                          chosen ? 'bg-[#269B63] text-white' : 'neu-inset-sm'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="flex-1 leading-snug">{optText}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--neu-border)]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeSession.currentIndex === 0}
                    onClick={() => goToIndex(activeSession.currentIndex - 1)}
                    className="neu-btn inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>

                  {selectedOpt !== undefined && (
                    <button
                      type="button"
                      onClick={clearAnswer}
                      className="neu-btn px-3 py-2.5 text-xs font-semibold text-[var(--neu-text-muted)]"
                    >
                      Kosongkan
                    </button>
                  )}
                </div>

                {activeSession.currentIndex < activeSession.questionIds.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToIndex(activeSession.currentIndex + 1)}
                    className="neu-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmFinishModal(true)}
                    className="neu-btn-primary px-5 py-2.5 text-sm font-semibold"
                  >
                    Selesai & Nilai
                  </button>
                )}
              </div>
            </div>

            {/* Number Grid */}
            <aside className="lg:col-span-4 neu-card p-5 space-y-4">
              <h2 className="text-sm font-bold text-[var(--neu-text)]">Navigasi Nomor Soal</h2>

              <div className="flex flex-wrap gap-3 text-xs text-[var(--neu-text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-[5px] neu-nav-answered inline-block shrink-0" aria-hidden="true" />
                  Dijawab
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-[5px] neu-nav-review inline-block shrink-0" aria-hidden="true" />
                  Meninjau
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-[5px] neu-btn inline-block shrink-0" aria-hidden="true" />
                  Kosong
                </span>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-5 gap-2 max-h-[260px] lg:max-h-[420px] overflow-y-auto p-1">
                {activeSession.questionIds.map((id, idx) => {
                  const isCurrent = idx === activeSession.currentIndex;
                  const isAns = activeSession.answers[id] !== undefined;
                  const flagged = activeSession.flaggedIds.includes(id);
                  const isReviewing = isCurrent || flagged;

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => goToIndex(idx)}
                      className={`font-mono-num h-9 rounded-xl text-xs font-bold relative ${
                        isReviewing
                          ? `neu-nav-review ${isCurrent ? 'ring-2 ring-[#269B63]/65' : ''}`
                          : isAns
                          ? 'neu-nav-answered'
                          : 'neu-btn'
                      }`}
                    >
                      {idx + 1}
                      {flagged && (
                        <span
                          className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#269B63]"
                          aria-label="Ditandai tinjau"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* Finish Confirmation Modal */}
        {confirmFinishModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
          >
            <div className="neu-card w-full max-w-md max-h-[90dvh] overflow-y-auto p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-[#E6A23C] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-[var(--neu-text)]">
                    Akhiri Simulasi CAT?
                  </h3>
                  <p className="text-sm text-[var(--neu-text-muted)]">
                    Anda telah menjawab{' '}
                    <strong className="text-[var(--neu-text)]">
                      {answeredCount} dari {activeSession.questionIds.length} soal
                    </strong>
                    . Masih ada {activeSession.questionIds.length - answeredCount} soal belum terjawab
                    dan {activeSession.flaggedIds.length} soal ditandai untuk ditinjau.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmFinishModal(false)}
                  className="neu-btn px-4 py-2 text-sm font-semibold"
                >
                  Lanjutkan Ujian
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam(activeSession)}
                  className="neu-btn-primary px-5 py-2 text-sm font-bold"
                >
                  Ya, Akhiri & Hitung Skor
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // LOBBY / CONFIGURATION SCREEN
  return (
    <div className="space-y-6">
      <div className="neu-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <OwlMascot mood="happy" size={84} />
          <div className="space-y-1.5">
            <h1 className="text-2xl font-extrabold text-[var(--neu-text)]">
              Simulasi Ujian CAT SKD
            </h1>
            <p className="text-sm text-[var(--neu-text-muted)] max-w-2xl">
              Rasakan pengalaman Computer Assisted Test lengkap dengan timer mundur, penandaan soal ragu-ragu, pemulihan sesi otomatis saat refresh, dan pembobotan nilai akurat.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => startSimulation('SKD')}
          className="neu-btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold whitespace-nowrap shrink-0"
        >
          <Play className="w-4 h-4" />
          <span>Mulai Simulasi SKD</span>
        </button>
      </div>

      {/* Mode Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="neu-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-[#269B63]">Simulasi Gabungan</p>
            <h2 className="text-lg font-extrabold text-[var(--neu-text)]">SKD Lengkap</h2>
            <p className="text-xs text-[var(--neu-text-muted)]">
              {config.twkCount} TWK + {config.tiuCount} TIU + {config.tkpCount} TKP · {config.durationMinutes} menit
            </p>
            <p className="text-[11px] font-mono-num font-semibold text-[#176B45] dark:text-[#7CE0AD]">
              Skor Min. PG: TWK {config.passingGradeTWK} · TIU {config.passingGradeTIU} · TKP {config.passingGradeTKP}
            </p>
          </div>
          <button
            type="button"
            onClick={() => startSimulation('SKD')}
            className="neu-btn-primary w-full py-2.5 text-sm font-semibold"
          >
            Mulai SKD ({config.twkCount + config.tiuCount + config.tkpCount} Soal)
          </button>
        </div>

        <div className="neu-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-[#269B63]">Fokus Subtes</p>
            <h2 className="text-lg font-extrabold text-[var(--neu-text)]">Simulasi TWK</h2>
            <p className="text-xs text-[var(--neu-text-muted)]">
              {config.twkCount} soal wawasan kebangsaan & konstitusi
            </p>
            <p className="text-[11px] font-mono-num font-semibold text-[#176B45] dark:text-[#7CE0AD]">
              Skor Min. PG TWK: {config.passingGradeTWK} (Maks {config.twkCount * config.twkCorrectPoints})
            </p>
          </div>
          <button
            type="button"
            onClick={() => startSimulation('TWK')}
            className="neu-btn w-full py-2.5 text-sm font-semibold text-[#176B45] dark:text-[#7CE0AD]"
          >
            Mulai TWK
          </button>
        </div>

        <div className="neu-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-[#269B63]">Fokus Subtes</p>
            <h2 className="text-lg font-extrabold text-[var(--neu-text)]">Simulasi TIU</h2>
            <p className="text-xs text-[var(--neu-text-muted)]">
              {config.tiuCount} soal verbal, numerik & figural
            </p>
            <p className="text-[11px] font-mono-num font-semibold text-[#176B45] dark:text-[#7CE0AD]">
              Skor Min. PG TIU: {config.passingGradeTIU} (Maks {config.tiuCount * config.tiuCorrectPoints})
            </p>
          </div>
          <button
            type="button"
            onClick={() => startSimulation('TIU')}
            className="neu-btn w-full py-2.5 text-sm font-semibold text-[#176B45] dark:text-[#7CE0AD]"
          >
            Mulai TIU
          </button>
        </div>

        <div className="neu-card p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-[#269B63]">Fokus Subtes</p>
            <h2 className="text-lg font-extrabold text-[var(--neu-text)]">Simulasi TKP</h2>
            <p className="text-xs text-[var(--neu-text-muted)]">
              {config.tkpCount} soal karakteristik pribadi (bobot 1–5)
            </p>
            <p className="text-[11px] font-mono-num font-semibold text-[#176B45] dark:text-[#7CE0AD]">
              Skor Min. PG TKP: {config.passingGradeTKP} (Maks {config.tkpCount * 5})
            </p>
          </div>
          <button
            type="button"
            onClick={() => startSimulation('TKP')}
            className="neu-btn w-full py-2.5 text-sm font-semibold text-[#176B45] dark:text-[#7CE0AD]"
          >
            Mulai TKP
          </button>
        </div>
      </div>

      {/* Configurable Rules & Presets */}
      <div className="neu-card p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[var(--neu-text)]">
              Konfigurasi Aturan & Ambang Batas Simulasi
            </h2>
            <p className="text-xs text-[var(--neu-text-muted)]">
              Pilih preset acuan sebelumnya atau sesuaikan jumlah soal, durasi, dan passing grade jika aturan resmi CPNS 2027 diperbarui.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCustomConfig((v) => !v)}
            className="neu-btn inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
          >
            <Sliders className="w-4 h-4 text-[#269B63]" />
            <span>{showCustomConfig ? 'Tutup Kustomisasi' : 'Atur Parameter Manual'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXAM_RULE_PRESETS.map((preset) => {
            const selected = config.ruleLabel === preset.config.ruleLabel;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setConfig(preset.config)}
                className={`text-left p-4 rounded-2xl transition ${
                  selected ? 'neu-btn-active ring-2 ring-[#269B63]' : 'neu-btn'
                }`}
              >
                <p className="text-sm font-bold text-[var(--neu-text)]">{preset.label}</p>
                <p className="text-xs text-[var(--neu-text-muted)] mt-1 leading-relaxed">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>

        {showCustomConfig && (
          <div className="neu-inset p-5 rounded-2xl grid grid-cols-2 sm:grid-cols-4 gap-4">
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Jumlah TWK</span>
              <input
                type="number"
                min={1}
                max={200}
                value={config.twkCount}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    twkCount: Math.max(1, Number(e.target.value) || 1),
                    ruleLabel: 'Konfigurasi Kustom Pengguna',
                  })
                }
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Jumlah TIU</span>
              <input
                type="number"
                min={1}
                max={200}
                value={config.tiuCount}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    tiuCount: Math.max(1, Number(e.target.value) || 1),
                    ruleLabel: 'Konfigurasi Kustom Pengguna',
                  })
                }
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Jumlah TKP</span>
              <input
                type="number"
                min={1}
                max={200}
                value={config.tkpCount}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    tkpCount: Math.max(1, Number(e.target.value) || 1),
                    ruleLabel: 'Konfigurasi Kustom Pengguna',
                  })
                }
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Durasi (Menit)</span>
              <input
                type="number"
                min={5}
                max={240}
                value={config.durationMinutes}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    durationMinutes: Math.max(5, Number(e.target.value) || 5),
                    ruleLabel: 'Konfigurasi Kustom Pengguna',
                  })
                }
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Skor Min. PG TWK</span>
              <input
                type="number"
                min={0}
                max={500}
                value={config.passingGradeTWK}
                onChange={(e) =>
                  setConfig({ ...config, passingGradeTWK: Math.max(0, Number(e.target.value) || 0) })
                }
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Skor Min. PG TIU</span>
              <input
                type="number"
                min={0}
                max={500}
                value={config.passingGradeTIU}
                onChange={(e) =>
                  setConfig({ ...config, passingGradeTIU: Math.max(0, Number(e.target.value) || 0) })
                }
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Skor Min. PG TKP</span>
              <input
                type="number"
                min={0}
                max={500}
                value={config.passingGradeTKP}
                onChange={(e) =>
                  setConfig({ ...config, passingGradeTKP: Math.max(0, Number(e.target.value) || 0) })
                }
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
            <label className="space-y-1 text-xs font-semibold text-[var(--neu-text-muted)]">
              <span>Poin Benar TWK/TIU</span>
              <input
                type="number"
                min={1}
                max={10}
                value={config.twkCorrectPoints}
                onChange={(e) => {
                  const v = Math.max(1, Number(e.target.value) || 5);
                  setConfig({ ...config, twkCorrectPoints: v, tiuCorrectPoints: v });
                }}
                className="neu-input w-full px-3 py-2 text-sm text-[var(--neu-text)]"
              />
            </label>
          </div>
        )}

        <p className="text-xs text-[var(--neu-text-muted)] leading-relaxed">{OFFICIAL_DISCLAIMER}</p>
      </div>
    </div>
  );
};
