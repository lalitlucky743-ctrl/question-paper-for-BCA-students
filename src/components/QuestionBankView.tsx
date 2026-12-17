import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ALL_BANK_QUESTIONS, QuestionImportance, UnitName } from '../data/examPapers';
import { QuestionCard } from './QuestionCard';

interface QuestionBankViewProps {
  preparedIds: Set<string>;
  onTogglePrepared: (id: string) => void;
}

const UNITS: ('All' | UnitName)[] = ['All', 'Unit I', 'Unit II', 'Unit III', 'Unit IV'];
const PRIORITIES: ('All' | QuestionImportance)[] = [
  'All',
  'Guaranteed Pattern',
  'High Probability',
  'Frequently Repeated',
];

export function QuestionBankView({
  preparedIds,
  onTogglePrepared,
}: QuestionBankViewProps) {
  const [unitFilter, setUnitFilter] = useState<'All' | UnitName>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | QuestionImportance>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandAll, setExpandAll] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_BANK_QUESTIONS.filter((item) => {
      if (unitFilter !== 'All' && item.unit !== unitFilter) return false;
      if (priorityFilter !== 'All' && item.importance !== priorityFilter) return false;
      if (q) {
        const haystack = `${item.prompt} ${item.unit} ${item.kind} ${item.finalAnswer}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [unitFilter, priorityFilter, searchQuery]);

  const totalPrepared = ALL_BANK_QUESTIONS.filter((q) => preparedIds.has(q.id)).length;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5E0D8] rounded-lg p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-[#1C1917]">
              Most-Important CC201 Question Bank
            </h1>
            <p className="text-sm text-[#57534E] mt-1">
              All {ALL_BANK_QUESTIONS.length} high-probability questions curated across Units I–IV with worked solutions and examiner notes.
            </p>
          </div>
          <div className="text-sm font-mono tabular-nums text-[#1C1917]">
            Mastered: <strong>{totalPrepared}</strong> / {ALL_BANK_QUESTIONS.length}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4 border-t border-[#EFECE6]">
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

            <label className="sr-only" htmlFor="priority-filter">
              Filter by exam priority
            </label>
            <select
              id="priority-filter"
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

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="bank-search" className="sr-only">
                Search questions
              </label>
              <input
                id="bank-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topic (e.g. Poisson, t-test)..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF8F4] border border-[#D6D0C4] rounded-md text-[#1C1917] placeholder:text-[#78716C] focus:outline-2 focus:outline-[#1E3A8A]"
              />
            </div>

            <button
              type="button"
              onClick={() => setExpandAll((prev) => !prev)}
              className="px-3 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] rounded-md text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {expandAll ? 'Collapse Solutions' : 'Expand All Solutions'}
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E5E0D8] rounded-lg p-10 text-center space-y-2">
          <p className="text-base font-medium text-[#1C1917]">
            No matching questions found
          </p>
          <p className="text-sm text-[#57534E]">
            Try clearing the search term or switching back to All Units.
          </p>
          <button
            type="button"
            onClick={() => {
              setUnitFilter('All');
              setPriorityFilter('All');
              setSearchQuery('');
            }}
            className="mt-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              forceShowSolution={expandAll}
              isPrepared={preparedIds.has(q.id)}
              onTogglePrepared={onTogglePrepared}
              showContextLine
            />
          ))}
        </div>
      )}
    </div>
  );
}
