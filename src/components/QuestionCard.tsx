import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Circle } from 'lucide-react';
import { ExamQuestion } from '../data/examPapers';

interface QuestionCardProps {
  question: ExamQuestion;
  forceShowSolution?: boolean;
  isPrepared: boolean;
  onTogglePrepared: (id: string) => void;
  showContextLine?: boolean;
}

export function QuestionCard({
  question,
  forceShowSolution = false,
  isPrepared,
  onTogglePrepared,
  showContextLine = false,
}: QuestionCardProps) {
  const [localExpanded, setLocalExpanded] = useState(false);
  const isExpanded = forceShowSolution || localExpanded;

  return (
    <article
      className="print-break-inside-avoid bg-white border border-[#E5E0D8] rounded-lg p-5 sm:p-6 transition-colors"
      aria-label={`Question ${question.label}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E] mb-2">
            <span className="font-semibold text-[#1C1917] font-mono tabular-nums">
              {question.label}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.unit}</span>
            <span aria-hidden="true">·</span>
            <span>{question.kind}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                question.importance === 'Guaranteed Pattern'
                  ? 'font-semibold text-[#9A3412]'
                  : 'text-[#57534E]'
              }
            >
              {question.importance}
            </span>
            {showContextLine && question.orGroup && (
              <>
                <span aria-hidden="true">·</span>
                <span>{question.orGroup}</span>
              </>
            )}
          </div>

          <p className="text-[15px] sm:text-base leading-relaxed text-[#1C1917]">
            {question.prompt}
          </p>

          {question.givenValues && (
            <p className="mt-2 text-sm font-mono text-[#44403C] bg-[#F7F4EE] border border-[#E5E0D8] rounded px-3 py-1.5 inline-block">
              {question.givenValues}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm font-mono font-semibold tabular-nums text-[#1C1917]">
            [{question.marks} {question.marks === 1 ? 'Mark' : 'Marks'}]
          </span>
        </div>
      </div>

      {question.dataTable && (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm border-collapse border border-[#D6D0C4] tabular-nums font-mono">
            <thead>
              <tr className="bg-[#F2EFE9]">
                {question.dataTable.headers.map((header, idx) => (
                  <th
                    key={idx}
                    scope="col"
                    className="border border-[#D6D0C4] px-3 py-2 text-left font-semibold text-[#1C1917] whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {question.dataTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="bg-white">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`border border-[#D6D0C4] px-3 py-2 whitespace-nowrap ${
                        cIdx === 0 ? 'font-medium text-[#1C1917] bg-[#FAF8F4]' : 'text-[#292524]'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Action bar (hidden when printing clean exam paper) */}
      <div className="no-print mt-4 pt-3 border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setLocalExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:text-[#172554] cursor-pointer whitespace-nowrap"
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Hide Step-by-Step Solution</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Show Step-by-Step Solution</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onTogglePrepared(question.id)}
          aria-pressed={isPrepared}
          className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
            isPrepared
              ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#14532D]'
              : 'bg-[#FAF8F4] border-[#E5E0D8] text-[#57534E] hover:text-[#1C1917]'
          }`}
        >
          {isPrepared ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Prepared</span>
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Mark Prepared</span>
            </>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-[#E5E0D8] bg-[#FAF8F4] rounded-md p-4 space-y-3">
          <div className="text-xs text-[#78350F] font-medium">
            Examiner Note: <span className="font-normal text-[#44403C]">{question.examTip}</span>
          </div>

          <div className="space-y-2">
            {question.solutionSteps.map((step, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[#292524] font-mono">
                {step}
              </p>
            ))}
          </div>

          <div className="pt-2 border-t border-[#E5E0D8] text-sm font-semibold text-[#1E3A8A] font-mono">
            Final Answer: {question.finalAnswer}
          </div>
        </div>
      )}
    </article>
  );
}
