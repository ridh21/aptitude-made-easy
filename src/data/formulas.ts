export interface Formula {
  id: string;
  title: string;
  latex: string;
  notes?: string;
}

export interface SubSection {
  id: string;
  title: string;
  formulas: Formula[];
}

export interface Section {
  id: string;
  title: string;
  subsections: SubSection[];
}

export const sections: Section[] = [
  {
    id: "ratio-proportion",
    title: "Ratio & Proportion",
    subsections: [
      {
        id: "scaling-ratio",
        title: "Scaling a Ratio",
        formulas: [
          {
            id: "scaling-multiply",
            title: "Scaling by Multiplication",
            latex: "\\frac{a}{b} = \\frac{pa}{pb} = \\frac{qa}{qb}, \\qquad p,q \\neq 0",
          },
          {
            id: "scaling-divide",
            title: "Scaling by Division",
            latex: "\\frac{a}{b} = \\frac{a/p}{b/p} = \\frac{a/q}{b/q}, \\qquad p,q \\neq 0",
          },
        ],
      },
      {
        id: "comparison-ratios",
        title: "Comparison of Ratios",
        formulas: [
          {
            id: "ratio-equality",
            title: "Ratio Equality (Cross Multiplication)",
            latex: "\\frac{a}{b} = \\frac{p}{q} \\;\\Longleftrightarrow\\; aq = bp",
          },
          {
            id: "ratio-inequality",
            title: "Ratio Inequality",
            latex: "\\frac{a}{b} > \\frac{p}{q} \\;\\Longleftrightarrow\\; aq > bp \\qquad\\qquad \\frac{a}{b} < \\frac{p}{q} \\;\\Longleftrightarrow\\; aq < bp",
          },
        ],
      },
      {
        id: "add-subtract-positive",
        title: "Effect of Adding / Subtracting a Positive Number",
        formulas: [
          {
            id: "add-positive-gt",
            title: "Adding Positive (a > b)",
            latex: "a > b \\;\\Rightarrow\\; \\frac{a+x}{b+x} < \\frac{a}{b} \\qquad a < b \\;\\Rightarrow\\; \\frac{a+x}{b+x} > \\frac{a}{b}",
            notes: "If a, b, x > 0",
          },
          {
            id: "sub-positive-gt",
            title: "Subtracting Positive (a > b)",
            latex: "a > b \\;\\Rightarrow\\; \\frac{a-x}{b-x} > \\frac{a}{b} \\qquad a < b \\;\\Rightarrow\\; \\frac{a-x}{b-x} < \\frac{a}{b}",
            notes: "If a, b, x > 0",
          },
          {
            id: "equal-ratios-chain",
            title: "Equal Ratios Imply Proportionality",
            latex: "\\frac{a}{p} = \\frac{b}{q} = \\frac{c}{r} \\;\\Rightarrow\\; a:b:c = p:q:r",
          },
        ],
      },
      {
        id: "properties-ab-cd",
        title: "Properties When a/b = c/d",
        formulas: [
          {
            id: "invertendo",
            title: "Invertendo",
            latex: "\\frac{b}{a} = \\frac{d}{c}",
          },
          {
            id: "alternendo",
            title: "Alternendo",
            latex: "\\frac{a}{c} = \\frac{b}{d}",
          },
          {
            id: "componendo",
            title: "Componendo",
            latex: "\\frac{a+b}{b} = \\frac{c+d}{d}",
          },
          {
            id: "dividendo",
            title: "Dividendo",
            latex: "\\frac{a-b}{b} = \\frac{c-d}{d}",
          },
          {
            id: "componendo-dividendo",
            title: "Componendo-Dividendo",
            latex: "\\frac{a+b}{a-b} = \\frac{c+d}{c-d}",
          },
          {
            id: "general-ratio-prop",
            title: "General Ratio Property",
            latex: "\\frac{pa+qb}{ra+sb} = \\frac{pc+qd}{rc+sd}",
            notes: "Denominators ≠ 0",
          },
        ],
      },
      {
        id: "chain-ratio",
        title: "Chain-Ratio Property",
        formulas: [
          {
            id: "chain-ratio-formula",
            title: "Chain-Ratio",
            latex: "\\frac{a+c+e+\\cdots}{b+d+f+\\cdots} = \\frac{pa+qc+re+\\cdots}{pb+qd+rf+\\cdots} = \\left(\\frac{pa^n+qc^n+\\cdots}{pb^n+qd^n+\\cdots}\\right)^{1/n}",
            notes: "When a/b = c/d = e/f = ...",
          },
          {
            id: "named-ratios",
            title: "Named Ratios",
            latex: "\\text{Duplicate: } a^2 : b^2 \\quad \\text{Sub-duplicate: } \\sqrt{a} : \\sqrt{b} \\quad \\text{Triplicate: } a^3 : b^3 \\quad \\text{Sub-triplicate: } \\sqrt[3]{a} : \\sqrt[3]{b}",
          },
        ],
      },
      {
        id: "proportions",
        title: "Proportions",
        formulas: [
          {
            id: "extremes-means",
            title: "Product of Extremes = Means",
            latex: "a:b = c:d \\;\\Rightarrow\\; ad = bc",
          },
          {
            id: "mean-proportional",
            title: "Mean Proportional",
            latex: "a:b = b:c \\;\\Rightarrow\\; b^2 = ac",
          },
        ],
      },
      {
        id: "variations",
        title: "Variations",
        formulas: [
          {
            id: "direct-variation",
            title: "Direct Variation",
            latex: "x \\propto y \\;\\Rightarrow\\; x = ky",
          },
          {
            id: "inverse-variation",
            title: "Inverse Variation",
            latex: "x \\propto \\frac{1}{y} \\;\\Rightarrow\\; x = \\frac{k}{y}",
          },
          {
            id: "variation-chain",
            title: "Variation Chain Rules",
            latex: "x \\propto y,\\; y \\propto z \\;\\Rightarrow\\; x \\propto z \\qquad x \\propto y,\\; x \\propto z \\;\\Rightarrow\\; x \\propto yz",
          },
        ],
      },
    ],
  },
  {
    id: "mixture-alligations",
    title: "Mixture & Alligations",
    subsections: [
      {
        id: "alligation-rule",
        title: "Alligation Rule",
        formulas: [
          {
            id: "alligation-ratio",
            title: "Alligation Ratio",
            latex: "\\frac{Q_1}{Q_2} = \\frac{M_2 - M_A}{M_A - M_1}",
            notes: "M₁, M₂ are values of two components, Mₐ is required mean",
          },
          {
            id: "alligation-mean",
            title: "Alligation Mean",
            latex: "M_A = \\frac{Q_1 M_1 + Q_2 M_2}{Q_1 + Q_2}",
          },
        ],
      },
      {
        id: "mixing-two-mixtures",
        title: "Mixing Two Mixtures",
        formulas: [
          {
            id: "mixing-formula",
            title: "Mixing Two Mixtures",
            latex: "\\frac{\\text{Quantity of } S_1}{\\text{Quantity of } S_2} = \\frac{M_1\\!\\left(\\frac{a}{a+b}\\right) + M_2\\!\\left(\\frac{p}{p+q}\\right)}{M_1\\!\\left(\\frac{b}{a+b}\\right) + M_2\\!\\left(\\frac{q}{p+q}\\right)}",
            notes: "Mixture M₁ has S₁:S₂ = a:b, Mixture M₂ has S₁:S₂ = p:q",
          },
        ],
      },
      {
        id: "repeated-replacement",
        title: "Repeated Replacement",
        formulas: [
          {
            id: "repeated-replacement-formula",
            title: "Liquid After n Operations",
            latex: "\\text{Liquid A after } n \\text{ operations} = \\left(\\frac{a - b}{a}\\right)^{n} \\times \\text{Initial A}",
            notes: "Container holds a litres of liquid A. Each operation: withdraw b litres, refill with B",
          },
          {
            id: "repeated-replacement-ratio",
            title: "Ratio After n Operations",
            latex: "\\frac{\\text{Liquid A}}{\\text{Liquid B}} = \\frac{\\left(\\frac{a-b}{a}\\right)^n}{1 - \\left(\\frac{a-b}{a}\\right)^n}",
          },
        ],
      },
    ],
  },
  {
    id: "profit-loss-discount",
    title: "Profit, Loss & Discount",
    subsections: [
      {
        id: "pld-definitions",
        title: "Definitions",
        formulas: [
          {
            id: "profit-loss-def",
            title: "Profit & Loss Definitions",
            latex: "\\text{Profit} = \\text{S.P} - \\text{C.P} \\qquad \\text{Loss} = \\text{C.P} - \\text{S.P} \\qquad \\text{Discount} = \\text{M.P} - \\text{S.P}",
            notes: "C.P = Cost Price, S.P = Selling Price, M.P = Marked Price",
          },
        ],
      },
      {
        id: "key-percentage",
        title: "Key Percentage Formulas",
        formulas: [
          {
            id: "profit-loss-pct",
            title: "Profit / Loss / Discount Percentage",
            latex: "\\%\\text{Profit} = \\frac{\\text{Profit}}{\\text{C.P}} \\times 100 \\qquad \\%\\text{Loss} = \\frac{\\text{Loss}}{\\text{C.P}} \\times 100 \\qquad \\%\\text{Discount} = \\frac{\\text{Discount}}{\\text{M.P}} \\times 100",
          },
        ],
      },
      {
        id: "sp-cp-conversion",
        title: "S.P ↔ C.P Conversion",
        formulas: [
          {
            id: "sp-from-cp",
            title: "S.P from C.P",
            latex: "\\text{S.P} = \\frac{100 + \\text{Profit\\%}}{100} \\times \\text{C.P} \\qquad \\text{S.P} = \\frac{100 - \\text{Loss\\%}}{100} \\times \\text{C.P}",
          },
          {
            id: "cp-from-sp",
            title: "C.P from S.P",
            latex: "\\text{C.P} = \\frac{100}{100 + \\text{Profit\\%}} \\times \\text{S.P} \\qquad \\text{C.P} = \\frac{100}{100 - \\text{Loss\\%}} \\times \\text{S.P}",
          },
        ],
      },
      {
        id: "special-results-pld",
        title: "Special Results",
        formulas: [
          {
            id: "successive-changes",
            title: "Successive Changes",
            latex: "\\text{Net change} = \\left(X + Y + \\frac{XY}{100}\\right)\\%",
            notes: "Two successive changes of X% and Y%",
          },
          {
            id: "same-sp-profit-loss",
            title: "Same S.P with Equal Profit & Loss %",
            latex: "\\text{Overall Loss\\%} = \\frac{P^2}{100}\\% \\qquad \\text{Absolute Loss} = \\frac{2P^2 x}{100^2 - P^2}",
            notes: "Same S.P, one at profit P% and other at loss P%; x = S.P of each",
          },
          {
            id: "false-weight",
            title: "False Weight Gain",
            latex: "\\text{Gain\\%} = \\frac{\\text{Claimed} - \\text{True}}{\\text{True}} \\times 100",
          },
          {
            id: "buy-x-get-y",
            title: "Buy x Get y Free",
            latex: "\\%\\text{Discount} = \\frac{y}{x+y} \\times 100",
          },
          {
            id: "successive-discounts",
            title: "Successive Discounts",
            latex: "\\text{Resultant} = \\left(a + b - \\frac{ab}{100}\\right)\\%",
            notes: "Successive discounts a% and b%",
          },
          {
            id: "cp-x-sp-y",
            title: "C.P of x Articles = S.P of y Articles",
            latex: "\\%\\text{Profit/Loss} = \\frac{x-y}{y} \\times 100",
          },
        ],
      },
    ],
  },
  {
    id: "simple-compound-interest",
    title: "Simple Interest & Compound Interest",
    subsections: [
      {
        id: "simple-interest",
        title: "Simple Interest",
        formulas: [
          {
            id: "si-formula",
            title: "Simple Interest",
            latex: "I = \\frac{P \\times T \\times R}{100} \\qquad A = P + I",
            notes: "P = Principal, T = Time (years), R = Rate % p.a.",
          },
        ],
      },
      {
        id: "compound-interest",
        title: "Compound Interest",
        formulas: [
          {
            id: "ci-annual",
            title: "Annual Compounding",
            latex: "A = P\\!\\left(1 + \\frac{R}{100}\\right)^{N}, \\qquad I = A - P",
          },
          {
            id: "ci-half-yearly",
            title: "Half-Yearly Compounding",
            latex: "A = P\\!\\left(1 + \\frac{R/2}{100}\\right)^{2N}",
          },
          {
            id: "ci-quarterly",
            title: "Quarterly Compounding",
            latex: "A = P\\!\\left(1 + \\frac{R/4}{100}\\right)^{4N}",
          },
        ],
      },
      {
        id: "special-ci",
        title: "Special CI Cases",
        formulas: [
          {
            id: "ci-diff-rates",
            title: "Different Rates per Year",
            latex: "A = P\\!\\left(1+\\frac{R_1}{100}\\right)\\!\\left(1+\\frac{R_2}{100}\\right)\\!\\left(1+\\frac{R_3}{100}\\right)",
          },
          {
            id: "ci-si-diff",
            title: "CI − SI Difference (2 years)",
            latex: "P = (\\text{CI} - \\text{SI}) \\times \\left(\\frac{100}{R}\\right)^{2}",
          },
          {
            id: "ci-fractional",
            title: "Fractional Time",
            latex: "A = P\\!\\left(1+\\frac{R}{100}\\right)^{a}\\!\\left(1+\\frac{bR}{100c}\\right)",
            notes: "When N = a + b/c",
          },
        ],
      },
      {
        id: "present-worth",
        title: "Present Worth & Installments",
        formulas: [
          {
            id: "present-worth-formula",
            title: "Present Worth",
            latex: "\\text{PW} = \\frac{K}{\\left(1 + \\frac{R}{100}\\right)^{N}}",
            notes: "Present Worth of Rs. K due N years hence",
          },
          {
            id: "installment-formula",
            title: "Annual Installment (SI)",
            latex: "x = \\frac{P \\times 100}{100n + rn\\frac{(n-1)}{2}}",
            notes: "P borrowed, n years, r% SI",
          },
        ],
      },
    ],
  },
  {
    id: "time-speed-distance-work",
    title: "Time, Speed, Distance & Work",
    subsections: [
      {
        id: "speed-distance-time",
        title: "Speed, Distance, Time",
        formulas: [
          {
            id: "sdt-basic",
            title: "Basic Speed-Distance-Time",
            latex: "D = S \\times T \\qquad S = \\frac{D}{T} \\qquad T = \\frac{D}{S} \\qquad \\text{Average Speed} = \\frac{\\text{Total Distance}}{\\text{Total Time}}",
          },
          {
            id: "two-part-journey",
            title: "Two-Part Journey",
            latex: "\\text{Total Distance} = S_1 T_1 + S_2 T_2 \\qquad \\text{Avg Speed} = \\frac{S_1 T_1 + S_2 T_2}{T_1 + T_2}",
          },
        ],
      },
      {
        id: "time-work",
        title: "Time & Work",
        formulas: [
          {
            id: "work-together",
            title: "Two People Working Together",
            latex: "\\text{Time} = \\frac{xy}{x+y} \\text{ days}",
            notes: "X takes x days, Y takes y days",
          },
          {
            id: "mhd-formula",
            title: "M-H-D Formula",
            latex: "\\frac{M_1 H_1 D_1}{W_1} = \\frac{M_2 H_2 D_2}{W_2}",
          },
        ],
      },
    ],
  },
  {
    id: "clocks",
    title: "Clocks",
    subsections: [
      {
        id: "hand-speeds",
        title: "Speeds of Hands",
        formulas: [
          {
            id: "clock-speeds",
            title: "Clock Hand Speeds",
            latex: "\\text{Hour hand: } 0.5^\\circ/\\text{min} \\qquad \\text{Minute hand: } 6^\\circ/\\text{min} \\qquad \\text{Relative: } 5.5^\\circ/\\text{min}",
          },
        ],
      },
      {
        id: "angle-between",
        title: "Angle Between Hands",
        formulas: [
          {
            id: "angle-hm",
            title: "Angle at Time H:M",
            latex: "\\theta = \\left|\\frac{11M}{2} - 30H\\right|^{\\circ}",
            notes: "If result > 180°, subtract from 360° for the reflex angle",
          },
        ],
      },
      {
        id: "meetings-hands",
        title: "Meetings of Hands (12-Hour Period)",
        formulas: [
          {
            id: "hand-meetings",
            title: "Hand Meeting Frequency",
            latex: "\\text{Coincide: 11 times} \\quad \\text{At } 180^\\circ\\text{: 11 times} \\quad \\text{At } 90^\\circ\\text{: 22 times} \\quad \\text{Meet every } \\frac{720}{11} \\text{ min}",
          },
        ],
      },
      {
        id: "erroneous-clocks",
        title: "Erroneous Clocks",
        formulas: [
          {
            id: "erroneous-correct-time",
            title: "Erroneous Clock Correct Time",
            latex: "T = Q + \\frac{60h}{60 - x} \\;\\text{(fast clock)} \\qquad T = Q + \\frac{60h}{60 + x} \\;\\text{(slow clock)}",
            notes: "h erroneous-clock hours pass, gains/loses x minutes per hour",
          },
        ],
      },
    ],
  },
  {
    id: "trains-boats-streams",
    title: "Trains, Boats & Streams",
    subsections: [
      {
        id: "trains-crossing",
        title: "Trains — Crossing Time",
        formulas: [
          {
            id: "trains-opposite",
            title: "Trains Crossing (Opposite Directions)",
            latex: "t = \\frac{L_1 + L_2}{S_1 + S_2}",
          },
          {
            id: "trains-same",
            title: "Trains Crossing (Same Direction)",
            latex: "t = \\frac{L_1 + L_2}{|S_1 - S_2|}",
          },
        ],
      },
      {
        id: "boats-streams",
        title: "Boats & Streams",
        formulas: [
          {
            id: "downstream-upstream",
            title: "Downstream & Upstream Speed",
            latex: "\\text{Downstream} = B + W \\qquad \\text{Upstream} = B - W",
          },
          {
            id: "boat-stream-speed",
            title: "Boat & Stream Speed from Down/Up",
            latex: "B = \\frac{\\text{Downstream} + \\text{Upstream}}{2} \\qquad W = \\frac{\\text{Downstream} - \\text{Upstream}}{2}",
          },
        ],
      },
    ],
  },
  {
    id: "pipes-cisterns",
    title: "Pipes & Cisterns",
    subsections: [
      {
        id: "pipes-formulas",
        title: "Pipes & Cisterns Formulas",
        formulas: [
          {
            id: "inlet-outlet",
            title: "Inlet & Outlet Rates",
            latex: "\\text{Inlet fills in } x \\text{ hr} \\Rightarrow \\text{per hr} = \\frac{1}{x} \\qquad \\text{Outlet empties in } y \\text{ hr} \\Rightarrow \\text{per hr} = \\frac{1}{y}",
          },
          {
            id: "net-fill",
            title: "Net Fill/Empty Rate",
            latex: "\\text{Net filled per hr} = \\frac{1}{x} - \\frac{1}{y} \\quad (y > x) \\qquad \\text{Net emptied per hr} = \\frac{1}{y} - \\frac{1}{x} \\quad (x > y)",
          },
        ],
      },
    ],
  },
  {
    id: "linear-equations",
    title: "Linear Equations",
    subsections: [
      {
        id: "two-variables",
        title: "Two Variables",
        formulas: [
          {
            id: "parallel-lines",
            title: "Parallel Lines (No Solution)",
            latex: "\\frac{a}{m} = \\frac{b}{n} \\neq \\frac{c}{p} \\;\\Rightarrow\\; \\text{No solution}",
            notes: "For ax + by = c and mx + ny = p",
          },
          {
            id: "intersecting-lines",
            title: "Intersecting Lines (Unique Solution)",
            latex: "\\frac{a}{m} \\neq \\frac{b}{n} \\;\\Rightarrow\\; \\text{Unique solution}",
          },
          {
            id: "coincident-lines",
            title: "Coincident Lines (Infinite Solutions)",
            latex: "\\frac{a}{m} = \\frac{b}{n} = \\frac{c}{p} \\;\\Rightarrow\\; \\text{Infinite solutions}",
          },
        ],
      },
      {
        id: "three-variables",
        title: "Three Variables — Cramer's Rule",
        formulas: [
          {
            id: "cramers-rule",
            title: "Cramer's Rule",
            latex: "x = \\frac{D_x}{D}, \\quad y = \\frac{D_y}{D}, \\quad z = \\frac{D_z}{D}",
            notes: "D ≠ 0 → Unique solution; D = 0 and any Dᵢ ≠ 0 → No solution",
          },
          {
            id: "determinant-expansion",
            title: "Determinant Expansion",
            latex: "D = a_1(b_2 c_3 - c_2 b_3) - b_1(a_2 c_3 - c_2 a_3) + c_1(a_2 b_3 - b_2 a_3)",
          },
        ],
      },
    ],
  },
  {
    id: "quadratic-equations",
    title: "Quadratic Equations",
    subsections: [
      {
        id: "quadratic-formula",
        title: "Quadratic Formula",
        formulas: [
          {
            id: "quad-roots",
            title: "Quadratic Formula",
            latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
            notes: "For ax² + bx + c = 0",
          },
          {
            id: "sum-product-roots",
            title: "Sum & Product of Roots",
            latex: "p + q = -\\frac{b}{a} \\qquad pq = \\frac{c}{a}",
          },
          {
            id: "discriminant",
            title: "Discriminant",
            latex: "D = b^2 - 4ac",
            notes: "D > 0: two distinct real roots; D = 0: equal roots; D < 0: complex roots",
          },
        ],
      },
      {
        id: "vertex",
        title: "Minimum / Maximum",
        formulas: [
          {
            id: "vertex-formula",
            title: "Vertex of a Parabola",
            latex: "x = -\\frac{b}{2a} \\qquad \\text{Min/Max value} = \\frac{4ac - b^2}{4a}",
            notes: "a > 0: minimum; a < 0: maximum",
          },
        ],
      },
    ],
  },
  {
    id: "inequalities",
    title: "Inequalities",
    subsections: [
      {
        id: "basic-rules-ineq",
        title: "Basic Rules",
        formulas: [
          {
            id: "ineq-negate",
            title: "Negation & Multiplication Rules",
            latex: "a > b \\;\\Rightarrow\\; -a < -b \\qquad a > b,\\; Z>0 \\;\\Rightarrow\\; aZ > bZ \\qquad a > b,\\; Z<0 \\;\\Rightarrow\\; aZ < bZ",
          },
          {
            id: "ineq-reciprocal",
            title: "Reciprocal Rules",
            latex: "a > b > 0 \\;\\Rightarrow\\; \\frac{1}{a} < \\frac{1}{b} \\qquad a > 0 > b \\;\\Rightarrow\\; \\frac{1}{a} > \\frac{1}{b}",
          },
        ],
      },
      {
        id: "absolute-value",
        title: "Absolute Value Rules",
        formulas: [
          {
            id: "abs-triangle",
            title: "Triangle Inequality",
            latex: "|a| + |b| \\geq |a + b| \\qquad |a| - |b| \\leq |a - b| \\qquad |ab| = |a| \\cdot |b|",
          },
        ],
      },
      {
        id: "am-gm",
        title: "AM-GM Inequality",
        formulas: [
          {
            id: "am-gm-basic",
            title: "AM-GM Inequality",
            latex: "x + \\frac{1}{x} \\geq 2 \\qquad (\\text{equality when } x = 1)",
          },
          {
            id: "am-gm-general",
            title: "General AM-GM",
            latex: "\\frac{a_1 + a_2 + \\cdots + a_n}{n} \\geq \\sqrt[n]{a_1 a_2 \\cdots a_n}",
            notes: "For positive reals a₁, a₂, ..., aₙ",
          },
        ],
      },
    ],
  },
  {
    id: "progressions-series",
    title: "Progressions & Series",
    subsections: [
      {
        id: "ap",
        title: "Arithmetic Progression (A.P.)",
        formulas: [
          {
            id: "ap-nth-term",
            title: "nth Term of A.P.",
            latex: "T_n = a + (n-1)d",
          },
          {
            id: "ap-sum",
            title: "Sum of A.P.",
            latex: "S_n = \\frac{n}{2}\\bigl[2a + (n-1)d\\bigr] = \\frac{n}{2}(T_1 + T_n)",
          },
          {
            id: "ap-n-terms",
            title: "Number of Terms in A.P.",
            latex: "n = \\frac{T_n - a}{d} + 1",
          },
        ],
      },
      {
        id: "gp",
        title: "Geometric Progression (G.P.)",
        formulas: [
          {
            id: "gp-nth-term",
            title: "nth Term of G.P.",
            latex: "T_n = ar^{n-1}",
          },
          {
            id: "gp-sum",
            title: "Sum of G.P.",
            latex: "S_n = \\frac{a(r^n-1)}{r-1} \\;(r>1) \\qquad S_n = \\frac{a(1-r^n)}{1-r} \\;(r<1)",
          },
          {
            id: "gp-infinite",
            title: "Infinite G.P. Sum",
            latex: "S_\\infty = \\frac{a}{1-r} \\quad (|r|<1)",
          },
        ],
      },
      {
        id: "hp",
        title: "Harmonic Progression (H.P.)",
        formulas: [
          {
            id: "hp-def",
            title: "H.P. Definition",
            latex: "a,b,c \\text{ in H.P.} \\;\\Leftrightarrow\\; \\frac{1}{a},\\frac{1}{b},\\frac{1}{c} \\text{ in A.P.}",
          },
        ],
      },
      {
        id: "agp",
        title: "Arithmetic-Geometric Series (A.G.P.)",
        formulas: [
          {
            id: "agp-sum",
            title: "A.G.P. Sum",
            latex: "S_n = \\frac{a - [a+(n-1)d]\\,r^n}{1-r} + \\frac{dr(1-r^{n-1})}{(1-r)^2}",
          },
          {
            id: "agp-infinite",
            title: "A.G.P. Infinite Sum",
            latex: "S_\\infty = \\frac{a}{1-r} + \\frac{dr}{(1-r)^2} \\qquad (|r|<1)",
          },
        ],
      },
      {
        id: "am-gm-hm-relations",
        title: "Relations Among AM, GM, HM",
        formulas: [
          {
            id: "am-gm-hm-formulas",
            title: "AM, GM, HM Definitions",
            latex: "\\text{AM} = \\frac{a+b}{2} \\qquad \\text{GM} = \\sqrt{ab} \\qquad \\text{HM} = \\frac{2ab}{a+b}",
          },
          {
            id: "am-gm-hm-relation",
            title: "AM-GM-HM Relationship",
            latex: "\\text{GM}^2 = \\text{AM} \\times \\text{HM} \\qquad \\text{AM} \\geq \\text{GM} \\geq \\text{HM} \\geq 0",
          },
        ],
      },
      {
        id: "inserting-means",
        title: "Inserting Means",
        formulas: [
          {
            id: "insert-am",
            title: "n AMs Between a and b",
            latex: "d = \\frac{b-a}{n+1}",
          },
          {
            id: "insert-gm",
            title: "n GMs Between a and b",
            latex: "r = \\left(\\frac{b}{a}\\right)^{1/(n+1)}",
          },
          {
            id: "hm-n-terms",
            title: "HM of n Terms",
            latex: "\\text{HM} = \\frac{n}{\\sum 1/a_i}",
          },
        ],
      },
    ],
  },
  {
    id: "logarithms-surds-indices",
    title: "Logarithms, Surds & Indices",
    subsections: [
      {
        id: "laws-indices",
        title: "Laws of Indices",
        formulas: [
          {
            id: "indices-multiply",
            title: "Index Laws — Multiplication & Division",
            latex: "X^m \\cdot X^n = X^{m+n} \\qquad \\frac{X^m}{X^n} = X^{m-n} \\qquad X^0 = 1 \\qquad X^{-n} = \\frac{1}{X^n}",
          },
          {
            id: "indices-power",
            title: "Index Laws — Powers",
            latex: "(X^a)^b = X^{ab} \\qquad (XY)^a = X^a Y^a \\qquad \\left(\\frac{X}{Y}\\right)^m = \\frac{X^m}{Y^m} \\qquad X^{1/n} = \\sqrt[n]{X}",
          },
        ],
      },
      {
        id: "surds",
        title: "Surds",
        formulas: [
          {
            id: "rationalization",
            title: "Rationalisation",
            latex: "\\frac{1}{\\sqrt{N+1} - \\sqrt{N}} = \\sqrt{N+1} + \\sqrt{N}",
          },
          {
            id: "nested-surd",
            title: "Nested Surd",
            latex: "\\sqrt{x + \\sqrt{y}} = \\sqrt{m} + \\sqrt{n} \\quad \\text{where } m+n=x \\text{ and } 4mn=y",
          },
        ],
      },
      {
        id: "laws-logarithms",
        title: "Laws of Logarithms",
        formulas: [
          {
            id: "log-basic",
            title: "Basic Log Rules",
            latex: "\\log 1 = 0 \\qquad \\log_a a = 1 \\qquad \\log(xy) = \\log x + \\log y \\qquad \\log\\frac{x}{y} = \\log x - \\log y",
          },
          {
            id: "log-power-base",
            title: "Power Rule & Change of Base",
            latex: "\\log x^c = c\\log x \\qquad \\log_b x = \\frac{\\log x}{\\log b} \\qquad \\log_b a = \\frac{1}{\\log_a b}",
          },
          {
            id: "log-identity",
            title: "Log Identity",
            latex: "b^{\\log_b c} = c \\qquad \\log_x b \\cdot \\log_b x = 1",
          },
        ],
      },
    ],
  },
  {
    id: "geometry-mensuration",
    title: "Geometry & Mensuration",
    subsections: [
      {
        id: "coordinate-geometry",
        title: "Coordinate Geometry",
        formulas: [
          {
            id: "distance-midpoint-slope",
            title: "Distance, Midpoint & Slope",
            latex: "D = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2} \\qquad M = \\left(\\frac{x_1+x_2}{2},\\; \\frac{y_1+y_2}{2}\\right) \\qquad m = \\frac{y_2-y_1}{x_2-x_1}",
          },
          {
            id: "parallel-perpendicular",
            title: "Parallel & Perpendicular Lines",
            latex: "\\text{Parallel: } m_1 = m_2 \\qquad \\text{Perpendicular: } m_1 m_2 = -1 \\qquad \\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|",
          },
          {
            id: "perp-distance",
            title: "Perpendicular Distance",
            latex: "P = \\frac{|AX_0+BY_0+C|}{\\sqrt{A^2+B^2}}",
            notes: "From point (X₀, Y₀) to line AX + BY + C = 0",
          },
        ],
      },
      {
        id: "triangle-formulas",
        title: "Triangle",
        formulas: [
          {
            id: "triangle-area",
            title: "Triangle Area",
            latex: "\\text{Area} = \\frac{1}{2}bh = \\sqrt{s(s-a)(s-b)(s-c)} = \\frac{1}{2}ab\\sin C",
            notes: "s = (a+b+c)/2 (semi-perimeter)",
          },
          {
            id: "triangle-radii",
            title: "Inradius & Circumradius",
            latex: "r = \\frac{\\text{Area}}{s} \\qquad R = \\frac{abc}{4 \\cdot \\text{Area}}",
          },
        ],
      },
      {
        id: "equilateral-triangle",
        title: "Equilateral Triangle (side a)",
        formulas: [
          {
            id: "equilateral-formulas",
            title: "Equilateral Triangle",
            latex: "h = \\frac{\\sqrt{3}}{2}a \\qquad \\text{Area} = \\frac{\\sqrt{3}}{4}a^2 \\qquad \\text{Perimeter} = 3a",
          },
          {
            id: "equilateral-radii",
            title: "Equilateral Triangle Radii",
            latex: "r = \\frac{a}{2\\sqrt{3}} = \\frac{h}{3} \\qquad R = \\frac{a}{\\sqrt{3}} = \\frac{2h}{3}",
          },
        ],
      },
      {
        id: "right-triangle",
        title: "Right Triangle",
        formulas: [
          {
            id: "pythagoras",
            title: "Pythagorean Theorem",
            latex: "c^2 = a^2 + b^2 \\qquad \\text{Area} = \\frac{1}{2}ab \\qquad r = \\frac{a+b-c}{2} \\qquad R = \\frac{c}{2}",
          },
        ],
      },
      {
        id: "rectangle",
        title: "Rectangle",
        formulas: [
          {
            id: "rectangle-formulas",
            title: "Rectangle (length l, width w)",
            latex: "\\text{Area} = lw \\qquad \\text{Perimeter} = 2(l+w) \\qquad \\text{Diagonal} = \\sqrt{l^2+w^2}",
          },
        ],
      },
      {
        id: "square",
        title: "Square",
        formulas: [
          {
            id: "square-formulas",
            title: "Square (side a)",
            latex: "\\text{Area} = a^2 = \\frac{d^2}{2} \\qquad \\text{Perimeter} = 4a \\qquad \\text{Diagonal} = a\\sqrt{2}",
          },
        ],
      },
      {
        id: "parallelogram",
        title: "Parallelogram",
        formulas: [
          {
            id: "parallelogram-formulas",
            title: "Parallelogram",
            latex: "\\text{Area} = bh = ab\\sin\\theta \\qquad \\text{Perimeter} = 2(a+b) \\qquad d_1^2 + d_2^2 = 2(a^2+b^2)",
          },
        ],
      },
      {
        id: "rhombus",
        title: "Rhombus",
        formulas: [
          {
            id: "rhombus-formulas",
            title: "Rhombus (side a, diagonals d₁, d₂)",
            latex: "\\text{Area} = \\frac{1}{2}d_1 d_2 = a^2\\sin\\theta \\qquad \\text{Perimeter} = 4a \\qquad d_1^2 + d_2^2 = 4a^2",
          },
        ],
      },
      {
        id: "trapezoid",
        title: "Trapezoid",
        formulas: [
          {
            id: "trapezoid-formulas",
            title: "Trapezoid",
            latex: "\\text{Area} = \\frac{1}{2}(a+b)h \\qquad \\text{Perimeter} = a+b+c+d \\qquad \\text{Median} = \\frac{a+b}{2}",
          },
        ],
      },
      {
        id: "circle-section",
        title: "Circle",
        formulas: [
          {
            id: "circle-basic",
            title: "Circle (radius r)",
            latex: "\\text{Area} = \\pi r^2 \\qquad \\text{Circumference} = 2\\pi r = \\pi d",
          },
          {
            id: "arc-sector",
            title: "Arc Length & Sector Area",
            latex: "\\text{Arc length} = \\frac{\\theta}{360} \\times 2\\pi r \\qquad \\text{Sector area} = \\frac{\\theta}{360} \\times \\pi r^2",
          },
          {
            id: "segment",
            title: "Segment Area",
            latex: "\\text{Minor segment} = \\frac{\\theta}{360}\\pi r^2 - \\frac{1}{2}r^2\\sin\\theta",
          },
          {
            id: "circle-equation",
            title: "Circle Equation",
            latex: "x^2 + y^2 + 2gx + 2fy + c = 0 \\quad \\text{Centre} = (-g,-f) \\quad R = \\sqrt{g^2+f^2-c}",
          },
          {
            id: "tangent-lengths",
            title: "Common Tangent Lengths",
            latex: "\\text{Direct} = \\sqrt{D^2 - (r_1-r_2)^2} \\qquad \\text{Transverse} = \\sqrt{D^2 - (r_1+r_2)^2}",
          },
        ],
      },
      {
        id: "semicircle-ellipse",
        title: "Semi-circle & Ellipse",
        formulas: [
          {
            id: "semicircle",
            title: "Semi-circle",
            latex: "\\text{Area} = \\frac{\\pi r^2}{2} \\qquad \\text{Perimeter} = r(\\pi + 2)",
          },
          {
            id: "ellipse",
            title: "Ellipse (semi-axes a, b)",
            latex: "\\text{Area} = \\pi ab \\qquad \\text{Perimeter} \\approx 2\\pi\\sqrt{\\frac{a^2+b^2}{2}}",
          },
        ],
      },
      {
        id: "regular-polygon",
        title: "Regular Polygon (n sides, side s)",
        formulas: [
          {
            id: "polygon-angles",
            title: "Interior & Exterior Angles",
            latex: "\\text{Interior} = \\frac{(n-2) \\times 180^\\circ}{n} \\qquad \\text{Exterior} = \\frac{360^\\circ}{n} \\qquad \\text{Diagonals} = \\frac{n(n-3)}{2}",
          },
          {
            id: "polygon-area",
            title: "Regular Polygon Area",
            latex: "\\text{Area} = \\frac{1}{4}ns^2\\cot\\!\\left(\\frac{\\pi}{n}\\right) \\qquad R = \\frac{s}{2\\sin(\\pi/n)} \\qquad r = \\frac{s}{2\\tan(\\pi/n)}",
          },
          {
            id: "hexagon",
            title: "Regular Hexagon (side a)",
            latex: "\\text{Area} = \\frac{3\\sqrt{3}}{2}a^2 \\qquad \\text{Perimeter} = 6a",
          },
        ],
      },
      {
        id: "3d-solids",
        title: "3D Solids",
        formulas: [
          {
            id: "cube",
            title: "Cube (side a)",
            latex: "V = a^3 \\qquad \\text{TSA} = 6a^2 \\qquad \\text{LSA} = 4a^2",
          },
          {
            id: "cuboid",
            title: "Cuboid (l, b, h)",
            latex: "V = lbh \\qquad \\text{TSA} = 2(lb+bh+lh) \\qquad \\text{LSA} = 2(l+b)h",
          },
          {
            id: "cylinder",
            title: "Cylinder",
            latex: "V = \\pi r^2 h \\qquad \\text{TSA} = 2\\pi r(r+h) \\qquad \\text{CSA} = 2\\pi rh",
          },
          {
            id: "cone",
            title: "Cone",
            latex: "V = \\frac{1}{3}\\pi r^2 h \\qquad \\text{TSA} = \\pi r(l+r) \\qquad \\text{CSA} = \\pi rl \\qquad l = \\sqrt{r^2+h^2}",
          },
          {
            id: "sphere",
            title: "Sphere",
            latex: "V = \\frac{4}{3}\\pi r^3 \\qquad \\text{SA} = 4\\pi r^2",
          },
          {
            id: "hemisphere",
            title: "Hemisphere",
            latex: "V = \\frac{2}{3}\\pi r^3 \\qquad \\text{TSA} = 3\\pi r^2 \\qquad \\text{CSA} = 2\\pi r^2",
          },
        ],
      },
    ],
  },
  {
    id: "set-theory-venn",
    title: "Set Theory & Venn Diagrams",
    subsections: [
      {
        id: "set-properties",
        title: "Properties of Sets",
        formulas: [
          {
            id: "set-associativity",
            title: "Associativity & Distributivity",
            latex: "A \\cup (B \\cup C) = (A \\cup B) \\cup C \\qquad A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)",
          },
          {
            id: "set-identity",
            title: "Identity Properties",
            latex: "A \\cup \\emptyset = A \\qquad A \\cap U = A",
          },
        ],
      },
      {
        id: "venn-diagrams",
        title: "Venn Diagram Formulas",
        formulas: [
          {
            id: "two-set-union",
            title: "Two-Set Union",
            latex: "n(A \\cup B) = n(A) + n(B) - n(A \\cap B)",
          },
          {
            id: "three-set-union",
            title: "Three-Set Union",
            latex: "n(A \\cup B \\cup C) = n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)",
          },
        ],
      },
      {
        id: "set-identities",
        title: "Other Set Identities",
        formulas: [
          {
            id: "complement",
            title: "Complement & Difference",
            latex: "A' = U - A \\qquad n(A-B) = n(A) - n(A \\cap B) \\qquad A - B = A \\cap B'",
          },
        ],
      },
    ],
  },
  {
    id: "number-system",
    title: "Number System",
    subsections: [
      {
        id: "hcf-lcm",
        title: "HCF and LCM",
        formulas: [
          {
            id: "hcf-lcm-product",
            title: "HCF × LCM = Product",
            latex: "\\text{HCF} \\times \\text{LCM} = \\text{Product of two numbers}",
          },
        ],
      },
      {
        id: "number-of-factors",
        title: "Number of Factors",
        formulas: [
          {
            id: "factors-count",
            title: "Number of Factors",
            latex: "\\text{For } N = a^p \\cdot b^q \\cdot c^r: \\quad \\text{Factors} = (p+1)(q+1)(r+1)",
          },
          {
            id: "factors-sum",
            title: "Sum of Factors",
            latex: "\\text{Sum} = \\frac{a^{p+1}-1}{a-1} \\cdot \\frac{b^{q+1}-1}{b-1} \\cdot \\frac{c^{r+1}-1}{c-1}",
          },
          {
            id: "factors-product",
            title: "Product of Factors",
            latex: "\\text{Product} = N^{\\text{(number of factors)}/2}",
          },
          {
            id: "highest-power-factorial",
            title: "Highest Power of n in m!",
            latex: "\\lfloor m/n \\rfloor + \\lfloor m/n^2 \\rfloor + \\lfloor m/n^3 \\rfloor + \\cdots",
          },
        ],
      },
      {
        id: "algebraic-identities",
        title: "Algebraic Identities",
        formulas: [
          {
            id: "diff-squares",
            title: "Difference of Squares",
            latex: "(a+b)(a-b) = a^2 - b^2 \\qquad (a \\pm b)^2 = a^2 \\pm 2ab + b^2",
          },
          {
            id: "sum-cubes",
            title: "Sum & Difference of Cubes",
            latex: "a^3 + b^3 = (a+b)(a^2 - ab + b^2) \\qquad a^3 - b^3 = (a-b)(a^2 + ab + b^2)",
          },
          {
            id: "three-cubes",
            title: "Sum of Three Cubes",
            latex: "a^3+b^3+c^3 - 3abc = (a+b+c)(a^2+b^2+c^2 - ab - bc - ca)",
            notes: "If a + b + c = 0, then a³ + b³ + c³ = 3abc",
          },
        ],
      },
      {
        id: "cyclicity",
        title: "Cyclicity (Last Digit)",
        formulas: [
          {
            id: "cyclicity-method",
            title: "Cyclicity Method",
            latex: "\\text{Last digit of } a^n: \\quad r = n \\bmod x \\;\\Rightarrow\\; \\text{last digit} = a^r",
            notes: "x = cyclicity (period) of last digit of a. If r = 0, use aˣ",
          },
        ],
      },
    ],
  },
  {
    id: "remainder-theorems",
    title: "Remainder Theorems",
    subsections: [
      {
        id: "fermats",
        title: "Fermat's Little Theorem",
        formulas: [
          {
            id: "fermat-theorem",
            title: "Fermat's Little Theorem",
            latex: "a^{p-1} \\equiv 1 \\pmod{p}",
            notes: "For prime p and gcd(a, p) = 1",
          },
        ],
      },
      {
        id: "eulers",
        title: "Euler's Theorem",
        formulas: [
          {
            id: "euler-totient",
            title: "Euler's Totient Function",
            latex: "\\phi(N) = N\\!\\left(1-\\frac{1}{a}\\right)\\!\\left(1-\\frac{1}{b}\\right)\\cdots",
            notes: "a, b, ... are distinct prime factors of N",
          },
          {
            id: "euler-theorem",
            title: "Euler's Theorem",
            latex: "M^{\\phi(N)} \\equiv 1 \\pmod{N}",
            notes: "When gcd(M, N) = 1",
          },
        ],
      },
      {
        id: "wilsons",
        title: "Wilson's Theorem",
        formulas: [
          {
            id: "wilson-theorem",
            title: "Wilson's Theorem",
            latex: "(p-1)! \\equiv (p-1) \\pmod{p}",
            notes: "For prime p. Equivalently, (p-1)! + 1 is divisible by p",
          },
        ],
      },
      {
        id: "chinese-remainder",
        title: "Chinese Remainder Theorem",
        formulas: [
          {
            id: "crt",
            title: "Chinese Remainder Theorem",
            latex: "M \\bmod N = a r_2 x + b r_1 y",
            notes: "N = ab, gcd(a,b) = 1, M mod a = r₁, M mod b = r₂, ax + by = 1",
          },
        ],
      },
    ],
  },
  {
    id: "permutations-combinations",
    title: "Permutations & Combinations",
    subsections: [
      {
        id: "core-pc",
        title: "Core Formulas",
        formulas: [
          {
            id: "factorial",
            title: "Factorial",
            latex: "n! = n(n-1)(n-2)\\cdots1, \\qquad 0! = 1! = 1",
          },
          {
            id: "permutation",
            title: "Permutation",
            latex: "{}^nP_r = \\frac{n!}{(n-r)!}",
          },
          {
            id: "combination",
            title: "Combination",
            latex: "{}^nC_r = \\frac{n!}{(n-r)!\\; r!} \\qquad {}^nC_r = {}^nC_{n-r} \\qquad \\sum_{k=0}^{n} {}^nC_k = 2^n",
          },
        ],
      },
      {
        id: "arrangements",
        title: "Arrangements",
        formulas: [
          {
            id: "row-arrangement",
            title: "Row Arrangement",
            latex: "n \\text{ distinct items in a row: } n!",
          },
          {
            id: "repeated-arrangement",
            title: "Arrangement with Repetition",
            latex: "\\frac{n!}{a!\\, b!\\, c!}",
            notes: "n items with a of type 1, b of type 2, c of type 3",
          },
          {
            id: "circular-arrangement",
            title: "Circular Arrangement",
            latex: "\\text{Circular: } (n-1)! \\qquad \\text{Necklace: } \\frac{(n-1)!}{2}",
          },
        ],
      },
      {
        id: "integral-solutions",
        title: "Integral Solutions",
        formulas: [
          {
            id: "positive-solutions",
            title: "Positive Integer Solutions",
            latex: "x_1 + x_2 + \\cdots + x_n = s: \\quad {}^{s-1}C_{n-1}",
          },
          {
            id: "nonneg-solutions",
            title: "Non-negative Integer Solutions",
            latex: "x_1 + x_2 + \\cdots + x_n = s: \\quad {}^{n+s-1}C_{n-1}",
          },
        ],
      },
      {
        id: "derangements",
        title: "Derangements",
        formulas: [
          {
            id: "derangement-formula",
            title: "Derangement Formula",
            latex: "D_n = n!\\left(\\frac{1}{0!} - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\cdots + \\frac{(-1)^n}{n!}\\right)",
          },
        ],
      },
      {
        id: "sum-permutations",
        title: "Sum of All Permutations",
        formulas: [
          {
            id: "sum-perm-formula",
            title: "Sum of All Permutations",
            latex: "\\text{Sum} = (n-1)! \\times (\\text{sum of digits}) \\times \\underbrace{111\\cdots1}_{n}",
          },
        ],
      },
    ],
  },
  {
    id: "probability-bayes",
    title: "Probability & Bayes' Theorem",
    subsections: [
      {
        id: "basic-probability",
        title: "Basic Definitions",
        formulas: [
          {
            id: "prob-basic",
            title: "Basic Probability",
            latex: "P(A) = \\frac{\\text{Favourable outcomes}}{\\text{Total outcomes}} \\qquad 0 \\leq P(A) \\leq 1 \\qquad P(A) + P(A') = 1",
          },
          {
            id: "prob-union",
            title: "Addition Rule",
            latex: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
          },
          {
            id: "prob-independent",
            title: "Independent Events",
            latex: "P(A \\cap B) = P(A) \\cdot P(B)",
          },
        ],
      },
      {
        id: "conditional-prob",
        title: "Conditional Probability",
        formulas: [
          {
            id: "conditional",
            title: "Conditional Probability",
            latex: "P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}",
          },
        ],
      },
      {
        id: "total-probability",
        title: "Law of Total Probability",
        formulas: [
          {
            id: "total-prob",
            title: "Law of Total Probability",
            latex: "P(A) = P(A \\mid B)\\,P(B) + P(A \\mid B')\\,P(B')",
          },
        ],
      },
      {
        id: "bayes-theorem",
        title: "Bayes' Theorem",
        formulas: [
          {
            id: "bayes",
            title: "Bayes' Theorem",
            latex: "P(B \\mid A) = \\frac{P(A \\mid B) \\cdot P(B)}{P(A)}",
            notes: "P(A|B) = likelihood, P(B) = prior, P(A) = marginal, P(B|A) = posterior",
          },
        ],
      },
    ],
  },
];

// Flatten all formulas for search
export function getAllFormulas(): {
  formula: Formula;
  sectionTitle: string;
  subsectionTitle: string;
  sectionId: string;
}[] {
  const result: {
    formula: Formula;
    sectionTitle: string;
    subsectionTitle: string;
    sectionId: string;
  }[] = [];

  for (const section of sections) {
    for (const subsection of section.subsections) {
      for (const formula of subsection.formulas) {
        result.push({
          formula,
          sectionTitle: section.title,
          subsectionTitle: subsection.title,
          sectionId: section.id,
        });
      }
    }
  }

  return result;
}
