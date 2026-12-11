import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Search,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/questions';
import type { Category, Difficulty, OwlMood, Question, QuestionAttempt } from '../types';
import { ExplanationDiagram } from './ExplanationDiagram';
import { FiguralDiagram } from './FiguralDiagram';
import { OwlMascot } from './OwlMascot';
import { QuestionTable } from './QuestionTable';

interface BankSoalViewProps {
  attemptsMap: Record<string, QuestionAttempt>;
  instantExplanation: boolean;
  onToggleInstantExplanation: () => void;
  onAnswerQuestion: (question: Question, selectedOption: number) => void;
  onToggleBookmark: (question: Question) => void;
  initialCategory?: 'ALL' | Category;
  initialSubcategory?: string;
  onOpenMaterialRef: (category: Category, materialTitle: string) => void;
}

type PracticeMode = 'all' | 'unanswered' | 'wrong' | 'bookmarked';

export const BankSoalView: React.FC<BankSoalViewProps> = ({
  attemptsMap,
  instantExplanation,
  onToggleInstantExplanation,
  onAnswerQuestion,
  onToggleBookmark,
  initialCategory = 'ALL',
  initialSubcategory = 'ALL',
  onOpenMaterialRef,
}) => {
  const [category, setCategory] = useState<'ALL' | Category>(initialCategory);
  const [subcategory, setSubcategory] = useState<string>(initialSubcategory || 'ALL');
  const [difficulty, setDifficulty] = useState<'ALL' | Difficulty>('ALL');
  const [mode, setMode] = useState<PracticeMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [localRevealed, setLocalRevealed] = useState<Record<string, boolean>>({});
  const [localSelected, setLocalSelected] = useState<Record<string, number>>({});
  const [sessionKeepIds, setSessionKeepIds] = useState<Record<string, boolean>>({});

  const catCounts = useMemo(() => {
    const counts = { ALL: ALL_QUESTIONS.length, TWK: 0, TIU: 0, TKP: 0 };
    ALL_QUESTIONS.forEach((q) => {
      counts[q.category] += 1;
    });
    return counts;
  }, []);

  const subcategories = useMemo(() => {
    const set = new Set<string>();
    ALL_QUESTIONS.forEach((q) => {
      if (category === 'ALL' || q.category === category) {
        set.add(q.subcategory);
      }
    });
    return Array.from(set);
  }, [category]);

  const filteredQuestions = useMemo(() => {
    const qText = searchQuery.trim().toLowerCase();
    const list = ALL_QUESTIONS.filter((q) => {
      if (category !== 'ALL' && q.category !== category) return false;
      if (subcategory !== 'ALL' && q.subcategory !== subcategory) return false;
      if (difficulty !== 'ALL' && q.difficulty !== difficulty) return false;
      const att = attemptsMap[q.id];
      const hasAnswered = Boolean(att && att.attempts > 0 && att.selectedOption >= 0);
      const keepInSession = Boolean(sessionKeepIds[q.id]);
      if (mode === 'unanswered' && hasAnswered && !keepInSession) return false;
      if (
        mode === 'wrong' &&
        !keepInSession &&
        (!hasAnswered || !att || att.isCorrect || (q.category === 'TKP' && att.scoreEarned === 5))
      )
        return false;
      if (mode === 'bookmarked' && !att?.bookmarked) return false;
      if (qText) {
        return (
          q.question.toLowerCase().includes(qText) ||
          q.subcategory.toLowerCase().includes(qText) ||
          q.id.toLowerCase().includes(qText)
        );
      }
      return true;
    });

    if (shuffleSeed === 0) return list;
    // Deterministic Fisher-Yates shuffle based on shuffleSeed
    const copy = [...list];
    let s = shuffleSeed * 9301 + 49297;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }, [category, subcategory, difficulty, mode, searchQuery, shuffleSeed, attemptsMap, sessionKeepIds]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredQuestions.length - 1));
  const activeQuestion = filteredQuestions[safeIdx];

  const activeAttempt = activeQuestion ? attemptsMap[activeQuestion.id] : undefined;
  const rawOption = activeQuestion
    ? localSelected[activeQuestion.id] ?? activeAttempt?.selectedOption
    : undefined;
  const chosenOption = rawOption !== undefined && rawOption >= 0 ? rawOption : undefined;
  const isRevealed = activeQuestion
    ? Boolean(
        localRevealed[activeQuestion.id] ||
          (instantExplanation && chosenOption !== undefined)
      )
    : false;

  const getOwlMood = (): OwlMood => {
    if (!activeQuestion || chosenOption === undefined || !isRevealed) return 'thinking';
    if (activeQuestion.category === 'TKP') {
      const score = activeQuestion.tkpWeights?.[chosenOption] ?? 0;
      return score >= 4 ? 'happy' : 'encourage';
    }
    return chosenOption === activeQuestion.correctIndex ? 'happy' : 'encourage';
  };

  const handleSelectOption = (optionIdx: number) => {
    if (!activeQuestion) return;
    setSessionKeepIds((prev) => (prev[activeQuestion.id] ? prev : { ...prev, [activeQuestion.id]: true }));
    setLocalSelected((prev) => ({ ...prev, [activeQuestion.id]: optionIdx }));
    if (instantExplanation) {
      setLocalRevealed((prev) => ({ ...prev, [activeQuestion.id]: true }));
    }
    onAnswerQuestion(activeQuestion, optionIdx);
  };

  return (
    <div className="space-y-6">
      {/* Header & Practice Config */}
      <div className="neu-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--neu-text)]">
              Bank Soal & Mode Latihan ({catCounts.ALL.toLocaleString('id-ID')} Butir)
            </h1>
            <p className="text-xs sm:text-sm text-[var(--neu-text-muted)]">
              {catCounts.TWK} TWK · {catCounts.TIU} TIU · {catCounts.TKP} TKP — Tersimpan otomatis di perangkat Anda.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleInstantExplanation}
              className={`neu-btn inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold min-h-[40px] ${
                instantExplanation ? 'neu-btn-active text-[#176B45] dark:text-[#7CE0AD]' : ''
              }`}
            >
              {instantExplanation ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span>Pembahasan Langsung: {instantExplanation ? 'Aktif' : 'Nonaktif'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setSessionKeepIds({});
                setCurrentIdx(0);
              }}
              className="neu-btn inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold min-h-[40px]"
            >
              <Shuffle className="w-4 h-4 text-[#269B63]" />
              <span>Acak Urutan Soal</span>
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <div>
            <label htmlFor="filter-cat" className="block text-xs font-semibold text-[var(--neu-text-muted)] mb-1">
              Kategori
            </label>
            <select
              id="filter-cat"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as 'ALL' | Category);
                setSubcategory('ALL');
                setSessionKeepIds({});
                setCurrentIdx(0);
              }}
              className="neu-input w-full px-3 py-2 text-sm"
            >
              <option value="ALL">Semua ({catCounts.ALL.toLocaleString('id-ID')})</option>
              <option value="TWK">TWK ({catCounts.TWK})</option>
              <option value="TIU">TIU ({catCounts.TIU})</option>
              <option value="TKP">TKP ({catCounts.TKP})</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-sub" className="block text-xs font-semibold text-[var(--neu-text-muted)] mb-1">
              Subkategori
            </label>
            <select
              id="filter-sub"
              value={subcategory}
              onChange={(e) => {
                setSubcategory(e.target.value);
                setSessionKeepIds({});
                setCurrentIdx(0);
              }}
              className="neu-input w-full px-3 py-2 text-sm"
            >
              <option value="ALL">Semua Subkategori</option>
              {subcategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-diff" className="block text-xs font-semibold text-[var(--neu-text-muted)] mb-1">
              Tingkat Kesulitan
            </label>
            <select
              id="filter-diff"
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as 'ALL' | Difficulty);
                setSessionKeepIds({});
                setCurrentIdx(0);
              }}
              className="neu-input w-full px-3 py-2 text-sm"
            >
              <option value="ALL">Semua Tingkat</option>
              <option value="Mudah">Mudah</option>
              <option value="Menengah">Menengah</option>
              <option value="Sulit">Sulit</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-mode" className="block text-xs font-semibold text-[var(--neu-text-muted)] mb-1">
              Mode Latihan
            </label>
            <select
              id="filter-mode"
              value={mode}
              onChange={(e) => {
                setMode(e.target.value as PracticeMode);
                setSessionKeepIds({});
                setCurrentIdx(0);
              }}
              className="neu-input w-full px-3 py-2 text-sm"
            >
              <option value="all">Semua Soal</option>
              <option value="unanswered">Belum Dikerjakan</option>
              <option value="wrong">Pernah Salah / Kurang Optimal</option>
              <option value="bookmarked">Soal Terbookmark</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-search" className="block text-xs font-semibold text-[var(--neu-text-muted)] mb-1">
              Cari ID / Kata Kunci
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--neu-text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="filter-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSessionKeepIds({});
                  setCurrentIdx(0);
                }}
                placeholder="TWK-012 / UUD..."
                className="neu-input w-full pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Empty State or Question Card */}
      {!activeQuestion ? (
        <div className="neu-card p-10 text-center flex flex-col items-center gap-4">
          <OwlMascot mood="advise" size={92} />
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[var(--neu-text)]">
              Belum Ada Soal Sesuai Filter
            </h2>
            <p className="text-sm text-[var(--neu-text-muted)]">
              Ubah filter kategori, tingkat kesulitan, atau mode latihan untuk menampilkan soal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCategory('ALL');
              setSubcategory('ALL');
              setDifficulty('ALL');
              setMode('all');
              setSearchQuery('');
              setSessionKeepIds({});
              setCurrentIdx(0);
            }}
            className="neu-btn-primary px-5 py-2.5 text-sm font-semibold"
          >
            Tampilkan Semua {catCounts.ALL.toLocaleString('id-ID')} Soal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Question Area */}
          <div className="lg:col-span-8 neu-card p-5 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--neu-border)] pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="font-mono-num font-bold text-[#176B45] dark:text-[#7CE0AD]">
                  {activeQuestion.id}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#269B63]">{activeQuestion.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--neu-text-muted)]">{activeQuestion.subcategory}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--neu-text-muted)]">{activeQuestion.difficulty}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono-num text-xs font-semibold text-[var(--neu-text-muted)]">
                  Soal {safeIdx + 1} dari {filteredQuestions.length}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeQuestion)}
                  aria-label="Bookmark soal ini"
                  className={`neu-btn p-2 min-w-[40px] min-h-[40px] flex items-center justify-center ${
                    activeAttempt?.bookmarked ? 'neu-btn-active text-[#269B63]' : ''
                  }`}
                >
                  {activeAttempt?.bookmarked ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <p className="text-base sm:text-lg font-medium leading-relaxed text-[var(--neu-text)]">
              {activeQuestion.question}
            </p>

            {activeQuestion.tablePrompt && <QuestionTable data={activeQuestion.tablePrompt} />}
            {activeQuestion.figural && <FiguralDiagram figural={activeQuestion.figural} />}

            {/* Options */}
            <div className="space-y-3">
              {activeQuestion.options.map((optText, optIdx) => {
                const letter = String.fromCharCode(65 + optIdx);
                const isSelected = chosenOption === optIdx;
                const isCorrectOpt =
                  activeQuestion.category === 'TKP'
                    ? activeQuestion.tkpWeights?.[optIdx] === 5
                    : activeQuestion.correctIndex === optIdx;

                let stateStyle = 'neu-btn';
                if (isRevealed) {
                  if (isCorrectOpt) {
                    stateStyle =
                      'neu-btn-active ring-2 ring-[#279B65] text-[#176B45] dark:text-[#7CE0AD] font-semibold';
                  } else if (isSelected) {
                    stateStyle =
                      'neu-btn-active ring-2 ring-[#D9534F] text-[#B8322E] dark:text-[#F48B88]';
                  }
                } else if (isSelected) {
                  stateStyle = 'neu-btn-active ring-2 ring-[#269B63] font-semibold';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(optIdx)}
                    className={`${stateStyle} w-full text-left px-4 py-3.5 rounded-2xl flex items-start gap-3 text-sm sm:text-base`}
                  >
                    <span className="font-mono-num font-bold shrink-0 w-7 h-7 rounded-lg neu-inset-sm flex items-center justify-center text-xs">
                      {letter}
                    </span>
                    <span className="flex-1 leading-snug">{optText}</span>
                    {isRevealed && activeQuestion.category === 'TKP' && (
                      <span className="font-mono-num text-xs font-bold shrink-0 text-[#269B63]">
                        Skor {activeQuestion.tkpWeights?.[optIdx]}
                      </span>
                    )}
                    {isRevealed && activeQuestion.category !== 'TKP' && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-[#279B65] shrink-0" />
                    )}
                    {isRevealed && activeQuestion.category !== 'TKP' && isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-[#D9534F] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Reveal Button when instant explanation is OFF */}
            {!instantExplanation && chosenOption !== undefined && !isRevealed && (
              <button
                type="button"
                onClick={() => setLocalRevealed((p) => ({ ...p, [activeQuestion.id]: true }))}
                className="neu-btn px-4 py-2.5 text-sm font-semibold text-[#176B45] dark:text-[#7CE0AD]"
              >
                Tampilkan Kunci & Pembahasan
              </button>
            )}

            {/* Explanation Box */}
            {isRevealed && chosenOption !== undefined && (
              <div className="neu-inset p-5 rounded-2xl space-y-3">
                <div className="flex items-start gap-4">
                  <OwlMascot mood={getOwlMood()} size={64} />
                  <div className="space-y-1 flex-1">
                    {activeQuestion.category === 'TKP' ? (
                      <p className="text-sm font-bold text-[#176B45] dark:text-[#7CE0AD]">
                        Pilihan Anda ({String.fromCharCode(65 + chosenOption)}) memperoleh Skor{' '}
                        {activeQuestion.tkpWeights?.[chosenOption]} dari maks 5
                      </p>
                    ) : chosenOption === activeQuestion.correctIndex ? (
                      <p className="text-sm font-bold text-[#279B65]">
                        Tepat sekali! Jawaban benar: {String.fromCharCode(65 + (activeQuestion.correctIndex ?? 0))}
                      </p>
                    ) : (
                      <p className="text-sm font-bold text-[#D9534F]">
                        Belum tepat. Jawaban Anda {String.fromCharCode(65 + chosenOption)}, kunci jawaban:{' '}
                        {String.fromCharCode(65 + (activeQuestion.correctIndex ?? 0))}
                      </p>
                    )}
                    <p className="text-sm text-[var(--neu-text)] leading-relaxed">
                      {activeQuestion.explanation}
                    </p>
                  </div>
                </div>

                {activeQuestion.explanationVisual && (
                  <ExplanationDiagram
                    visual={activeQuestion.explanationVisual}
                    figural={activeQuestion.figural}
                    correctIndex={activeQuestion.correctIndex}
                  />
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[var(--neu-border)] text-xs">
                  <p className="text-[var(--neu-text-muted)]">
                    <strong className="text-[var(--neu-text)]">Tips:</strong> {activeQuestion.tip}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenMaterialRef(activeQuestion.category, activeQuestion.materialRef)}
                    className="neu-btn px-3 py-1.5 font-semibold text-[#176B45] dark:text-[#7CE0AD] whitespace-nowrap shrink-0"
                  >
                    Buka Materi: {activeQuestion.materialRef}
                  </button>
                </div>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="neu-btn inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                type="button"
                disabled={safeIdx >= filteredQuestions.length - 1}
                onClick={() => setCurrentIdx((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                className="neu-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold disabled:opacity-40"
              >
                <span>Soal Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Side Navigator */}
          <aside className="lg:col-span-4 neu-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[var(--neu-text)]">Navigasi Nomor Soal</h2>
              <span className="font-mono-num text-xs text-[var(--neu-text-muted)]">
                Hal {Math.floor(safeIdx / 25) + 1}/{Math.max(1, Math.ceil(filteredQuestions.length / 25))}
              </span>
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

            <div className="grid grid-cols-5 gap-2">
              {filteredQuestions
                .slice(Math.floor(safeIdx / 25) * 25, Math.floor(safeIdx / 25) * 25 + 25)
                .map((q, offset) => {
                  const realIndex = Math.floor(safeIdx / 25) * 25 + offset;
                  const att = attemptsMap[q.id];
                  const isAnswered =
                    localSelected[q.id] !== undefined ||
                    Boolean(att && att.attempts > 0 && att.selectedOption >= 0);
                  const active = realIndex === safeIdx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(realIndex)}
                      className={`font-mono-num h-10 rounded-xl text-xs font-bold relative ${
                        active
                          ? 'neu-nav-review'
                          : isAnswered
                          ? 'neu-nav-answered'
                          : 'neu-btn'
                      }`}
                    >
                      {realIndex + 1}
                    </button>
                  );
                })}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                disabled={safeIdx < 25}
                onClick={() => setCurrentIdx(Math.max(0, Math.floor(safeIdx / 25) * 25 - 25))}
                className="neu-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
              >
                Halaman Prev
              </button>
              <button
                type="button"
                disabled={Math.floor(safeIdx / 25) * 25 + 25 >= filteredQuestions.length}
                onClick={() =>
                  setCurrentIdx(
                    Math.min(filteredQuestions.length - 1, Math.floor(safeIdx / 25) * 25 + 25)
                  )
                }
                className="neu-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-40"
              >
                Halaman Next
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
