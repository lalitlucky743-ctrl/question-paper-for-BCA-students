import { Printer } from 'lucide-react';

export type ActiveTab = 'paper' | 'drill' | 'sheet' | 'bank' | 'syllabus' | 'checker';

interface TopNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onPrint: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'paper', label: 'Exam Paper' },
  { id: 'drill', label: 'One-by-One' },
  { id: 'sheet', label: 'Book Sheet (60)' },
  { id: 'bank', label: 'Question Bank' },
  { id: 'syllabus', label: 'Formulas' },
  { id: 'checker', label: 'Checker' },
];

export function TopNav({ activeTab, onSelectTab, onPrint }: TopNavProps) {
  return (
    <header className="no-print sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
        <button
          type="button"
          onClick={() => onSelectTab('paper')}
          className="text-lg sm:text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E3A8A] transition-colors"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          SSJU Almora · CC201
        </button>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                  isActive
                    ? 'text-[#1E3A8A] border-[#1E3A8A]'
                    : 'text-[#57534E] border-transparent hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Print Paper</span>
          </button>
        </div>
      </div>

      {/* Compact mobile/tablet navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="lg:hidden flex items-center gap-4 px-4 pb-2.5 overflow-x-auto border-t border-[#ECE7DF]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-1.5 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                isActive
                  ? 'text-[#1E3A8A] border-[#1E3A8A]'
                  : 'text-[#57534E] border-transparent'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
