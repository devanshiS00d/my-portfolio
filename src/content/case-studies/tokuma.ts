import type { Section } from '../case-study'

// Text uses "double quotes" here because a lot of it contains apostrophes (can't, isn't).
// Diagrams: put your files in public/projects/tokuma/ and add src: '/projects/tokuma/diagram-1.png'
// to each figure. Until then, a dashed box shows where each one goes.

export const tokumaCaseStudy: Section[] = [
  {
    title: "overview",
    blocks: [
      {
        type: "text",
        lead: "Tokuma scores projects on circularity, translates that score into investor metrics (NPV, IRR, ROI, payback), and publishes a QR-linked transparency page for each product.",
        text: "I built the v1 prototype, then audited my own engine against a standards-based spec. That audit drove a v2 redesign around mass balance, data-quality grading and traceable reporting.",
      },
      {
        type: "callout",
        text: "Most circularity scores can't be checked. I wanted every number to trace back to real material, a quality grade and its source.",
      },
    ],
  },
  {
    title: "the problem",
    blocks: [
      {
        type: "list",
        items: [
          { text: "Circularity tools collapse company data into one 0–100 score that investors can't verify." },
          { text: "Data quality varies wildly, but audited measurements and rough guesses are displayed the same way." },
          { text: "Material data rarely balances: what goes in should equal what comes out, plus anything left in storage." },
          { text: "At fund level, material passed between portfolio companies gets counted twice." },
        ],
      },
      {
        type: "text",
        lead: "Users:",
        text: "investors, fund managers, auditors, and the public (via QR scan).",
      },
    ],
  },
  {
    title: "system design",
    blocks: [
      { type: "subheading", text: "3.1 architecture" },
      {
        type: "figure",
        label: "Diagram 1 — UML component diagram",
        caption: "Client, engine and data layers. The engine never imports React or Supabase.",
      },
      { type: "subheading", text: "key decisions" },
      {
        type: "list",
        items: [
          {
            title: "Pure engine modules.",
            text: "All the maths lives in framework-free functions, so it's testable in isolation and swappable. A Python model can replace any insight rule behind the insights(projects) → Insight[] contract without changing the UI.",
          },
          {
            title: "Offline-first.",
            text: "A seeded local store makes the demo work with no backend. Supabase is a drop-in switch controlled by two environment variables.",
          },
          {
            title: "Versioned methodology.",
            text: "A score_weights table records which weights produced each score, so a printed QR page can always be traced to its method.",
          },
        ],
      },
      { type: "subheading", text: "3.2 domain model" },
      {
        type: "figure",
        label: "Diagram 2 — UML class diagram, v1",
        caption: "A project composed of materials, waste, lifecycle, financial and environmental data.",
      },
      {
        type: "figure",
        label: "Diagram 3 — UML class diagram, v2",
        caption: "Every figure becomes a Metric with a unit, year, quality grade and evidence.",
      },
      {
        type: "text",
        lead: "The main change from v1 to v2: a number is no longer a bare number.",
        text: "It becomes a Metric that carries its unit, quality grade, year and evidence. This one type change is what makes the whole system traceable.",
      },
    ],
  },
  {
    title: "data pipeline",
    blocks: [
      { type: "subheading", text: "4.1 current pipeline (v1)" },
      {
        type: "figure",
        label: "Diagram 4 — UML activity diagram, v1",
        caption: "Full intake or Quick Intake → score → financial analysis → portfolio → insights, recommendations, dashboard and QR page.",
      },
      { type: "subheading", text: "engineering details" },
      {
        type: "list",
        items: [
          {
            title: "Audit trail by design.",
            text: "Every pillar returns its input terms alongside its score, so the breakdown modal shows the actual calculation rather than a second implementation of it.",
          },
          {
            title: "One source of truth for finance.",
            text: "NPV, IRR, payback and ROI are all derived from one cash-flow array, so they can't contradict each other.",
          },
          {
            title: "Honest recommendations.",
            text: "Each suggested score gain (\"+3.2 pts\") comes from re-running the engine on a modified copy, not from an estimate.",
          },
          {
            title: "Transparent estimation.",
            text: "Quick Intake turns 8 answers into a fully scoreable project, lists every derived field with its basis, and labels the project as estimated.",
          },
        ],
      },
      { type: "subheading", text: "4.2 redesigned pipeline (v2)" },
      {
        type: "figure",
        label: "Diagram 5 — UML activity diagram with swimlanes, v2",
        caption: "Ingestion, validation, reconciliation, metrics and reporting. Flows that don't balance within ±5% get a trust-weighted correction, and any remaining gap is flagged as unaccounted.",
      },
      { type: "subheading", text: "4.3 key flows" },
      {
        type: "figure",
        label: "Diagram 6 — UML sequence diagram: Quick Intake",
        caption: "8 values in, every assumption shown for review before the project is scored and saved.",
      },
      {
        type: "figure",
        label: "Diagram 7 — UML sequence diagram: public QR scan",
        caption: "Row-level security allows public reads; financials are blocked by policy.",
      },
      {
        type: "figure",
        label: "Diagram 8 — UML state diagram: a figure's data-quality lifecycle, v2",
        caption: "Q5 self-reported → Q1 third-party audited. Q3–Q5 display as a range, Q1–Q2 as a single value.",
      },
    ],
  },
  {
    title: "data visualization",
    blocks: [
      { type: "subheading", text: "principles" },
      {
        type: "list",
        numbered: true,
        items: [
          { title: "Show the shape, not just the total.", text: "A weighted average can let a 98 hide a 58." },
          { text: "Never show more precision than the data has." },
          { text: "Colour shouldn't be required to read a chart." },
        ],
      },
      { type: "subheading", text: "what I built and designed" },
      {
        type: "table",
        columns: ["View", "Encoding", "Why"],
        rows: [
          ["Score breakdown", "Pillar bars + term table", "Users can see exactly where the score comes from"],
          ["Financial", "Cumulative cash-flow line, scenario controls", "Payback is visible where the line crosses zero"],
          ["Material flow ledger (v2)", "Sankey: inflows → company → outflows, in tonnes", "Shows where the loop leaks"],
          ["Portfolio scatter (v2)", "Y = circularity profile, dot size = deal size, ring weight = resource risk, fill density = data quality", "Four variables, no colour needed"],
          ["Data quality (v2)", "Solid = Q1–2, hatched = Q3, outline = Q4–5. Ranges as whiskers", "Uncertainty is visible at a glance"],
          ["Materiality (v2)", "Dashed, labelled axis reading \"Not material\"", "Avoids showing an irrelevant dimension as a zero"],
          ["Trajectory (v2)", "Annual bars vs target markers; provisional points dashed", "Removes the false quarterly precision"],
        ],
      },
      {
        type: "text",
        lead: "Accessibility:",
        text: "the categorical palette was validated for colour-blind separation, contrast and lightness against the chart background. It has four fixed slots and never cycles colours.",
      },
      {
        type: "figure",
        label: "Portfolio scatter — before / after",
        caption: "The v2 encoding reads without colour.",
      },
    ],
  },
  {
    title: "testing",
    blocks: [
      { type: "subheading", text: "6.1 current suite (13 tests, Node test runner)" },
      { type: "text", lead: "The tests check invariants, not just example outputs." },
      {
        type: "list",
        items: [
          { text: "Pillar weights sum to exactly 1" },
          { text: "Every score stays within 0–100, overall and for each pillar" },
          { text: "The overall score equals the sum of its pillar contributions" },
          { text: "A perfect project scores 100 and an empty one scores 0" },
          { text: "Score bands cover 0–100 with no gaps" },
          { text: "NPV at the computed IRR is approximately 0" },
          { text: "NPV falls as the discount rate rises" },
          { text: "Payback year matches the point where cumulative cash turns positive" },
          { text: "IRR returns null when the cash flows never change sign" },
          { text: "Quick Intake produces a scoreable project and discloses at least 8 assumptions" },
        ],
      },
      { type: "subheading", text: "6.2 self-audit: what the tests didn't catch" },
      {
        type: "text",
        text: "I re-implemented the engine independently and ran it on the seed data.",
      },
      {
        type: "table",
        columns: ["Finding", "Measured"],
        rows: [
          ["Projects with no material flows outscored physical ones", "45.0 vs 42.8 average"],
          ["Points coming from non-circularity pillars", "30% of portfolio points"],
          ["Waste data imbalance", "10.3%, 10.6% and 18.6% unaccounted, against a ±5% target"],
          ["Inputs counted twice", "Recyclability had a 7.0% effective weight, the heaviest single input"],
          ["Unit bug in Quick Intake", "Water and energy shown 1000× too high"],
        ],
      },
      {
        type: "callout",
        text: "The invariant tests proved the maths was internally consistent, but not that it was meaningful. v2 adds domain tests for that.",
      },
      { type: "subheading", text: "6.3 planned v2 tests" },
      {
        type: "list",
        items: [
          { title: "Balance closure:", text: "every physical project balances within ±5% or reports an explicit gap" },
          { title: "Deduplication invariance:", text: "fund totals don't change when material moves between portfolio companies" },
          { title: "Range propagation:", text: "uncertainty ranges narrow as data quality improves" },
          { title: "Units:", text: "unit conversion round-trips exactly" },
          { title: "Solver equivalence:", text: "the new IRR matches bisection to within 1e-6 on all seed projects" },
          { title: "Materiality:", text: "dimensions marked non-material are never scored" },
        ],
      },
    ],
  },
  {
    title: "performance",
    blocks: [
      {
        type: "table",
        columns: ["Change", "Before", "After", "Gain"],
        rows: [
          ["IRR solver (Newton's method with a bisection fallback)", "400 NPV evaluations", "16", "25× fewer"],
          ["Cache the baseline score in recommendations", "14 score runs per project", "8", "43% fewer"],
          ["Unify finance logic", "2 separate ROI/payback paths", "1", "No disagreement possible"],
          ["Quick Intake", "~43 manual fields", "8 inputs", "~80% less input for a first score"],
        ],
      },
    ],
  },
  {
    title: "the innovation",
    blocks: [
      { type: "text", text: "Two reporting mechanisms are under university IP review:" },
      {
        type: "list",
        numbered: true,
        items: [
          {
            title: "Trust-weighted mass balance.",
            text: "The system makes material data add up, corrects less reliable figures more than reliable ones, and carries the uncertainty through to each investor's report as a range.",
          },
          {
            title: "Portfolio deduplication.",
            text: "Material moving between companies in the same fund is counted once, not twice.",
          },
        ],
      },
      { type: "callout", text: "Goal: make circularity reporting as checkable as financial accounting." },
    ],
  },
  {
    title: "results",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "13", label: "passing engine tests" },
          { value: "5", label: "defect classes found by self-audit" },
          { value: "25×", label: "fewer IRR evaluations" },
          { value: "43%", label: "fewer recommendation re-scores" },
        ],
      },
      {
        type: "list",
        items: [
          { text: "Live prototype with 7 seeded projects, QR transparency pages and investor-grade financial metrics" },
          { text: "13 passing engine tests, plus an independent audit that found 5 classes of defect" },
          { text: "A v2 architecture mapped to ISO 59020, WBCSD CTI, ESRS E5 and the EU Taxonomy" },
        ],
      },
    ],
  },
  {
    title: "reflections",
    blocks: [
      {
        type: "list",
        items: [
          { title: "Tests verify logic, not truth.", text: "Domain checks such as mass balance catch errors that unit tests can't." },
          { title: "The type system is a design tool.", text: "Changing number to Metric forced honesty into every layer." },
          { title: "Visualisation is part of being accurate.", text: "Ranges, \"not material\" states and provisional markers prevent misleading readings." },
        ],
      },
      {
        type: "text",
        lead: "Next:",
        text: "pilot with real company data, measure how far reconciliation closes the balance gaps, and ship the Sankey ledger.",
      },
    ],
  },
]
