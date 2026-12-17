export interface SyllabusUnit {
  unit: 'Unit I' | 'Unit II' | 'Unit III' | 'Unit IV';
  title: string;
  weightageHint: string;
  topics: string[];
  mustPrepareList: string[];
}

export interface FormulaGroup {
  unit: 'Unit I' | 'Unit II' | 'Unit III' | 'Unit IV';
  heading: string;
  formulas: {
    name: string;
    expression: string;
    notes: string;
  }[];
}

export const COURSE_METADATA = {
  university: 'Soban Singh Jeena University (SSJU), Almora, Uttarakhand',
  program: 'Bachelor of Computer Applications (BCA)',
  courseCode: 'CC201',
  courseTitle: 'Probability and Statistics',
  credits: '3 Credits (3L : 0T : 0P)',
  objectives: [
    'CO1: Train students to handle randomness scientifically using the theory of probability.',
    'CO2: Represent statistical data systematically and analyze it to draw meaningful conclusions.',
    'CO3: Apply probabilistic and statistical techniques to real-life and computing problems.',
  ],
};

export const SYLLABUS_UNITS: SyllabusUnit[] = [
  {
    unit: 'Unit I',
    title: 'Descriptive Statistics, Central Tendency & Dispersion',
    weightageHint: '25% · 1 Long Q (10M) + 1 Short Q (5M) + 2-3 Very Short Qs',
    topics: [
      'Basic concepts of Statistics, qualitative and quantitative data, classification of data',
      'Construction of frequency distribution and diagrammatic representation of data (Histogram, Bar, Pie, Ogive)',
      'Measures of Central Tendency: Arithmetic mean, median and mode — their properties and empirical relation',
      'Measures of Dispersion: Range, mean deviation, quartile deviation, variance and standard deviation',
    ],
    mustPrepareList: [
      'Grouped Mean, Median & Mode (plus missing frequency problem)',
      'Standard Deviation, Variance & Coefficient of Variation (CV)',
      'Properties of Arithmetic Mean (sum of deviations = 0, change of origin & scale)',
      'Quartile Deviation and Mean Deviation from Median',
    ],
  },
  {
    unit: 'Unit II',
    title: 'Correlation & Linear Regression Analysis',
    weightageHint: '25% · 1 Long Q (10M) + 1 Short Q (5M) + 2 Very Short Qs',
    topics: [
      'Correlation: Definition, scatter diagram, types of correlation (positive, negative, zero, linear, non-linear)',
      "Measures of Correlation: Karl Pearson's correlation coefficient and Spearman's rank correlation coefficient",
      'Regression: Linear regression — fitting by least square method (Y on X and X on Y) and interpretation',
    ],
    mustPrepareList: [
      "Karl Pearson's r calculation & properties (-1 <= r <= +1, independent of origin & scale)",
      "Spearman's Rank Correlation (both distinct ranks and tied ranks formula)",
      'Fitting two lines of regression (Y on X and X on Y) via Least Squares',
      'Relation between r and regression coefficients: r = +/- sqrt(byx * bxy)',
    ],
  },
  {
    unit: 'Unit III',
    title: 'Probability Theory, Random Variables & Distributions',
    weightageHint: '25% · 1 Long Q (10M) + 1-2 Short Qs (5M) + 2-3 Very Short Qs',
    topics: [
      'Concepts of probability: Experiment, sample space, events and operations with events',
      'Probability of an event, basic probability rules (Addition & Multiplication theorems), conditional probability',
      'Random Variables: Discrete & continuous random variable, PMF, PDF, expectation E(X) and variance Var(X)',
      'Standard Probability Distributions: Binomial, Poisson, and Normal probability distributions',
    ],
    mustPrepareList: [
      'Addition Theorem P(A U B) and Conditional Probability P(A|B)',
      'Finding unknown constant k in PMF/PDF + computing E(X) and Var(X)',
      'Binomial Distribution numericals (mean np, variance npq) & Poisson numericals (e^-m)',
      'Normal Distribution Z-score area numericals & properties of Normal Curve',
    ],
  },
  {
    unit: 'Unit IV',
    title: 'Sampling Distribution, Hypothesis Testing & Chi-Square',
    weightageHint: '25% · 1 Long Q (10M) + 1-2 Short Qs (5M) + 2-3 Very Short Qs',
    topics: [
      'Sampling Distribution: Population and Sample, parameter and statistic, sampling distribution of mean & proportion',
      'Statistical Inference: Concept of Estimation (point & interval) and Hypothesis Testing',
      'Hypothesis Testing for a Single Population: Tests involving population mean and proportion (z-test and t-test)',
      'Chi-square test for independence of attributes (contingency table) and goodness of fit',
    ],
    mustPrepareList: [
      'Parameter vs Statistic, Standard Error of Mean & Proportion, Type I vs Type II Error',
      'One-sample z-test for population mean and population proportion (large sample n >= 30)',
      'One-sample t-test for population mean (small sample n < 30, df = n - 1)',
      'Chi-Square test for 2x2 Independence of Attributes & Goodness of Fit',
    ],
  },
];

