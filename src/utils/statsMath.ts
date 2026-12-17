export interface DescriptiveStatsResult {
  n: number;
  mean: number;
  median: number;
  modes: number[];
  range: number;
  q1: number;
  q3: number;
  quartileDeviation: number;
  meanDeviationAboutMean: number;
  meanDeviationAboutMedian: number;
  populationVariance: number;
  populationStdDev: number;
  sampleVariance: number;
  sampleStdDev: number;
  cvPercent: number;
}

export interface GroupedClassInterval {
  lower: number;
  upper: number;
  frequency: number;
}

export interface GroupedStatsResult {
  totalFrequency: number;
  mean: number;
  median: number;
  mode: number;
  populationVariance: number;
  populationStdDev: number;
  q1: number;
  q3: number;
  quartileDeviation: number;
  meanDeviationAboutMedian: number;
}

export interface CorrelationRegressionResult {
  n: number;
  meanX: number;
  meanY: number;
  sumX: number;
  sumY: number;
  sumX2: number;
  sumY2: number;
  sumXY: number;
  pearsonR: number;
  spearmanRho: number;
  byx: number;
  bxy: number;
  interceptYOnX: number;
  interceptXOnY: number;
  rSquared: number;
}

export interface DiscreteRVResult {
  sumP: number;
  mean: number;
  expectedX2: number;
  variance: number;
  stdDev: number;
}

export interface ZTestMeanResult {
  zStat: number;
  standardError: number;
  pValueTwoTailed: number;
  criticalValue05TwoTailed: number;
  rejectNullAt05: boolean;
}

export interface TTestMeanResult {
  df: number;
  sampleMean: number;
  sampleStdDev: number;
  standardError: number;
  tStat: number;
}

export interface ChiSquareResult {
  chiSquareStat: number;
  df: number;
  expected: number[][];
}

export function roundTo(value: number, decimals = 4): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function combination(n: number, r: number): number {
  if (r < 0 || r > n || !Number.isInteger(n) || !Number.isInteger(r)) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return Math.round(res);
}

export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function linearQuantile(sorted: number[], p: number): number {
  if (sorted.length === 0) return NaN;
  if (sorted.length === 1) return sorted[0];
  // Standard academic textbook position: p * (N + 1) - 1 (0-indexed)
  const pos = p * (sorted.length + 1) - 1;
  if (pos <= 0) return sorted[0];
  if (pos >= sorted.length - 1) return sorted[sorted.length - 1];
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  const frac = pos - lo;
  return sorted[lo] + frac * (sorted[hi] - sorted[lo]);
}

export function computeDescriptiveStats(values: number[]): DescriptiveStatsResult {
  if (values.length === 0) {
    throw new Error('At least one numeric value is required.');
  }
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;

  const median =
    n % 2 === 1
      ? sorted[(n - 1) / 2]
      : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;

  const counts = new Map<number, number>();
  let maxCount = 0;
  for (const v of sorted) {
    const c = (counts.get(v) ?? 0) + 1;
    counts.set(v, c);
    if (c > maxCount) maxCount = c;
  }
  const modes =
    maxCount > 1
      ? Array.from(counts.entries())
          .filter(([, c]) => c === maxCount)
          .map(([val]) => val)
      : [];

  const range = sorted[n - 1] - sorted[0];
  const q1 = linearQuantile(sorted, 0.25);
  const q3 = linearQuantile(sorted, 0.75);
  const quartileDeviation = (q3 - q1) / 2;

  const meanDeviationAboutMean =
    sorted.reduce((acc, v) => acc + Math.abs(v - mean), 0) / n;
  const meanDeviationAboutMedian =
    sorted.reduce((acc, v) => acc + Math.abs(v - median), 0) / n;

  const sqDiffSum = sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const populationVariance = sqDiffSum / n;
  const populationStdDev = Math.sqrt(populationVariance);
  const sampleVariance = n > 1 ? sqDiffSum / (n - 1) : 0;
  const sampleStdDev = Math.sqrt(sampleVariance);
  const cvPercent = mean !== 0 ? (populationStdDev / Math.abs(mean)) * 100 : 0;

  return {
    n,
    mean,
    median,
    modes,
    range,
    q1,
    q3,
    quartileDeviation,
    meanDeviationAboutMean,
    meanDeviationAboutMedian,
    populationVariance,
    populationStdDev,
    sampleVariance,
    sampleStdDev,
    cvPercent,
  };
}

