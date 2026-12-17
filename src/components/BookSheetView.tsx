import { useMemo, useState } from 'react';
import { ArrowDown, Download, Eye, EyeOff } from 'lucide-react';
import { ALL_BANK_QUESTIONS, UnitName } from '../data/examPapers';
import { buildBookSheetHtml } from '../utils/exportPaper';

const UNITS: ('All' | UnitName)[] = ['All', 'Unit I', 'Unit II', 'Unit III', 'Unit IV'];

export function BookSheetView() {
  const [unitFilter, setUnitFilter] = useState<'All' | UnitName>('All');
  const [showAnswersSection, setShowAnswersSection] = useState(true);
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null);

  const visibleQuestions = useMemo(() => {
    if (unitFilter === 'All') return ALL_BANK_QUESTIONS;
    return ALL_BANK_QUESTIONS.filter((q) => q.unit === unitFilter);
  }, [unitFilter]);

  const handleJumpToAnswers = () => {
    if (!showAnswersSection) {
      setShowAnswersSection(true);
    }
    setTimeout(() => {
      const el = document.getElementById('book-answers-section');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleDownloadSheet = () => {
    const html = buildBookSheetHtml(
      visibleQuestions,
      showAnswersSection,
      `CC201: Probability and Statistics — Master Problem Sheet (${visibleQuestions.length} Questions)`
    );
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const filename = `SSJU-Almora-CC201-Book-Sheet-${visibleQuestions.length}Q.html`;
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloadedFile(filename);
  };

  return (
    <div className="space-y-6">
      {/* Utility Bar */}
      <div className="no-print bg-white border border-[#E5E0D8] rounded-lg p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
                  {unit === 'All' ? `All (${ALL_BANK_QUESTIONS.length})` : unit}
                </button>
              ))}
            </div>
          </div>
          <span className="text-xs text-[#57534E] font-mono tabular-nums">
            Showing {visibleQuestions.length} questions + final answers only
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleJumpToAnswers}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] rounded-md text-[#1C1917] cursor-pointer whitespace-nowrap"
          >
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Jump to Answers</span>
          </button>

          <button
            type="button"
            onClick={() => setShowAnswersSection((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] rounded-md text-[#1C1917] cursor-pointer whitespace-nowrap"
          >
            {showAnswersSection ? (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hide Answers Key</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show Answers Key</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadSheet}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#1E3A8A] hover:bg-[#172554] rounded-md text-white cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download Sheet (.html)</span>
          </button>
        </div>
      </div>

      {downloadedFile && (
        <p className="no-print text-xs text-[#14532D] bg-[#ECFDF5] border border-[#A7F3D0] rounded px-4 py-2.5">
          Downloaded <strong>{downloadedFile}</strong>. Open it in your browser to print or save as a PDF textbook sheet.
        </p>
      )}

      {/* Textbook Broadsheet Sheet (R.D. Sharma / H.C. Verma Exercise Sheet Style) */}
      <div className="print-paper bg-white border border-[#D6D0C4] rounded-lg p-6 sm:p-10 space-y-8">
        {/* Classic Textbook Chapter Exercise Masthead */}
        <header className="border-y-2 border-[#1C1917] py-4 text-center space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-widest text-[#57534E]">
            Soban Singh Jeena University, Almora · B.C.A. CC201
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] uppercase">
            Consolidated Exercise Sheet
          </h1>
          <p className="text-sm text-[#44403C]">
            Probability &amp; Statistics — All {visibleQuestions.length} High-Probability Problems (Units I–IV) · Answer Key at End
          </p>
        </header>

        {/* All Questions Together (Two-Column Book Layout on Desktop) */}
        <section aria-label="Consolidated exercise questions">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-5">
            {visibleQuestions.map((q, idx) => (
              <div
                key={q.id}
                className="print-break-inside-avoid pb-4 border-b border-dotted border-[#D6D0C4] min-w-0"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono font-bold text-sm text-[#1C1917] tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="text-[14.5px] leading-relaxed text-[#1C1917]">
                      <span className="font-mono text-[11px] text-[#57534E] mr-1.5">
                        [{q.unit} · {q.marks}M]
                      </span>
                      {q.prompt}
                    </p>

                    {q.givenValues && (
                      <p className="text-xs font-mono text-[#44403C] bg-[#FAF8F4] border border-[#E5E0D8] rounded px-2.5 py-1 inline-block">
                        {q.givenValues}
                      </p>
                    )}

                    {q.dataTable && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs border-collapse border border-[#D6D0C4] tabular-nums font-mono">
                          <thead>
                            <tr className="bg-[#F2EFE9]">
                              {q.dataTable.headers.map((h, hIdx) => (
                                <th
                                  key={hIdx}
                                  scope="col"
                                  className="border border-[#D6D0C4] px-2 py-1 text-left font-semibold text-[#1C1917] whitespace-nowrap"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {q.dataTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="bg-white">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`border border-[#D6D0C4] px-2 py-1 whitespace-nowrap ${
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
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Textbook Back-of-Chapter "ANSWERS" Key (Answers ONLY — No Full Solutions) */}
        {showAnswersSection && (
          <section
            id="book-answers-section"
            aria-label="Exercise answers key"
            className="pt-6 border-t-2 border-[#1C1917] space-y-4"
          >
            <div className="text-center space-y-1">
              <h2 className="text-xl font-bold tracking-widest uppercase text-[#1C1917]">
                Answers
              </h2>
              <p className="text-xs text-[#57534E]">
                Final answers only for quick verification (Questions 1–{visibleQuestions.length})
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 sm:p-5">
              {visibleQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="text-xs font-mono leading-relaxed text-[#1C1917] flex items-baseline gap-2 min-w-0"
                >
                  <span className="font-bold text-[#1E3A8A] tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <span className="text-[#292524] break-words">{q.finalAnswer}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
