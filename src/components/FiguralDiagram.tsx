import React from 'react';
import type { FiguralVisual } from '../types';

type ShapeConfig = FiguralVisual['optionShapes'][0];

export const ShapeSVG: React.FC<{
  item: ShapeConfig;
  label?: string;
  compact?: boolean;
  highlight?: boolean;
}> = ({ item, label, compact = false, highlight = false }) => {
  const patternId = React.useId();
  const fillVal =
    item.fill === 'solid'
      ? '#269B63'
      : item.fill === 'striped'
      ? `url(#${patternId})`
      : 'none';
  const strokeVal = '#176B45';

  const renderShape = () => {
    switch (item.shape) {
      case 'circle':
        return <circle cx="32" cy="32" r="18" fill={fillVal} stroke={strokeVal} strokeWidth="2.5" />;
      case 'square':
        return <rect x="15" y="15" width="34" height="34" rx="2" fill={fillVal} stroke={strokeVal} strokeWidth="2.5" />;
      case 'diamond':
        return <polygon points="32,12 52,32 32,52 12,32" fill={fillVal} stroke={strokeVal} strokeWidth="2.5" />;
      case 'triangle':
        return <polygon points="32,12 51,48 13,48" fill={fillVal} stroke={strokeVal} strokeWidth="2.5" />;
      case 'pentagon':
        return <polygon points="32,12 51,26 44,49 20,49 13,26" fill={fillVal} stroke={strokeVal} strokeWidth="2.5" />;
      case 'hexagon':
        return <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" fill={fillVal} stroke={strokeVal} strokeWidth="2.5" />;
      case 'star':
        return (
          <polygon
            points="32,11 38,24 52,26 42,36 44,50 32,43 20,50 22,36 12,26 26,24"
            fill={fillVal}
            stroke={strokeVal}
            strokeWidth="2.2"
          />
        );
      case 'cross':
        return (
          <path
            d="M25 13H39V25H51V39H39V51H25V39H13V25H25V13Z"
            fill={fillVal}
            stroke={strokeVal}
            strokeWidth="2.5"
          />
        );
    }
  };

  const dotPositions: Array<[number, number]> = [
    [10, 10],
    [54, 10],
    [54, 54],
    [10, 54],
    [32, 8],
    [32, 56],
  ];

  const size = compact ? 52 : 60;

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`neu-inset-sm p-1.5 rounded-xl bg-[var(--neu-surface)] ${
          highlight ? 'ring-2 ring-[#279B65]' : ''
        }`}
      >
        <svg width={size} height={size} viewBox="0 0 64 64" className="block">
          <defs>
            <pattern id={patternId} width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#269B63" strokeWidth="3" />
            </pattern>
          </defs>
          <g transform={`rotate(${item.rotation} 32 32)`}>
            {renderShape()}
            {item.inner === 'line' && (
              <line x1="32" y1="32" x2="32" y2="11" stroke="#E6A23C" strokeWidth="3.2" strokeLinecap="round" />
            )}
            {item.inner === 'dot' && (
              <circle cx="32" cy="32" r="4.2" fill="#E6A23C" stroke="#176B45" strokeWidth="1.2" />
            )}
          </g>
          {Array.from({ length: Math.min(item.dots, 6) }).map((_, idx) => (
            <circle
              key={idx}
              cx={dotPositions[idx][0]}
              cy={dotPositions[idx][1]}
              r="3.2"
              fill="#176B45"
            />
          ))}
        </svg>
      </div>
      {label && (
        <span
          className={`text-xs font-bold ${
            highlight ? 'text-[#176B45] dark:text-[#7CE0AD]' : 'text-[var(--neu-text-muted)]'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
};

export const FiguralDiagram: React.FC<{ figural: FiguralVisual }> = ({ figural }) => {
  return (
    <div className="neu-inset p-4 rounded-2xl my-3 space-y-4">
      {figural.type === 'matrix' && figural.promptShapes.length === 8 && (
        <div>
          <p className="text-xs font-semibold text-[var(--neu-text-muted)] mb-2">
            Matriks Figur 3×3 (Lengkapi kotak ?)
          </p>
          <div className="inline-grid grid-cols-3 gap-2.5 p-2.5 rounded-2xl bg-[var(--neu-bg)]/60 border border-[var(--neu-border)]">
            {figural.promptShapes.map((sh, i) => (
              <ShapeSVG key={i} item={sh} compact />
            ))}
            <div className="flex flex-col items-center justify-center">
              <div className="w-[64px] h-[64px] neu-card-sm rounded-xl flex items-center justify-center text-xl font-extrabold text-[#269B63]">
                ?
              </div>
            </div>
          </div>
        </div>
      )}

      {figural.type === 'analogy' && figural.promptShapes.length === 3 && (
        <div>
          <p className="text-xs font-semibold text-[var(--neu-text-muted)] mb-2">
            Analogi Figur (1 → 2 sebanding dengan 3 → ?)
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <ShapeSVG item={figural.promptShapes[0]} label="1" />
            <span className="text-sm font-bold text-[#269B63]" aria-hidden="true">
              →
            </span>
            <ShapeSVG item={figural.promptShapes[1]} label="2" />
            <span className="px-1.5 text-sm font-extrabold text-[var(--neu-text-muted)]" aria-hidden="true">
              ::
            </span>
            <ShapeSVG item={figural.promptShapes[2]} label="3" />
            <span className="text-sm font-bold text-[#269B63]" aria-hidden="true">
              →
            </span>
            <div className="w-[72px] h-[72px] neu-card-sm rounded-xl flex items-center justify-center text-lg font-extrabold text-[#269B63]">
              ?
            </div>
          </div>
        </div>
      )}

      {(figural.type === 'sequence' ||
        (figural.type === 'analogy' && figural.promptShapes.length !== 3) ||
        (figural.type === 'matrix' && figural.promptShapes.length !== 8)) &&
        figural.promptShapes.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-[var(--neu-text-muted)] mb-2">
              {figural.type === 'sequence' ? 'Deret Gambar (1 → 4 → ?)' : 'Pola Gambar Acuan'}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {figural.promptShapes.map((sh, i) => (
                <React.Fragment key={i}>
                  <ShapeSVG item={sh} label={`${i + 1}`} />
                  {i < figural.promptShapes.length - 1 && (
                    <span className="text-sm font-bold text-[#269B63]" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
              <span className="text-sm font-bold text-[#269B63]" aria-hidden="true">
                →
              </span>
              <div className="w-[72px] h-[72px] neu-card-sm rounded-xl flex items-center justify-center text-lg font-extrabold text-[#269B63]">
                ?
              </div>
            </div>
          </div>
        )}

      <div>
        <p className="text-xs font-semibold text-[var(--neu-text-muted)] mb-2">
          Visual Opsi Pilihan (A – E)
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {figural.optionShapes.map((opt, idx) => (
            <ShapeSVG key={idx} item={opt} label={String.fromCharCode(65 + idx)} />
          ))}
        </div>
      </div>
    </div>
  );
};
