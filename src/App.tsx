import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Home,
  Layers,
  Moon,
  Settings,
  Sun,
} from 'lucide-react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { BankSoalView } from './components/BankSoalView';
import { DashboardView } from './components/DashboardView';
import { MateriView } from './components/MateriView';
import { BrandLogo, OwlMascot } from './components/OwlMascot';
import { PengaturanView } from './components/PengaturanView';
import { OfflineBanner, PWAInstallButton, UpdatePromptToast } from './components/PWAInstallButton';
import { SimulasiCATView } from './components/SimulasiCATView';
import { SplashScreen } from './components/SplashScreen';
import { StatistikView } from './components/StatistikView';
import { ALL_MATERIALS } from './data/materials';
import {
  DEFAULT_SETTINGS,
  loadAppState,
  saveActiveSession,
  saveBookmarkedModules,
  saveCompletedModules,
  saveDailyActivity,
  saveQuestionAttempt,
  saveSettings,
  saveSimulationResult,
} from './lib/db';
import { soundFX } from './lib/sound';
import type {
  ActiveSimulationSession,
  AppSettings,
  BackupPayload,
  Category,
  DailyActivity,
  NavTab,
  Question,
  QuestionAttempt,
  SimulationHistoryItem,
} from './types';

const NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  mobileLabel: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Dashboard', mobileLabel: 'Beranda', icon: Home },
  { id: 'materi', label: 'Materi Belajar', mobileLabel: 'Materi', icon: BookOpen },
  { id: 'bank-soal', label: 'Bank Soal', mobileLabel: 'Soal', icon: Layers },
  { id: 'simulasi', label: 'Simulasi CAT', mobileLabel: 'CAT', icon: ClipboardCheck },
  { id: 'statistik', label: 'Statistik', mobileLabel: 'Statistik', icon: BarChart3 },
  { id: 'pengaturan', label: 'Pengaturan', mobileLabel: 'Atur', icon: Settings },
];

