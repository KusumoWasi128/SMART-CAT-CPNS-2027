import React from 'react';
import type { QuestionTableData } from '../types';

interface QuestionTableProps {
  data: QuestionTableData;
}

export const QuestionTable: React.FC<QuestionTableProps> = ({ data }) => {
  const isStatements = data.variant === 'statements';

  if (isStatements) {
    return (
      <div className="space-y-2.5 my-1">
        {data.caption && (
          <p className="text-xs font-semibold text-[var(--neu-text-muted)]">{data.caption}</p>
        )}
        <div className="grid grid-cols-1 gap-2">
          {data.rows.map((row, rIdx) => {
            const label = row[0] ?? `(${rIdx + 1})`;
            const body = row[1] ?? '';
            return (
              <div
                key={rIdx}
                className="neu-inset px-4 py-3 rounded-xl flex items-start gap-3 text-sm sm:text-base"
              >
                <span className="font-mono-num font-extrabold text-[#176B45] dark:text-[#7CE0AD] shrink-0">
                  {label}
                </span>
                <span className="text-[var(--neu-text)] leading-snug">{body}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const highlightSet = new Set(
    (data.highlightCells || []).map(([r, c]) => `${r}:${c}`)
  );

  return (
    <div className="neu-inset p-3 sm:p-4 rounded-2xl space-y-2 my-1">
      {data.caption && (
        <p className="text-xs font-semibold text-[#176B45] dark:text-[#7CE0AD]">
          {data.caption}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs sm:text-sm text-left">
          {data.headers && data.headers.length > 0 && (
            <thead>
              <tr className="border-b border-[var(--neu-border)]">
                {data.headers.map((h, cIdx) => (
                  <th
                    key={cIdx}
                    className="px-3 py-2 font-bold text-[#176B45] dark:text-[#7CE0AD] whitespace-nowrap bg-[#269B63]/10 first:rounded-tl-lg last:rounded-tr-lg"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {data.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b last:border-b-0 border-[var(--neu-border)]/70"
              >
                {row.map((cell, cIdx) => {
                  const isHi =
                    highlightSet.has(`${rIdx}:${cIdx}`) ||
                    cell.trim() === '?' ||
                    cell.trim() === 'X' ||
                    cell.trim() === 'Y';
                  const isNumericLike = /^[\d.,+\-×÷/%?=XY\sRp]+$/.test(cell.trim());
                  return (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 border-r last:border-r-0 border-[var(--neu-border)]/50 ${
                        isNumericLike ? 'font-mono-num text-center' : ''
                      } ${
                        isHi
                          ? 'bg-[#D9822B]/15 text-[#B86310] dark:text-[#F6C873] font-extrabold ring-1 ring-inset ring-[#D9822B]/50'
                          : 'text-[var(--neu-text)] font-medium'
                      }`}
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
