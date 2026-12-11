import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Info,
  Search,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { ALL_MATERIALS } from '../data/materials';
import { OFFICIAL_DISCLAIMER, VERIFIED_REFERENCES } from '../data/config';
import type { Category, StudyModule } from '../types';
import { OwlMascot } from './OwlMascot';
import { FiguralDiagram } from './FiguralDiagram';
import { ExplanationDiagram } from './ExplanationDiagram';
import { QuestionTable } from './QuestionTable';

interface MateriViewProps {
  completedModules: string[];
  bookmarkedModules: string[];
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onStartPracticeFromMaterial: (category: Category, subcategory?: string) => void;
  initialModuleId?: string | null;
}

export const MateriView: React.FC<MateriViewProps> = ({
  completedModules,
  bookmarkedModules,
  onToggleComplete,
  onToggleBookmark,
  onStartPracticeFromMaterial,
  initialModuleId,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | Category>('ALL');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(initialModuleId || null);
  const [sampleSelections, setSampleSelections] = useState<Record<number, number>>({});
  const [sampleQuizIdx, setSampleQuizIdx] = useState(0);
  const [showReferences, setShowReferences] = useState(false);

  const selectedModule: StudyModule | undefined = useMemo(
    () => ALL_MATERIALS.find((m) => m.id === selectedId),
    [selectedId]
  );

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_MATERIALS.filter((m) => {
      if (categoryFilter !== 'ALL' && m.category !== categoryFilter) return false;
      if (onlyBookmarked && !bookmarkedModules.includes(m.id)) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        (m.group || '').toLowerCase().includes(q) ||
        m.concepts.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, onlyBookmarked, bookmarkedModules, searchQuery]);

  if (selectedModule) {
    const isCompleted = completedModules.includes(selectedModule.id);
    const isBookmarked = bookmarkedModules.includes(selectedModule.id);
    const quizList = [
      selectedModule.sampleQuestion,
      ...(selectedModule.extraSampleQuestions || []),
    ];
    const activeQuizIdx = Math.min(sampleQuizIdx, quizList.length - 1);
    const activeQuiz = quizList[activeQuizIdx];
    const activeChoice = sampleSelections[activeQuizIdx];

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              setSampleSelections({});
              setSampleQuizIdx(0);
            }}
            className="neu-btn inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold min-h-[42px]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Materi</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleBookmark(selectedModule.id)}
              className={`neu-btn inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold min-h-[42px] ${
                isBookmarked ? 'neu-btn-active text-[#269B63]' : ''
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              <span>{isBookmarked ? 'Disimpan' : 'Bookmark'}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(selectedModule.id)}
              className={`${
                isCompleted ? 'neu-btn text-[#176B45] dark:text-[#7CE0AD]' : 'neu-btn-primary'
              } inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold min-h-[42px]`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Sudah Dipelajari' : 'Tandai Selesai'}</span>
            </button>
          </div>
        </div>

        <article className="neu-card p-6 sm:p-8 space-y-6">
          <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--neu-border)] pb-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#269B63]">
                <span>{selectedModule.category}</span>
                {selectedModule.group && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{selectedModule.group}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[var(--neu-text-muted)]">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedModule.estimatedMinutes} menit baca
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-balance text-[var(--neu-text)]">
                {selectedModule.title}
              </h1>
              <p className="text-sm sm:text-base text-[var(--neu-text-muted)] leading-relaxed max-w-3xl">
                {selectedModule.summary}
              </p>
            </div>
            <OwlMascot mood={isCompleted ? 'proud' : 'advise'} size={80} />
          </header>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#176B45] dark:text-[#7CE0AD]">
              01. Tujuan Pembelajaran
            </h2>
            <ul className="space-y-1.5 text-sm sm:text-base text-[var(--neu-text)] list-disc pl-5">
              {selectedModule.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-[#176B45] dark:text-[#7CE0AD]">
              02. Penjelasan Konsep Inti
            </h2>
            <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-[var(--neu-text)]">
              {selectedModule.concepts.map((c, idx) => (
                <p key={idx}>{c}</p>
              ))}
            </div>
            {selectedModule.conceptVisuals && selectedModule.conceptVisuals.length > 0 && (
              <div className="grid grid-cols-1 gap-3 pt-1">
                {selectedModule.conceptVisuals.map((cv, idx) => (
                  <div key={idx} className="neu-inset p-4 rounded-2xl space-y-1.5">
                    <p className="text-xs sm:text-sm font-semibold text-[var(--neu-text)]">
                      {cv.caption}
                    </p>
                    {cv.tablePrompt && <QuestionTable data={cv.tablePrompt} />}
                    {cv.visual && (
                      <ExplanationDiagram
                        visual={cv.visual}
                        figural={cv.figural}
                        correctIndex={cv.correctIndex}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section className="neu-inset p-5 rounded-2xl space-y-2.5">
              <h2 className="text-sm font-bold text-[#176B45] dark:text-[#7CE0AD]">
                Poin Penting & Rangkuman
              </h2>
              <ul className="space-y-2 text-sm text-[var(--neu-text)] list-disc pl-4">
                {selectedModule.keyPoints.map((kp, idx) => (
                  <li key={idx}>{kp}</li>
                ))}
              </ul>
            </section>

            <section className="neu-inset p-5 rounded-2xl space-y-2.5">
              <h2 className="text-sm font-bold text-[#176B45] dark:text-[#7CE0AD]">
                {selectedModule.formulasOrStrategies ? 'Rumus, Strategi & Contoh' : 'Contoh Penerapan Nyata'}
              </h2>
              {selectedModule.formulasOrStrategies && (
                <ul className="space-y-2 text-sm font-medium text-[var(--neu-text)] list-disc pl-4">
                  {selectedModule.formulasOrStrategies.map((f, idx) => (
                    <li key={idx}>{f}</li>
                  ))}
                </ul>
              )}
              <ul className="space-y-2 text-sm text-[var(--neu-text-muted)] list-disc pl-4">
                {selectedModule.examples.map((ex, idx) => (
                  <li key={idx}>{ex}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="neu-card-sm p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[var(--neu-text)]">
                Uji Pemahaman Singkat{quizList.length > 1 ? ` (${activeQuizIdx + 1}/${quizList.length})` : ''}
              </h2>
              <span className="text-xs font-medium text-[var(--neu-text-muted)]">
                Pilih satu opsi untuk melihat pembahasan
              </span>
            </div>

            {quizList.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {quizList.map((qItem, qIdx) => {
                  const answered = sampleSelections[qIdx] !== undefined;
                  const isActive = qIdx === activeQuizIdx;
                  const isCorrectChoice =
                    answered &&
                    (qItem.tkpWeights
                      ? qItem.tkpWeights[sampleSelections[qIdx]] === 5
                      : sampleSelections[qIdx] === qItem.correctIndex);
                  return (
                    <button
                      key={qIdx}
                      type="button"
                      onClick={() => setSampleQuizIdx(qIdx)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                        isActive ? 'neu-btn-primary' : 'neu-btn'
                      }`}
                    >
                      <span>Soal {qIdx + 1}</span>
                      {answered && (
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isCorrectChoice ? 'bg-[#7CE0AD]' : 'bg-[#F4B860]'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <p className="text-sm sm:text-base font-medium text-[var(--neu-text)]">
              {activeQuiz.question}
            </p>
            {activeQuiz.tablePrompt && <QuestionTable data={activeQuiz.tablePrompt} />}
            {activeQuiz.figural && (
              <FiguralDiagram figural={activeQuiz.figural} />
            )}
            <div className="space-y-2.5">
              {activeQuiz.options.map((opt, idx) => {
                const chosen = activeChoice === idx;
                const revealed = activeChoice !== undefined;
                const isTkp = Boolean(activeQuiz.tkpWeights);
                const isCorrectOpt = isTkp
                  ? activeQuiz.tkpWeights?.[idx] === 5
                  : activeQuiz.correctIndex === idx;

                let btnClass = 'neu-btn';
                if (revealed && (isTkp || activeQuiz.correctIndex !== undefined)) {
                  if (isCorrectOpt) {
                    btnClass =
                      'neu-btn-active ring-2 ring-[#279B65] font-semibold text-[#176B45] dark:text-[#7CE0AD]';
                  } else if (chosen) {
                    btnClass = isTkp
                      ? 'neu-btn-active ring-2 ring-[#269B63] font-semibold'
                      : 'neu-btn-active ring-2 ring-[#D9534F] text-[#B8322E] dark:text-[#F48B88]';
                  }
                } else if (chosen) {
                  btnClass = 'neu-btn-active font-semibold text-[#176B45] dark:text-[#7CE0AD]';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setSampleSelections((prev) => ({ ...prev, [activeQuizIdx]: idx }))
                    }
                    className={`w-full text-left px-4 py-3 text-sm rounded-xl transition flex items-start justify-between gap-3 ${btnClass}`}
                  >
                    <span className="flex-1 leading-snug">{opt}</span>
                    {revealed && isTkp && activeQuiz.tkpWeights && (
                      <span className="font-mono-num text-xs font-bold shrink-0 text-[#269B63]">
                        Skor {activeQuiz.tkpWeights[idx]}
                      </span>
                    )}
                    {revealed && !isTkp && activeQuiz.correctIndex !== undefined && isCorrectOpt && (
                      <CheckCircle2 className="w-4 h-4 text-[#279B65] shrink-0 mt-0.5" />
                    )}
                    {revealed && !isTkp && activeQuiz.correctIndex !== undefined && chosen && !isCorrectOpt && (
                      <XCircle className="w-4 h-4 text-[#D9534F] shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {activeChoice !== undefined && (
              <div className="neu-inset p-4 rounded-xl space-y-2 text-sm">
                {activeQuiz.tkpWeights ? (
                  <p className="font-bold text-[#176B45] dark:text-[#7CE0AD]">
                    Pilihan Anda ({String.fromCharCode(65 + activeChoice)}) meraih Skor{' '}
                    {activeQuiz.tkpWeights[activeChoice]} · Pembobotan:{' '}
                    {activeQuiz.answerLabel}
                  </p>
                ) : activeQuiz.correctIndex !== undefined ? (
                  activeChoice === activeQuiz.correctIndex ? (
                    <p className="font-bold text-[#279B65]">
                      Tepat sekali! Kunci: {activeQuiz.answerLabel}
                    </p>
                  ) : (
                    <p className="font-bold text-[#D9534F]">
                      Belum tepat (pilihan Anda {String.fromCharCode(65 + activeChoice)}). Kunci:{' '}
                      {activeQuiz.answerLabel}
                    </p>
                  )
                ) : (
                  <p className="font-bold text-[#176B45] dark:text-[#7CE0AD]">
                    Kunci / Pembobotan: {activeQuiz.answerLabel}
                  </p>
                )}
                <p className="text-[var(--neu-text)] leading-relaxed">
                  {activeQuiz.explanation}
                </p>
                {activeQuiz.explanationVisual && (
                  <ExplanationDiagram
                    visual={activeQuiz.explanationVisual}
                    figural={activeQuiz.figural}
                    correctIndex={activeQuiz.correctIndex}
                  />
                )}
                {quizList.length > 1 && activeQuizIdx < quizList.length - 1 && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setSampleQuizIdx(activeQuizIdx + 1)}
                      className="neu-btn px-3.5 py-1.5 text-xs font-bold text-[#176B45] dark:text-[#7CE0AD]"
                    >
                      Lanjut ke Soal {activeQuizIdx + 2} →
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[var(--neu-border)]">
            <p className="text-xs text-[var(--neu-text-muted)]">
              <strong className="text-[var(--neu-text)]">Referensi:</strong> {selectedModule.referenceSource}
            </p>
            <button
              type="button"
              onClick={() =>
                onStartPracticeFromMaterial(selectedModule.category, selectedModule.subcategory)
              }
              className="neu-btn-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              Latihan Soal {selectedModule.subcategory || selectedModule.category}
            </button>
          </footer>
        </article>
      </div>
    );
  }

  const completedCount = completedModules.length;
  const progressPct = Math.round((completedCount / ALL_MATERIALS.length) * 100);

  return (
    <div className="space-y-6">
      <div className="neu-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <OwlMascot mood="advise" size={76} />
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--neu-text)]">
              Materi Pembelajaran SKD
            </h1>
            <p className="text-sm text-[var(--neu-text-muted)] max-w-2xl">
              {ALL_MATERIALS.length} modul terstruktur mencakup TWK (
              {ALL_MATERIALS.filter((m) => m.category === 'TWK').length} modul), TIU Verbal-Numerik-Figural (
              {ALL_MATERIALS.filter((m) => m.category === 'TIU').length} modul), dan TKP (
              {ALL_MATERIALS.filter((m) => m.category === 'TKP').length} modul).
            </p>
          </div>
        </div>

        <div className="w-full lg:w-auto lg:min-w-[240px] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-[var(--neu-text-muted)]">Progres Baca</span>
            <span className="font-mono-num text-[#176B45] dark:text-[#7CE0AD]">
              {completedCount}/{ALL_MATERIALS.length} modul ({progressPct}%)
            </span>
          </div>
          <div className="neu-progress-track h-2.5 w-full">
            <div className="neu-progress-fill h-full" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      {/* Validity Notice + Reference Toggle */}
      <div className="neu-card-sm p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--neu-text-muted)]">
            <Info className="w-4 h-4 text-[#269B63] shrink-0 mt-0.5" />
            <p>{OFFICIAL_DISCLAIMER}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowReferences((v) => !v)}
            className="neu-btn px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            {showReferences ? 'Tutup Sumber Referensi' : 'Lihat Sumber Resmi'}
          </button>
        </div>
        {showReferences && (
          <div className="neu-inset p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {VERIFIED_REFERENCES.map((ref, idx) => (
              <div key={idx} className="space-y-0.5">
                <p className="font-bold text-[var(--neu-text)]">{ref.title}</p>
                <p className="text-[var(--neu-text-muted)]">
                  {ref.publisher} · {ref.scope}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(['ALL', 'TWK', 'TIU', 'TKP'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl min-h-[40px] whitespace-nowrap ${
                categoryFilter === cat ? 'neu-btn-primary' : 'neu-btn'
              }`}
            >
              {cat === 'ALL' ? 'Semua Kategori' : cat}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlyBookmarked((b) => !b)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl min-h-[40px] ${
              onlyBookmarked ? 'neu-btn-active text-[#269B63]' : 'neu-btn'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Tersimpan ({bookmarkedModules.length})</span>
          </button>
        </div>

        <label className="relative block w-full md:w-72">
          <span className="sr-only">Cari materi pembelajaran</span>
          <Search className="w-4 h-4 text-[var(--neu-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik, rumus, atau pasal..."
            className="neu-input w-full pl-10 pr-4 py-2.5 text-sm"
          />
        </label>
      </div>

      {filteredModules.length === 0 ? (
        <div className="neu-card p-10 text-center flex flex-col items-center gap-4">
          <OwlMascot mood="thinking" size={88} />
          <div className="space-y-1">
            <p className="text-base font-bold text-[var(--neu-text)]">Materi Tidak Ditemukan</p>
            <p className="text-sm text-[var(--neu-text-muted)]">
              Coba ubah kata kunci pencarian atau nonaktifkan filter bookmark.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('ALL');
              setOnlyBookmarked(false);
              setSearchQuery('');
            }}
            className="neu-btn-primary px-4 py-2 text-sm font-semibold"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredModules.map((mod) => {
            const done = completedModules.includes(mod.id);
            const saved = bookmarkedModules.includes(mod.id);
            return (
              <div
                key={mod.id}
                className="neu-card p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#269B63]">
                      <span>{mod.category}</span>
                      {mod.group && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--neu-text-muted)] font-semibold">{mod.group}</span>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(mod.id)}
                      aria-label={saved ? 'Hapus bookmark materi' : 'Simpan bookmark materi'}
                      className="neu-btn p-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center"
                    >
                      {saved ? (
                        <BookmarkCheck className="w-4 h-4 text-[#269B63]" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-[var(--neu-text-muted)]" />
                      )}
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-[var(--neu-text)] leading-snug">
                    {mod.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--neu-text-muted)] line-clamp-3 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--neu-border)]">
                  <span className="text-xs font-medium text-[var(--neu-text-muted)] inline-flex items-center gap-1">
                    {done ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#279B65]" />
                        <span className="text-[#176B45] dark:text-[#7CE0AD] font-semibold">Selesai</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{mod.estimatedMinutes} mnt</span>
                      </>
                    )}
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(mod.id);
                      setSampleSelections({});
                      setSampleQuizIdx(0);
                    }}
                    className="neu-btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#176B45] dark:text-[#7CE0AD]"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Pelajari</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
