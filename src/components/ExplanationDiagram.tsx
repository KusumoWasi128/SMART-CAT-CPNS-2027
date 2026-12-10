import React from 'react';
import type { ExplanationVisual, FiguralVisual } from '../types';
import { ShapeSVG } from './FiguralDiagram';

interface ExplanationDiagramProps {
  visual: ExplanationVisual;
  figural?: FiguralVisual;
  correctIndex?: number;
}

const FiguralBreakdownView: React.FC<{
  visual: Extract<ExplanationVisual, { kind: 'figural-breakdown' }>;
  figural?: FiguralVisual;
  correctIndex?: number;
}> = ({ visual, figural, correctIndex }) => {
  if (!figural || correctIndex === undefined) return null;
  const ansShape = figural.optionShapes[correctIndex];
  const ansLetter = String.fromCharCode(65 + correctIndex);
  if (!ansShape) return null;

  if (figural.type === 'analogy' && figural.promptShapes.length === 3) {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-[var(--neu-surface)]/70 border border-[var(--neu-border)] flex flex-col items-center gap-2">
            <span className="text-[11px] font-semibold text-[var(--neu-text-muted)]">
              Pola Acuan (1 → 2)
            </span>
            <div className="flex items-center gap-2.5">
              <ShapeSVG item={figural.promptShapes[0]} label="1" compact />
              <span className="text-sm font-bold text-[#269B63]">→</span>
              <ShapeSVG item={figural.promptShapes[1]} label="2" compact />
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[var(--neu-surface)]/70 border border-[var(--neu-border)] flex flex-col items-center gap-2">
            <span className="text-[11px] font-semibold text-[#176B45] dark:text-[#7CE0AD]">
              Penerapan (3 → Kunci {ansLetter})
            </span>
            <div className="flex items-center gap-2.5">
              <ShapeSVG item={figural.promptShapes[2]} label="3" compact />
              <span className="text-sm font-bold text-[#269B63]">→</span>
              <ShapeSVG item={ansShape} label={`Kunci ${ansLetter}`} compact highlight />
            </div>
          </div>
        </div>
        {visual.deltas && visual.deltas.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--neu-text)]">
            {visual.deltas.map((d, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                {i > 0 && <span className="text-[var(--neu-text-muted)]">·</span>}
                <strong className="text-[#176B45] dark:text-[#7CE0AD]">{i + 1}.</strong> {d}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (figural.type === 'sequence' && figural.promptShapes.length === 4) {
    const allFrames = [...figural.promptShapes, ansShape];
    return (
      <div className="space-y-2.5 overflow-x-auto pb-1">
        <div className="flex items-center gap-1.5 min-w-max">
          {allFrames.map((sh, i) => {
            const isLast = i === 4;
            const stepLabel = i > 0 ? visual.stepLabels?.[i - 1] : undefined;
            return (
              <React.Fragment key={i}>
                {i > 0 && (
                  <div className="flex flex-col items-center px-1">
                    {stepLabel && (
                      <span className="text-[10px] font-mono-num font-bold text-[#D9822B] dark:text-[#F4B860] whitespace-nowrap">
                        {stepLabel}
                      </span>
                    )}
                    <span className="text-sm font-bold text-[#269B63]">→</span>
                  </div>
                )}
                <ShapeSVG
                  item={sh}
                  label={isLast ? `Kunci ${ansLetter}` : `${i + 1}`}
                  compact
                  highlight={isLast}
                />
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  if (figural.type === 'odd-one-out') {
    const normalItems = figural.optionShapes
      .map((s, idx) => ({ s, idx, letter: String.fromCharCode(65 + idx) }))
      .filter((x) => x.idx !== correctIndex);
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
        <div className="md:col-span-8 p-3 rounded-xl bg-[var(--neu-surface)]/70 border border-[var(--neu-border)] space-y-2">
          <p className="text-[11px] font-semibold text-[var(--neu-text-muted)]">
            4 Figur Sekelompok ({visual.sharedRule || 'Pola Seragam'})
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {normalItems.map((n) => (
              <ShapeSVG key={n.idx} item={n.s} label={n.letter} compact />
            ))}
          </div>
        </div>
        <div className="md:col-span-4 p-3 rounded-xl bg-[#279B65]/10 border border-[#279B65]/40 flex flex-col items-center justify-center gap-1.5 text-center">
          <span className="text-[11px] font-bold text-[#176B45] dark:text-[#7CE0AD]">
            Pengecualian (Kunci {ansLetter})
          </span>
          <ShapeSVG item={ansShape} label={`Gambar ${ansLetter}`} compact highlight />
          {visual.anomalyReason && (
            <p className="text-[11px] text-[var(--neu-text)] leading-snug">{visual.anomalyReason}</p>
          )}
        </div>
      </div>
    );
  }

  if (figural.type === 'matrix' && figural.promptShapes.length === 8) {
    const filledGrid = [...figural.promptShapes, ansShape];
    return (
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="inline-grid grid-cols-3 gap-2 p-2.5 rounded-2xl bg-[var(--neu-surface)]/80 border border-[var(--neu-border)]">
          {filledGrid.map((sh, idx) => (
            <ShapeSVG
              key={idx}
              item={sh}
              label={idx === 8 ? `Kunci ${ansLetter}` : undefined}
              compact
              highlight={idx === 8}
            />
          ))}
        </div>
        {visual.matrixNotes && visual.matrixNotes.length > 0 && (
          <ul className="space-y-1.5 text-xs text-[var(--neu-text)] flex-1">
            {visual.matrixNotes.map((n, i) => (
              <li key={i} className="leading-relaxed">
                <strong className="text-[#176B45] dark:text-[#7CE0AD]">Aturan {i + 1}:</strong> {n}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return null;
};

const SeriesArcsView: React.FC<{
  visual: Extract<ExplanationVisual, { kind: 'series-arcs' }>;
}> = ({ visual }) => {
  const uid = React.useId().replace(/:/g, '');
  const n = visual.terms.length;
  const colW = n > 8 ? 58 : 68;
  const padX = 28;
  const width = padX * 2 + Math.max(n - 1, 1) * colW + 40;
  const hasThird = Boolean(visual.arcs && visual.arcs.some((a) => a.lane === 'third'));
  const hasBottom =
    visual.mode === 'interleaved' ||
    Boolean(visual.arcs && visual.arcs.some((a) => a.lane === 'bottom' || a.lane === 'third')) ||
    Boolean(visual.secondTier && visual.secondTier.length > 0);
  const yCenter = 66;
  const height = hasThird ? 176 : hasBottom ? 156 : 112;
  const ansSet = new Set(visual.answerIndices);

  const cx = (idx: number) => padX + 20 + idx * colW;

  const arcColor = (lane?: 'top' | 'bottom' | 'third') =>
    lane === 'bottom' ? '#D9822B' : lane === 'third' ? '#2F6FED' : '#269B63';

  return (
    <div className="space-y-2">
      <div className="overflow-x-auto pb-1">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="block max-w-full h-auto"
        >
          <defs>
            <marker id={`ser-arr-g-${uid}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#269B63" />
            </marker>
            <marker id={`ser-arr-a-${uid}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#D9822B" />
            </marker>
            <marker id={`ser-arr-b-${uid}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#2F6FED" />
            </marker>
          </defs>

          {/* Main top/bottom arcs */}
          {visual.arcs?.map((arc, idx) => {
            const x1 = cx(arc.from);
            const x2 = cx(arc.to);
            const mid = (x1 + x2) / 2;
            const span = Math.abs(arc.to - arc.from);
            const isBottom = arc.lane === 'bottom' || arc.lane === 'third';
            const yEdge = isBottom ? yCenter + 18 : yCenter - 18;
            const curveDepth = isBottom
              ? arc.lane === 'third'
                ? 56
                : 30
              : 24 + (span - 1) * 10;
            const cy = isBottom ? yEdge + curveDepth : yEdge - curveDepth;
            const color = arcColor(arc.lane);
            const markerId =
              arc.lane === 'bottom'
                ? `url(#ser-arr-a-${uid})`
                : arc.lane === 'third'
                ? `url(#ser-arr-b-${uid})`
                : `url(#ser-arr-g-${uid})`;
            const labelY = isBottom ? yEdge + curveDepth * 0.72 + 12 : yEdge - curveDepth * 0.68 - 4;

            return (
              <g key={idx}>
                <path
                  d={`M ${x1} ${yEdge} Q ${mid} ${cy} ${x2} ${yEdge}`}
                  fill="none"
                  stroke={color}
                  strokeWidth="1.8"
                  strokeDasharray={arc.lane === 'third' ? '4 3' : undefined}
                  markerEnd={markerId}
                />
                <text
                  x={mid}
                  y={labelY}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={color}
                  className="font-mono-num"
                >
                  {arc.label}
                </text>
              </g>
            );
          })}

          {/* Second-tier arcs below */}
          {visual.secondTier?.map((arc, idx) => {
            const x1 = cx(arc.from);
            const x2 = cx(arc.to);
            const mid = (x1 + x2) / 2;
            const yEdge = yCenter + 20;
            const cy = yEdge + 36;
            return (
              <g key={`t2-${idx}`}>
                <path
                  d={`M ${x1} ${yEdge} Q ${mid} ${cy} ${x2} ${yEdge}`}
                  fill="none"
                  stroke="#D9822B"
                  strokeWidth="1.6"
                  strokeDasharray="3 2"
                  markerEnd={`url(#ser-arr-a-${uid})`}
                />
                <text
                  x={mid}
                  y={yEdge + 40}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#D9822B"
                  className="font-mono-num"
                >
                  {arc.label}
                </text>
              </g>
            );
          })}

          {/* Term nodes */}
          {visual.terms.map((term, idx) => {
            const x = cx(idx);
            const isAns = ansSet.has(idx);
            const boxW = term.length > 4 ? 50 : 44;
            return (
              <g key={idx}>
                <rect
                  x={x - boxW / 2}
                  y={yCenter - 16}
                  width={boxW}
                  height={32}
                  rx={8}
                  fill={isAns ? '#279B65' : 'var(--neu-surface)'}
                  stroke={isAns ? '#176B45' : '#269B63'}
                  strokeWidth={isAns ? 2.2 : 1.3}
                />
                <text
                  x={x}
                  y={yCenter + 4}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill={isAns ? '#FFFFFF' : 'currentColor'}
                  className="font-mono-num"
                >
                  {term}
                </text>
                {visual.formulaLabels?.[idx] && (
                  <text
                    x={x}
                    y={yCenter + 32}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="600"
                    fill="#D9822B"
                    className="font-mono-num"
                  >
                    {visual.formulaLabels[idx]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      {visual.note && <p className="text-xs text-[var(--neu-text-muted)]">{visual.note}</p>}
    </div>
  );
};

const VennView: React.FC<{ visual: Extract<ExplanationVisual, { kind: 'venn' }> }> = ({ visual }) => {
  return (
    <div className="space-y-2">
      <svg viewBox="0 0 420 190" className="w-full max-w-[440px] h-auto block">
        {visual.mode === 'subset-point' && (
          <>
            <ellipse cx="210" cy="95" rx="165" ry="74" fill="#269B63" fillOpacity="0.10" stroke="#269B63" strokeWidth="2" />
            <text x="210" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#176B45] dark:fill-[#7CE0AD]">
              {visual.sets[1]?.label}
            </text>
            <ellipse cx="210" cy="108" rx="108" ry="44" fill="#269B63" fillOpacity="0.18" stroke="#176B45" strokeWidth="2" />
            <text x="210" y="88" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor">
              {visual.sets[0]?.label}
            </text>
            {visual.pointLabel && (
              <>
                <circle cx="210" cy="122" r="5" fill="#D9822B" />
                <text x="210" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="#D9822B">
                  • {visual.pointLabel}
                </text>
              </>
            )}
          </>
        )}

        {visual.mode === 'nested-overlap' && (
          <>
            {/* B: Penerima Piagam */}
            <ellipse cx="150" cy="95" rx="128" ry="74" fill="#269B63" fillOpacity="0.10" stroke="#269B63" strokeWidth="2" />
            <text x="115" y="36" textAnchor="middle" fontSize="11" fontWeight="700" fill="#269B63">
              {visual.sets[1]?.label}
            </text>
            {/* A inside B: A berprestasi */}
            <ellipse cx="132" cy="104" rx="82" ry="46" fill="#269B63" fillOpacity="0.16" stroke="#176B45" strokeWidth="1.8" />
            <text x="108" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">
              {visual.sets[0]?.label}
            </text>
            {/* C overlapping A & B */}
            <ellipse cx="290" cy="102" rx="106" ry="60" fill="#2F6FED" fillOpacity="0.12" stroke="#2F6FED" strokeWidth="2" />
            <text x="328" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2F6FED">
              {visual.sets[2]?.label}
            </text>
            <circle cx="204" cy="106" r="14" fill="#D9822B" fillOpacity="0.35" stroke="#D9822B" strokeWidth="1.8" />
            <text x="235" y="176" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#D9822B">
              Irisan: {visual.intersectionLabel}
            </text>
          </>
        )}

        {visual.mode === 'two-set' && (
          <>
            <rect x="8" y="8" width="404" height="174" rx="14" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
            {visual.universalLabel && (
              <text x="22" y="27" fontSize="11.5" fontWeight="700" fill="currentColor">
                {visual.universalLabel}
              </text>
            )}
            <circle cx="158" cy="102" r="64" fill="#269B63" fillOpacity="0.14" stroke="#269B63" strokeWidth="2" />
            <circle cx="252" cy="102" r="64" fill="#2F6FED" fillOpacity="0.14" stroke="#2F6FED" strokeWidth="2" />
            <text x="115" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#269B63">
              {visual.sets[0]?.label} ({visual.sets[0]?.count})
            </text>
            <text x="295" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2F6FED">
              {visual.sets[1]?.label} ({visual.sets[1]?.count})
            </text>
            {visual.onlyLeft && (
              <text x="128" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" className="font-mono-num">
                {visual.onlyLeft}
              </text>
            )}
            {visual.intersectionLabel && (
              <text x="205" y="106" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#D9822B" className="font-mono-num">
                {visual.intersectionLabel}
              </text>
            )}
            {visual.onlyRight && (
              <text x="282" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" className="font-mono-num">
                {visual.onlyRight}
              </text>
            )}
            {visual.outside && (
              <text x="394" y="168" textAnchor="end" fontSize="11" fontWeight="700" fill="currentColor" className="font-mono-num">
                Luar: {visual.outside}
              </text>
            )}
          </>
        )}
      </svg>
      <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{visual.conclusion}</p>
    </div>
  );
};

const LogicFlowView: React.FC<{ visual: Extract<ExplanationVisual, { kind: 'logic-flow' }> }> = ({ visual }) => {
  const renderRow = (title: string, items: Array<{ label: string; sub?: string }>, accent: 'emerald' | 'amber') => (
    <div className="space-y-1.5">
      <p className="text-[11px] font-semibold text-[var(--neu-text-muted)]">{title}</p>
      <div className="flex flex-wrap items-center gap-2">
        {items.map((step, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="text-sm font-bold text-[#269B63]">→</span>}
            <div
              className={`px-3 py-1.5 rounded-xl border text-xs ${
                accent === 'amber'
                  ? 'bg-[#D9822B]/10 border-[#D9822B]/40'
                  : 'bg-[var(--neu-surface)] border-[var(--neu-border)]'
              }`}
            >
              <span className="font-bold text-[var(--neu-text)]">{step.label}</span>
              {step.sub && <span className="block text-[10.5px] text-[var(--neu-text-muted)]">{step.sub}</span>}
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      {renderRow('Alur Premis', visual.steps, 'emerald')}
      {visual.contrapositive && renderRow('Kontraposisi / Transformasi Logika', visual.contrapositive, 'amber')}
      <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{visual.conclusion}</p>
    </div>
  );
};

const OrderSlotsView: React.FC<{ visual: Extract<ExplanationVisual, { kind: 'order-slots' }> }> = ({ visual }) => {
  return (
    <div className="space-y-3">
      <div
        className={
          visual.orientation === 'vertical'
            ? 'flex flex-col gap-1.5 max-w-xs'
            : 'grid grid-cols-2 sm:grid-cols-5 gap-2'
        }
      >
        {visual.slots.map((slot, i) => (
          <div
            key={i}
            className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 ${
              slot.highlight
                ? 'bg-[#279B65]/15 border-[#279B65] ring-1 ring-[#279B65]'
                : 'bg-[var(--neu-surface)] border-[var(--neu-border)]'
            }`}
          >
            <span className="text-[11px] font-mono-num font-bold text-[var(--neu-text-muted)]">
              {slot.pos}
            </span>
            <span
              className={`text-xs font-bold ${
                slot.highlight ? 'text-[#176B45] dark:text-[#7CE0AD]' : 'text-[var(--neu-text)]'
              }`}
            >
              {slot.label}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[var(--neu-text-muted)]">
        {visual.constraints.map((c, i) => (
          <span key={i}>• {c}</span>
        ))}
      </div>
    </div>
  );
};

const RoundTableView: React.FC<{ visual: Extract<ExplanationVisual, { kind: 'round-table' }> }> = ({ visual }) => {
  const n = visual.seats.length;
  const cx = 160;
  const cy = 115;
  const rTable = 44;
  const rSeat = 82;

  const coords = visual.seats.map((_, idx) => {
    const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / n;
    return {
      x: cx + rSeat * Math.cos(angle),
      y: cy + rSeat * Math.sin(angle),
    };
  });

  return (
    <div className="space-y-2">
      <svg viewBox="0 0 320 230" className="w-full max-w-[330px] h-auto block">
        <circle cx={cx} cy={cy} r={rTable} fill="#269B63" fillOpacity="0.12" stroke="#269B63" strokeWidth="2" />
        <text x={cx} y={cy - 3} textAnchor="middle" fontSize="10" fontWeight="700" fill="#269B63">
          Meja Bundar
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.7">
          Hadap Pusat
        </text>

        {visual.oppositePairs?.map(([a, b], i) => {
          if (!coords[a] || !coords[b]) return null;
          return (
            <line
              key={i}
              x1={coords[a].x}
              y1={coords[a].y}
              x2={coords[b].x}
              y2={coords[b].y}
              stroke="#D9822B"
              strokeWidth="1.4"
              strokeDasharray="4 3"
              opacity="0.75"
            />
          );
        })}

        {visual.seats.map((seat, idx) => {
          const { x, y } = coords[idx];
          const w = seat.label.length > 10 ? 84 : 64;
          return (
            <g key={idx}>
              <rect
                x={x - w / 2}
                y={y - 14}
                width={w}
                height={28}
                rx={9}
                fill={seat.highlight ? '#279B65' : 'var(--neu-surface)'}
                stroke={seat.highlight ? '#176B45' : '#269B63'}
                strokeWidth={seat.highlight ? 2.2 : 1.3}
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill={seat.highlight ? '#FFFFFF' : 'currentColor'}
              >
                {seat.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="text-xs text-[var(--neu-text-muted)]">{visual.note}</p>
    </div>
  );
};

const SelectionMatrixView: React.FC<{
  visual: Extract<ExplanationVisual, { kind: 'selection-matrix' }>;
}> = ({ visual }) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {visual.candidates.map((cand, i) => {
          const style =
            cand.status === 'yes'
              ? 'bg-[#279B65]/15 border-[#279B65] text-[#176B45] dark:text-[#7CE0AD]'
              : cand.status === 'no'
              ? 'bg-[#D9534F]/12 border-[#D9534F]/60 text-[#B8322E] dark:text-[#F48B88]'
              : 'bg-[#D9822B]/12 border-[#D9822B]/50 text-[#9A5B13] dark:text-[#F4B860]';
          const icon = cand.status === 'yes' ? '✓ Ikut' : cand.status === 'no' ? '✕ Tidak' : '1 dari 2';
          return (
            <div key={i} className={`px-3 py-2 rounded-xl border text-xs ${style}`}>
              <div className="flex items-center justify-between gap-2 font-bold">
                <span>{cand.name}</span>
                <span>{icon}</span>
              </div>
              {cand.reason && <p className="text-[10.5px] opacity-85 mt-0.5">{cand.reason}</p>}
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[var(--neu-text-muted)]">
        {visual.rules.map((r, i) => (
          <span key={i}>• {r}</span>
        ))}
      </div>
      <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{visual.conclusion}</p>
    </div>
  );
};

const GeometryView: React.FC<{ visual: Extract<ExplanationVisual, { kind: 'geometry' }> }> = ({ visual }) => {
  const { shape, labels, formula } = visual;

  return (
    <div className="space-y-2.5">
      <svg viewBox="0 0 340 165" className="w-full max-w-[360px] h-auto block">
        {shape === 'rect' && (
          <>
            <rect x="65" y="28" width="180" height="96" rx="4" fill="#269B63" fillOpacity="0.14" stroke="#269B63" strokeWidth="2.2" />
            <text x="155" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor" className="font-mono-num">
              {labels.top}
            </text>
            <text x="255" y="80" fontSize="11.5" fontWeight="700" fill="currentColor" className="font-mono-num">
              {labels.right}
            </text>
            <text x="155" y="80" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#176B45] dark:fill-[#7CE0AD]">
              {labels.center}
            </text>
            {labels.bottom && (
              <text x="155" y="144" textAnchor="middle" fontSize="11" fontWeight="600" fill="#D9822B">
                {labels.bottom}
              </text>
            )}
          </>
        )}

        {shape === 'circle-in-square' && (
          <>
            <rect x="95" y="18" width="120" height="120" fill="#D9822B" fillOpacity="0.22" stroke="#176B45" strokeWidth="2.2" />
            <circle cx="155" cy="78" r="60" fill="var(--neu-surface)" stroke="#269B63" strokeWidth="2.2" />
            <line x1="155" y1="78" x2="215" y2="78" stroke="#D9822B" strokeWidth="2" />
            <circle cx="155" cy="78" r="3" fill="#D9822B" />
            <text x="184" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#D9822B" className="font-mono-num">
              {labels.r}
            </text>
            <text x="155" y="154" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" className="font-mono-num">
              {labels.s}
            </text>
            <text x="232" y="42" fontSize="10.5" fontWeight="700" fill="#D9822B">
              {labels.shaded}
            </text>
          </>
        )}

        {shape === 'circle-compare' && (
          <>
            <circle cx="85" cy="82" r="38" fill="#269B63" fillOpacity="0.14" stroke="#269B63" strokeWidth="2" />
            <line x1="85" y1="82" x2="123" y2="82" stroke="#176B45" strokeWidth="2" />
            <text x="85" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">
              {labels.left}
            </text>
            <text x="155" y="86" textAnchor="middle" fontSize="16" fontWeight="800" fill="#269B63">
              →
            </text>
            <circle cx="242" cy="82" r="50" fill="#D9822B" fillOpacity="0.18" stroke="#D9822B" strokeWidth="2.2" />
            <line x1="242" y1="82" x2="292" y2="82" stroke="#D9822B" strokeWidth="2" />
            <text x="242" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="#D9822B">
              {labels.right}
            </text>
          </>
        )}

        {shape === 'square-vs-triangle' && (
          <>
            <rect x="42" y="34" width="84" height="84" fill="#269B63" fillOpacity="0.14" stroke="#269B63" strokeWidth="2.2" />
            <text x="84" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor" className="font-mono-num">
              {labels.left}
            </text>
            <text x="84" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#269B63" className="font-mono-num">
              {labels.leftSub}
            </text>

            <polygon points="242,26 192,118 292,118" fill="#2F6FED" fillOpacity="0.14" stroke="#2F6FED" strokeWidth="2.2" />
            <text x="242" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="currentColor" className="font-mono-num">
              {labels.right}
            </text>
            <text x="242" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2F6FED" className="font-mono-num">
              {labels.rightSub}
            </text>
          </>
        )}

        {shape === 'right-triangle' && (
          <>
            <polygon points="85,26 85,126 245,126" fill="#269B63" fillOpacity="0.15" stroke="#269B63" strokeWidth="2.2" />
            <polyline points="85,112 99,112 99,126" fill="none" stroke="#176B45" strokeWidth="1.8" />
            <text x="66" y="80" textAnchor="end" fontSize="11.5" fontWeight="700" fill="currentColor" className="font-mono-num">
              {labels.a}
            </text>
            <text x="165" y="144" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#D9822B" className="font-mono-num">
              {labels.b}
            </text>
            <text x="176" y="68" fontSize="11.5" fontWeight="700" fill="#2F6FED" className="font-mono-num">
              {labels.c}
            </text>
          </>
        )}

        {shape === 'perimeter-trees' && (
          <>
            <rect x="105" y="24" width="112" height="112" fill="#269B63" fillOpacity="0.10" stroke="#269B63" strokeWidth="2" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const step = 112 / 7;
              return (
                <React.Fragment key={i}>
                  <circle cx={105 + i * step} cy={24} r="3.5" fill="#176B45" />
                  <circle cx={217} cy={24 + i * step} r="3.5" fill="#176B45" />
                  <circle cx={217 - i * step} cy={136} r="3.5" fill="#176B45" />
                  <circle cx={105} cy={136 - i * step} r="3.5" fill="#176B45" />
                </React.Fragment>
              );
            })}
            <text x="161" y="78" textAnchor="middle" fontSize="11" fontWeight="700" className="font-mono-num fill-[#176B45] dark:fill-[#7CE0AD]">
              {labels.center}
            </text>
            <text x="161" y="95" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="currentColor">
              {labels.sub}
            </text>
          </>
        )}
      </svg>
      <p className="text-xs font-mono-num font-semibold text-[#176B45] dark:text-[#7CE0AD]">{formula}</p>
    </div>
  );
};

const MotionTrackView: React.FC<{ visual: Extract<ExplanationVisual, { kind: 'motion-track' }> }> = ({ visual }) => {
  return (
    <div className="space-y-2.5">
      <div className="p-3 rounded-xl bg-[var(--neu-surface)]/80 border border-[var(--neu-border)] space-y-2.5">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-[#176B45] dark:text-[#7CE0AD]">{visual.leftLabel}</span>
          {visual.totalDist && (
            <span className="font-mono-num text-[var(--neu-text-muted)]">{visual.totalDist}</span>
          )}
          <span className="text-[#2F6FED] dark:text-[#7EB2FF]">{visual.rightLabel}</span>
        </div>

        <div className="flex items-center gap-1">
          {visual.segments.map((seg, i) => (
            <div
              key={i}
              className="flex-1 px-2.5 py-2 rounded-lg bg-[#269B63]/12 border border-[#269B63]/35 text-center"
            >
              <p className="text-[11px] font-bold text-[var(--neu-text)]">{seg.label}</p>
              {seg.detail && (
                <p className="text-[10.5px] font-mono-num text-[var(--neu-text-muted)]">{seg.detail}</p>
              )}
            </div>
          ))}
        </div>

        <p className="text-xs font-bold text-[#D9822B] dark:text-[#F4B860] text-center">
          ● {visual.meetLabel}
        </p>
      </div>
    </div>
  );
};

const NumberLineView: React.FC<{ visual: Extract<ExplanationVisual, { kind: 'number-line' }> }> = ({ visual }) => {
  return (
    <div className="space-y-2.5">
      {visual.rows.map((row, idx) => (
        <div key={idx} className="space-y-1">
          <p className="text-xs font-semibold text-[var(--neu-text)]">{row.label}</p>
          <svg viewBox="0 0 340 44" className="w-full max-w-[360px] h-auto block">
            <line x1="20" y1="20" x2="320" y2="20" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.8" />
            <line x1="95" y1="20" x2="245" y2="20" stroke="#269B63" strokeWidth="5" strokeLinecap="round" />
            <circle
              cx="95"
              cy="20"
              r="5.5"
              fill={row.leftClosed ? '#176B45' : 'var(--neu-surface)'}
              stroke="#176B45"
              strokeWidth="2.2"
            />
            <circle
              cx="245"
              cy="20"
              r="5.5"
              fill={row.rightClosed ? '#176B45' : 'var(--neu-surface)'}
              stroke="#176B45"
              strokeWidth="2.2"
            />
            <text x="95" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" className="font-mono-num">
              {row.minLabel}
            </text>
            <text x="245" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" className="font-mono-num">
              {row.maxLabel}
            </text>
            {row.spanText && (
              <text x="170" y="12" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-[#176B45] dark:fill-[#7CE0AD]">
                {row.spanText}
              </text>
            )}
          </svg>
        </div>
      ))}
      <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{visual.conclusion}</p>
    </div>
  );
};

const CivicsDiagramView: React.FC<{
  visual: Extract<ExplanationVisual, { kind: 'civics-diagram' }>;
}> = ({ visual }) => {
  const { variant, highlight, steps, conclusion } = visual;

  if (variant === 'hierarchy-pyramid') {
    const levels = [
      '1. UUD NRI Tahun 1945',
      '2. Ketetapan MPR',
      '3. UU / Perppu',
      '4. Peraturan Pemerintah (PP)',
      '5. Peraturan Presiden (Perpres)',
      '6. Perda Provinsi',
      '7. Perda Kab/Kota',
    ];
    return (
      <div className="space-y-2.5">
        <div className="flex flex-col items-center gap-1 max-w-md">
          {levels.map((lvl, idx) => {
            const isTarget = highlight ? lvl.toLowerCase().includes(highlight.toLowerCase()) : false;
            const widthPct = 48 + idx * 8.5;
            return (
              <div
                key={lvl}
                style={{ width: `${widthPct}%` }}
                className={`px-3 py-1 rounded-lg text-center text-[11.5px] font-semibold border transition ${
                  isTarget
                    ? 'bg-[#279B65] text-white border-[#176B45]'
                    : 'bg-[var(--neu-surface)] text-[var(--neu-text)] border-[var(--neu-border)]'
                }`}
              >
                {lvl}
              </div>
            );
          })}
        </div>
        <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{conclusion}</p>
      </div>
    );
  }

  if (variant === 'judicial-review') {
    return (
      <div className="space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            className={`p-3 rounded-xl border space-y-1 ${
              highlight === 'MK'
                ? 'bg-[#279B65]/15 border-[#279B65] ring-1 ring-[#279B65]'
                : 'bg-[var(--neu-surface)] border-[var(--neu-border)]'
            }`}
          >
            <p className="text-xs font-bold text-[#176B45] dark:text-[#7CE0AD]">
              Mahkamah Konstitusi (MK) — Pasal 24C
            </p>
            <p className="text-xs text-[var(--neu-text)]">Menguji: <strong>Undang-Undang (UU)</strong> terhadap <strong>UUD 1945</strong></p>
            <p className="text-[11px] text-[var(--neu-text-muted)]">Putusan bersifat final &amp; mengikat</p>
          </div>
          <div
            className={`p-3 rounded-xl border space-y-1 ${
              highlight === 'MA'
                ? 'bg-[#279B65]/15 border-[#279B65] ring-1 ring-[#279B65]'
                : 'bg-[var(--neu-surface)] border-[var(--neu-border)]'
            }`}
          >
            <p className="text-xs font-bold text-[#2F6FED] dark:text-[#7EB2FF]">
              Mahkamah Agung (MA) — Pasal 24A
            </p>
            <p className="text-xs text-[var(--neu-text)]">Menguji: <strong>Peraturan di bawah UU</strong> (PP, Perpres, Permen, Perda) terhadap <strong>UU</strong></p>
            <p className="text-[11px] text-[var(--neu-text-muted)]">Juga mengadili tingkat kasasi</p>
          </div>
        </div>
        <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{conclusion}</p>
      </div>
    );
  }

  if (variant === 'maritime-zones') {
    return (
      <div className="space-y-2">
        <svg viewBox="0 0 420 130" className="w-full max-w-[440px] h-auto block">
          {/* Land */}
          <rect x="8" y="24" width="60" height="86" rx="6" fill="#D9822B" fillOpacity="0.25" stroke="#D9822B" strokeWidth="1.5" />
          <text x="38" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#D9822B">Daratan /</text>
          <text x="38" y="83" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#D9822B">Pulau</text>

          {/* Teritorial 12 mil */}
          <rect x="72" y="24" width="84" height="86" rx="4" fill="#269B63" fillOpacity="0.24" stroke="#269B63" strokeWidth="1.5" />
          <text x="114" y="56" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-[#176B45] dark:fill-[#7CE0AD]">Laut Teritorial</text>
          <text x="114" y="72" textAnchor="middle" fontSize="11.5" fontWeight="800" className="font-mono-num fill-[#176B45] dark:fill-[#7CE0AD]">12 mil</text>
          <text x="114" y="88" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.75">Kedaulatan Penuh</text>

          {/* Zona Tambahan 24 mil */}
          <rect x="160" y="24" width="84" height="86" rx="4" fill="#269B63" fillOpacity="0.12" stroke="#269B63" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="202" y="56" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">Zona Tambahan</text>
          <text x="202" y="72" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="currentColor" className="font-mono-num">24 mil</text>
          <text x="202" y="88" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.75">Bea/Imigrasi</text>

          {/* ZEE 200 mil */}
          <rect x="248" y="24" width="164" height="86" rx="4" fill="#2F6FED" fillOpacity="0.14" stroke="#2F6FED" strokeWidth="1.6" />
          <text x="330" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#2F6FED">Zona Ekonomi Eksklusif (ZEE)</text>
          <text x="330" y="72" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#2F6FED" className="font-mono-num">200 mil laut</text>
          <text x="330" y="88" textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.75">Hak Berdaulat Eksplorasi SDA</text>

          <text x="240" y="16" textAnchor="middle" fontSize="10" fontWeight="600" fill="currentColor" opacity="0.7">
            Diukur dari Garis Pangkal Kepulauan (Deklarasi Djuanda 1957 &amp; UNCLOS 1982)
          </text>
        </svg>
        <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{conclusion}</p>
      </div>
    );
  }

  if (variant === 'state-branches') {
    const boxes = [
      { id: 'MPR', label: 'MPR (DPR + DPD)', sub: 'Ubah UUD, Lantik/Berhentikan Presiden' },
      { id: 'DPR', label: 'DPR', sub: 'Legislasi, Anggaran, Pengawasan' },
      { id: 'DPD', label: 'DPD', sub: 'Usul & Bahas RUU Daerah' },
      { id: 'Presiden', label: 'Presiden', sub: 'Eksekutif & Kepala Negara' },
      { id: 'BPK', label: 'BPK', sub: 'Pemeriksa Keuangan Negara' },
      { id: 'MA', label: 'MA', sub: 'Kasasi & Uji Peraturan < UU' },
      { id: 'MK', label: 'MK', sub: 'Uji UU vs UUD, Pemilu, Sengketa' },
      { id: 'KY', label: 'KY', sub: 'Usul Hakim Agung & Etik Hakim' },
    ];
    return (
      <div className="space-y-2.5">
        <p className="text-[11px] font-semibold text-[var(--neu-text-muted)]">
          Lembaga Negara Sejajar Pasca-Amandemen UUD 1945 (Checks &amp; Balances)
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {boxes.map((b) => {
            const isTarget = highlight?.toUpperCase() === b.id.toUpperCase();
            return (
              <div
                key={b.id}
                className={`p-2 rounded-xl border text-xs ${
                  isTarget
                    ? 'bg-[#279B65]/18 border-[#279B65] ring-1 ring-[#279B65]'
                    : 'bg-[var(--neu-surface)] border-[var(--neu-border)]'
                }`}
              >
                <p className="font-bold text-[var(--neu-text)]">{b.label}</p>
                <p className="text-[10.5px] text-[var(--neu-text-muted)] leading-snug mt-0.5">{b.sub}</p>
              </div>
            );
          })}
        </div>
        <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{conclusion}</p>
      </div>
    );
  }

  if (variant === 'sishankamrata') {
    return (
      <div className="space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-[#279B65]/15 border border-[#279B65]">
            <p className="text-xs font-bold text-[#176B45] dark:text-[#7CE0AD]">Kekuatan Utama</p>
            <p className="text-xs text-[var(--neu-text)] mt-0.5"><strong>TNI</strong> (Pertahanan) &amp; <strong>Polri</strong> (Keamanan/Ketertiban)</p>
          </div>
          <div className="p-3 rounded-xl bg-[var(--neu-surface)] border border-[var(--neu-border)]">
            <p className="text-xs font-bold text-[#2F6FED] dark:text-[#7EB2FF]">Kekuatan Pendukung</p>
            <p className="text-xs text-[var(--neu-text)] mt-0.5"><strong>Rakyat</strong> (Komponen Cadangan &amp; Pendukung Semesta)</p>
          </div>
        </div>
        <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{conclusion}</p>
      </div>
    );
  }

  if (variant === 'center-region') {
    const items = [
      { title: 'Desentralisasi', desc: 'Penyerahan wewenang dari Pusat ke Daerah Otonom (mengurus urusan daerah sendiri).' },
      { title: 'Dekonsentrasi', desc: 'Pelimpahan wewenang Pusat kepada Gubernur sebagai wakil pemerintah pusat di daerah.' },
      { title: 'Tugas Pembantuan', desc: 'Penugasan dari Pusat ke Daerah/Desa untuk melaksanakan urusan tertentu dengan laporan pertanggungjawaban.' },
    ];
    return (
      <div className="space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {items.map((it) => (
            <div key={it.title} className="p-2.5 rounded-xl bg-[var(--neu-surface)] border border-[var(--neu-border)] text-xs">
              <p className="font-bold text-[#176B45] dark:text-[#7CE0AD]">{it.title}</p>
              <p className="text-[11px] text-[var(--neu-text-muted)] mt-0.5 leading-snug">{it.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{conclusion}</p>
      </div>
    );
  }

  // flow-steps
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        {steps?.map((st, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="text-sm font-bold text-[#269B63]">→</span>}
            <div className="px-3 py-2 rounded-xl bg-[var(--neu-surface)] border border-[var(--neu-border)] text-xs">
              <p className="font-bold text-[var(--neu-text)]">{st.label}</p>
              {st.detail && <p className="text-[10.5px] text-[var(--neu-text-muted)]">{st.detail}</p>}
            </div>
          </React.Fragment>
        ))}
      </div>
      <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">{conclusion}</p>
    </div>
  );
};

export const ExplanationDiagram: React.FC<ExplanationDiagramProps> = ({
  visual,
  figural,
  correctIndex,
}) => {
  return (
    <div className="mt-3 p-3.5 rounded-xl bg-[var(--neu-bg)]/70 border border-[var(--neu-border)] space-y-2.5">
      <p className="text-xs font-bold text-[#176B45] dark:text-[#7CE0AD]">
        Visualisasi Pembahasan — {visual.title}
      </p>

      {visual.kind === 'figural-breakdown' && (
        <FiguralBreakdownView visual={visual} figural={figural} correctIndex={correctIndex} />
      )}
      {visual.kind === 'series-arcs' && <SeriesArcsView visual={visual} />}
      {visual.kind === 'venn' && <VennView visual={visual} />}
      {visual.kind === 'logic-flow' && <LogicFlowView visual={visual} />}
      {visual.kind === 'order-slots' && <OrderSlotsView visual={visual} />}
      {visual.kind === 'round-table' && <RoundTableView visual={visual} />}
      {visual.kind === 'selection-matrix' && <SelectionMatrixView visual={visual} />}
      {visual.kind === 'geometry' && <GeometryView visual={visual} />}
      {visual.kind === 'motion-track' && <MotionTrackView visual={visual} />}
      {visual.kind === 'number-line' && <NumberLineView visual={visual} />}
      {visual.kind === 'civics-diagram' && <CivicsDiagramView visual={visual} />}
    </div>
  );
};
