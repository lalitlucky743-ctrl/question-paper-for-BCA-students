import { useState } from 'react';
import { FileImage, ChevronDown, ChevronUp } from 'lucide-react';
import {
  COURSE_METADATA,
  CRITICAL_VALUE_TABLES,
  FORMULA_GROUPS,
  SYLLABUS_UNITS,
} from '../data/syllabusData';

export function SyllabusFormulasView() {
  const [showOriginalImage, setShowOriginalImage] = useState(false);
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  return (
    <div className="space-y-8">
      {/* Course Overview & Original Syllabus Reference */}
      <section className="bg-white border border-[#E5E0D8] rounded-lg p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#EFECE6] pb-5">
          <div>
            <p className="text-xs font-mono text-[#57534E] mb-1">
              {COURSE_METADATA.courseCode} · {COURSE_METADATA.credits}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#1C1917]">
              {COURSE_METADATA.courseTitle} — Official Syllabus &amp; Formula Reference
            </h1>
            <p className="text-sm text-[#57534E] mt-1">
              {COURSE_METADATA.university} · {COURSE_METADATA.program}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowOriginalImage((prev) => !prev)}
            aria-expanded={showOriginalImage}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#D6D0C4] bg-[#FAF8F4] hover:bg-[#F2EFE9] text-[#1C1917] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileImage className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{showOriginalImage ? 'Hide Uploaded Syllabus' : 'View Uploaded Syllabus'}</span>
            {showOriginalImage ? (
              <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>

        {showOriginalImage && (
          <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4">
            {!imageLoadFailed ? (
              <figure className="space-y-2">
                <img
                  src="/assets/aistudio/Screenshot_2026-11-14_111651_03d6d4bb.png"
                  alt="Uploaded SSJU Almora CC201 Probability and Statistics syllabus"
                  referrerPolicy="no-referrer"
                  onError={() => setImageLoadFailed(true)}
                  className="max-w-2xl w-full mx-auto border border-[#D6D0C4] rounded bg-white"
                />
                <figcaption className="text-xs text-center text-[#57534E]">
                  Fig. 1 — Original CC201 Probability and Statistics syllabus document used to map every exam question.
                </figcaption>
              </figure>
            ) : (
              <p className="text-xs text-[#57534E] text-center py-4">
                Original syllabus image preview unavailable; all four units are transcribed in full below.
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SYLLABUS_UNITS.map((item) => (
            <div
              key={item.unit}
              className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-5 space-y-3"
            >
              <div>
                <p className="text-xs font-mono text-[#1E3A8A] font-semibold">
                  {item.unit} · {item.weightageHint}
                </p>
                <h2 className="text-lg font-semibold text-[#1C1917] mt-0.5">
                  {item.title}
                </h2>
              </div>

              <ul className="space-y-1.5 text-sm text-[#292524] list-disc pl-4">
                {item.topics.map((topic, i) => (
                  <li key={i}>{topic}</li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#E5E0D8]">
                <p className="text-xs font-semibold text-[#9A3412] mb-1.5">
                  Most Important Exam Topics:
                </p>
                <ul className="space-y-1 text-xs text-[#44403C] list-disc pl-4">
                  {item.mustPrepareList.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Formula Cheat Sheet */}
      <section className="bg-white border border-[#E5E0D8] rounded-lg p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-[#1C1917]">
            Exam-Hall Formula Reference Sheet
          </h2>
          <p className="text-sm text-[#57534E] mt-1">
            Memorize these core equations—writing the correct formula first secures partial marks in SSJU theory &amp; numerical papers.
          </p>
        </div>

        <div className="space-y-6">
          {FORMULA_GROUPS.map((group) => (
            <div key={group.unit} className="space-y-3">
              <h3 className="text-base font-semibold text-[#1C1917] border-b border-[#E5E0D8] pb-2">
                {group.unit}: {group.heading}
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {group.formulas.map((f) => (
                  <div
                    key={f.name}
                    className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-[#1E3A8A]">{f.name}</p>
                    <p className="text-sm font-mono text-[#1C1917] break-words">
                      {f.expression}
                    </p>
                    <p className="text-xs text-[#57534E]">{f.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistical Critical Value Tables */}
      <section className="bg-white border border-[#E5E0D8] rounded-lg p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="text-2xl font-semibold text-[#1C1917]">
            Quick Statistical Tables (Z, t, and χ²)
          </h2>
          <p className="text-sm text-[#57534E] mt-1">
            Frequently supplied critical values for Normal distribution, Student&apos;s t-test, and Chi-Square tests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="overflow-x-auto">
            <h3 className="text-sm font-semibold text-[#1C1917] mb-2">
              Standard Normal Table P(0 ≤ Z ≤ z)
            </h3>
            <table className="w-full text-xs border-collapse border border-[#D6D0C4] font-mono tabular-nums">
              <thead>
                <tr className="bg-[#F2EFE9]">
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">z</th>
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">Area (0 to z)</th>
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">Right Tail</th>
                </tr>
              </thead>
              <tbody>
                {CRITICAL_VALUE_TABLES.normalZ.map((row) => (
                  <tr key={row.z}>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5 font-medium">{row.z}</td>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5">{row.area0ToZ}</td>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5">{row.tailRight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto">
            <h3 className="text-sm font-semibold text-[#1C1917] mb-2">
              Student&apos;s t Critical Values (Two-Tailed)
            </h3>
            <table className="w-full text-xs border-collapse border border-[#D6D0C4] font-mono tabular-nums">
              <thead>
                <tr className="bg-[#F2EFE9]">
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">df</th>
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">α = 0.05</th>
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">α = 0.01</th>
                </tr>
              </thead>
              <tbody>
                {CRITICAL_VALUE_TABLES.tTable05TwoTail.map((row) => (
                  <tr key={String(row.df)}>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5 font-medium">{row.df}</td>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5">{row.twoTail05}</td>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5">{row.twoTail01}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto">
            <h3 className="text-sm font-semibold text-[#1C1917] mb-2">
              Chi-Square (χ²) Critical Values
            </h3>
            <table className="w-full text-xs border-collapse border border-[#D6D0C4] font-mono tabular-nums">
              <thead>
                <tr className="bg-[#F2EFE9]">
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">df</th>
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">α = 0.05</th>
                  <th className="border border-[#D6D0C4] px-2.5 py-2 text-left">α = 0.01</th>
                </tr>
              </thead>
              <tbody>
                {CRITICAL_VALUE_TABLES.chiSquare05.map((row) => (
                  <tr key={row.df}>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5 font-medium">{row.df}</td>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5">{row.p05}</td>
                    <td className="border border-[#D6D0C4] px-2.5 py-1.5">{row.p01}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
