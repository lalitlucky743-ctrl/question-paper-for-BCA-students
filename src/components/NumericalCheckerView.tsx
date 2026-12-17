import { useState } from 'react';
import {
  binomialPMF,
  computeChiSquareIndependence,
  computeCorrelationAndRegression,
  computeDescriptiveStats,
  computeTTestOneSample,
  computeZTestMean,
  normalCDF,
  poissonPMF,
  roundTo,
} from '../utils/statsMath';

type CheckerMode = 'descriptive' | 'correlation' | 'distributions' | 'hypothesis';

function parseNumberList(raw: string): number[] {
  return raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => !Number.isNaN(n));
}

export function NumericalCheckerView() {
  const [mode, setMode] = useState<CheckerMode>('descriptive');

  // Unit I: Descriptive
  const [descInput, setDescInput] = useState('12, 15, 18, 22, 25, 28, 34');

  // Unit II: Correlation & Regression
  const [xInput, setXInput] = useState('1, 2, 3, 4, 5');
  const [yInput, setYInput] = useState('2, 5, 3, 8, 7');

  // Unit III: Distributions
  const [binomN, setBinomN] = useState('6');
  const [binomP, setBinomP] = useState('0.5');
  const [binomK, setBinomK] = useState('3');
  const [poissonM, setPoissonM] = useState('2');
  const [poissonK, setPoissonK] = useState('0');
  const [normMean, setNormMean] = useState('70');
  const [normSd, setNormSd] = useState('10');
  const [normX, setNormX] = useState('85');

  // Unit IV: Hypothesis tests
  const [zSampleMean, setZSampleMean] = useState('72');
  const [zPopMean, setZPopMean] = useState('70');
  const [zPopSd, setZPopSd] = useState('8');
  const [zN, setZN] = useState('100');

  const [tValuesInput, setTValuesInput] = useState('163, 165, 167, 168, 170, 171, 172, 174, 175, 175');
  const [tPopMean, setTPopMean] = useState('166');

  const [chiA, setChiA] = useState('30');
  const [chiB, setChiB] = useState('10');
  const [chiC, setChiC] = useState('20');
  const [chiD, setChiD] = useState('40');

  // Compute safe outputs
  const descNums = parseNumberList(descInput);
  const descResult = descNums.length > 0 ? computeDescriptiveStats(descNums) : null;

  const xNums = parseNumberList(xInput);
  const yNums = parseNumberList(yInput);
  const corrValid = xNums.length >= 2 && xNums.length === yNums.length;
  const corrResult = corrValid ? computeCorrelationAndRegression(xNums, yNums) : null;

  const bN = Number(binomN);
  const bP = Number(binomP);
  const bK = Number(binomK);
  const binomValid = Number.isInteger(bN) && bN >= 1 && bN <= 100 && bP >= 0 && bP <= 1 && Number.isInteger(bK) && bK >= 0 && bK <= bN;

  const pM = Number(poissonM);
  const pK = Number(poissonK);
  const poissonValid = pM >= 0 && Number.isInteger(pK) && pK >= 0 && pK <= 50;

  const nMu = Number(normMean);
  const nSigma = Number(normSd);
  const nVal = Number(normX);
  const normalValid = nSigma > 0 && !Number.isNaN(nMu) && !Number.isNaN(nVal);

  const zValid = Number(zPopSd) > 0 && Number(zN) > 0 && !Number.isNaN(Number(zSampleMean)) && !Number.isNaN(Number(zPopMean));
  const zResult = zValid
    ? computeZTestMean(Number(zSampleMean), Number(zPopMean), Number(zPopSd), Number(zN))
    : null;

  const tVals = parseNumberList(tValuesInput);
  const tValid = tVals.length >= 2 && !Number.isNaN(Number(tPopMean));
  const tResult = tValid ? computeTTestOneSample(tVals, Number(tPopMean)) : null;

  const chiMatrix = [
    [Number(chiA), Number(chiB)],
    [Number(chiC), Number(chiD)],
  ];
  const chiValid = chiMatrix.flat().every((v) => !Number.isNaN(v) && v >= 0) &&
    chiMatrix[0][0] + chiMatrix[0][1] > 0 &&
    chiMatrix[1][0] + chiMatrix[1][1] > 0 &&
    chiMatrix[0][0] + chiMatrix[1][0] > 0 &&
    chiMatrix[0][1] + chiMatrix[1][1] > 0;
  const chiResult = chiValid ? computeChiSquareIndependence(chiMatrix) : null;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5E0D8] rounded-lg p-6 space-y-5">
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-semibold text-[#1C1917]">
              CC201 Numerical Answer Verifier
            </h1>
            <p className="text-sm text-[#57534E] mt-1">
              Enter your practice dataset to verify Mean, Variance, Correlation, Regression, Distributions, and Hypothesis Tests step by step.
            </p>
          </div>

          <div className="flex overflow-x-auto max-w-full">
            <div className="inline-flex items-center p-1 bg-[#F2EFE9] rounded-md">
              {(
                [
                  ['descriptive', 'Unit I · Descriptive'],
                  ['correlation', 'Unit II · Corr & Reg'],
                  ['distributions', 'Unit III · Distributions'],
                  ['hypothesis', 'Unit IV · Hypothesis'],
                ] as [CheckerMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === id
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* UNIT I */}
        {mode === 'descriptive' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#EFECE6]">
            <div className="lg:col-span-5 space-y-3">
              <label htmlFor="desc-input" className="block text-sm font-medium text-[#1C1917]">
                Enter observations (comma or space separated)
              </label>
              <textarea
                id="desc-input"
                rows={4}
                value={descInput}
                onChange={(e) => setDescInput(e.target.value)}
                className="w-full font-mono text-sm bg-[#FAF8F4] border border-[#D6D0C4] rounded-md p-3 text-[#1C1917]"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setDescInput('12, 15, 18, 22, 25, 28, 34')}
                  className="text-xs px-3 py-1.5 bg-[#F2EFE9] hover:bg-[#E5E0D8] rounded text-[#1C1917] cursor-pointer"
                >
                  Load Paper 2 Q.2
                </button>
                <button
                  type="button"
                  onClick={() => setDescInput('10, 12, 14, 14, 16, 18, 21')}
                  className="text-xs px-3 py-1.5 bg-[#F2EFE9] hover:bg-[#E5E0D8] rounded text-[#1C1917] cursor-pointer"
                >
                  Load Sample Dataset
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {descResult ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono tabular-nums">
                  <StatBox label="Count (n)" value={String(descResult.n)} />
                  <StatBox label="Mean (x̄)" value={String(roundTo(descResult.mean, 4))} />
                  <StatBox label="Median" value={String(roundTo(descResult.median, 4))} />
                  <StatBox
                    label="Mode"
                    value={descResult.modes.length > 0 ? descResult.modes.join(', ') : 'No repeat'}
                  />
                  <StatBox label="Range" value={String(roundTo(descResult.range, 4))} />
                  <StatBox label="Quartile Dev (QD)" value={String(roundTo(descResult.quartileDeviation, 4))} />
                  <StatBox label="MD (about Median)" value={String(roundTo(descResult.meanDeviationAboutMedian, 4))} />
                  <StatBox label="Variance (σ²)" value={String(roundTo(descResult.populationVariance, 4))} />
                  <StatBox label="Std. Dev (σ)" value={String(roundTo(descResult.populationStdDev, 4))} />
                  <StatBox label="Sample SD (s)" value={String(roundTo(descResult.sampleStdDev, 4))} />
                  <StatBox label="Coeff. of Var (CV)" value={`${roundTo(descResult.cvPercent, 2)}%`} />
                </div>
              ) : (
                <p className="text-sm text-[#9A3412]">Enter at least one valid number to calculate.</p>
              )}
            </div>
          </div>
        )}

        {/* UNIT II */}
        {mode === 'correlation' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#EFECE6]">
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label htmlFor="corr-x" className="block text-sm font-medium text-[#1C1917] mb-1">
                  Values of X
                </label>
                <input
                  id="corr-x"
                  type="text"
                  value={xInput}
                  onChange={(e) => setXInput(e.target.value)}
                  className="w-full font-mono text-sm bg-[#FAF8F4] border border-[#D6D0C4] rounded-md p-2.5 text-[#1C1917]"
                />
              </div>
              <div>
                <label htmlFor="corr-y" className="block text-sm font-medium text-[#1C1917] mb-1">
                  Values of Y (same count as X)
                </label>
                <input
                  id="corr-y"
                  type="text"
                  value={yInput}
                  onChange={(e) => setYInput(e.target.value)}
                  className="w-full font-mono text-sm bg-[#FAF8F4] border border-[#D6D0C4] rounded-md p-2.5 text-[#1C1917]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setXInput('1, 2, 3, 4, 5');
                    setYInput('2, 5, 3, 8, 7');
                  }}
                  className="text-xs px-3 py-1.5 bg-[#F2EFE9] hover:bg-[#E5E0D8] rounded text-[#1C1917] cursor-pointer"
                >
                  Load Paper 1 Q.9(B)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setXInput('68, 64, 75, 50, 64, 80, 75, 40, 55, 64');
                    setYInput('62, 58, 68, 45, 81, 60, 68, 48, 50, 70');
                  }}
                  className="text-xs px-3 py-1.5 bg-[#F2EFE9] hover:bg-[#E5E0D8] rounded text-[#1C1917] cursor-pointer"
                >
                  Load Paper 1 Q.3 (Ties)
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {corrResult ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono tabular-nums">
                    <StatBox label="Pairs (n)" value={String(corrResult.n)} />
                    <StatBox label="Mean x̄ / ȳ" value={`${roundTo(corrResult.meanX, 2)} / ${roundTo(corrResult.meanY, 2)}`} />
                    <StatBox label="Karl Pearson (r)" value={String(roundTo(corrResult.pearsonR, 4))} />
                    <StatBox label="Spearman Rank (ρ)" value={String(roundTo(corrResult.spearmanRho, 4))} />
                    <StatBox label="Slope b_yx" value={String(roundTo(corrResult.byx, 4))} />
                    <StatBox label="Slope b_xy" value={String(roundTo(corrResult.bxy, 4))} />
                  </div>
                  <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 font-mono text-sm space-y-1">
                    <p>
                      <strong>Line Y on X:</strong> Y = {roundTo(corrResult.byx, 4)}X + ({roundTo(corrResult.interceptYOnX, 4)})
                    </p>
                    <p>
                      <strong>Line X on Y:</strong> X = {roundTo(corrResult.bxy, 4)}Y + ({roundTo(corrResult.interceptXOnY, 4)})
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-[#9A3412]">
                  Provide equal-length lists for X and Y with at least 2 numeric pairs.
                </p>
              )}
            </div>
          </div>
        )}

        {/* UNIT III */}
        {mode === 'distributions' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-[#EFECE6]">
            {/* Binomial */}
            <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1917]">Binomial B(n, p)</h2>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label htmlFor="bin-n" className="block text-xs text-[#57534E]">n</label>
                  <input id="bin-n" type="number" value={binomN} onChange={(e) => setBinomN(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="bin-p" className="block text-xs text-[#57534E]">p</label>
                  <input id="bin-p" type="number" step="0.05" value={binomP} onChange={(e) => setBinomP(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="bin-k" className="block text-xs text-[#57534E]">x</label>
                  <input id="bin-k" type="number" value={binomK} onChange={(e) => setBinomK(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
              </div>
              {binomValid ? (
                <div className="text-xs font-mono space-y-1 pt-2 border-t border-[#E5E0D8] tabular-nums">
                  <p>P(X = {bK}) = <strong>{roundTo(binomialPMF(bN, bP, bK), 5)}</strong></p>
                  <p>Mean (np) = {roundTo(bN * bP, 4)}</p>
                  <p>Variance (npq) = {roundTo(bN * bP * (1 - bP), 4)}</p>
                </div>
              ) : (
                <p className="text-xs text-[#9A3412]">Use integer n ≥ 1, 0 ≤ p ≤ 1, 0 ≤ x ≤ n.</p>
              )}
            </div>

            {/* Poisson */}
            <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1917]">Poisson P(m)</h2>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="poi-m" className="block text-xs text-[#57534E]">Mean (m)</label>
                  <input id="poi-m" type="number" step="0.1" value={poissonM} onChange={(e) => setPoissonM(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="poi-k" className="block text-xs text-[#57534E]">x</label>
                  <input id="poi-k" type="number" value={poissonK} onChange={(e) => setPoissonK(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
              </div>
              {poissonValid ? (
                <div className="text-xs font-mono space-y-1 pt-2 border-t border-[#E5E0D8] tabular-nums">
                  <p>P(X = {pK}) = <strong>{roundTo(poissonPMF(pM, pK), 5)}</strong></p>
                  <p>e^(−m) = {roundTo(Math.exp(-pM), 5)}</p>
                  <p>Mean = Variance = {pM}</p>
                </div>
              ) : (
                <p className="text-xs text-[#9A3412]">Use m ≥ 0 and integer x ≥ 0.</p>
              )}
            </div>

            {/* Normal */}
            <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1917]">Normal N(μ, σ²)</h2>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label htmlFor="norm-mu" className="block text-xs text-[#57534E]">Mean (μ)</label>
                  <input id="norm-mu" type="number" value={normMean} onChange={(e) => setNormMean(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="norm-sd" className="block text-xs text-[#57534E]">SD (σ)</label>
                  <input id="norm-sd" type="number" value={normSd} onChange={(e) => setNormSd(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="norm-x" className="block text-xs text-[#57534E]">Value (X)</label>
                  <input id="norm-x" type="number" value={normX} onChange={(e) => setNormX(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
              </div>
              {normalValid ? (
                <div className="text-xs font-mono space-y-1 pt-2 border-t border-[#E5E0D8] tabular-nums">
                  <p>Z = (X − μ)/σ = <strong>{roundTo((nVal - nMu) / nSigma, 4)}</strong></p>
                  <p>P(X ≤ {nVal}) = {roundTo(normalCDF(nVal, nMu, nSigma), 4)}</p>
                  <p>P(X &gt; {nVal}) = {roundTo(1 - normalCDF(nVal, nMu, nSigma), 4)}</p>
                </div>
              ) : (
                <p className="text-xs text-[#9A3412]">Standard deviation σ must be positive.</p>
              )}
            </div>
          </div>
        )}

        {/* UNIT IV */}
        {mode === 'hypothesis' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-4 border-t border-[#EFECE6]">
            {/* One-sample z-test */}
            <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1917]">One-Sample z-Test (Mean)</h2>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="z-xbar" className="block text-xs text-[#57534E]">Sample Mean (x̄)</label>
                  <input id="z-xbar" type="number" value={zSampleMean} onChange={(e) => setZSampleMean(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="z-mu" className="block text-xs text-[#57534E]">Pop. Mean (μ₀)</label>
                  <input id="z-mu" type="number" value={zPopMean} onChange={(e) => setZPopMean(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="z-sd" className="block text-xs text-[#57534E]">Pop. SD (σ)</label>
                  <input id="z-sd" type="number" value={zPopSd} onChange={(e) => setZPopSd(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="z-n" className="block text-xs text-[#57534E]">Sample Size (n)</label>
                  <input id="z-n" type="number" value={zN} onChange={(e) => setZN(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
              </div>
              {zResult && (
                <div className="text-xs font-mono space-y-1 pt-2 border-t border-[#E5E0D8] tabular-nums">
                  <p>SE = {roundTo(zResult.standardError, 4)}</p>
                  <p>z-statistic = <strong>{roundTo(zResult.zStat, 4)}</strong></p>
                  <p className={zResult.rejectNullAt05 ? 'text-[#9A3412] font-semibold' : 'text-[#14532D] font-semibold'}>
                    {zResult.rejectNullAt05 ? 'Reject H₀ at α=0.05 (|z| > 1.96)' : 'Fail to reject H₀ at α=0.05'}
                  </p>
                </div>
              )}
            </div>

            {/* One-sample t-test */}
            <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1917]">One-Sample t-Test</h2>
              <div>
                <label htmlFor="t-vals" className="block text-xs text-[#57534E] mb-1">Sample Observations</label>
                <input id="t-vals" type="text" value={tValuesInput} onChange={(e) => setTValuesInput(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
              </div>
              <div>
                <label htmlFor="t-mu" className="block text-xs text-[#57534E] mb-1">Hypothesized Mean (μ₀)</label>
                <input id="t-mu" type="number" value={tPopMean} onChange={(e) => setTPopMean(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
              </div>
              {tResult ? (
                <div className="text-xs font-mono space-y-1 pt-2 border-t border-[#E5E0D8] tabular-nums">
                  <p>df = {tResult.df} | x̄ = {roundTo(tResult.sampleMean, 4)}</p>
                  <p>Sample SD (s) = {roundTo(tResult.sampleStdDev, 4)}</p>
                  <p>t-statistic = <strong>{roundTo(tResult.tStat, 4)}</strong></p>
                </div>
              ) : (
                <p className="text-xs text-[#9A3412]">Enter at least 2 observations.</p>
              )}
            </div>

            {/* Chi-Square 2x2 */}
            <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-4 space-y-3">
              <h2 className="text-base font-semibold text-[#1C1917]">Chi-Square (2×2 Table)</h2>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="chi-a" className="block text-xs text-[#57534E]">Cell (1,1)</label>
                  <input id="chi-a" type="number" value={chiA} onChange={(e) => setChiA(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="chi-b" className="block text-xs text-[#57534E]">Cell (1,2)</label>
                  <input id="chi-b" type="number" value={chiB} onChange={(e) => setChiB(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="chi-c" className="block text-xs text-[#57534E]">Cell (2,1)</label>
                  <input id="chi-c" type="number" value={chiC} onChange={(e) => setChiC(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
                <div>
                  <label htmlFor="chi-d" className="block text-xs text-[#57534E]">Cell (2,2)</label>
                  <input id="chi-d" type="number" value={chiD} onChange={(e) => setChiD(e.target.value)} className="w-full font-mono text-xs bg-white border border-[#D6D0C4] rounded p-2" />
                </div>
              </div>
              {chiResult ? (
                <div className="text-xs font-mono space-y-1 pt-2 border-t border-[#E5E0D8] tabular-nums">
                  <p>df = {chiResult.df} (Tabulated α=0.05 is 3.841)</p>
                  <p>χ² = <strong>{roundTo(chiResult.chiSquareStat, 4)}</strong></p>
                  <p className={chiResult.chiSquareStat > 3.841 ? 'text-[#9A3412] font-semibold' : 'text-[#14532D] font-semibold'}>
                    {chiResult.chiSquareStat > 3.841 ? 'Reject Independence (χ² > 3.841)' : 'Fail to reject Independence'}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#9A3412]">Row and column totals must be positive.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[#FAF8F4] border border-[#E5E0D8] rounded-md p-3">
      <p className="text-[11px] text-[#57534E] font-sans">{label}</p>
      <p className="text-sm font-semibold text-[#1C1917] mt-0.5 truncate">{value}</p>
    </div>
  );
}