function groupedPercentile(classes: GroupedClassInterval[], targetRank: number): number {
  let cfPrev = 0;
  for (const cls of classes) {
    const cfCurr = cfPrev + cls.frequency;
    if (cfCurr >= targetRank) {
      const h = cls.upper - cls.lower;
      return cls.lower + ((targetRank - cfPrev) / cls.frequency) * h;
    }
    cfPrev = cfCurr;
  }
  return classes[classes.length - 1].upper;
}

export function computeGroupedStats(classes: GroupedClassInterval[]): GroupedStatsResult {
  if (classes.length === 0) {
    throw new Error('At least one class interval is required.');
  }
  const totalFrequency = classes.reduce((acc, c) => acc + c.frequency, 0);
  if (totalFrequency <= 0) {
    throw new Error('Total frequency must be positive.');
  }

  let sumFX = 0;
  let sumFX2 = 0;
  let modalIdx = 0;

  classes.forEach((cls, idx) => {
    const mid = (cls.lower + cls.upper) / 2;
    sumFX += cls.frequency * mid;
    sumFX2 += cls.frequency * mid * mid;
    if (cls.frequency > classes[modalIdx].frequency) {
      modalIdx = idx;
    }
  });

  const mean = sumFX / totalFrequency;
  const populationVariance = Math.max(0, sumFX2 / totalFrequency - mean * mean);
  const populationStdDev = Math.sqrt(populationVariance);

  const median = groupedPercentile(classes, totalFrequency / 2);
  const q1 = groupedPercentile(classes, totalFrequency / 4);
  const q3 = groupedPercentile(classes, (3 * totalFrequency) / 4);
  const quartileDeviation = (q3 - q1) / 2;

  const modalClass = classes[modalIdx];
  const f1 = modalClass.frequency;
  const f0 = modalIdx > 0 ? classes[modalIdx - 1].frequency : 0;
  const f2 = modalIdx < classes.length - 1 ? classes[modalIdx + 1].frequency : 0;
  const hModal = modalClass.upper - modalClass.lower;
  const denom = 2 * f1 - f0 - f2;
  const mode = denom !== 0 ? modalClass.lower + ((f1 - f0) / denom) * hModal : (modalClass.lower + modalClass.upper) / 2;

  const meanDeviationAboutMedian =
    classes.reduce((acc, cls) => {
      const mid = (cls.lower + cls.upper) / 2;
      return acc + cls.frequency * Math.abs(mid - median);
    }, 0) / totalFrequency;

  return {
    totalFrequency,
    mean,
    median,
    mode,
    populationVariance,
    populationStdDev,
    q1,
    q3,
    quartileDeviation,
    meanDeviationAboutMedian,
  };
}

function assignAverageRanks(values: number[]): { ranks: number[]; tieCorrection: number } {
  const indexed = values.map((v, i) => ({ v, i })).sort((a, b) => b.v - a.v);
  const ranks = new Array<number>(values.length);
  let tieCorrection = 0;

  let idx = 0;
  while (idx < indexed.length) {
    let end = idx;
    while (end + 1 < indexed.length && indexed[end + 1].v === indexed[idx].v) {
      end++;
    }
    const m = end - idx + 1;
    const avgRank = (idx + 1 + end + 1) / 2;
    for (let k = idx; k <= end; k++) {
      ranks[indexed[k].i] = avgRank;
    }
    if (m > 1) {
      tieCorrection += (m * (m * m - 1)) / 12;
    }
    idx = end + 1;
  }

  return { ranks, tieCorrection };
}

