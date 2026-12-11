import React, { useMemo } from 'react';
import { Award, BarChart3, CheckCircle2, Trophy } from 'lucide-react';
import { DEFAULT_EXAM_CONFIG, EXAM_RULE_PRESETS } from '../data/config';
import { ALL_MATERIALS } from '../data/materials';
import type { Category, QuestionAttempt, SimulationHistoryItem } from '../types';
import { BrandLogo, OwlMascot } from './OwlMascot';

interface StatistikViewProps {
  attempts: QuestionAttempt[];
  simulations: SimulationHistoryItem[];
  completedModules: string[];
  onStartPracticeCategory: (cat: Category) => void;
  onStartSimulation: () => void;
}

export const StatistikView: React.FC<StatistikViewProps> = ({
  attempts,
  simulations,
  completedModules,
  onStartPracticeCategory,
  onStartSimulation,
}) => {
  const totalSolved = attempts.length;
  const totalSimulations = simulations.length;

  const avgSimScore = useMemo(() => {
    if (simulations.length === 0) return 0;
    const sum = simulations.reduce((acc, s) => acc + s.totalScore, 0);
    return Math.round(sum / simulations.length);
  }, [simulations]);

  const highestSimScore = useMemo(() => {
    if (simulations.length === 0) return 0;
    return Math.max(...simulations.map((s) => s.totalScore));
  }, [simulations]);

  const categoryStats = useMemo(() => {
    const cats: Category[] = ['TWK', 'TIU', 'TKP'];
    return cats.map((cat) => {
      const list = attempts.filter((a) => a.category === cat);
      const count = list.length;
      const optimal = list.filter((a) =>
        cat === 'TKP' ? a.scoreEarned >= 4 : a.isCorrect
      ).length;
      const accuracy = count > 0 ? Math.round((optimal / count) * 100) : 0;
      const avgTkp =
        cat === 'TKP' && count > 0
          ? (list.reduce((s, a) => s + a.scoreEarned, 0) / count).toFixed(2)
          : null;
      return { cat, count, optimal, accuracy, avgTkp };
    });
  }, [attempts]);

  const rankedCats = [...categoryStats].filter((c) => c.count > 0).sort((a, b) => b.accuracy - a.accuracy);
  const bestCat = rankedCats[0];
  const weakestCat = rankedCats.length > 1 ? rankedCats[rankedCats.length - 1] : rankedCats[0];

  const subcategoryRows = useMemo(() => {
    const map = new Map<string, { cat: Category; sub: string; total: number; ok: number }>();
    for (const a of attempts) {
      const key = `${a.category}::${a.subcategory}`;
      const curr = map.get(key) || { cat: a.category, sub: a.subcategory, total: 0, ok: 0 };
      curr.total += 1;
      if (a.category === 'TKP' ? a.scoreEarned >= 4 : a.isCorrect) {
        curr.ok += 1;
      }
      map.set(key, curr);
    }
    return Array.from(map.values()).sort((a, b) => a.ok / a.total - b.ok / b.total);
  }, [attempts]);

  // SVG line chart coordinates for up to last 10 simulations
  const chartSims = useMemo(() => [...simulations].slice(0, 10).reverse(), [simulations]);
  const maxChartScore = Math.max(100, ...chartSims.map((s) => s.maxTotalScore || 550));

  const achievements = [
    {
      title: 'Langkah Pertama',
      desc: 'Selesaikan minimal 10 soal latihan',
      unlocked: totalSolved >= 10,
    },
    {
      title: 'Pembelajar Tekun',
      desc: 'Selesaikan 5 modul materi pembelajaran',
      unlocked: completedModules.length >= 5,
    },
    {
      title: 'Pejuang Simulasi',
      desc: 'Selesaikan minimal 1 kali Simulasi CAT',
      unlocked: totalSimulations >= 1,
    },
    {
      title: 'Master 100 Soal',
      desc: 'Kerjakan 100 butir soal berbeda',
      unlocked: totalSolved >= 100,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="neu-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <OwlMascot mood={totalSimulations > 0 ? 'proud' : 'advise'} size={76} />
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--neu-text)]">
              Statistik & Analisis Performa Mendalam
            </h1>
            <p className="text-sm text-[var(--neu-text-muted)]">
              Pantau perkembangan nilai, kekuatan kategori, serta rekomendasi fokus belajar pribadi.
            </p>
          </div>
        </div>
        <BrandLogo variant="horizontal" mood="happy" size="sm" />
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Total Soal Dikerjakan</p>
          <p className="font-mono-num text-3xl font-extrabold text-[var(--neu-text)]">{totalSolved}</p>
        </div>
        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Total Simulasi CAT</p>
          <p className="font-mono-num text-3xl font-extrabold text-[var(--neu-text)]">{totalSimulations}</p>
        </div>
        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Rata-Rata Skor</p>
          <p className="font-mono-num text-3xl font-extrabold text-[#269B63]">{avgSimScore}</p>
        </div>
        <div className="neu-card p-5 space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">Skor Tertinggi</p>
          <p className="font-mono-num text-3xl font-extrabold text-[#176B45] dark:text-[#7CE0AD]">
            {highestSimScore}
          </p>
        </div>
      </div>

      {/* Category Mastery + Best/Weakest Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 neu-card p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--neu-text)]">
              Penguasaan per Kategori SKD
            </h2>
            <BarChart3 className="w-5 h-5 text-[#269B63]" />
          </div>

          <div className="space-y-4">
            {categoryStats.map((stat) => (
              <div key={stat.cat} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="text-[var(--neu-text)]">
                    {stat.cat} ({stat.count} soal dikerjakan)
                  </span>
                  <span className="font-mono-num text-[#176B45] dark:text-[#7CE0AD]">
                    {stat.accuracy}% {stat.avgTkp ? `· Rata skor ${stat.avgTkp}/5` : ''}
                  </span>
                </div>
                <div className="neu-progress-track h-3.5 w-full">
                  <div className="neu-progress-fill h-full" style={{ width: `${stat.accuracy}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="neu-inset p-4 rounded-2xl space-y-1">
              <p className="text-xs font-bold text-[#279B65]">Kategori Terbaik</p>
              <p className="text-lg font-extrabold text-[var(--neu-text)]">
                {bestCat ? `${bestCat.cat} (${bestCat.accuracy}%)` : 'Belum ada data'}
              </p>
              <p className="text-xs text-[var(--neu-text-muted)]">
                Pertahankan kecepatan dan ketelitian pada kategori ini.
              </p>
            </div>
            <div className="neu-inset p-4 rounded-2xl space-y-1">
              <p className="text-xs font-bold text-[#B87314] dark:text-[#F6C873]">
                Perlu Ditingkatkan
              </p>
              <p className="text-lg font-extrabold text-[var(--neu-text)]">
                {weakestCat ? `${weakestCat.cat} (${weakestCat.accuracy}%)` : 'Belum ada data'}
              </p>
              <button
                type="button"
                onClick={() => onStartPracticeCategory(weakestCat ? weakestCat.cat : 'TIU')}
                className="text-xs font-bold text-[#269B63] hover:underline pt-1"
              >
                Latih Kategori Ini →
              </button>
            </div>
          </div>
        </div>

        {/* Simulation Score Trend SVG Chart */}
        <div className="lg:col-span-5 neu-card p-6 space-y-4">
          <h2 className="text-base font-bold text-[var(--neu-text)]">
            Tren Nilai Simulasi CAT
          </h2>
          {chartSims.length === 0 ? (
            <div className="neu-inset p-6 rounded-2xl text-center flex flex-col items-center gap-3">
              <OwlMascot mood="encourage" size={76} />
              <p className="text-xs sm:text-sm text-[var(--neu-text-muted)]">
                Selesaikan satu kali simulasi CAT untuk melihat grafik perkembangan nilai Anda.
              </p>
              <button
                type="button"
                onClick={onStartSimulation}
                className="neu-btn-primary px-4 py-2 text-xs font-bold"
              >
                Mulai Simulasi Sekarang
              </button>
            </div>
          ) : (
            <div className="neu-inset p-4 rounded-2xl">
              <svg viewBox="0 0 360 160" className="w-full h-44 overflow-visible">
                {/* Baseline grid */}
                <line x1="20" y1="20" x2="340" y2="20" stroke="currentColor" strokeOpacity="0.1" />
                <line x1="20" y1="80" x2="340" y2="80" stroke="currentColor" strokeOpacity="0.1" />
                <line x1="20" y1="140" x2="340" y2="140" stroke="currentColor" strokeOpacity="0.15" />

                {chartSims.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#269B63"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={chartSims
                      .map((sim, idx) => {
                        const x = 25 + (idx / (chartSims.length - 1)) * 305;
                        const y = 140 - (sim.totalScore / maxChartScore) * 115;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}

                {chartSims.map((sim, idx) => {
                  const x =
                    chartSims.length === 1 ? 180 : 25 + (idx / (chartSims.length - 1)) * 305;
                  const y = 140 - (sim.totalScore / maxChartScore) * 115;
                  return (
                    <g key={sim.id}>
                      <circle cx={x} cy={y} r="5.5" fill="#269B63" stroke="#FFFFFF" strokeWidth="2" />
                      <text
                        x={x}
                        y={y - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="700"
                        fill="currentColor"
                      >
                        {sim.totalScore}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Achievements */}
          <div className="space-y-2.5 pt-2">
            <h3 className="text-sm font-bold text-[var(--neu-text)] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#E6A23C]" />
              <span>Pencapaian Belajar</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl text-xs space-y-0.5 ${
                    ach.unlocked ? 'neu-card-sm ring-1 ring-[#269B63]/40' : 'neu-inset-sm opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-[var(--neu-text)]">
                    {ach.unlocked ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#279B65] shrink-0" />
                    ) : (
                      <Trophy className="w-3.5 h-3.5 text-[var(--neu-text-muted)] shrink-0" />
                    )}
                    <span className="truncate">{ach.title}</span>
                  </div>
                  <p className="text-[11px] text-[var(--neu-text-muted)]">{ach.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subcategory Table & Simulation History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 neu-card p-6 space-y-4">
          <h2 className="text-base font-bold text-[var(--neu-text)]">
            Analisis per Subkategori (Terendah ke Tertinggi)
          </h2>
          {subcategoryRows.length === 0 ? (
            <p className="text-sm text-[var(--neu-text-muted)]">
              Kerjakan soal latihan terlebih dahulu untuk melihat analisis subkategori.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--neu-border)] text-[var(--neu-text-muted)]">
                    <th className="py-2 pr-3 font-semibold">Subkategori</th>
                    <th className="py-2 px-3 font-semibold text-right">Soal</th>
                    <th className="py-2 pl-3 font-semibold text-right">Ketepatan</th>
                  </tr>
                </thead>
                <tbody>
                  {subcategoryRows.slice(0, 12).map((row) => {
                    const pct = Math.round((row.ok / row.total) * 100);
                    return (
                      <tr key={`${row.cat}-${row.sub}`} className="border-b border-[var(--neu-border)]/60">
                        <td className="py-2.5 pr-3">
                          <span className="font-bold text-[#269B63] mr-1.5">{row.cat}</span>
                          <span className="text-[var(--neu-text)]">{row.sub}</span>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono-num">{row.total}</td>
                        <td className="py-2.5 pl-3 text-right font-mono-num font-bold text-[#176B45] dark:text-[#7CE0AD]">
                          {pct}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 neu-card p-6 space-y-4">
          <h2 className="text-base font-bold text-[var(--neu-text)]">Riwayat Simulasi CAT</h2>
          {simulations.length === 0 ? (
            <p className="text-sm text-[var(--neu-text-muted)]">
              Belum ada riwayat simulasi tersimpan di perangkat ini.
            </p>
          ) : (
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {simulations.map((sim) => {
                const matchedPreset = EXAM_RULE_PRESETS.find(
                  (p) => p.config.ruleLabel === sim.ruleLabel
                )?.config;
                const pg = sim.passingTargets ?? {
                  twk: matchedPreset?.passingGradeTWK ?? DEFAULT_EXAM_CONFIG.passingGradeTWK,
                  tiu: matchedPreset?.passingGradeTIU ?? DEFAULT_EXAM_CONFIG.passingGradeTIU,
                  tkp: matchedPreset?.passingGradeTKP ?? DEFAULT_EXAM_CONFIG.passingGradeTKP,
                };
                return (
                  <div key={sim.id} className="neu-inset p-4 rounded-2xl flex items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="text-sm font-bold text-[var(--neu-text)]">
                        Simulasi {sim.mode} · {sim.totalQuestions} Soal
                      </p>
                      <p className="text-xs text-[var(--neu-text-muted)] truncate">
                        {new Date(sim.completedAt).toLocaleString('id-ID')} ·{' '}
                        {sim.passedPassingGrade ? 'Memenuhi PG' : 'Belum Memenuhi PG'}
                      </p>
                      <p className="text-[11px] font-mono-num text-[var(--neu-text-muted)] flex flex-wrap gap-x-2.5 gap-y-0.5">
                        {sim.twkTotal > 0 && (
                          <span>
                            TWK {sim.twkScore} (Min. PG {pg.twk})
                          </span>
                        )}
                        {sim.tiuTotal > 0 && (
                          <span>
                            TIU {sim.tiuScore} (Min. PG {pg.tiu})
                          </span>
                        )}
                        {sim.tkpTotal > 0 && (
                          <span>
                            TKP {sim.tkpScore} (Min. PG {pg.tkp})
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono-num text-lg font-extrabold text-[#176B45] dark:text-[#7CE0AD]">
                        {sim.totalScore}
                      </p>
                      <p className="font-mono-num text-[11px] text-[var(--neu-text-muted)]">
                        Ketepatan {sim.accuracyPercent}%
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Study Modules Progress Summary */}
      <div className="neu-card p-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--neu-text)]">
          Progres Modul Materi: <strong className="font-mono-num">{completedModules.length}</strong> dari{' '}
          <strong className="font-mono-num">{ALL_MATERIALS.length}</strong> modul selesai dipelajari.
        </p>
        <button
          type="button"
          onClick={() => onStartPracticeCategory(weakestCat ? weakestCat.cat : 'TWK')}
          className="neu-btn px-4 py-2 text-xs font-bold text-[#176B45] dark:text-[#7CE0AD]"
        >
          Latihan Soal Rekomendasi
        </button>
      </div>
    </div>
  );
};