export const FORMULA_GROUPS: FormulaGroup[] = [
  {
    unit: 'Unit I',
    heading: 'Central Tendency & Dispersion Formulas',
    formulas: [
      {
        name: 'Arithmetic Mean (Grouped)',
        expression: 'x̄ = (Σ f·x) / N  or  A + (Σ f·d / N) × h',
        notes: 'Where x is class midpoint, A is assumed mean, d = (x - A)/h, N = Σf.',
      },
      {
        name: 'Median (Grouped)',
        expression: 'Md = L + [ (N/2 - cf) / f ] × h',
        notes: 'L = lower limit of median class, cf = cumulative freq before median class.',
      },
      {
        name: 'Mode (Grouped) & Empirical Relation',
        expression: 'Mo = L + [ (f₁ - f₀) / (2f₁ - f₀ - f₂) ] × h   |   Mode = 3·Median - 2·Mean',
        notes: 'Use the empirical relation when data is moderately skewed or bimodal.',
      },
      {
        name: 'Quartile Deviation (QD)',
        expression: 'QD = (Q₃ - Q₁) / 2   |   Coeff. of QD = (Q₃ - Q₁) / (Q₃ + Q₁)',
        notes: 'Q₁ uses N/4 and Q₃ uses 3N/4 in the grouped percentile formula.',
      },
      {
        name: 'Mean Deviation (MD)',
        expression: 'MD(about M) = (Σ f · |x - M|) / N',
        notes: 'MD is minimum when deviations are taken from the Median.',
      },
      {
        name: 'Variance, Standard Deviation & CV',
        expression: 'σ² = (Σ f·x² / N) - x̄²   |   σ = √σ²   |   CV = (σ / x̄) × 100%',
        notes: 'Smaller Coefficient of Variation (CV) indicates greater consistency.',
      },
    ],
  },
  {
    unit: 'Unit II',
    heading: 'Correlation & Least-Squares Regression',
    formulas: [
      {
        name: "Karl Pearson's Correlation (r)",
        expression: 'r = [ n·ΣXY - (ΣX)(ΣY) ] / √[ (n·ΣX² - (ΣX)²)(n·ΣY² - (ΣY)²) ]',
        notes: 'Always lies in [-1, +1]. Independent of change of origin and scale.',
      },
      {
        name: "Spearman's Rank Correlation (Distinct)",
        expression: 'ρ = 1 - [ 6 · ΣD² ] / [ n(n² - 1) ]',
        notes: 'Where D = R_X - R_Y is the difference between ranks of paired observations.',
      },
      {
        name: "Spearman's Rank Correlation (Tied Ranks)",
        expression: 'ρ = 1 - [ 6 · (ΣD² + Σ m(m² - 1)/12) ] / [ n(n² - 1) ]',
        notes: 'Add m(m² - 1)/12 for each tied value appearing m times in X or Y.',
      },
      {
        name: 'Regression Line of Y on X',
        expression: 'Y - ȳ = b_yx · (X - x̄),   where b_yx = Σ(x - x̄)(y - ȳ) / Σ(x - x̄)² = r · (σ_y / σ_x)',
        notes: 'Normal equations: ΣY = n·a + b·ΣX and ΣXY = a·ΣX + b·ΣX².',
      },
      {
        name: 'Regression Line of X on Y & Identity',
        expression: 'X - x̄ = b_xy · (Y - ȳ),   where b_xy = Σ(x - x̄)(y - ȳ) / Σ(y - ȳ)²   |   r² = b_yx · b_xy',
        notes: 'Sign of r matches the common sign of b_yx and b_xy. Both lines intersect at (x̄, ȳ).',
      },
    ],
  },
  {
    unit: 'Unit III',
    heading: 'Probability, Random Variables & Standard Distributions',
    formulas: [
      {
        name: 'Addition & Conditional Probability',
        expression: 'P(A ∪ B) = P(A) + P(B) - P(A ∩ B)   |   P(A|B) = P(A ∩ B) / P(B)',
        notes: 'If independent: P(A ∩ B) = P(A)·P(B). If mutually exclusive: P(A ∩ B) = 0.',
      },
      {
        name: 'Expectation & Variance of RV',
        expression: 'E(X) = Σ x·P(x)  or  ∫ x·f(x)dx   |   Var(X) = E(X²) - [E(X)]²',
        notes: 'For valid PMF: Σ P(x) = 1 and P(x) >= 0. Var(aX + b) = a²·Var(X).',
      },
      {
        name: 'Binomial Distribution B(n, p)',
        expression: 'P(X = x) = ⁿC_x · p^x · q^(n-x)   |   Mean = n·p,   Variance = n·p·q',
        notes: 'Where q = 1 - p. Mean is always greater than Variance (np > npq).',
      },
      {
        name: 'Poisson Distribution P(m)',
        expression: 'P(X = x) = (e^(-m) · m^x) / x!   |   Mean = m,   Variance = m',
        notes: 'Limiting case of Binomial when n is large, p is small, and m = n·p is finite.',
      },
      {
        name: 'Normal Distribution N(μ, σ²)',
        expression: 'Z = (X - μ) / σ   |   f(x) = [1 / (σ√2π)] · e^(-½((x-μ)/σ)²)',
        notes: 'Total area = 1. ±1σ covers 68.27%, ±2σ covers 95.45%, ±3σ covers 99.73%.',
      },
    ],
  },
  {
    unit: 'Unit IV',
    heading: 'Sampling, Hypothesis Tests & Chi-Square',
    formulas: [
      {
        name: 'Standard Error (Mean & Proportion)',
        expression: 'SE(x̄) = σ / √n   |   SE(p̂) = √(P·Q / n)',
        notes: 'Standard Error is the standard deviation of a sampling distribution.',
      },
      {
        name: 'One-Sample z-Test (Mean & Proportion)',
        expression: 'z = (x̄ - μ₀) / (σ / √n)   |   z = (p̂ - P₀) / √(P₀Q₀ / n)',
        notes: 'Used when n >= 30 or population SD σ is known. Critical |z| = 1.96 at α = 0.05 (two-tailed).',
      },
      {
        name: 'One-Sample t-Test (Small Sample)',
        expression: 't = (x̄ - μ₀) / (s / √n),   where s² = Σ(x_i - x̄)² / (n - 1),   df = n - 1',
        notes: 'Used when n < 30 and population σ is unknown. Compare |t| against t_{α, df}.',
      },
      {
        name: 'Chi-Square Test (Goodness of Fit & Independence)',
        expression: 'χ² = Σ [ (O - E)² / E ]   |   E_{ij} = (Row Total × Col Total) / Grand Total',
        notes: 'Goodness of fit: df = k - 1 - params. Contingency table: df = (r - 1)(c - 1).',
      },
    ],
  },
];

