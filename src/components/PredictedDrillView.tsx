import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { ALL_BANK_QUESTIONS, QuestionImportance, UnitName } from '../data/examPapers';
import { EXTRA_PREDICTED_QUESTIONS } from '../data/extraQuestions';

interface PredictedDrillViewProps {
  preparedIds: Set<string>;
  onTogglePrepared: (id: string) => void;
}

type SourceFilter = 'all' | 'new-high-yield' | 'exam-papers';

const UNITS: ('All' | UnitName)[] = ['All', 'Unit I', 'Unit II', 'Unit III', 'Unit IV'];
const PRIORITIES: ('All' | QuestionImportance)[] = [
  'All',
  'Guaranteed Pattern',
  'High Probability',
  'Frequently Repeated',
];

export function PredictedDrillView({
  preparedIds,
  onTogglePrepared,
}: PredictedDrillViewProps) {
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [unitFilter, setUnitFilter] = useState<'All' | UnitName>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | QuestionImportance>('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswerOnly, setShowAnswerOnly] = useState(false);
  const [showFullSolution, setShowFullSolution] = useState(false);

  const extraIds = useMemo(
    () => new Set(EXTRA_PREDICTED_QUESTIONS.map((q) => q.id)),
    []
  );

  const filtered = useMemo(() => {
    return ALL_BANK_QUESTIONS.filter((item) => {
      if (sourceFilter === 'new-high-yield' && !extraIds.has(item.id)) return false;
      if (sourceFilter === 'exam-papers' && extraIds.has(item.id)) return false;
      if (unitFilter !== 'All' && item.unit !== unitFilter) return false;
      if (priorityFilter !== 'All' && item.importance !== priorityFilter) return false;
      return true;
    });
  }, [sourceFilter, unitFilter, priorityFilter, extraIds]);

  const safeIndex = filtered.length > 0 ? Math.min(currentIndex, filtered.length - 1) : 0;
  const activeQuestion = filtered[safeIndex] ?? null;

  useEffect(() => {
    setCurrentIndex(0);
    setShowAnswerOnly(false);
    setShowFullSolution(false);
  }, [sourceFilter, unitFilter, priorityFilter]);

  useEffect(() => {
    setShowAnswerOnly(false);
    setShowFullSolution(false);
  }, [safeIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && safeIndex < filtered.length - 1) {
        setCurrentIndex((prev) => Math.min(prev + 1, filtered.length - 1));
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [safeIndex, filtered.length]);

  const preparedInFilter = filtered.filter((q) => preparedIds.has(q.id)).length;

  return (
    <div className="space-y-6">
      {/* Header & Filter Strip */}
      <div className="bg-white border border-[#E5E0D8] rounded-lg p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-[#1C1917]">
              One-by-One High-Probability Questions
            </h1>
            <p className="text-sm text-[#57534E] mt-1">
              Focused single-question practice across all {ALL_BANK_QUESTIONS.length} predicted CC201 problems. Use Previous / Next or arrow keys to step through one question at a time.
            </p>
          </div>
          <div className="text-sm font-mono tabular-nums text-[#1C1917] shrink-0">
            Prepared: <strong>{preparedInFilter}</strong> / {filtered.length}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-4 border-t border-[#EFECE6]">
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <div className="max-w-full overflow-x-auto">
              <div className="inline-flex items-center p-1 bg-[#F2EFE9] rounded-md">
                {UNITS.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setUnitFilter(unit)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      unitFilter === unit
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>

            <label className="sr-only" htmlFor="drill-source-filter">
              Filter question set
            </label>
            <select
              id="drill-source-filter"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as SourceFilter)}
              className="text-xs font-medium bg-[#FAF8F4] border border-[#D6D0C4] rounded-md px-3 py-2 text-[#1C1917]"
            >
              <option value="all">All Questions (60)</option>
              <option value="new-high-yield">New High-Yield Set (20)</option>
              <option value="exam-papers">Predicted Paper 1 &amp; 2 (40)</option>
            </select>

            <label className="sr-only" htmlFor="drill-priority-filter">
              Filter by priority
            </label>
            <select
              id="drill-priority-filter"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value as 'All' | QuestionImportance)}
              className="text-xs font-medium bg-[#FAF8F4] border border-[#D6D0C4] rounded-md px-3 py-2 text-[#1C1917]"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p === 'All' ? 'All Priorities' : p}
                </option>
              ))}
            </select>
          </div>

          {filtered.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] disabled:opacity-40 disabled:cursor-not-allowed rounded-md text-[#1C1917] cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <span className="px-2 text-xs font-mono tabular-nums text-[#57534E] whitespace-nowrap">
                Question <strong className="text-[#1C1917]">{safeIndex + 1}</strong> of{' '}
                {filtered.length}
              </span>
              <button
                type="button"
                disabled={safeIndex >= filtered.length - 1}
                onClick={() =>
                  setCurrentIndex((prev) => Math.min(prev + 1, filtered.length - 1))
                }
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#1E3A8A] hover:bg-[#172554] disabled:opacity-40 disabled:cursor-not-allowed rounded-md text-white cursor-pointer whitespace-nowrap"
              >
                <span>Next Question</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Single Question Stage */}
      {!activeQuestion ? (
        <div className="bg-white border border-[#E5E0D8] rounded-lg p-10 text-center space-y-3">
          <p className="text-base font-medium text-[#1C1917]">
            No questions match this filter combination
          </p>
          <button
            type="button"
            onClick={() => {
              setSourceFilter('all');
              setUnitFilter('All');
              setPriorityFilter('All');
            }}
            className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <article
          className="bg-white border border-[#D6D0C4] rounded-lg p-6 sm:p-8 space-y-6"
          aria-label={`One-by-one question ${safeIndex + 1} of ${filtered.length}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFECE6] pb-4">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-mono font-semibold text-[#1E3A8A] tabular-nums">
                  #{safeIndex + 1} ({activeQuestion.label})
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeQuestion.unit}</span>
                <span aria-hidden="true">·</span>
                <span>{activeQuestion.kind}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    activeQuestion.importance === 'Guaranteed Pattern'
                      ? 'font-semibold text-[#9A3412]'
                      : 'text-[#57534E]'
                  }
                >
                  {activeQuestion.importance}
                </span>
              </div>
              {activeQuestion.orGroup && (
                <p className="text-xs text-[#78716C]">{activeQuestion.orGroup}</p>
              )}
            </div>

            <span className="text-sm font-mono font-semibold tabular-nums text-[#1C1917] shrink-0">
              [{activeQuestion.marks} {activeQuestion.marks === 1 ? 'Mark' : 'Marks'}]
            </span>
          </div>

          <div className="space-y-4">
            <p className="text-base sm:text-lg leading-relaxed text-[#1C1917]">
              {activeQuestion.prompt}
            </p>

            {activeQuestion.givenValues && (
              <p className="text-sm font-mono text-[#44403C] bg-[#F7F4EE] border border-[#E5E0D8] rounded px-3.5 py-2 inline-block">
                {activeQuestion.givenValues}
              </p>
            )}

            {activeQuestion.dataTable && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse border border-[#D6D0C4] tabular-nums font-mono">
                  <thead>
                    <tr className="bg-[#F2EFE9]">
                      {activeQuestion.dataTable.headers.map((header, idx) => (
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
                    {activeQuestion.dataTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="bg-white">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`border border-[#D6D0C4] px-3 py-2 whitespace-nowrap ${
                              cIdx === 0
                                ? 'font-medium text-[#1C1917] bg-[#FAF8F4]'
                                : 'text-[#292524]'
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
          </div>

          {/* Action Controls */}
          <div className="pt-4 border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowAnswerOnly((prev) => !prev)}
                aria-expanded={showAnswerOnly}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] rounded-md text-[#1C1917] cursor-pointer whitespace-nowrap"
              >
                {showAnswerOnly ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hide Answer</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Show Answer Only</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowFullSolution((prev) => !prev)}
                aria-expanded={showFullSolution}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#1E3A8A]/30 bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-md text-[#1E3A8A] cursor-pointer whitespace-nowrap"
              >
                <span>
                  {showFullSolution ? 'Hide Full Solution' : 'Show Full Solution'}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onTogglePrepared(activeQuestion.id)}
              aria-pressed={preparedIds.has(activeQuestion.id)}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                preparedIds.has(activeQuestion.id)
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#14532D]'
                  : 'bg-[#FAF8F4] border-[#E5E0D8] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {preparedIds.has(activeQuestion.id) ? (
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

          {(showAnswerOnly || showFullSolution) && (
            <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
              <div className="text-sm font-semibold text-[#1E3A8A] font-mono">
                Answer: {activeQuestion.finalAnswer}
              </div>

              {showFullSolution && (
                <>
                  <div className="pt-2 border-t border-[#E5E0D8] text-xs text-[#78350F] font-medium">
                    Examiner Note:{' '}
                    <span className="font-normal text-[#44403C]">
                      {activeQuestion.examTip}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {activeQuestion.solutionSteps.map((step, idx) => (
                      <p key={idx} className="text-sm leading-relaxed text-[#292524] font-mono">
                        {step}
                      </p>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </article>
      )}

      {/* Question Index Strip */}
      {filtered.length > 0 && (
        <div className="bg-white border border-[#E5E0D8] rounded-lg p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
            <span className="font-medium text-[#1C1917]">
              Jump to Question ({filtered.length} total)
            </span>
            <span>Green indicates marked as prepared</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filtered.map((q, idx) => {
              const isCurrent = idx === safeIndex;
              const isDone = preparedIds.has(q.id);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Jump to question ${idx + 1}: ${q.unit}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`w-9 h-8 text-xs font-mono tabular-nums rounded border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white font-semibold'
                      : isDone
                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#14532D]'
                      : 'bg-[#FAF8F4] border-[#E5E0D8] text-[#44403C] hover:border-[#1E3A8A]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
