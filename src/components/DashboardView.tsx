import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Play, RefreshCw, Target, TrendingUp, X } from 'lucide-react';
import { ALL_MATERIALS } from '../data/materials';
import { ALL_QUESTIONS } from '../data/questions';
import type {
  ActiveSimulationSession,
  AppSettings,
  Category,
  DailyActivity,
  NavTab,
  QuestionAttempt,
  SimulationHistoryItem,
} from '../types';
import { BrandLogo, OwlMascot } from './OwlMascot';

interface DashboardViewProps {
  settings: AppSettings;
  attempts: QuestionAttempt[];
  simulations: SimulationHistoryItem[];
  dailyActivities: DailyActivity[];
  completedModules: string[];
  activeSession: ActiveSimulationSession | null;
  onNavigate: (tab: NavTab) => void;
  onOpenMaterial: (moduleId: string) => void;
  onStartPracticeCategory: (cat: Category) => void;
}

const ENCOURAGING_MESSAGES = [
  'Satu sesi kali ini lebih dekat selangkah menuju NIP 2027.',
  'Atur strategimu untuk menjawab soal mana yang waktunya efisien',
  'Berdoa, Belajar, dan Percaya Diri',
  'Hilangkan Gugupmu dengan Berdoa',
  'Langkah kecil setiap hari lebih kuat daripada belajar semalam suntuk.',
  'Tenangkan hati, baca soal dengan teliti, dan percayai latihanmu.',
  'Jangan biarkan satu soal sulit mencuri waktu sepuluh soal mudah.',
  'Konsisten 30 menit hari ini lebih berarti daripada menunda hingga besok.',
  'Doa orang tua dan usahamu hari ini sedang berjalan beriringan.',
  'Salah saat latihan adalah guru terbaik agar benar saat ujian resmi.',
  'Kendalikan waktumu, maka kamu bisa mengendalikan ujian CAT.',
  'Bangga pada progresmu hari ini, sekecil apa pun itu.',
  'Passing grade bukan untuk ditakuti, melainkan dilampaui dengan strategi.',
  'Istirahatkan mata sejenak bila lelah, lalu lanjutkan dengan pikiran jernih.',
  'Semakin sering latihan simulasi, semakin tenang mentalmu di ruang CAT.',
  'Fokus pada soal di hadapanmu sekarang, bukan kekhawatiran nanti.',
  'Setiap soal yang dipahami hari ini memperbesar peluang lolos SKD.',
  'Awali dengan niat baik dan doa, lalu kerjakan dengan usaha terbaik.',
  'Kecepatan penting, tetapi ketelitian membaca inti soal jauh lebih menentukan.',
  'Kamu tidak harus sempurna hari ini, cukup lebih siap dari kemarin.',
  'Jangan bandingkan prosesmu dengan orang lain; jaga ritme belajarmu sendiri.',
  'Skor TKP tinggi lahir dari hati yang jujur melayani dan pikiran tenang.',
  'Kalau buntu di satu soal, tandai ragu-ragu dan amankan poin lain dulu.',
  'Ujian terberat adalah menjaga fokus dan ketenangan hingga menit terakhir.',
  'Niatkan ikhtiarmu untuk memberi pengabdian terbaik bagi negeri.',
  'Lelah itu wajar, berhenti jangan—tarik napas sejenak lalu lanjutkan lagi.',
  'Evaluasi kesalahan hari ini supaya tidak terulang di hari tes nanti.',
  'Percaya pada proses belajarmu, dan serahkan hasil terbaik pada Tuhan.',
  'Semangat pejuang NIP 2027—latihan hari ini adalah bekal masa depanmu!',
] as const;

