import React, { useState } from 'react';
import { Download, Share, X, WifiOff, RefreshCw } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, isEmbeddedFrame, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showManualGuide, setShowManualGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="neu-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{compact ? 'Instal' : 'Instal Aplikasi'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="neu-btn inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD] whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>Instal iOS</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="neu-card w-full max-w-sm max-h-[90dvh] overflow-y-auto p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 id="ios-install-title" className="text-lg font-bold text-[var(--neu-text)]">
                  Instal di iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Tutup panduan instalasi"
                  className="neu-btn p-2 min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-[var(--neu-text-muted)] list-decimal pl-5">
                <li>
                  Ketuk tombol <strong className="text-[var(--neu-text)]">Bagikan (Share)</strong> di bilah bawah Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih <strong className="text-[var(--neu-text)]">Tambahkan ke Layar Utama (Add to Home Screen)</strong>.
                </li>
                <li>
                  Ketuk <strong className="text-[var(--neu-text)]">Tambah</strong> agar SMART CAT CPNS 2027 dapat dibuka offline kapan saja.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="neu-btn-primary mt-5 w-full py-2.5 text-sm font-semibold"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (compact) {
    return null;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowManualGuide(true)}
        className="neu-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px]"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Instal Aplikasi</span>
      </button>

      {showManualGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manual-install-title"
        >
          <div className="neu-card w-full max-w-md max-h-[90dvh] overflow-y-auto p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <h3 id="manual-install-title" className="text-lg font-bold text-[var(--neu-text)]">
                Instalasi Aplikasi (PWA)
              </h3>
              <button
                type="button"
                onClick={() => setShowManualGuide(false)}
                aria-label="Tutup panduan instalasi"
                className="neu-btn p-2 min-w-[40px] min-h-[40px] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[var(--neu-text-muted)] leading-relaxed">
              {isEmbeddedFrame ? (
                <p>
                  Browser membatasi tombol instal otomatis saat aplikasi dibuka di dalam{' '}
                  <strong className="text-[var(--neu-text)]">pratinjau frame</strong>. Buka tautan aplikasi langsung di{' '}
                  <strong className="text-[var(--neu-text)]">tab browser baru</strong> (Chrome, Edge, atau Android) agar tombol instal otomatis aktif.
                </p>
              ) : (
                <p>
                  Jika pop-up instal otomatis belum muncul, Anda tetap dapat memasangnya langsung lewat menu browser:
                </p>
              )}
              <ol className="space-y-2 list-decimal pl-5">
                <li>
                  Di <strong className="text-[var(--neu-text)]">Chrome / Edge Desktop</strong>, klik ikon layar bertanda panah di sisi kanan bilah alamat URL, atau buka menu titik tiga lalu pilih{' '}
                  <strong className="text-[var(--neu-text)]">Instal SMART CAT CPNS 2027</strong>.
                </li>
                <li>
                  Di <strong className="text-[var(--neu-text)]">Android (Chrome)</strong>, ketuk menu titik tiga kanan atas lalu pilih{' '}
                  <strong className="text-[var(--neu-text)]">Tambahkan ke layar utama / Instal aplikasi</strong>.
                </li>
              </ol>
            </div>
            <button
              type="button"
              onClick={() => setShowManualGuide(false)}
              className="neu-btn-primary mt-5 w-full py-2.5 text-sm font-semibold"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-14 sm:top-16 right-4 z-40 max-w-[calc(100vw-2rem)] neu-card-sm px-3.5 py-2 flex items-center gap-2 text-xs font-semibold text-[#9B6310] dark:text-[#F6C873] bg-[#FFF6E5] dark:bg-[#2F2514]"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Mode Offline Aktif — Data tersimpan lokal</span>
    </div>
  );
};

export const UpdatePromptToast: React.FC<{
  needRefresh: boolean;
  onUpdate: () => void;
  onDismiss: () => void;
}> = ({ needRefresh, onUpdate, onDismiss }) => {
  if (!needRefresh) return null;

  return (
    <div className="app-toast-pos fixed right-4 z-50 neu-card p-4 max-w-xs flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <RefreshCw className="w-5 h-5 text-[#269B63] shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-[var(--neu-text)]">Pembaruan Tersedia</p>
          <p className="text-xs text-[var(--neu-text-muted)] mt-0.5">
            Versi terbaru materi dan aplikasi siap digunakan.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 justify-end">
        <button type="button" onClick={onDismiss} className="neu-btn px-3 py-1.5 text-xs font-semibold">
          Nanti
        </button>
        <button type="button" onClick={onUpdate} className="neu-btn-primary px-3 py-1.5 text-xs font-semibold">
          Perbarui
        </button>
      </div>
    </div>
  );
};