export function computeCorrelationAndRegression(x: number[], y: number[]): CorrelationRegressionResult {
  if (x.length !== y.length || x.length < 2) {
    throw new Error('X and Y must have equal length of at least 2.');
  }
  const n = x.length;
  let sumX = 0;
  let sumY = 0;
  let sumX2 = 0;
  let sumY2 = 0;
  let sumXY = 0;

  for (let i = 0; i < n; i++) {
    sumX += x[i];
    sumY += y[i];
    sumX2 += x[i] * x[i];
    sumY2 += y[i] * y[i];
    sumXY += x[i] * y[i];
  }

  const meanX = sumX / n;
  const meanY = sumY / n;

  const sxx = sumX2 - (sumX * sumX) / n;
  const syy = sumY2 - (sumY * sumY) / n;
  const sxy = sumXY - (sumX * sumY) / n;

  const pearsonR = sxx > 0 && syy > 0 ? sxy / Math.sqrt(sxx * syy) : 0;
  const byx = sxx > 0 ? sxy / sxx : 0;
  const bxy = syy > 0 ? sxy / syy : 0;
  const interceptYOnX = meanY - byx * meanX;
  const interceptXOnY = meanX - bxy * meanY;

  const rx = assignAverageRanks(x);
  const ry = assignAverageRanks(y);
  let sumD2 = 0;
  for (let i = 0; i < n; i++) {
    const d = rx.ranks[i] - ry.ranks[i];
    sumD2 += d * d;
  }
  const spearmanRho =
    1 - (6 * (sumD2 + rx.tieCorrection + ry.tieCorrection)) / (n * (n * n - 1));

  return {
    n,
    meanX,
    meanY,
    sumX,
    sumY,
    sumX2,
    sumY2,
    sumXY,
    pearsonR,
    spearmanRho,
    byx,
    bxy,
    interceptYOnX,
    interceptXOnY,
    rSquared: pearsonR * pearsonR,
  };
}

export function binomialPMF(n: number, p: number, k: number): number {
  if (p < 0 || p > 1 || k < 0 || k > n) return 0;
  return combination(n, k) * p ** k * (1 - p) ** (n - k);
}

export function binomialCDF(n: number, p: number, kMax: number): number {
  let sum = 0;
  for (let k = 0; k <= Math.min(n, Math.floor(kMax)); k++) {
    sum += binomialPMF(n, p, k);
  }
  return sum;
}

export function poissonPMF(lambda: number, k: number): number {
  if (lambda < 0 || k < 0 || !Number.isInteger(k)) return 0;
  return (Math.exp(-lambda) * lambda ** k) / factorial(k);
}

export function poissonCDF(lambda: number, kMax: number): number {
  let sum = 0;
  for (let k = 0; k <= Math.floor(kMax); k++) {
    sum += poissonPMF(lambda, k);
  }
  return sum;
}

// Abramowitz & Stegun 7.1.26 approximation for erf -> Normal CDF
function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  const absX = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * absX);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-absX * absX);
  return sign * y;
}

