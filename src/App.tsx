/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ActiveTab, TopNav } from './components/TopNav';
import { ExamPaperView } from './components/ExamPaperView';
import { PredictedDrillView } from './components/PredictedDrillView';
import { BookSheetView } from './components/BookSheetView';
import { QuestionBankView } from './components/QuestionBankView';
import { SyllabusFormulasView } from './components/SyllabusFormulasView';
import { NumericalCheckerView } from './components/NumericalCheckerView';
import { ALL_BANK_QUESTIONS, EXAM_PAPERS, ExamPaper } from './data/examPapers';
import { PrintModal } from './components/PrintModal';

const STORAGE_KEY = 'ssju_cc201_prepared_v1';

function loadPreparedIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('paper');
  const [selectedPaperId, setSelectedPaperId] = useState<ExamPaper['id']>('paper-75');
  const [showAllSolutions, setShowAllSolutions] = useState(false);
  const [preparedIds, setPreparedIds] = useState<Set<string>>(() => loadPreparedIds());
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(preparedIds)));
    } catch {
      // Ignore storage quota errors
    }
  }, [preparedIds]);

  const handleTogglePrepared = (id: string) => {
    setPreparedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handlePrint = () => {
    setActiveTab('paper');
    setIsPrintModalOpen(true);
    try {
      if (window.self === window.top) {
        setTimeout(() => window.print(), 80);
      }
    } catch {
      // Inside restricted iframe; PrintModal provides direct HTML download & clipboard copy
    }
  };

  const activePaper = EXAM_PAPERS.find((p) => p.id === selectedPaperId) ?? EXAM_PAPERS[0];
  const totalMastered = ALL_BANK_QUESTIONS.filter((q) => preparedIds.has(q.id)).length;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex flex-col">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onPrint={handlePrint}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
        {/* Quiet editorial sub-banner (hidden in print) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] pb-2 border-b border-[#E5E0D8]">
          <span>
            Soban Singh Jeena University, Almora · BCA Course CC201 · Probability and Statistics
          </span>
          <span className="font-mono tabular-nums">
            Study Progress: {totalMastered} / {ALL_BANK_QUESTIONS.length} questions prepared
          </span>
        </div>

        {activeTab === 'paper' && (
          <ExamPaperView
            selectedPaperId={selectedPaperId}
            onSelectPaper={setSelectedPaperId}
            showAllSolutions={showAllSolutions}
            onToggleAllSolutions={() => setShowAllSolutions((prev) => !prev)}
            preparedIds={preparedIds}
            onTogglePrepared={handleTogglePrepared}
          />
        )}

        {activeTab === 'drill' && (
          <PredictedDrillView
            preparedIds={preparedIds}
            onTogglePrepared={handleTogglePrepared}
          />
        )}

        {activeTab === 'sheet' && <BookSheetView />}

        {activeTab === 'bank' && (
          <QuestionBankView
            preparedIds={preparedIds}
            onTogglePrepared={handleTogglePrepared}
          />
        )}

        {activeTab === 'syllabus' && <SyllabusFormulasView />}

        {activeTab === 'checker' && <NumericalCheckerView />}
      </main>

      <footer className="no-print border-t border-[#E5E0D8] py-5 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
          <span>SSJU Almora · BCA CC201 Exam Preparation Broadsheet</span>
          <span>Units I–IV · Descriptive, Correlation, Probability &amp; Hypothesis Testing</span>
        </div>
      </footer>

      <PrintModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        paper={activePaper}
        initialIncludeSolutions={showAllSolutions}
      />
    </div>
  );
}
