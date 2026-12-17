import { useEffect, useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import { ExamPaper } from '../data/examPapers';
import { buildPlainTextPaper, buildPrintableHtml } from '../utils/exportPaper';

interface PrintModalProps {
  isOpen: boolean;
  onClose: () => void;
  paper: ExamPaper;
  initialIncludeSolutions: boolean;
}

export function PrintModal({
  isOpen,
  onClose,
  paper,
  initialIncludeSolutions,
}: PrintModalProps) {
  const [includeSolutions, setIncludeSolutions] = useState(initialIncludeSolutions);
  const [copied, setCopied] = useState(false);
  const [downloadedName, setDownloadedName] = useState<string | null>(null);
  const [printBlockedHint, setPrintBlockedHint] = useState(false);

  useEffect(() => {
    setIncludeSolutions(initialIncludeSolutions);
  }, [initialIncludeSolutions, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isInsideIframe = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();

  const handleBrowserPrint = () => {
    try {
      window.print();
      if (isInsideIframe) {
        setPrintBlockedHint(true);
      }
    } catch {
      setPrintBlockedHint(true);
    }
  };

  const handleDownloadHtml = () => {
    const html = buildPrintableHtml(paper, includeSolutions);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const filename = `SSJU-Almora-CC201-${paper.id}${includeSolutions ? '-with-solutions' : ''}.html`;
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownloadedName(filename);
  };

  const handleCopyText = async () => {
    const text = buildPlainTextPaper(paper, includeSolutions);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback textarea copy
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
    >
      <div className="bg-white border border-[#D6D0C4] rounded-lg max-w-lg w-full p-6 space-y-5 shadow-lg">
        <div className="flex items-start justify-between gap-4 border-b border-[#EFECE6] pb-3">
          <div>
            <h2 id="print-modal-title" className="text-xl font-semibold text-[#1C1917]">
              Print &amp; Save Exam Paper
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5">
              {paper.shortLabel} · {paper.maxMarks} Marks
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close print options"
            className="p-1.5 text-[#57534E] hover:text-[#1C1917] rounded cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
          <p className="text-xs font-medium text-[#1C1917]">
            Choose what to include in your printed / saved file:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setIncludeSolutions(false)}
              className={`px-3 py-2 text-xs font-medium rounded border text-left cursor-pointer transition-colors ${
                !includeSolutions
                  ? 'bg-white border-[#1E3A8A] text-[#1E3A8A]'
                  : 'bg-[#F2EFE9] border-transparent text-[#57534E]'
              }`}
            >
              Questions Only (Exam Booklet)
            </button>
            <button
              type="button"
              onClick={() => setIncludeSolutions(true)}
              className={`px-3 py-2 text-xs font-medium rounded border text-left cursor-pointer transition-colors ${
                includeSolutions
                  ? 'bg-white border-[#1E3A8A] text-[#1E3A8A]'
                  : 'bg-[#F2EFE9] border-transparent text-[#57534E]'
              }`}
            >
              Questions + Worked Solutions
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] rounded-md transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Download Printable Paper (.html)</span>
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] text-[#1C1917] rounded-md transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                  <span className="text-[#14532D]">Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Full Paper Text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleBrowserPrint}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] text-[#1C1917] rounded-md transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Browser Print Dialog</span>
            </button>
          </div>
        </div>

        {downloadedName && (
          <p className="text-xs text-[#14532D] bg-[#ECFDF5] border border-[#A7F3D0] rounded px-3 py-2">
            Downloaded <strong>{downloadedName}</strong>. Open the file in your browser and click &ldquo;Print / Save as PDF&rdquo;.
          </p>
        )}

        {(isInsideIframe || printBlockedHint) && (
          <p className="text-xs text-[#57534E] leading-relaxed">
            Note: Embedded preview frames restrict the browser&apos;s built-in print popup. Use{' '}
            <strong>Download Printable Paper (.html)</strong> above and open it directly to print or save as PDF cleanly.
          </p>
        )}
      </div>
    </div>
  );
}
