import React from 'react';
import { BrandLogo } from './OwlMascot';

export const SplashScreen: React.FC<{ visible: boolean }> = ({ visible }) => {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--neu-bg)] px-6 transition-opacity duration-300"
      aria-label="Memuat SMART CAT CPNS 2027"
    >
      <div className="neu-card p-6 sm:p-9 max-w-sm w-full max-h-[90dvh] overflow-y-auto flex flex-col items-center gap-5">
        <BrandLogo variant="main" mood="happy" size="lg" />
        <div className="w-full space-y-2">
          <div className="neu-progress-track h-2.5 w-full">
            <div className="neu-progress-fill h-full w-4/5 animate-pulse" />
          </div>
          <p className="text-center text-xs font-medium text-[var(--neu-text-muted)]">
            Menyiapkan bank soal lokal & modul belajar...
          </p>
        </div>
      </div>
    </div>
  );
};
