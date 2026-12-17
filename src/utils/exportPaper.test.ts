import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_BANK_QUESTIONS, EXAM_PAPERS } from '../data/examPapers';
import { buildBookSheetHtml, buildPlainTextPaper, buildPrintableHtml } from './exportPaper';

test('buildPrintableHtml generates complete standalone HTML paper with and without solutions', () => {
  const paper = EXAM_PAPERS[0];
  const examOnly = buildPrintableHtml(paper, false);
  assert.ok(examOnly.includes('<!doctype html>'));
  assert.ok(examOnly.includes('Soban Singh Jeena University, Almora'));
  assert.ok(examOnly.includes('Maximum Marks: 75'));
  assert.equal(examOnly.includes('Worked Solution'), false);

  const withSolutions = buildPrintableHtml(paper, true);
  assert.ok(withSolutions.includes('Worked Solution'));
  assert.ok(withSolutions.includes('Final Answer:'));
});

test('buildPlainTextPaper formats all sections and tables cleanly', () => {
  const paper = EXAM_PAPERS[1];
  const text = buildPlainTextPaper(paper, true);
  assert.ok(text.includes('Maximum Marks: 70'));
  assert.ok(text.includes('Section A: Short Answer Questions'));
  assert.ok(text.includes('Q.16'));
  assert.ok(text.includes('Final Answer:'));
});

test('ALL_BANK_QUESTIONS contains 60 unique CC201 questions across all 4 units', () => {
  assert.equal(ALL_BANK_QUESTIONS.length, 60);
  const ids = new Set(ALL_BANK_QUESTIONS.map((q) => q.id));
  assert.equal(ids.size, 60);
  for (const q of ALL_BANK_QUESTIONS) {
    assert.ok(q.prompt.trim().length > 10);
    assert.ok(q.finalAnswer.trim().length > 0);
    assert.ok(q.solutionSteps.length >= 1);
  }
});

test('buildBookSheetHtml renders all 60 questions and Answers key without full solution steps', () => {
  const html = buildBookSheetHtml(ALL_BANK_QUESTIONS, true);
  assert.ok(html.includes('60 Consolidated Problems'));
  assert.ok(html.includes('ANSWERS'));
  assert.ok(html.includes('28/69')); // Bayes theorem answer from new hq-11
  assert.equal(html.includes('Worked Solution'), false);
  assert.equal(html.includes('Step 1 (Combined Mean)'), false);
});

