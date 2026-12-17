import { Eye, EyeOff } from 'lucide-react';
import { EXAM_PAPERS, ExamPaper } from '../data/examPapers';
import { QuestionCard } from './QuestionCard';

interface ExamPaperViewProps {
  selectedPaperId: ExamPaper['id'];
  onSelectPaper: (id: ExamPaper['id']) => void;
  showAllSolutions: boolean;
  onToggleAllSolutions: () => void;
  preparedIds: Set<string>;
  onTogglePrepared: (id: string) => void;
}

export function ExamPaperView({
  selectedPaperId,
  onSelectPaper,
  showAllSolutions,
  onToggleAllSolutions,
  preparedIds,
  onTogglePrepared,
}: ExamPaperViewProps) {
  const paper = EXAM_PAPERS.find((p) => p.id === selectedPaperId) ?? EXAM_PAPERS[0];

  const totalQuestionsInPaper = paper.sections.reduce(
    (sum, sec) => sum + sec.questions.length,
    0
  );
  const preparedInPaper = paper.sections.reduce(
    (sum, sec) =>
      sum + sec.questions.filter((q) => preparedIds.has(q.id)).length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Paper Switcher & Solution Mode Toolbar */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white border border-[#E5E0D8] rounded-lg p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
          <span className="text-xs font-medium text-[#57534E] shrink-0">
            Exam Pattern:
          </span>
          <div className="grid grid-cols-1 sm:inline-flex items-center p-1 bg-[#F2EFE9] rounded-md gap-1 sm:gap-0 w-full sm:w-auto">
            {EXAM_PAPERS.map((p) => {
              const active = p.id === paper.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPaper(p.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center ${
                    active
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {p.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-xs text-[#57534E] tabular-nums">
            Prepared: <strong className="text-[#1C1917]">{preparedInPaper}</strong> / {totalQuestionsInPaper} questions
          </span>

          <button
            type="button"
            onClick={onToggleAllSolutions}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] text-[#1C1917] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showAllSolutions ? (
              <>
                <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Exam Mode (Hide All Solutions)</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reveal All Worked Solutions</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Authentic University Question Paper Broadsheet */}
      <div className="print-paper bg-white border border-[#D6D0C4] rounded-lg p-6 sm:p-10 space-y-8">
        {/* Official SSJU Almora Masthead */}
        <div className="border-b-2 border-[#1C1917] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#57534E] mb-3">
            <span>Course Code: CC201</span>
            <span>Roll No. ______________________</span>
          </div>

          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#1C1917] tracking-tight">
              {paper.title}
            </h1>
            <p className="text-sm sm:text-base font-medium text-[#292524]">
              {paper.subtitle}
            </p>
            <p className="text-xs text-[#57534E]">{paper.schemeNote}</p>
          </div>

          <div className="mt-5 pt-3 border-t border-[#E5E0D8] flex flex-wrap items-center justify-between gap-3 text-sm font-mono tabular-nums text-[#1C1917]">
            <span>Time Allowed: {paper.timeAllowed}</span>
            <span>Maximum Marks: {paper.maxMarks}</span>
          </div>

          <p className="mt-3 text-xs text-[#57534E] leading-relaxed">
            General Instructions: Candidates are required to give their answers in their own words as far as practicable.
            All questions in Section A are compulsory. Statistical calculator / logarithmic &amp; standard normal/t/χ² critical values are provided where required.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {paper.sections.map((section) => (
            <section key={section.code} className="space-y-4">
              <div className="border-b border-[#D6D0C4] pb-2.5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold text-[#1C1917]">
                    {section.code}: {section.title}
                  </h2>
                  <p className="text-sm text-[#57534E] mt-0.5">{section.instructions}</p>
                </div>
                <span className="text-sm font-mono font-semibold tabular-nums text-[#1E3A8A]">
                  Total: {section.totalMarks} Marks
                </span>
              </div>

              <div className="space-y-4">
                {section.questions.map((question, idx) => {
                  const prevQuestion = idx > 0 ? section.questions[idx - 1] : null;
                  const showOrDivider =
                    question.orGroup &&
                    prevQuestion?.orGroup === question.orGroup;

                  return (
                    <div key={question.id} className="space-y-4">
                      {showOrDivider && (
                        <div className="flex items-center gap-4 py-1">
                          <div className="flex-1 border-t border-[#D6D0C4]" />
                          <span className="text-xs font-mono font-semibold tracking-widest text-[#57534E]">
                            OR
                          </span>
                          <div className="flex-1 border-t border-[#D6D0C4]" />
                        </div>
                      )}
                      <QuestionCard
                        question={question}
                        forceShowSolution={showAllSolutions}
                        isPrepared={preparedIds.has(question.id)}
                        onTogglePrepared={onTogglePrepared}
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
