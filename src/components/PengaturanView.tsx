import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Database,
  Download,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { APP_VERSION, OFFICIAL_DISCLAIMER } from '../data/config';
import { exportBackupJSON, getStorageInfo, importBackupJSON, resetAllData } from '../lib/db';
import type { AppSettings, BackupPayload } from '../types';
import { BrandLogo } from './OwlMascot';
import { PWAInstallButton } from './PWAInstallButton';

interface PengaturanViewProps {
  settings: AppSettings;
  onUpdateSettings: (next: AppSettings) => void;
  onDataImported: (payload: BackupPayload) => void;
  onDataReset: () => void;
}

export const PengaturanView: React.FC<PengaturanViewProps> = ({
  settings,
  onUpdateSettings,
  onDataImported,
  onDataReset,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [storageStats, setStorageStats] = useState<{
    usedBytes: number;
    quotaBytes: number;
    recordsCount: number;
  } | null>(null);

  useEffect(() => {
    getStorageInfo()
      .then(setStorageStats)
      .catch(() => {});
  }, []);

  const handleExport = async () => {
    try {
      const payload = await exportBackupJSON();
      const json = JSON.stringify(payload, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `smart-cat-cpns-2027-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setStatusMessage({ type: 'ok', text: 'Backup JSON berhasil diunduh ke perangkat Anda.' });
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal mengekspor data backup.',
      });
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const restored = await importBackupJSON(text);
      onDataImported(restored);
      setStatusMessage({
        type: 'ok',
        text: `Data berhasil dipulihkan (${restored.attempts.length} soal, ${restored.simulations.length} simulasi).`,
      });
      const stats = await getStorageInfo();
      setStorageStats(stats);
    } catch (err) {
      setStatusMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal memulihkan file JSON.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleResetAll = async () => {
    await resetAllData();
    setConfirmReset(false);
    onDataReset();
    setStatusMessage({ type: 'ok', text: 'Seluruh progres lokal telah direset ke awal.' });
    const stats = await getStorageInfo();
    setStorageStats(stats);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-6">
      <div className="neu-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--neu-text)]">
            Pengaturan & Informasi Aplikasi
          </h1>
          <p className="text-sm text-[var(--neu-text-muted)]">
            Sesuaikan tampilan, target belajar, cadangan data JSON, serta instalasi PWA offline.
          </p>
        </div>
        <PWAInstallButton />
      </div>

      {statusMessage && (
        <div
          role="status"
          className={`neu-card-sm p-4 text-sm font-semibold ${
            statusMessage.type === 'ok'
              ? 'text-[#176B45] dark:text-[#7CE0AD]'
              : 'text-[#D9534F]'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tampilan & Preferensi */}
        <section className="neu-card p-6 space-y-5">
          <h2 className="text-base font-bold text-[var(--neu-text)]">Tampilan & Preferensi</h2>

          <div className="space-y-2">
            <label htmlFor="pref-name" className="block text-xs font-semibold text-[var(--neu-text-muted)]">
              Nama Sapaan Pengguna
            </label>
            <input
              id="pref-name"
              type="text"
              maxLength={40}
              value={settings.userName}
              onChange={(e) => onUpdateSettings({ ...settings, userName: e.target.value })}
              className="neu-input w-full px-4 py-2.5 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[var(--neu-text)]">Mode Tema</p>
              <p className="text-xs text-[var(--neu-text-muted)]">
                Neumorphism hijau lembut pada mode terang maupun gelap
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: 'light' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl ${
                  settings.theme === 'light' ? 'neu-btn-primary' : 'neu-btn'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>Terang</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, theme: 'dark' })}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl ${
                  settings.theme === 'dark' ? 'neu-btn-primary' : 'neu-btn'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>Gelap</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[var(--neu-text)]">Ukuran Teks</p>
              <p className="text-xs text-[var(--neu-text-muted)]">
                Sesuaikan kenyamanan membaca soal panjang
              </p>
            </div>
            <div className="flex items-center gap-2">
              {(
                [
                  ['small', 'Kecil'],
                  ['normal', 'Normal'],
                  ['large', 'Besar'],
                ] as const
              ).map(([scale, label]) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, textScale: scale })}
                  className={`px-3 py-2 text-xs font-bold rounded-xl ${
                    settings.textScale === scale ? 'neu-btn-primary' : 'neu-btn'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[var(--neu-text)]">Suara & Efek Interaksi</p>
              <p className="text-xs text-[var(--neu-text-muted)]">
                Efek audio ringan saat menjawab & peringatan waktu
              </p>
            </div>
            <button
              type="button"
              onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl ${
                settings.soundEnabled ? 'neu-btn-primary' : 'neu-btn'
              }`}
            >
              {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{settings.soundEnabled ? 'Aktif' : 'Nonaktif'}</span>
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="pref-target" className="text-xs font-semibold text-[var(--neu-text-muted)]">
                Target Latihan Soal Harian
              </label>
              <span className="font-mono-num text-xs font-bold text-[#269B63]">
                {settings.dailyQuestionTarget} soal/hari
              </span>
            </div>
            <input
              id="pref-target"
              type="range"
              min={5}
              max={110}
              step={5}
              value={settings.dailyQuestionTarget}
              onChange={(e) =>
                onUpdateSettings({ ...settings, dailyQuestionTarget: Number(e.target.value) })
              }
              className="w-full accent-[#269B63]"
            />
          </div>
        </section>

        {/* Backup, Restore, Local Storage & Reset */}
        <section className="neu-card p-6 space-y-5">
          <h2 className="text-base font-bold text-[var(--neu-text)]">
            Penyimpanan Lokal & Cadangan Data (JSON)
          </h2>

          <div className="neu-inset p-4 rounded-2xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-[#269B63] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[var(--neu-text)]">IndexedDB Perangkat</p>
                <p className="text-xs text-[var(--neu-text-muted)] font-mono-num">
                  {storageStats
                    ? `${storageStats.recordsCount} entri · ${formatSize(storageStats.usedBytes)}`
                    : 'Menghitung...'}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">
              100% Lokal
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="neu-btn-primary inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor Backup JSON</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="neu-btn inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#176B45] dark:text-[#7CE0AD]"
            >
              <Upload className="w-4 h-4" />
              <span>Impor Backup JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </div>

          <div className="border-t border-[var(--neu-border)] pt-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#D9534F]">Reset Data Aplikasi</p>
              <p className="text-xs text-[var(--neu-text-muted)]">
                Menghapus seluruh progres soal, simulasi, dan bookmark lokal
              </p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="neu-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#D9534F]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Data</span>
            </button>
          </div>
        </section>
      </div>

      {/* App Brand & Identity Showcase */}
      <section className="neu-card p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[var(--neu-text)]">
              Identitas Resmi SMART CAT CPNS 2027
            </h2>
            <p className="text-xs text-[var(--neu-text-muted)]">
              Versi Aplikasi {APP_VERSION} · Made by MTW91
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="neu-inset p-4 rounded-2xl flex items-center justify-center">
            <BrandLogo variant="main" mood="proud" size="md" />
          </div>
          <div className="neu-inset p-4 rounded-2xl flex flex-col items-center justify-center gap-2">
            <BrandLogo variant="horizontal" mood="happy" size="md" />
            <span className="text-[11px] text-[var(--neu-text-muted)]">Logo Horizontal Resmi</span>
          </div>
          <div className="neu-inset p-4 rounded-2xl flex flex-col items-center justify-center gap-2">
            <BrandLogo variant="monochrome" mood="advise" size="md" />
            <span className="text-[11px] text-[var(--neu-text-muted)]">Variasi Logo Monokrom</span>
          </div>
        </div>

        <p className="text-xs text-[var(--neu-text-muted)] leading-relaxed">{OFFICIAL_DISCLAIMER}</p>
      </section>

      {/* Reset Confirmation Modal */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="neu-card w-full max-w-md max-h-[90dvh] overflow-y-auto p-5 sm:p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#D9534F] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-[var(--neu-text)]">Konfirmasi Reset Data</h3>
                <p className="text-sm text-[var(--neu-text-muted)]">
                  Seluruh riwayat latihan 1.700 soal, skor simulasi CAT, dan bookmark materi akan dihapus permanen dari perangkat ini. Pastikan Anda sudah mengekspor backup JSON jika masih diperlukan.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="neu-btn px-4 py-2 text-sm font-semibold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleResetAll}
                className="neu-btn px-4 py-2 text-sm font-bold text-[#D9534F]"
              >
                Ya, Hapus Semua Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