export function normalCDF(x: number, mean = 0, stdDev = 1): number {
  if (stdDev <= 0) throw new Error('Standard deviation must be positive.');
  const z = (x - mean) / stdDev;
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export function computeDiscreteRV(values: number[], probs: number[]): DiscreteRVResult {
  if (values.length !== probs.length || values.length === 0) {
    throw new Error('Values and probabilities must have equal non-zero length.');
  }
  let sumP = 0;
  let mean = 0;
  let expectedX2 = 0;
  for (let i = 0; i < values.length; i++) {
    sumP += probs[i];
    mean += values[i] * probs[i];
    expectedX2 += values[i] * values[i] * probs[i];
  }
  const variance = Math.max(0, expectedX2 - mean * mean);
  return {
    sumP,
    mean,
    expectedX2,
    variance,
    stdDev: Math.sqrt(variance),
  };
}

export function computeZTestMean(
  sampleMean: number,
  popMean: number,
  popStdDev: number,
  n: number
): ZTestMeanResult {
  if (popStdDev <= 0 || n <= 0) throw new Error('Population SD and sample size must be positive.');
  const standardError = popStdDev / Math.sqrt(n);
  const zStat = (sampleMean - popMean) / standardError;
  const pValueTwoTailed = 2 * (1 - normalCDF(Math.abs(zStat)));
  const criticalValue05TwoTailed = 1.96;
  return {
    zStat,
    standardError,
    pValueTwoTailed,
    criticalValue05TwoTailed,
    rejectNullAt05: Math.abs(zStat) > criticalValue05TwoTailed,
  };
}

export function computeZTestProportion(
  sampleProp: number,
  popProp: number,
  n: number
): ZTestMeanResult {
  if (popProp <= 0 || popProp >= 1 || n <= 0) {
    throw new Error('Population proportion must be in (0, 1) and n > 0.');
  }
  const standardError = Math.sqrt((popProp * (1 - popProp)) / n);
  const zStat = (sampleProp - popProp) / standardError;
  const pValueTwoTailed = 2 * (1 - normalCDF(Math.abs(zStat)));
  const criticalValue05TwoTailed = 1.96;
  return {
    zStat,
    standardError,
    pValueTwoTailed,
    criticalValue05TwoTailed,
    rejectNullAt05: Math.abs(zStat) > criticalValue05TwoTailed,
  };
}

export function computeTTestOneSample(values: number[], popMean: number): TTestMeanResult {
  if (values.length < 2) throw new Error('At least 2 observations are required for a t-test.');
  const stats = computeDescriptiveStats(values);
  const df = values.length - 1;
  const standardError = stats.sampleStdDev / Math.sqrt(values.length);
  const tStat = (stats.mean - popMean) / standardError;
  return {
    df,
    sampleMean: stats.mean,
    sampleStdDev: stats.sampleStdDev,
    standardError,
    tStat,
  };
}

export function computeChiSquareGoodnessOfFit(observed: number[], expected: number[]): {
  chiSquareStat: number;
  df: number;
} {
  if (observed.length !== expected.length || observed.length < 2) {
    throw new Error('Observed and expected arrays must match and have length >= 2.');
  }
  let chi2 = 0;
  for (let i = 0; i < observed.length; i++) {
    if (expected[i] <= 0) throw new Error('Expected frequencies must be > 0.');
    chi2 += (observed[i] - expected[i]) ** 2 / expected[i];
  }
  return {
    chiSquareStat: chi2,
    df: observed.length - 1,
  };
}

export function computeChiSquareIndependence(observedMatrix: number[][]): ChiSquareResult {
  const rows = observedMatrix.length;
  const cols = observedMatrix[0]?.length ?? 0;
  if (rows < 2 || cols < 2) {
    throw new Error('Contingency table must be at least 2x2.');
  }
  const rowTotals = observedMatrix.map((row) => row.reduce((a, b) => a + b, 0));
  const colTotals = new Array<number>(cols).fill(0);
  let grandTotal = 0;

  for (let r = 0; r < rows; r++) {
    if (observedMatrix[r].length !== cols) {
      throw new Error('All rows in contingency table must have equal columns.');
    }
    for (let c = 0; c < cols; c++) {
      colTotals[c] += observedMatrix[r][c];
      grandTotal += observedMatrix[r][c];
    }
  }
  if (grandTotal <= 0) throw new Error('Grand total must be positive.');

  const expected: number[][] = [];
  let chiSquareStat = 0;
  for (let r = 0; r < rows; r++) {
    const expRow: number[] = [];
    for (let c = 0; c < cols; c++) {
      const e = (rowTotals[r] * colTotals[c]) / grandTotal;
      expRow.push(e);
      chiSquareStat += (observedMatrix[r][c] - e) ** 2 / e;
    }
    expected.push(expRow);
  }

  return {
    chiSquareStat,
    df: (rows - 1) * (cols - 1),
    expected,
  };
}
