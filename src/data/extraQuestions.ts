import { ExamQuestion } from './examPapers';

export const EXTRA_PREDICTED_QUESTIONS: ExamQuestion[] = [
  // ================= UNIT I (5 High-Probability Questions) =================
  {
    id: 'hq-01',
    label: 'HP-1',
    orGroup: 'High-Probability Set · Unit I',
    unit: 'Unit I',
    marks: 10,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'Two sections A and B of BCA 2nd semester have 40 and 60 students respectively. Section A has mean marks 65 with standard deviation 8, and Section B has mean marks 75 with standard deviation 10. Find the Combined Mean and Combined Standard Deviation of all 100 students.',
    examTip:
      'Compute d₁ = x̄₁ − x̄₁₂ and d₂ = x̄₂ − x̄₁₂ carefully; students often forget to add d₁² and d₂² inside the combined variance formula.',
    solutionSteps: [
      'Given: n₁ = 40, x̄₁ = 65, σ₁ = 8;   n₂ = 60, x̄₂ = 75, σ₂ = 10.',
      'Step 1 (Combined Mean): x̄₁₂ = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂) = (40×65 + 60×75) / (40 + 60) = (2600 + 4500) / 100 = 71.00.',
      'Step 2 (Deviations from Combined Mean): d₁ = 65 − 71 = −6 (d₁² = 36);   d₂ = 75 − 71 = +4 (d₂² = 16).',
      'Step 3 (Combined Variance): σ₁₂² = [n₁(σ₁² + d₁²) + n₂(σ₂² + d₂²)] / (n₁ + n₂) = [40(64 + 36) + 60(100 + 16)] / 100 = (4000 + 6960) / 100 = 109.60.',
      'Step 4 (Combined SD): σ₁₂ = √109.60 = 10.47.',
    ],
    finalAnswer: 'Combined Mean = 71.00 | Combined Variance = 109.60 | Combined SD = 10.47',
  },
  {
    id: 'hq-02',
    label: 'HP-2',
    orGroup: 'High-Probability Set · Unit I',
    unit: 'Unit I',
    marks: 5,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'If the Arithmetic Mean of the following frequency distribution is 26.5, find the missing frequency f:',
    dataTable: {
      headers: ['Marks', '0–10', '10–20', '20–30', '30–40', '40–50'],
      rows: [['No. of Students', 4, 6, 'f', 10, 5]],
    },
    examTip:
      'Express both N = Σf and Σ(f·x) in terms of f, then solve 26.5 × N = Σ(f·x).',
    solutionSteps: [
      'Midpoints x = [5, 15, 25, 35, 45].',
      'Total frequency N = 4 + 6 + f + 10 + 5 = 25 + f.',
      'Σ(f·x) = 4(5) + 6(15) + 25f + 10(35) + 5(45) = 20 + 90 + 25f + 350 + 225 = 685 + 25f.',
      'Using x̄ = Σ(f·x) / N: 26.5 = (685 + 25f) / (25 + f).',
      '662.5 + 26.5f = 685 + 25f ⇒ 1.5f = 22.5 ⇒ f = 15.',
    ],
    finalAnswer: 'f = 15 (Total N = 40)',
  },
  {
    id: 'hq-03',
    label: 'HP-3',
    orGroup: 'High-Probability Set · Unit I',
    unit: 'Unit I',
    marks: 10,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      'Convert the following inclusive class-interval frequency distribution into continuous exclusive classes and calculate the Median and Mode:',
    dataTable: {
      headers: ['Age (Years)', '10–19', '20–29', '30–39', '40–49', '50–59'],
      rows: [['Persons (f)', 6, 12, 18, 9, 5]],
    },
    examTip:
      'Always apply the ±0.5 continuity correction BEFORE reading lower limit L for Median or Mode!',
    solutionSteps: [
      'Step 1 (Exclusive Classes): 9.5–19.5, 19.5–29.5, 29.5–39.5, 39.5–49.5, 49.5–59.5 (width h = 10).',
      'Step 2 (Cumulative Frequency): cf = [6, 18, 36, 45, 50], N = 50.',
      'Step 3 (Median): N/2 = 25 lies in 29.5–39.5 (L = 29.5, cf_prev = 18, f = 18).',
      'Median = 29.5 + ((25 − 18) / 18) × 10 = 29.5 + 3.89 = 33.39 years.',
      'Step 4 (Mode): Modal class is 29.5–39.5 (f₁ = 18, f₀ = 12, f₂ = 9).',
      'Mode = 29.5 + ((18 − 12) / (36 − 12 − 9)) × 10 = 29.5 + (6 / 15) × 10 = 29.5 + 4.00 = 33.50 years.',
    ],
    finalAnswer: 'Median = 33.39 years | Mode = 33.50 years',
  },
  {
    id: 'hq-04',
    label: 'HP-4',
    orGroup: 'High-Probability Set · Unit I',
    unit: 'Unit I',
    marks: 5,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'Runs scored by two cricketers A and B in 5 innings are given below. Calculate Mean, Standard Deviation (using N divisor), and Coefficient of Variation to state who is more consistent.',
    dataTable: {
      headers: ['Inning', '1', '2', '3', '4', '5'],
      rows: [
        ['Player A', 41, 47, 50, 53, 59],
        ['Player B', 23, 41, 50, 59, 77],
      ],
    },
    examTip:
      'Lower Coefficient of Variation (CV) always implies greater consistency, even when means are identical.',
    solutionSteps: [
      'Player A: x̄_A = (41+47+50+53+59)/5 = 250/5 = 50. Deviations (x − 50) = [-9, -3, 0, 3, 9] ⇒ Σd² = 180.',
      'σ_A = √(180 / 5) = √36 = 6.00;   CV_A = (6 / 50) × 100 = 12.00%.',
      'Player B: x̄_B = (23+41+50+59+77)/5 = 250/5 = 50. Deviations (x − 50) = [-27, -9, 0, 9, 27] ⇒ Σd² = 1620.',
      'σ_B = √(1620 / 5) = √324 = 18.00;   CV_B = (18 / 50) × 100 = 36.00%.',
      'Conclusion: Since CV_A (12%) < CV_B (36%), Player A is far more consistent.',
    ],
    finalAnswer: 'Player A: Mean = 50, SD = 6, CV = 12% | Player B: Mean = 50, SD = 18, CV = 36% → Player A is more consistent',
  },
  {
    id: 'hq-05',
    label: 'HP-5',
    orGroup: 'High-Probability Set · Unit I',
    unit: 'Unit I',
    marks: 5,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      'Compute the Mean Deviation about the Arithmetic Mean and the Coefficient of Mean Deviation for the following discrete frequency distribution:',
    dataTable: {
      headers: ['x', '10', '20', '30', '40', '50'],
      rows: [['f', 4, 6, 10, 6, 4]],
    },
    examTip:
      'Verify whether frequencies are symmetric first—if symmetric about 30, x̄ = 30 immediately.',
    solutionSteps: [
      'Total N = 4 + 6 + 10 + 6 + 4 = 30;   Σ(f·x) = 40 + 120 + 300 + 240 + 200 = 900 ⇒ x̄ = 900 / 30 = 30.',
      'Absolute deviations |x − 30| = [20, 10, 0, 10, 20].',
      'f·|x − 30| = [80, 60, 0, 60, 80] ⇒ Σ f·|x − 30| = 280.',
      'Mean Deviation about Mean = 280 / 30 = 9.33.',
      'Coefficient of Mean Deviation = MD / x̄ = 9.3333 / 30 = 0.3111.',
    ],
    finalAnswer: 'Mean = 30 | MD about Mean = 9.33 | Coefficient of MD = 0.3111',
  },

  // ================= UNIT II (5 High-Probability Questions) =================
  {
    id: 'hq-06',
    label: 'HP-6',
    orGroup: 'High-Probability Set · Unit II',
    unit: 'Unit II',
    marks: 10,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'The two regression equations obtained in a bivariate study are 8X − 10Y + 66 = 0 and 40X − 18Y = 214. Find: (i) the mean values x̄ and ȳ, (ii) the correlation coefficient r, and (iii) σ_y given σ_x = 3.',
    examTip:
      'To test which line is Y on X vs X on Y, check that b_yx · b_xy ≤ 1! If the product exceeds 1, swap your assignment.',
    solutionSteps: [
      '(i) Both regression lines intersect at (x̄, ȳ). Solving 8x̄ − 10ȳ = −66 and 40x̄ − 18ȳ = 214:',
      'Multiply first equation by 5: 40x̄ − 50ȳ = −330. Subtract from second: 32ȳ = 544 ⇒ ȳ = 17.',
      'Substitute ȳ = 17: 8x̄ = 170 − 66 = 104 ⇒ x̄ = 13.',
      '(ii) Assume 8X − 10Y + 66 = 0 is Y on X: Y = 0.8X + 6.6 ⇒ b_yx = 0.80.',
      'Assume 40X − 18Y = 214 is X on Y: X = 0.45Y + 5.35 ⇒ b_xy = 18/40 = 0.45.',
      'Check r² = b_yx · b_xy = 0.80 × 0.45 = 0.36 ≤ 1 (valid). Since both slopes are positive, r = +√0.36 = +0.60.',
      '(iii) Using b_yx = r · (σ_y / σ_x): 0.80 = 0.60 × (σ_y / 3) ⇒ σ_y = (0.80 × 3) / 0.60 = 4.',
    ],
    finalAnswer: 'x̄ = 13, ȳ = 17 | r = +0.60 | σ_y = 4',
  },
  {
    id: 'hq-07',
    label: 'HP-7',
    orGroup: 'High-Probability Set · Unit II',
    unit: 'Unit II',
    marks: 5,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      "Given n = 10, ΣX = 60, ΣY = 90, ΣX² = 400, ΣY² = 850, and ΣXY = 570, calculate Karl Pearson's Coefficient of Correlation (r) and comment on the strength of association.",
    examTip:
      'Use the ungrouped raw-sum correlation formula when ΣX, ΣY, ΣX², ΣY², and ΣXY are supplied directly.',
    solutionSteps: [
      'S_xx = ΣX² − (ΣX)² / n = 400 − 3600 / 10 = 40.',
      'S_yy = ΣY² − (ΣY)² / n = 850 − 8100 / 10 = 40.',
      'S_xy = ΣXY − (ΣX · ΣY) / n = 570 − (60 × 90) / 10 = 570 − 540 = 30.',
      'r = S_xy / √(S_xx · S_yy) = 30 / √(40 × 40) = 30 / 40 = +0.75.',
    ],
    finalAnswer: 'r = +0.75 (Strong positive linear correlation)',
  },
  {
    id: 'hq-08',
    label: 'HP-8',
    orGroup: 'High-Probability Set · Unit II',
    unit: 'Unit II',
    marks: 5,
    importance: 'Frequently Repeated',
    kind: 'Numerical',
    prompt:
      "Two judges ranked 7 coding projects in a BCA hackathon as tabulated below. Calculate Spearman's Rank Correlation Coefficient (ρ):",
    dataTable: {
      headers: ['Project', 'A', 'B', 'C', 'D', 'E', 'F', 'G'],
      rows: [
        ['Judge 1 (R₁)', 2, 1, 4, 3, 5, 7, 6],
        ['Judge 2 (R₂)', 1, 3, 2, 4, 5, 6, 7],
      ],
    },
    examTip:
      'Verify ΣD = 0 before squaring D—it catches arithmetic errors immediately.',
    solutionSteps: [
      'Rank differences D = R₁ − R₂ = [1, −2, 2, −1, 0, 1, −1] (Check: ΣD = 0).',
      'Squared differences D² = [1, 4, 4, 1, 0, 1, 1] ⇒ ΣD² = 12.',
      'With n = 7 and no ties: ρ = 1 − (6 · ΣD²) / (n(n² − 1)) = 1 − (6 × 12) / (7 × 48) = 1 − 72 / 336 = 1 − 0.2143 = 0.7857.',
    ],
    finalAnswer: 'ΣD² = 12 | ρ = 11/14 = 0.7857 (Strong positive agreement)',
  },
  {
    id: 'hq-09',
    label: 'HP-9',
    orGroup: 'High-Probability Set · Unit II',
    unit: 'Unit II',
    marks: 5,
    importance: 'High Probability',
    kind: 'Theory & Derivation',
    prompt:
      'Explain positive, negative, and zero correlation with scatter diagram descriptions. State the formula for the acute angle θ between the two regression lines and find θ when r = 0 and when r = ±1.',
    examTip:
      'Write tan θ clearly and interpret both boundary cases geometrically.',
    solutionSteps: [
      'Scatter Diagram Types: Positive correlation slopes upward left-to-right; negative correlation slopes downward; zero correlation shows a shapeless circular/random cloud with no linear trend.',
      'Angle formula: tan θ = ((1 − r²) / |r|) · (σ_x σ_y / (σ_x² + σ_y²)).',
      'When r = ±1: tan θ = 0 ⇒ θ = 0° (both regression lines coincide completely).',
      'When r = 0: tan θ → ∞ ⇒ θ = 90° (lines Y = ȳ and X = x̄ are perpendicular).',
    ],
    finalAnswer: 'r = ±1 ⇒ θ = 0° (coincident lines); r = 0 ⇒ θ = 90° (perpendicular lines)',
  },
  {
    id: 'hq-10',
    label: 'HP-10',
    orGroup: 'High-Probability Set · Unit II',
    unit: 'Unit II',
    marks: 5,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      'Fit the regression line of X on Y by the Method of Least Squares for the following data and estimate X when Y = 6:',
    dataTable: {
      headers: ['X', '2', '4', '6', '8', '10'],
      rows: [['Y', 1, 2, 4, 5, 8]],
    },
    examTip:
      'Be careful! X on Y uses b_xy = Σ(dx·dy) / Σ(dy²), dividing by Σdy² rather than Σdx².',
    solutionSteps: [
      'Means: x̄ = 30 / 5 = 6;   ȳ = 20 / 5 = 4.',
      'Deviations: dx = [-4, -2, 0, 2, 4];   dy = [-3, -2, 0, 1, 4].',
      'Σ(dy²) = 9 + 4 + 0 + 1 + 16 = 30;   Σ(dx·dy) = 12 + 4 + 0 + 2 + 16 = 34.',
      'b_xy = 34 / 30 = 17/15 = 1.1333.',
      'Equation: X − 6 = 1.1333(Y − 4) ⇒ X = 1.1333Y + 1.4667.',
      'At Y = 6: X = (17/15)(6) + 22/15 = 124/15 = 8.27.',
    ],
    finalAnswer: 'X = 1.1333Y + 1.4667 | Estimated X(6) = 8.27',
  },

  // ================= UNIT III (5 High-Probability Questions) =================
  {
    id: 'hq-11',
    label: 'HP-11',
    orGroup: 'High-Probability Set · Unit III',
    unit: 'Unit III',
    marks: 10,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'In a bolt factory, machines A, B, and C manufacture 25%, 35%, and 40% of the total output respectively. Of their outputs, 5%, 4%, and 2% are defective bolts. A bolt is drawn at random from the output and is found to be defective. Using Bayes’ Theorem, find the probability that it was manufactured by Machine B.',
    examTip:
      'Bayes’ Theorem with 3 machines/factories is one of the highest-yield 10-mark Unit III problems across university exams.',
    solutionSteps: [
      'Prior probabilities: P(A) = 0.25, P(B) = 0.35, P(C) = 0.40.',
      'Conditional defect probabilities: P(D|A) = 0.05, P(D|B) = 0.04, P(D|C) = 0.02.',
      'Total Probability P(D) = P(A)P(D|A) + P(B)P(D|B) + P(C)P(D|C) = 0.25(0.05) + 0.35(0.04) + 0.40(0.02) = 0.0125 + 0.0140 + 0.0080 = 0.0345.',
      'Bayes’ Theorem: P(B|D) = [P(B)·P(D|B)] / P(D) = 0.0140 / 0.0345 = 140 / 345 = 28 / 69 = 0.4058.',
    ],
    finalAnswer: 'P(D) = 0.0345 | P(B | D) = 28/69 = 0.4058 (40.58%)',
  },
  {
    id: 'hq-12',
    label: 'HP-12',
    orGroup: 'High-Probability Set · Unit III',
    unit: 'Unit III',
    marks: 5,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      'Two events A and B are such that P(A) = 0.6, P(B) = 0.5, and P(A ∪ B) = 0.8. Find: (i) P(A ∩ B), (ii) P(A | B), (iii) P(B | A), and (iv) check whether A and B are independent.',
    examTip:
      'Check independence strictly via P(A ∩ B) == P(A)·P(B).',
    solutionSteps: [
      '(i) P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = 0.6 + 0.5 − 0.8 = 0.30.',
      '(ii) P(A | B) = P(A ∩ B) / P(B) = 0.30 / 0.50 = 0.60.',
      '(iii) P(B | A) = P(A ∩ B) / P(A) = 0.30 / 0.60 = 0.50.',
      '(iv) P(A) · P(B) = 0.60 × 0.50 = 0.30 = P(A ∩ B). Hence, events A and B are independent.',
    ],
    finalAnswer: '(i) 0.30   (ii) 0.60   (iii) 0.50   (iv) Yes, independent',
  },
  {
    id: 'hq-13',
    label: 'HP-13',
    orGroup: 'High-Probability Set · Unit III',
    unit: 'Unit III',
    marks: 5,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'The Mean and Variance of a Binomial distribution are 4 and 8/3 respectively. Find the parameters n and p, and calculate P(X = 2).',
    examTip:
      'Divide Variance (npq) by Mean (np) first to immediately isolate q = 1 − p.',
    solutionSteps: [
      'Given: Mean np = 4 and Variance npq = 8/3.',
      'Dividing: q = (npq) / (np) = (8/3) / 4 = 2/3 ⇒ p = 1 − 2/3 = 1/3.',
      'Substitute p = 1/3 into np = 4: n(1/3) = 4 ⇒ n = 12.',
      'P(X = 2) = ¹²C₂ (1/3)² (2/3)¹⁰ = 66 × (1024 / 531441) = 22528 / 177147 = 0.1272.',
    ],
    finalAnswer: 'n = 12, p = 1/3, q = 2/3 | P(X = 2) = 0.1272',
  },
  {
    id: 'hq-14',
    label: 'HP-14',
    orGroup: 'High-Probability Set · Unit III',
    unit: 'Unit III',
    marks: 5,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      'A college web server receives an average of 3 error requests per hour following a Poisson distribution. Find the probability that in a randomly selected hour it receives: (i) no error requests, and (ii) at most 2 error requests.',
    givenValues: 'Given: e^(−3) = 0.0498.',
    examTip:
      '"At most 2" means X ≤ 2, which equals P(0) + P(1) + P(2).',
    solutionSteps: [
      'Here parameter m = 3, and P(X = x) = e^(−3) · 3^x / x!.',
      '(i) P(X = 0) = e^(−3) = 0.0498.',
      'P(X = 1) = 3 × 0.0498 = 0.1494;   P(X = 2) = (9 / 2) × 0.0498 = 0.2241.',
      '(ii) P(X ≤ 2) = 0.0498 + 0.1494 + 0.2241 = 0.4233.',
    ],
    finalAnswer: '(i) 0.0498 | (ii) 0.4233',
  },
  {
    id: 'hq-15',
    label: 'HP-15',
    orGroup: 'High-Probability Set · Unit III',
    unit: 'Unit III',
    marks: 10,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      'A continuous random variable X has Probability Density Function f(x) = k·x(1 − x) for 0 ≤ x ≤ 1, and 0 otherwise. Find: (i) constant k, (ii) Expectation E(X), and (iii) P(X ≤ 1/2).',
    examTip:
      'Show the definite integral limits [0, 1] explicitly when evaluating ∫ f(x)dx = 1 and ∫ x·f(x)dx.',
    solutionSteps: [
      '(i) ∫₀¹ k(x − x²) dx = k [x²/2 − x³/3]₀¹ = k (1/2 − 1/3) = k/6 = 1 ⇒ k = 6.',
      '(ii) E(X) = ∫₀¹ 6x²(1 − x) dx = 6 [x³/3 − x⁴/4]₀¹ = 6 (1/3 − 1/4) = 6 (1/12) = 0.50.',
      '(iii) P(X ≤ 1/2) = ∫₀^(1/2) 6(x − x²) dx = 6 [(1/2)²/2 − (1/2)³/3] = 6 (1/8 − 1/24) = 6 (2/24) = 0.50.',
    ],
    finalAnswer: 'k = 6 | E(X) = 0.50 | P(X ≤ 1/2) = 0.50',
  },

  // ================= UNIT IV (5 High-Probability Questions) =================
  {
    id: 'hq-16',
    label: 'HP-16',
    orGroup: 'High-Probability Set · Unit IV',
    unit: 'Unit IV',
    marks: 5,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'A random sample of 64 students from a university had a mean coding test score of 68 with standard deviation 12. Test at the 5% level of significance whether the population mean score can be taken as 65.',
    givenValues: 'Given: z_{0.05} (two-tailed) = 1.96.',
    examTip:
      'Because n = 64 ≥ 30 (large sample), use the normal z-test with sample SD s as an estimate of σ.',
    solutionSteps: [
      'H₀: μ = 65;   H₁: μ ≠ 65 (two-tailed).',
      'SE = s / √n = 12 / √64 = 12 / 8 = 1.50.',
      'z = (x̄ − μ₀) / SE = (68 − 65) / 1.50 = 3 / 1.50 = 2.00.',
      'Since |z| = 2.00 > 1.96, reject H₀ at the 5% level of significance.',
    ],
    finalAnswer: 'z = 2.00 > 1.96 → Reject H₀; population mean differs significantly from 65.',
  },
  {
    id: 'hq-17',
    label: 'HP-17',
    orGroup: 'High-Probability Set · Unit IV',
    unit: 'Unit IV',
    marks: 10,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'A new compiler optimization claims to reduce build time. On 6 benchmark projects, the build-time reductions (in seconds) were: 10, 12, 14, 15, 13, 14. Test at the 5% level of significance whether the true mean reduction exceeds 11 seconds (one-tailed test).',
    givenValues: 'Given: Tabulated one-tailed t-value for df = 5 at 5% level = 2.015.',
    examTip:
      'Read "exceeds 11 seconds" carefully—this signals a right-tailed alternative H₁: μ > 11!',
    solutionSteps: [
      'Step 1: H₀: μ = 11 sec;   H₁: μ > 11 sec (right-tailed test).',
      'Step 2: Sample Mean x̄ = (10+12+14+15+13+14) / 6 = 78 / 6 = 13.00 sec.',
      'Step 3: Deviations (x − 13) = [-3, -1, 1, 2, 0, 1] ⇒ Σ(x − x̄)² = 9 + 1 + 1 + 4 + 0 + 1 = 16.',
      's² = 16 / (6 − 1) = 3.20 ⇒ s = √3.20 = 1.7889.',
      'Step 4: t = (13 − 11) / (1.7889 / √6) = 2 / 0.7303 = 2.7386.',
      'Step 5: Since t = 2.7386 > 2.015, reject H₀. Mean build-time reduction significantly exceeds 11 seconds.',
    ],
    finalAnswer: 'x̄ = 13, s = 1.7889, t = 2.7386 > 2.015 → Reject H₀; reduction significantly exceeds 11 sec.',
  },
  {
    id: 'hq-18',
    label: 'HP-18',
    orGroup: 'High-Probability Set · Unit IV',
    unit: 'Unit IV',
    marks: 10,
    importance: 'Guaranteed Pattern',
    kind: 'Numerical',
    prompt:
      'In a usability study, 160 users chose among four UI layouts A, B, C, and D with observed counts 48, 42, 30, and 40 respectively. Using the Chi-Square (χ²) Goodness of Fit test at the 5% level of significance, test whether all four layouts are equally preferred.',
    givenValues: 'Given: Tabulated χ² for df = 3 at 5% level = 7.815.',
    examTip:
      'Equally preferred across 4 categories means E_i = 160 / 4 = 40 for each category and df = k − 1 = 3.',
    solutionSteps: [
      'H₀: All 4 UI layouts are equally preferred (E_i = 160 / 4 = 40 each).',
      'Observed O = [48, 42, 30, 40];   O − E = [8, 2, -10, 0].',
      'χ² = 8²/40 + 2²/40 + (−10)²/40 + 0²/40 = (64 + 4 + 100 + 0) / 40 = 168 / 40 = 4.20.',
      'With df = 4 − 1 = 3, calculated χ² = 4.20 < 7.815. Fail to reject H₀.',
    ],
    finalAnswer: 'χ² = 4.20, df = 3 < 7.815 → Fail to reject H₀; layouts are equally preferred.',
  },
  {
    id: 'hq-19',
    label: 'HP-19',
    orGroup: 'High-Probability Set · Unit IV',
    unit: 'Unit IV',
    marks: 10,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      'A survey of 200 college students recorded Operating System preference (Linux vs Windows) across BCA and B.Sc. streams. Test at the 5% level of significance whether OS preference is independent of academic stream.',
    dataTable: {
      headers: ['Stream', 'Linux', 'Windows', 'Row Total'],
      rows: [
        ['BCA', 45, 55, 100],
        ['B.Sc.', 25, 75, 100],
        ['Column Total', 70, 130, 200],
      ],
    },
    givenValues: 'Given: Tabulated χ² for df = 1 at 5% level = 3.841.',
    examTip:
      'Notice row totals are both 100, so E = (100 × Col Total) / 200 = half of each column total (35 and 65)!',
    solutionSteps: [
      'H₀: OS preference and stream are independent;   H₁: They are dependent.',
      'Expected frequencies: E₁₁ = E₂₁ = (100×70)/200 = 35;   E₁₂ = E₂₂ = (100×130)/200 = 65.',
      'Every cell has |O − E| = 10 ⇒ (O − E)² = 100.',
      'χ² = 100/35 + 100/65 + 100/35 + 100/65 = 200/35 + 200/65 = 5.7143 + 3.0769 = 8.7912.',
      'With df = (2−1)(2−1) = 1, χ² = 8.7912 > 3.841 ⇒ Reject H₀.',
    ],
    finalAnswer: 'χ² = 8.7912, df = 1 > 3.841 → Reject H₀; OS preference depends on academic stream.',
  },
  {
    id: 'hq-20',
    label: 'HP-20',
    orGroup: 'High-Probability Set · Unit IV',
    unit: 'Unit IV',
    marks: 5,
    importance: 'High Probability',
    kind: 'Numerical',
    prompt:
      '(a) Distinguish between a one-tailed test and a two-tailed test, stating z-critical values at α = 0.05. (b) A random sample of 49 laptops gives mean battery life 8.4 hours with population SD σ = 1.4 hours. Construct a 95% Confidence Interval for the population mean μ.',
    givenValues: 'Given: z_{0.025} = 1.96.',
    examTip:
      'Confidence Interval = x̄ ± z_{α/2} · (σ / √n).',
    solutionSteps: [
      'Part (a): Two-tailed test checks H₁: μ ≠ μ₀ (critical z = ±1.96 at α = 0.05); One-tailed test checks directional H₁: μ > μ₀ or μ < μ₀ (critical z = +1.645 or −1.645).',
      'Part (b): SE(x̄) = σ / √n = 1.4 / √49 = 1.4 / 7 = 0.20 hours.',
      'Margin of Error = 1.96 × 0.20 = 0.392 hours.',
      '95% Confidence Interval = 8.4 ± 0.392 = [8.008, 8.792] hours.',
    ],
    finalAnswer: 'One-tailed z = ±1.645, Two-tailed z = ±1.96 | 95% CI = [8.008, 8.792] hours',
  },
];
