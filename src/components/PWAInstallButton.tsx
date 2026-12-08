import React, { useState } from 'react';
import { Download, Share, X, WifiOff, RefreshCw } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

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
            <div className="neu-card w-full max-w-sm p-6">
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

  return null;
};

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-16 right-4 z-40 neu-card-sm px-3.5 py-2 flex items-center gap-2 text-xs font-semibold text-[#9B6310] dark:text-[#F6C873] bg-[#FFF6E5] dark:bg-[#2F2514]"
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
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 neu-card p-4 max-w-xs flex flex-col gap-3">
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
