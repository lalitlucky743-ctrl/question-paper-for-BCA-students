import test from 'node:test';
import assert from 'node:assert/strict';
import {
  binomialPMF,
  computeChiSquareGoodnessOfFit,
  computeChiSquareIndependence,
  computeCorrelationAndRegression,
  computeDescriptiveStats,
  computeDiscreteRV,
  computeGroupedStats,
  computeTTestOneSample,
  computeZTestMean,
  computeZTestProportion,
  normalCDF,
  poissonPMF,
  roundTo,
} from './statsMath';

test('Descriptive stats for ungrouped data match exact hand calculations', () => {
  const res = computeDescriptiveStats([10, 12, 14, 14, 16, 18, 21]);
  assert.equal(res.n, 7);
  assert.equal(roundTo(res.mean, 4), 15);
  assert.equal(res.median, 14);
  assert.deepEqual(res.modes, [14]);
  assert.equal(res.range, 11);
  assert.equal(res.q1, 12);
  assert.equal(res.q3, 18);
  assert.equal(res.quartileDeviation, 3);
});

test('Grouped frequency distribution matches Paper 1 Q7A solution', () => {
  const res = computeGroupedStats([
    { lower: 0, upper: 10, frequency: 5 },
    { lower: 10, upper: 20, frequency: 10 },
    { lower: 20, upper: 30, frequency: 15 },
    { lower: 30, upper: 40, frequency: 12 },
    { lower: 40, upper: 50, frequency: 8 },
  ]);
  assert.equal(res.totalFrequency, 50);
  assert.equal(roundTo(res.mean, 2), 26.6);
  assert.equal(roundTo(res.median, 2), 26.67);
  assert.equal(roundTo(res.mode, 2), 26.25);
  assert.equal(roundTo(res.populationVariance, 2), 145.44);
  assert.equal(roundTo(res.populationStdDev, 4), 12.0599);
});

test('Grouped Quartile Deviation matches Paper 1 Q1 solution', () => {
  const res = computeGroupedStats([
    { lower: 10, upper: 20, frequency: 4 },
    { lower: 20, upper: 30, frequency: 6 },
    { lower: 30, upper: 40, frequency: 10 },
    { lower: 40, upper: 50, frequency: 8 },
    { lower: 50, upper: 60, frequency: 4 },
  ]);
  assert.equal(res.totalFrequency, 32);
  assert.equal(roundTo(res.q1, 2), 26.67);
  assert.equal(roundTo(res.q3, 2), 45);
  assert.equal(roundTo(res.quartileDeviation, 2), 9.17);
});

test('Correlation and Least Squares Regression match Paper 1 Q8A & Q8B', () => {
  const reg = computeCorrelationAndRegression([1, 2, 3, 4, 5], [2, 5, 3, 8, 7]);
  assert.equal(reg.meanX, 3);
  assert.equal(reg.meanY, 5);
  assert.equal(roundTo(reg.byx, 2), 1.3);
  assert.equal(roundTo(reg.bxy, 2), 0.5);
  assert.equal(roundTo(reg.interceptYOnX, 2), 1.1);
  assert.equal(roundTo(reg.interceptXOnY, 2), 0.5);
  assert.equal(roundTo(reg.pearsonR, 4), 0.8062);

  const pearson = computeCorrelationAndRegression(
    [10, 12, 14, 16, 18],
    [20, 24, 26, 30, 35]
  );
  assert.equal(pearson.meanX, 14);
  assert.equal(pearson.meanY, 27);
  assert.equal(roundTo(pearson.pearsonR, 4), 0.9909);
});

test('Spearman Rank Correlation handles ties correctly (Paper 1 Q2)', () => {
  const res = computeCorrelationAndRegression(
    [68, 64, 75, 50, 64, 80, 75, 40, 55, 64],
    [62, 58, 68, 45, 81, 60, 68, 48, 50, 70]
  );
  assert.equal(roundTo(res.spearmanRho, 4), 0.5455);
});

test('Discrete RV, Binomial, Poisson, and Normal calculations match Paper 1 Unit III', () => {
  const rv = computeDiscreteRV([0, 1, 2, 3, 4], [0.1, 0.2, 0.3, 0.2, 0.2]);
  assert.equal(roundTo(rv.sumP, 4), 1);
  assert.equal(roundTo(rv.mean, 4), 2.2);
  assert.equal(roundTo(rv.variance, 4), 1.56);

  assert.equal(roundTo(binomialPMF(6, 0.5, 3), 4), 0.3125);
  const pAtLeast4 = binomialPMF(6, 0.5, 4) + binomialPMF(6, 0.5, 5) + binomialPMF(6, 0.5, 6);
  assert.equal(roundTo(pAtLeast4, 5), 0.34375);

  assert.equal(roundTo(poissonPMF(2, 0), 4), 0.1353);
  const pAtLeast2 = 1 - (poissonPMF(2, 0) + poissonPMF(2, 1));
  assert.equal(roundTo(pAtLeast2, 4), 0.594);

  const pAbove85 = 1 - normalCDF(85, 70, 10);
  assert.equal(roundTo(pAbove85, 4), 0.0668);
  const pBetween60And80 = normalCDF(80, 70, 10) - normalCDF(60, 70, 10);
  assert.equal(roundTo(pBetween60And80, 4), 0.6827);
});

test('Hypothesis tests (z-test, t-test, Chi-Square) match Paper 1 Unit IV', () => {
  const zRes = computeZTestMean(72, 70, 8, 100);
  assert.equal(roundTo(zRes.standardError, 2), 0.8);
  assert.equal(roundTo(zRes.zStat, 2), 2.5);
  assert.equal(zRes.rejectNullAt05, true);

  const zProp = computeZTestProportion(0.55, 0.5, 400);
  assert.equal(roundTo(zProp.standardError, 4), 0.025);
  assert.equal(roundTo(zProp.zStat, 2), 2);
  assert.equal(zProp.rejectNullAt05, true);

  const tRes = computeTTestOneSample(
    [163, 165, 167, 168, 170, 171, 172, 174, 175, 175],
    166
  );
  assert.equal(tRes.df, 9);
  assert.equal(tRes.sampleMean, 170);
  assert.equal(roundTo(tRes.sampleStdDev, 4), 4.1899);
  assert.equal(roundTo(tRes.tStat, 4), 3.0189);

  const chiInd = computeChiSquareIndependence([
    [30, 10],
    [20, 40],
  ]);
  assert.equal(chiInd.df, 1);
  assert.equal(roundTo(chiInd.chiSquareStat, 4), 16.6667);

  const chiGof = computeChiSquareGoodnessOfFit(
    [25, 17, 15, 23, 24, 16],
    [20, 20, 20, 20, 20, 20]
  );
  assert.equal(chiGof.df, 5);
  assert.equal(roundTo(chiGof.chiSquareStat, 2), 5);

  const q15Above1650 = 1 - normalCDF(1650, 1500, 100);
  assert.equal(roundTo(q15Above1650, 4), 0.0668);
  const q16T = computeTTestOneSample([496, 498, 502, 495, 501, 497, 499, 500, 494], 500);
  assert.equal(q16T.df, 8);
  assert.equal(q16T.sampleMean, 498);
  assert.equal(roundTo(q16T.sampleStdDev, 4), 2.7386);
  assert.equal(roundTo(q16T.tStat, 4), -2.1909);
});
