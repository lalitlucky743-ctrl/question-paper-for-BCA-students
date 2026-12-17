import { ExamPaper, ExamQuestion } from '../data/examPapers';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderQuestionHtml(q: ExamQuestion, includeSolutions: boolean): string {
  const tableHtml = q.dataTable
    ? `<table>
        <thead><tr>${q.dataTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>${q.dataTable.rows
          .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(String(c))}</td>`).join('')}</tr>`)
          .join('')}</tbody>
      </table>`
    : '';

  const givenHtml = q.givenValues
    ? `<p class="given">${escapeHtml(q.givenValues)}</p>`
    : '';

  const solutionHtml = includeSolutions
    ? `<div class="solution">
        <div class="sol-title">Worked Solution (${escapeHtml(q.unit)})</div>
        ${q.solutionSteps.map((s) => `<p>${escapeHtml(s)}</p>`).join('')}
        <p class="final-ans"><strong>Final Answer:</strong> ${escapeHtml(q.finalAnswer)}</p>
      </div>`
    : '';

  return `<article class="question">
    <div class="q-head">
      <span class="q-label">${escapeHtml(q.label)} · ${escapeHtml(q.unit)}</span>
      <span class="q-marks">[${q.marks} ${q.marks === 1 ? 'Mark' : 'Marks'}]</span>
    </div>
    <p class="q-prompt">${escapeHtml(q.prompt)}</p>
    ${givenHtml}
    ${tableHtml}
    ${solutionHtml}
  </article>`;
}