export default function App() {
  const [booting, setBooting] = useState(true);
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [simulations, setSimulations] = useState<SimulationHistoryItem[]>([]);
  const [dailyActivities, setDailyActivities] = useState<DailyActivity[]>([]);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [bookmarkedModules, setBookmarkedModules] = useState<string[]>([]);
  const [activeSession, setActiveSession] = useState<ActiveSimulationSession | null>(null);

  const [practiceInitialCat, setPracticeInitialCat] = useState<'ALL' | Category>('ALL');
  const [practiceInitialSub, setPracticeInitialSub] = useState<string>('ALL');
  const [selectedMaterialId, setSelectedMaterialId] = useState<string | null>(null);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError() {
      // Ignore registration failure in restricted environments
    },
  });

  useEffect(() => {
    let mounted = true;
    const minDelay = new Promise((r) => setTimeout(r, 450));
    Promise.all([loadAppState().catch(() => null), minDelay]).then(([loaded]) => {
      if (!mounted) return;
      if (loaded) {
        setSettings(loaded.settings);
        setAttempts(loaded.attempts);
        setSimulations(loaded.simulations);
        setDailyActivities(loaded.dailyActivities);
        setCompletedModules(loaded.completedModules);
        setBookmarkedModules(loaded.bookmarkedModules);
        setActiveSession(loaded.activeSession);
      }
      setBooting(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Apply theme & text scale globally
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const scaleVal =
      settings.textScale === 'small' ? '0.92' : settings.textScale === 'large' ? '1.1' : '1';
    root.style.setProperty('--app-font-scale', scaleVal);
  }, [settings.theme, settings.textScale]);

  const attemptsMap = useMemo(
    () => Object.fromEntries(attempts.map((a) => [a.questionId, a])),
    [attempts]
  );

  const handleUpdateSettings = useCallback((next: AppSettings) => {
    setSettings(next);
    saveSettings(next).catch(() => {});
  }, []);

  const handleAnswerQuestion = useCallback(
    (question: Question, selectedOption: number) => {
      const existing = attemptsMap[question.id];
      const isTkp = question.category === 'TKP';
      const scoreEarned = isTkp
        ? question.tkpWeights?.[selectedOption] ?? 0
        : selectedOption === question.correctIndex
        ? 5
        : 0;
      const isCorrect = isTkp ? scoreEarned >= 4 : selectedOption === question.correctIndex;

      if (isCorrect) soundFX.correct(settings.soundEnabled);
      else soundFX.wrong(settings.soundEnabled);

      const updated: QuestionAttempt = {
        questionId: question.id,
        category: question.category,
        subcategory: question.subcategory,
        selectedOption,
        isCorrect,
        scoreEarned,
        maxScore: 5,
        attempts: (existing?.attempts ?? 0) + 1,
        wrongAttempts: (existing?.wrongAttempts ?? 0) + (isCorrect ? 0 : 1),
        lastAttemptAt: new Date().toISOString(),
        bookmarked: existing?.bookmarked ?? false,
      };

      setAttempts((prev) => {
        const filtered = prev.filter((a) => a.questionId !== question.id);
        return [...filtered, updated];
      });
      saveQuestionAttempt(updated).catch(() => {});

      const todayStr = new Date().toISOString().slice(0, 10);
      setDailyActivities((prev) => {
        const curr = prev.find((d) => d.date === todayStr) || {
          date: todayStr,
          questionsSolved: 0,
          correctCount: 0,
          studyMinutes: 0,
        };
        const nextDay: DailyActivity = {
          ...curr,
          questionsSolved: curr.questionsSolved + 1,
          correctCount: curr.correctCount + (isCorrect ? 1 : 0),
          studyMinutes: curr.studyMinutes + 1,
        };
        saveDailyActivity(nextDay).catch(() => {});
        return [...prev.filter((d) => d.date !== todayStr), nextDay];
      });
    },
    [attemptsMap, settings.soundEnabled]
  );

  const handleToggleQuestionBookmark = useCallback(
    (question: Question) => {
      soundFX.click(settings.soundEnabled);
      const existing = attemptsMap[question.id];
      const updated: QuestionAttempt = existing
        ? { ...existing, bookmarked: !existing.bookmarked }
        : {
            questionId: question.id,
            category: question.category,
            subcategory: question.subcategory,
            selectedOption: -1,
            isCorrect: false,
            scoreEarned: 0,
            maxScore: 5,
            attempts: 0,
            wrongAttempts: 0,
            lastAttemptAt: new Date().toISOString(),
            bookmarked: true,
          };
      setAttempts((prev) => [...prev.filter((a) => a.questionId !== question.id), updated]);
      saveQuestionAttempt(updated).catch(() => {});
    },
    [attemptsMap, settings.soundEnabled]
  );

  const handleToggleModuleComplete = useCallback(
    (moduleId: string) => {
      soundFX.click(settings.soundEnabled);
      setCompletedModules((prev) => {
        const next = prev.includes(moduleId)
          ? prev.filter((id) => id !== moduleId)
          : [...prev, moduleId];
        saveCompletedModules(next).catch(() => {});
        return next;
      });
    },
    [settings.soundEnabled]
  );

  const handleToggleModuleBookmark = useCallback(
    (moduleId: string) => {
      soundFX.click(settings.soundEnabled);
      setBookmarkedModules((prev) => {
        const next = prev.includes(moduleId)
          ? prev.filter((id) => id !== moduleId)
          : [...prev, moduleId];
        saveBookmarkedModules(next).catch(() => {});
        return next;
      });
    },
    [settings.soundEnabled]
  );

  const handleUpdateActiveSession = useCallback((session: ActiveSimulationSession | null) => {
    setActiveSession(session);
    saveActiveSession(session).catch(() => {});
  }, []);

  const handleCompleteSimulation = useCallback((result: SimulationHistoryItem) => {
    setSimulations((prev) => [result, ...prev]);
    saveSimulationResult(result).catch(() => {});

    const todayStr = new Date().toISOString().slice(0, 10);
    setDailyActivities((prev) => {
      const curr = prev.find((d) => d.date === todayStr) || {
        date: todayStr,
        questionsSolved: 0,
        correctCount: 0,
        studyMinutes: 0,
      };
      const nextDay: DailyActivity = {
        ...curr,
        questionsSolved: curr.questionsSolved + result.answeredCount,
        correctCount: curr.correctCount + result.twkCorrect + result.tiuCorrect,
        studyMinutes: curr.studyMinutes + Math.max(1, Math.round(result.durationUsedSeconds / 60)),
      };
      saveDailyActivity(nextDay).catch(() => {});
      return [...prev.filter((d) => d.date !== todayStr), nextDay];
    });
  }, []);

  const handleDataImported = (payload: BackupPayload) => {
    setSettings(payload.settings);
    setAttempts(payload.attempts);
    setSimulations(payload.simulations);
    setDailyActivities(payload.dailyActivities);
    setCompletedModules(payload.completedModules);
    setBookmarkedModules(payload.bookmarkedModules);
    setActiveSession(null);
  };

  const handleDataReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setAttempts([]);
    setSimulations([]);
    setDailyActivities([]);
    setCompletedModules([]);
    setBookmarkedModules([]);
    setActiveSession(null);
  };

  const navigateTo = (tab: NavTab) => {
    soundFX.click(settings.soundEnabled);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMaterialByRef = (category: Category, materialTitle: string) => {
    const needle = materialTitle.toLowerCase();
    const baseNeedle = needle.split('(')[0].trim();
    const found =
      ALL_MATERIALS.find(
        (m) =>
          m.category === category &&
          (m.subcategory?.toLowerCase() === needle || m.title.toLowerCase().includes(needle))
      ) ||
      ALL_MATERIALS.find(
        (m) =>
          m.category === category &&
          ((m.subcategory && needle.includes(m.subcategory.toLowerCase())) ||
            m.title.toLowerCase().includes(baseNeedle) ||
            (m.subcategory === 'Analisis' && needle.includes('analitis')))
      ) ||
      ALL_MATERIALS.find((m) => m.category === category);
    setSelectedMaterialId(found?.id || null);
    navigateTo('materi');
  };

  return (
    <div className="app-shell bg-[var(--neu-bg)] text-[var(--neu-text)]">
      <SplashScreen visible={booting} />
      <OfflineBanner />
      <UpdatePromptToast
        needRefresh={needRefresh}
        onUpdate={() => updateServiceWorker(true)}
        onDismiss={() => setNeedRefresh(false)}
      />

      {/* Desktop & Tablet Sidebar Navigation (Scrollable when height is constrained) */}
      <aside className="app-sidebar flex-col w-60 lg:w-64 xl:w-72 shrink-0 p-3.5 lg:p-5 gap-4 sticky top-0 h-dvh">
        <div className="neu-card p-4 lg:p-5 flex flex-col justify-between h-full min-h-0 overflow-y-auto overscroll-contain gap-4">
          <div className="space-y-4">
            <div className="pb-3 border-b border-[var(--neu-border)]">
              <BrandLogo variant="horizontal" mood="happy" size="sm" />
            </div>

            <nav aria-label="Menu Utama" className="space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id !== 'materi') setSelectedMaterialId(null);
                      navigateTo(item.id);
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-bold rounded-2xl transition ${
                      active
                        ? 'neu-btn-primary'
                        : 'neu-btn text-[var(--neu-text)] hover:text-[#176B45] dark:hover:text-[#7CE0AD]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 pt-3 border-t border-[var(--neu-border)] shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--neu-text-muted)]">Tema</span>
              <button
                type="button"
                onClick={() =>
                  handleUpdateSettings({
                    ...settings,
                    theme: settings.theme === 'dark' ? 'light' : 'dark',
                  })
                }
                aria-label="Ubah mode terang atau gelap"
                className="neu-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
              >
                {settings.theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#E6A23C]" />
                    <span>Terang</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#176B45]" />
                    <span>Gelap</span>
                  </>
                )}
              </button>
            </div>
            <PWAInstallButton />
          </div>
        </div>
      </aside>

      {/* Phone Landscape Unified Top Bar (All 6 menus + theme + install in one slim row) */}
      <header className="app-landscape-topbar sticky top-0 z-30 bg-[var(--neu-bg)]/95 backdrop-blur-md min-h-[52px] py-1.5 items-center justify-between gap-2 border-b border-[var(--neu-border)]">
        <div className="flex items-center gap-1.5 shrink-0">
          <OwlMascot mood="happy" size={28} />
          <span className="hidden lg:inline text-xs font-extrabold tracking-tight text-[#176B45] dark:text-[#7CE0AD]">
            CAT 2027
          </span>
        </div>

        <nav aria-label="Menu Utama Landscape" className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id !== 'materi') setSelectedMaterialId(null);
                  navigateTo(item.id);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active
                    ? 'bg-[#269B63] text-white'
                    : 'text-[var(--neu-text)] hover:bg-[var(--neu-surface-alt)] hover:text-[#176B45] dark:hover:text-[#7CE0AD]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.mobileLabel}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={() =>
              handleUpdateSettings({
                ...settings,
                theme: settings.theme === 'dark' ? 'light' : 'dark',
              })
            }
            aria-label="Ganti tema"
            className="neu-btn p-2 min-w-[38px] min-h-[38px] flex items-center justify-center"
          >
            {settings.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#E6A23C]" />
            ) : (
              <Moon className="w-4 h-4 text-[#176B45]" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Portrait Compact Header */}
      <header className="app-mobile-header sticky top-0 z-30 bg-[var(--neu-bg)]/95 backdrop-blur-md h-14 items-center justify-between border-b border-[var(--neu-border)]">
        <BrandLogo variant="horizontal" mood="happy" size="sm" />
        <div className="flex items-center gap-2">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={() =>
              handleUpdateSettings({
                ...settings,
                theme: settings.theme === 'dark' ? 'light' : 'dark',
              })
            }
            aria-label="Ganti tema"
            className="neu-btn p-2 min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            {settings.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#E6A23C]" />
            ) : (
              <Moon className="w-4 h-4 text-[#176B45]" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="app-main-content flex-1 min-w-0 py-4 sm:py-5 lg:p-8 max-w-6xl w-full mx-auto">
        {activeTab === 'dashboard' && (
          <DashboardView
            settings={settings}
            attempts={attempts}
            simulations={simulations}
            dailyActivities={dailyActivities}
            completedModules={completedModules}
            activeSession={activeSession}
            onNavigate={navigateTo}
            onOpenMaterial={(modId) => {
              setSelectedMaterialId(modId);
              navigateTo('materi');
            }}
            onStartPracticeCategory={(cat) => {
              setPracticeInitialCat(cat);
              setPracticeInitialSub('ALL');
              navigateTo('bank-soal');
            }}
          />
        )}

        {activeTab === 'materi' && (
          <MateriView
            key={selectedMaterialId || 'list'}
            completedModules={completedModules}
            bookmarkedModules={bookmarkedModules}
            onToggleComplete={handleToggleModuleComplete}
            onToggleBookmark={handleToggleModuleBookmark}
            onStartPracticeFromMaterial={(cat, sub) => {
              setPracticeInitialCat(cat);
              setPracticeInitialSub(sub || 'ALL');
              navigateTo('bank-soal');
            }}
            initialModuleId={selectedMaterialId}
          />
        )}

        {activeTab === 'bank-soal' && (
          <BankSoalView
            key={`${practiceInitialCat}-${practiceInitialSub}`}
            attemptsMap={attemptsMap}
            instantExplanation={settings.instantExplanation}
            onToggleInstantExplanation={() =>
              handleUpdateSettings({
                ...settings,
                instantExplanation: !settings.instantExplanation,
              })
            }
            onAnswerQuestion={handleAnswerQuestion}
            onToggleBookmark={handleToggleQuestionBookmark}
            initialCategory={practiceInitialCat}
            initialSubcategory={practiceInitialSub}
            onOpenMaterialRef={openMaterialByRef}
          />
        )}

        {activeTab === 'simulasi' && (
          <SimulasiCATView
            defaultConfig={settings.examConfig}
            activeSession={activeSession}
            soundEnabled={settings.soundEnabled}
            onUpdateActiveSession={handleUpdateActiveSession}
            onCompleteSimulation={handleCompleteSimulation}
            onGoToMaterials={() => navigateTo('materi')}
          />
        )}

        {activeTab === 'statistik' && (
          <StatistikView
            attempts={attempts}
            simulations={simulations}
            completedModules={completedModules}
            onStartPracticeCategory={(cat) => {
              setPracticeInitialCat(cat);
              setPracticeInitialSub('ALL');
              navigateTo('bank-soal');
            }}
            onStartSimulation={() => navigateTo('simulasi')}
          />
        )}

        {activeTab === 'pengaturan' && (
          <PengaturanView
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onDataImported={handleDataImported}
            onDataReset={handleDataReset}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi Bawah"
        className="app-mobile-bottom-nav fixed bottom-0 left-0 right-0 z-40 bg-[var(--neu-bg)]/95 backdrop-blur-md border-t border-[var(--neu-border)] px-2 pt-1.5 pb-safe"
      >
        <div className="grid grid-cols-6 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id !== 'materi') setSelectedMaterialId(null);
                  navigateTo(item.id);
                }}
                className={`flex flex-col items-center justify-center min-h-[48px] rounded-xl transition ${
                  active
                    ? 'neu-btn-active text-[#176B45] dark:text-[#7CE0AD] font-bold'
                    : 'text-[var(--neu-text-muted)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-0.5 leading-none">{item.mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