export const DashboardView: React.FC<DashboardViewProps> = ({
  settings,
  attempts,
  simulations,
  dailyActivities,
  completedModules,
  activeSession,
  onNavigate,
  onOpenMaterial,
  onStartPracticeCategory,
}) => {
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayActivity = dailyActivities.find((d) => d.date === todayStr);
  const todaySolved = todayActivity?.questionsSolved ?? 0;
  const dailyTarget = Math.max(5, settings.dailyQuestionTarget);
  const dailyPct = Math.min(100, Math.round((todaySolved / dailyTarget) * 100));

  const totalSolved = attempts.length;
  const correctCount = attempts.filter((a) =>
    a.category === 'TKP' ? a.scoreEarned >= 4 : a.isCorrect
  ).length;
  const accuracyPct = totalSolved > 0 ? Math.round((correctCount / totalSolved) * 100) : 0;
  const latestSim = simulations[0];

  // Last 7 days trend for mini SVG chart
  const last7Days = useMemo(() => {
    const days: Array<{ label: string; solved: number }> = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const found = dailyActivities.find((a) => a.date === iso);
      days.push({
        label: d.toLocaleDateString('id-ID', { weekday: 'short' }),
        solved: found?.questionsSolved ?? 0,
      });
    }
    return days;
  }, [dailyActivities]);

  const maxDaySolved = Math.max(10, ...last7Days.map((d) => d.solved));

  // Recommend lowest accuracy category or unread modules
  const recommendedModules = useMemo(() => {
    const cats: Category[] = ['TWK', 'TIU', 'TKP'];
    const catScores = cats.map((c) => {
      const list = attempts.filter((a) => a.category === c);
      if (list.length === 0) return { cat: c, rate: -1 };
      const ok = list.filter((a) => (c === 'TKP' ? a.scoreEarned >= 4 : a.isCorrect)).length;
      return { cat: c, rate: ok / list.length };
    });
    catScores.sort((a, b) => a.rate - b.rate);
    const focusCat = catScores[0].cat;

    const unread = ALL_MATERIALS.filter((m) => !completedModules.includes(m.id));
    const prioritized = [
      ...unread.filter((m) => m.category === focusCat),
      ...unread.filter((m) => m.category !== focusCat),
      ...ALL_MATERIALS,
    ];
    const unique: typeof ALL_MATERIALS = [];
    const seen = new Set<string>();
    for (const m of prioritized) {
      if (!seen.has(m.id)) {
        seen.add(m.id);
        unique.push(m);
      }
      if (unique.length === 3) break;
    }
    return { focusCat, items: unique };
  }, [attempts, completedModules]);

  const recentActivities = useMemo(() => {
    return [...attempts]
      .sort((a, b) => new Date(b.lastAttemptAt).getTime() - new Date(a.lastAttemptAt).getTime())
      .slice(0, 5);
  }, [attempts]);

  const greetingHour = new Date().getHours();
  const greetingText =
    greetingHour < 11
      ? 'Selamat Pagi'
      : greetingHour < 15
      ? 'Selamat Siang'
      : greetingHour < 18
      ? 'Selamat Sore'
      : 'Selamat Malam';

  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [messageIdx, setMessageIdx] = useState(() =>
    greetingHour < 11 ? 0 : Math.floor(Math.random() * ENCOURAGING_MESSAGES.length)
  );

  const cycleMessage = () => {
    if (!bubbleOpen) {
      setBubbleOpen(true);
      return;
    }
    setMessageIdx((prev) => (prev + 1) % ENCOURAGING_MESSAGES.length);
  };

  return (
    <div className="space-y-6">
      {/* Resume interrupted simulation banner if any */}
      {activeSession && (
        <div className="neu-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ring-2 ring-[#269B63]/50">
          <div className="flex items-center gap-3">
            <OwlMascot mood="thinking" size={52} />
            <div>
              <p className="text-sm font-bold text-[#176B45] dark:text-[#7CE0AD]">
                Sesi Simulasi CAT Tersimpan ({activeSession.config.mode})
              </p>
              <p className="text-xs text-[var(--neu-text-muted)]">
                Terjawab {Object.keys(activeSession.answers).length}/{activeSession.questionIds.length} soal · Sisa waktu{' '}
                {Math.floor(activeSession.remainingSeconds / 60)} menit.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('simulasi')}
            className="neu-btn-primary px-4 py-2.5 text-xs sm:text-sm font-bold whitespace-nowrap"
          >
            Lanjutkan Simulasi
          </button>
        </div>
      )}

      {/* Bento Hero Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-8 neu-card p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="space-y-2 min-w-0">
              <BrandLogo variant="horizontal" mood="happy" size="sm" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-balance text-[var(--neu-text)] pt-1">
                {greetingText}, {settings.userName}!
              </h1>
              <p className="text-sm text-[var(--neu-text-muted)] max-w-xl leading-relaxed">
                Siapkan diri menghadapi SKD CPNS 2027 secara terukur dengan {ALL_MATERIALS.length} modul materi dan {ALL_QUESTIONS.length.toLocaleString('id-ID')} bank soal offline.
              </p>
            </div>
            <div className="relative flex flex-col items-center self-center sm:self-end shrink-0 sm:w-[232px]">
              {bubbleOpen && (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={cycleMessage}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      cycleMessage();
                    }
                  }}
                  title="Klik untuk ganti pesan penyemangat"
                  className="relative mb-3 w-full max-w-[260px] sm:max-w-[232px] neu-card-sm border border-[#269B63]/25 dark:border-[#7CE0AD]/25 px-3.5 py-2.5 text-center cursor-pointer select-none transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <button
                    type="button"
                    aria-label="Tutup pesan penyemangat"
                    onClick={(e) => {
                      e.stopPropagation();
                      setBubbleOpen(false);
                    }}
                    className="absolute top-1.5 right-1.5 p-0.5 rounded-md text-[var(--neu-text-muted)] hover:text-[var(--neu-text)] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <p className="text-xs font-semibold leading-snug text-[var(--neu-text)] pr-4">
                    “{ENCOURAGING_MESSAGES[messageIdx]}”
                  </p>
                  <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-[#176B45] dark:text-[#7CE0AD]">
                    <RefreshCw className="w-2.5 h-2.5" />
                    <span className="font-mono-num">
                      {messageIdx + 1}/{ENCOURAGING_MESSAGES.length}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 rotate-45 bg-[var(--neu-surface)] border-r border-b border-[#269B63]/25 dark:border-[#7CE0AD]/25"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={cycleMessage}
                aria-label="Tampilkan atau ganti pesan penyemangat"
                title={
                  bubbleOpen
                    ? 'Klik untuk ganti pesan penyemangat'
                    : 'Klik untuk menampilkan pesan penyemangat'
                }
                className="rounded-full p-1 transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <OwlMascot mood={dailyPct >= 100 ? 'proud' : 'happy'} size={104} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="neu-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm font-bold"
            >
              <BookOpen className="w-4 h-4" />
              <span>Mulai Belajar</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('simulasi')}
              className="neu-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#176B45] dark:text-[#7CE0AD]"
            >
              <Play className="w-4 h-4" />
              <span>Mulai Simulasi CAT</span>
            </button>
          </div>
        </div>

        {/* Daily Target Bento Card */}
        <div className="lg:col-span-4 neu-card p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#269B63]">Target Belajar Harian</p>
              <h2 className="font-mono-num text-3xl font-extrabold text-[var(--neu-text)] mt-1">
                {todaySolved} / {dailyTarget}
              </h2>
              <p className="text-xs text-[var(--neu-text-muted)]">soal diselesaikan hari ini</p>
            </div>
            <div className="neu-inset-sm p-2.5 rounded-xl text-[#269B63]">
              <Target className="w-5 h-5" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[var(--neu-text-muted)]">Progres Harian</span>
              <span className="font-mono-num text-[#176B45] dark:text-[#7CE0AD]">{dailyPct}%</span>
            </div>
            <div className="neu-progress-track h-3.5 w-full">
              <div className="neu-progress-fill h-full" style={{ width: `${dailyPct}%` }} />
            </div>
          </div>

          <p className="text-xs text-[var(--neu-text-muted)]">
            {dailyPct >= 100
              ? 'Target harian tercapai! Konsistensi adalah kunci lolos SKD.'
              : `Selesaikan ${Math.max(0, dailyTarget - todaySolved)} soal lagi untuk memenuhi target hari ini.`}
          </p>
        </div>
      </div>

      {/* KPI Bento Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Total Soal Dikerjakan</p>
          <p className="font-mono-num text-3xl font-extrabold text-[var(--neu-text)]">
            {totalSolved.toLocaleString('id-ID')}
          </p>
          <p className="text-xs text-[var(--neu-text-muted)]">
            dari {ALL_QUESTIONS.length.toLocaleString('id-ID')} bank soal
          </p>
        </div>

        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Ketepatan Jawaban</p>
          <p className="font-mono-num text-3xl font-extrabold text-[#269B63]">{accuracyPct}%</p>
          <p className="text-xs text-[var(--neu-text-muted)] font-mono-num">
            {correctCount} jawaban tepat / optimal
          </p>
        </div>

        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Nilai Simulasi Terakhir</p>
          <p className="font-mono-num text-3xl font-extrabold text-[var(--neu-text)]">
            {latestSim ? latestSim.totalScore : '—'}
          </p>
          <p className="text-xs text-[var(--neu-text-muted)]">
            {latestSim
              ? `${latestSim.mode} · ${latestSim.passedPassingGrade ? 'Melampaui PG' : 'Perlu Ditingkatkan'}`
              : 'Belum ada simulasi'}
          </p>
        </div>

        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Materi Selesai</p>
          <p className="font-mono-num text-3xl font-extrabold text-[var(--neu-text)]">
            {completedModules.length}/{ALL_MATERIALS.length}
          </p>
          <p className="text-xs text-[var(--neu-text-muted)]">modul TWK, TIU, TKP</p>
        </div>
      </div>

      {/* Chart + Recommendations + Recent Activity Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Weekly Learning Progress Chart */}
        <div className="lg:col-span-7 neu-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[var(--neu-text)]">
                Grafik Perkembangan Belajar (7 Hari)
              </h2>
              <p className="text-xs text-[var(--neu-text-muted)]">
                Jumlah soal latihan yang dikerjakan per hari
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('statistik')}
              className="neu-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Detail Statistik</span>
            </button>
          </div>

          <div className="neu-inset p-4 rounded-2xl">
            <div className="grid grid-cols-7 gap-2.5 items-end h-40">
              {last7Days.map((day, idx) => {
                const hPct = Math.max(6, Math.round((day.solved / maxDaySolved) * 100));
                return (
                  <div key={idx} className="flex flex-col items-center justify-end h-full gap-1.5">
                    <span className="font-mono-num text-[11px] font-bold text-[var(--neu-text-muted)]">
                      {day.solved}
                    </span>
                    <div className="w-full max-w-[34px] flex-1 flex items-end">
                      <div
                        className="w-full rounded-t-xl bg-gradient-to-t from-[#176B45] to-[#2EB875] transition-all duration-300"
                        style={{ height: `${hPct}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--neu-text-muted)]">
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Category Launchers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            {(['TWK', 'TIU', 'TKP'] as const).map((cat) => {
              const catTotal = ALL_QUESTIONS.filter((q) => q.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onStartPracticeCategory(cat)}
                  className="neu-btn p-3 text-left space-y-0.5"
                >
                  <p className="text-xs font-extrabold text-[#269B63]">Latihan {cat}</p>
                  <p className="text-[11px] text-[var(--neu-text-muted)]">{catTotal} butir siap uji</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recommendations & Recent Activity */}
        <div className="lg:col-span-5 space-y-5">
          <div className="neu-card p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[var(--neu-text)]">
                Rekomendasi Materi ({recommendedModules.focusCat})
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="text-xs font-bold text-[#269B63] hover:underline"
              >
                Semua
              </button>
            </div>

            <div className="space-y-2.5">
              {recommendedModules.items.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onOpenMaterial(mod.id)}
                  className="neu-btn w-full p-3.5 text-left flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#269B63]">
                      {mod.category} · {mod.estimatedMinutes} menit
                    </p>
                    <p className="text-sm font-bold text-[var(--neu-text)] truncate">{mod.title}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--neu-text-muted)] shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="neu-card p-6 space-y-3">
            <h2 className="text-base font-bold text-[var(--neu-text)]">Aktivitas Terbaru</h2>
            {recentActivities.length === 0 ? (
              <div className="neu-inset p-4 rounded-xl flex items-center gap-3">
                <OwlMascot mood="encourage" size={48} />
                <p className="text-xs text-[var(--neu-text-muted)]">
                  Belum ada riwayat soal dikerjakan. Mulai latihan pertama Anda dari Bank Soal atau Simulasi CAT!
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {recentActivities.map((act) => (
                  <li
                    key={act.questionId}
                    className="neu-inset-sm px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          act.isCorrect || (act.category === 'TKP' && act.scoreEarned >= 4)
                            ? 'text-[#279B65]'
                            : 'text-[#E6A23C]'
                        }`}
                      />
                      <span className="font-mono-num font-bold text-[var(--neu-text)]">
                        {act.questionId}
                      </span>
                      <span className="text-[var(--neu-text-muted)] truncate">{act.subcategory}</span>
                    </div>
                    <span className="font-mono-num font-bold text-[#176B45] dark:text-[#7CE0AD] shrink-0">
                      {act.category === 'TKP' ? `${act.scoreEarned}/5` : act.isCorrect ? 'Benar' : 'Ulangi'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