export function buildPrintableHtml(paper: ExamPaper, includeSolutions: boolean): string {
  const sectionsHtml = paper.sections
    .map((section) => {
      const questionsHtml = section.questions
        .map((q, idx) => {
          const prev = idx > 0 ? section.questions[idx - 1] : null;
          const orHtml =
            q.orGroup && prev?.orGroup === q.orGroup
              ? `<div class="or-divider"><span>OR</span></div>`
              : '';
          return `${orHtml}${renderQuestionHtml(q, includeSolutions)}`;
        })
        .join('');

      return `<section class="exam-section">
        <div class="sec-head">
          <div>
            <h2>${escapeHtml(section.code)}: ${escapeHtml(section.title)}</h2>
            <p class="sec-inst">${escapeHtml(section.instructions)}</p>
          </div>
          <span class="sec-marks">Total: ${section.totalMarks} Marks</span>
        </div>
        ${questionsHtml}
      </section>`;
    })
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(paper.title)} - ${escapeHtml(paper.shortLabel)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #111;
      background: #fff;
      margin: 0;
      padding: 24px;
      line-height: 1.5;
    }
    .toolbar {
      max-width: 820px;
      margin: 0 auto 20px auto;
      padding: 12px 16px;
      background: #f5f5f4;
      border: 1px solid #d6d3d1;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: system-ui, sans-serif;
      font-size: 13px;
    }
    .toolbar button {
      background: #1e3a8a;
      color: #fff;
      border: none;
      padding: 8px 16px;
      border-radius: 5px;
      font-weight: 600;
      cursor: pointer;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
    }
    .masthead {
      border-bottom: 2px solid #111;
      padding-bottom: 14px;
      margin-bottom: 22px;
    }
    .top-meta, .bottom-meta {
      display: flex;
      justify-content: space-between;
      font-family: ui-monospace, monospace;
      font-size: 13px;
    }
    .masthead h1 {
      text-align: center;
      font-size: 22px;
      margin: 10px 0 4px 0;
    }
    .subtitle {
      text-align: center;
      font-size: 15px;
      margin: 0 0 4px 0;
      font-weight: 600;
    }
    .scheme {
      text-align: center;
      font-size: 12px;
      color: #444;
      margin: 0 0 12px 0;
    }
    .instructions {
      font-size: 12px;
      color: #333;
      margin-top: 10px;
    }
    .exam-section { margin-bottom: 26px; }
    .sec-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px solid #999;
      padding-bottom: 6px;
      margin-bottom: 12px;
    }
    .sec-head h2 { font-size: 17px; margin: 0; }
    .sec-inst { font-size: 13px; color: #444; margin: 2px 0 0 0; }
    .sec-marks { font-family: ui-monospace, monospace; font-size: 13px; font-weight: 600; white-space: nowrap; }
    .question {
      margin-bottom: 14px;
      padding-bottom: 12px;
      border-bottom: 1px solid #e5e5e5;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .q-head {
      display: flex;
      justify-content: space-between;
      font-family: ui-monospace, monospace;
      font-size: 12px;
      color: #333;
      margin-bottom: 4px;
    }
    .q-label { font-weight: 700; }
    .q-marks { font-weight: 700; }
    .q-prompt { margin: 0 0 6px 0; font-size: 14.5px; }
    .given {
      font-family: ui-monospace, monospace;
      font-size: 12.5px;
      background: #f5f5f4;
      padding: 4px 8px;
      border: 1px solid #d6d3d1;
      display: inline-block;
      margin: 4px 0 8px 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-family: ui-monospace, monospace;
      font-size: 12.5px;
      margin: 8px 0;
    }
    th, td {
      border: 1px solid #999;
      padding: 5px 8px;
      text-align: left;
    }
    th { background: #f3f2ef; }
    .or-divider {
      text-align: center;
      font-family: ui-monospace, monospace;
      font-size: 12px;
      font-weight: 700;
      margin: 10px 0;
    }
    .solution {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      padding: 10px 12px;
      margin-top: 8px;
      font-family: ui-monospace, monospace;
      font-size: 12px;
    }
    .sol-title { font-weight: 700; margin-bottom: 6px; color: #1e3a8a; }
    .solution p { margin: 3px 0; }
    .final-ans { margin-top: 6px; color: #1e3a8a; }
    @media print {
      body { padding: 0; }
      .toolbar { display: none; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span>SSJU Almora · BCA CC201 Printable Exam Paper${includeSolutions ? ' (with Solutions)' : ''}</span>
    <button type="button" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="sheet">
    <div class="masthead">
      <div class="top-meta">
        <span>Course Code: CC201</span>
        <span>Roll No. ______________________</span>
      </div>
      <h1>${escapeHtml(paper.title)}</h1>
      <p class="subtitle">${escapeHtml(paper.subtitle)}</p>
      <p class="scheme">${escapeHtml(paper.schemeNote)}</p>
      <div class="bottom-meta">
        <span>Time Allowed: ${escapeHtml(paper.timeAllowed)}</span>
        <span>Maximum Marks: ${paper.maxMarks}</span>
      </div>
      <p class="instructions">
        General Instructions: Candidates are required to give their answers in their own words as far as practicable.
        All questions in Section A are compulsory. Statistical calculator / logarithmic &amp; standard normal/t/χ² critical values are provided where required.
      </p>
    </div>
    ${sectionsHtml}
  </div>
</body>
</html>`;
}

export function buildPlainTextPaper(paper: ExamPaper, includeSolutions: boolean): string {
  const lines: string[] = [
    paper.title,
    paper.subtitle,
    `Course Code: CC201 | Time Allowed: ${paper.timeAllowed} | Maximum Marks: ${paper.maxMarks}`,
    paper.schemeNote,
    '='.repeat(72),
    '',
  ];

  for (const section of paper.sections) {
    lines.push(`${section.code}: ${section.title} (${section.totalMarks} Marks)`);
    lines.push(section.instructions);
    lines.push('-'.repeat(60));

    section.questions.forEach((q, idx) => {
      const prev = idx > 0 ? section.questions[idx - 1] : null;
      if (q.orGroup && prev?.orGroup === q.orGroup) {
        lines.push('--- OR ---');
      }
      lines.push(`${q.label} [${q.unit} · ${q.marks} Marks]`);
      lines.push(q.prompt);
      if (q.givenValues) lines.push(q.givenValues);
      if (q.dataTable) {
        lines.push(q.dataTable.headers.join(' | '));
        for (const r of q.dataTable.rows) {
          lines.push(r.join(' | '));
        }
      }
      if (includeSolutions) {
        lines.push('Solution:');
        for (const step of q.solutionSteps) {
          lines.push(`  ${step}`);
        }
        lines.push(`  Final Answer: ${q.finalAnswer}`);
      }
      lines.push('');
    });
  }

  return lines.join('\n');
}

export function buildBookSheetHtml(
  questions: ExamQuestion[],
  includeAnswers: boolean,
  title = 'CC201: Probability and Statistics — Master Exercise & Answer Sheet'
): string {
  const problemsHtml = questions
    .map((q, idx) => {
      const tableHtml = q.dataTable
        ? `<table>
            <thead><tr>${q.dataTable.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
            <tbody>${q.dataTable.rows
              .map((row) => `<tr>${row.map((c) => `<td>${escapeHtml(String(c))}</td>`).join('')}</tr>`)
              .join('')}</tbody>
          </table>`
        : '';

      const givenHtml = q.givenValues
        ? `<p class="given">${escapeHtml(q.givenValues)}</p>`
        : '';

      return `<div class="problem">
        <div class="p-line">
          <span class="p-num">${idx + 1}.</span>
          <div class="p-body">
            <span class="p-meta">[${escapeHtml(q.unit)} · ${q.marks}M]</span>
            ${escapeHtml(q.prompt)}
            ${givenHtml}
            ${tableHtml}
          </div>
        </div>
      </div>`;
    })
    .join('');

  const answersHtml = includeAnswers
    ? `<section class="answers-section">
        <h2>ANSWERS</h2>
        <div class="answers-grid">
          ${questions
            .map(
              (q, idx) =>
                `<div class="ans-item"><span class="ans-num">${idx + 1}.</span> <span>${escapeHtml(q.finalAnswer)}</span></div>`
            )
            .join('')}
        </div>
      </section>`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #111;
      background: #fff;
      margin: 0;
      padding: 24px;
      line-height: 1.48;
      font-size: 13.5px;
    }
    .toolbar {
      max-width: 920px;
      margin: 0 auto 18px auto;
      padding: 10px 14px;
      background: #f5f5f4;
      border: 1px solid #d6d3d1;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: system-ui, sans-serif;
      font-size: 13px;
    }
    .toolbar button {
      background: #1e3a8a;
      color: #fff;
      border: none;
      padding: 7px 14px;
      border-radius: 5px;
      font-weight: 600;
      cursor: pointer;
    }
    .sheet { max-width: 920px; margin: 0 auto; }
    .header {
      text-align: center;
      border-top: 2px solid #111;
      border-bottom: 2px solid #111;
      padding: 10px 0;
      margin-bottom: 18px;
    }
    .header h1 { font-size: 19px; margin: 0 0 4px 0; text-transform: uppercase; letter-spacing: 0.03em; }
    .header p { margin: 0; font-size: 12px; color: #444; font-family: ui-monospace, monospace; }
    .problems-grid {
      column-count: 2;
      column-gap: 24px;
    }
    @media (max-width: 720px) { .problems-grid { column-count: 1; } }
    .problem {
      break-inside: avoid;
      page-break-inside: avoid;
      margin-bottom: 12px;
      padding-bottom: 8px;
      border-bottom: 1px dotted #d6d3d1;
    }
    .p-line { display: flex; gap: 6px; align-items: baseline; }
    .p-num { font-weight: 700; font-family: ui-monospace, monospace; min-width: 24px; }
    .p-body { flex: 1; min-width: 0; }
    .p-meta { font-family: ui-monospace, monospace; font-size: 11px; color: #555; margin-right: 4px; }
    .given {
      font-family: ui-monospace, monospace;
      font-size: 11.5px;
      color: #333;
      margin: 4px 0 0 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-family: ui-monospace, monospace;
      font-size: 11px;
      margin-top: 6px;
    }
    th, td { border: 1px solid #999; padding: 3px 5px; text-align: left; }
    th { background: #f3f2ef; }
    .answers-section {
      margin-top: 26px;
      padding-top: 14px;
      border-top: 2px solid #111;
      break-before: page;
    }
    .answers-section h2 {
      text-align: center;
      font-size: 16px;
      letter-spacing: 0.08em;
      margin: 0 0 14px 0;
    }
    .answers-grid {
      column-count: 2;
      column-gap: 24px;
      font-family: ui-monospace, monospace;
      font-size: 11.5px;
    }
    .ans-item {
      break-inside: avoid;
      margin-bottom: 6px;
      line-height: 1.4;
    }
    .ans-num { font-weight: 700; }
    @media print {
      body { padding: 0; }
      .toolbar { display: none; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span>SSJU Almora · BCA CC201 Textbook Exercise Sheet (${questions.length} Questions)</span>
    <button type="button" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="sheet">
    <div class="header">
      <h1>${escapeHtml(title)}</h1>
      <p>Soban Singh Jeena University, Almora (BCA) · Units I–IV · ${questions.length} Consolidated Problems</p>
    </div>
    <div class="problems-grid">${problemsHtml}</div>
    ${answersHtml}
  </div>
</body>
</html>`;
}