export const CRITICAL_VALUE_TABLES = {
  normalZ: [
    { z: '0.50', area0ToZ: '0.1915', tailRight: '0.3085' },
    { z: '1.00', area0ToZ: '0.3413', tailRight: '0.1587' },
    { z: '1.28', area0ToZ: '0.3997', tailRight: '0.1003' },
    { z: '1.50', area0ToZ: '0.4332', tailRight: '0.0668' },
    { z: '1.645', area0ToZ: '0.4500', tailRight: '0.0500' },
    { z: '1.96', area0ToZ: '0.4750', tailRight: '0.0250' },
    { z: '2.00', area0ToZ: '0.4772', tailRight: '0.0228' },
    { z: '2.33', area0ToZ: '0.4901', tailRight: '0.0099' },
    { z: '2.58', area0ToZ: '0.4951', tailRight: '0.0049' },
  ],
  tTable05TwoTail: [
    { df: 4, twoTail05: '2.776', twoTail01: '4.604' },
    { df: 5, twoTail05: '2.571', twoTail01: '4.032' },
    { df: 8, twoTail05: '2.306', twoTail01: '3.355' },
    { df: 9, twoTail05: '2.262', twoTail01: '3.250' },
    { df: 10, twoTail05: '2.228', twoTail01: '3.169' },
    { df: 14, twoTail05: '2.145', twoTail01: '2.977' },
    { df: 19, twoTail05: '2.093', twoTail01: '2.861' },
    { df: '∞ (z)', twoTail05: '1.960', twoTail01: '2.576' },
  ],
  chiSquare05: [
    { df: 1, p05: '3.841', p01: '6.635' },
    { df: 2, p05: '5.991', p01: '9.210' },
    { df: 3, p05: '7.815', p01: '11.345' },
    { df: 4, p05: '9.488', p01: '13.277' },
    { df: 5, p05: '11.070', p01: '15.086' },
    { df: 6, p05: '12.592', p01: '16.812' },
  ],
};
