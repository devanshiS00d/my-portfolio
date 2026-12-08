import type { Section } from '../case-study'

// Charts: put your screenshots in public/projects/wildfire/ and add
// src: '/projects/wildfire/error-vs-lead.png' (etc.) to each figure below.

export const wildfireCaseStudy: Section[] = [
  {
    title: "overview",
    blocks: [
      {
        type: "text",
        lead: "Burn Index estimates how hard a wildfire would be to contain if one started.",
        text: "I built a pipeline that turns 75,600 monthly weather records into station-level sequences and trains a Transformer to forecast Burn Index 1, 2 and 3 months ahead. Then I measured how quickly forecast skill decays with lead time.",
      },
      {
        type: "callout",
        text: "Forecast fire danger far enough ahead to be useful, and be honest about where the forecast is weak.",
      },
    ],
  },
  {
    title: "the problem",
    blocks: [
      {
        type: "list",
        items: [
          { text: "Fire danger is seasonal, but the dangerous cases are the departures from the season: unusually dry springs, prolonged droughts." },
          { text: "Simple forecasts like \"same as last month\" fall apart beyond a month, because they ignore the seasonal cycle." },
          { text: "Station data mixes very different climates, from desert to coastal forest, so a model can memorize locations instead of learning weather." },
          { text: "Time-series data leaks easily: random splits and careless scaling quietly inflate results." },
        ],
      },
      {
        type: "text",
        lead: "Users:",
        text: "fire managers planning staffing and prevention weeks to months in advance.",
      },
    ],
  },
  {
    title: "system design",
    blocks: [
      { type: "subheading", text: "3.1 pipeline structure" },
      {
        type: "text",
        lead: "Five stages: load and validate → engineer features → split and scale → build sequences → train and evaluate.",
        text: "Each stage has its own sanity checks before the next one runs.",
      },
      { type: "subheading", text: "key decisions" },
      {
        type: "list",
        items: [
          {
            title: "Chronological split.",
            text: "Training covers 2000–2014, validation 2015–2017, testing 2018–2020. The model is always tested on years it has never seen, as in a real forecast.",
          },
          {
            title: "Leakage-safe scaling.",
            text: "Scalers are fit on training rows only, then applied to every split.",
          },
          {
            title: "Per-station windows.",
            text: "Sequences are built separately for each station, so no input ever mixes two locations.",
          },
          {
            title: "Boundary-safe assignment.",
            text: "Each window is assigned to a split by the date of its last target month, so no target crosses a split boundary.",
          },
        ],
      },
      { type: "subheading", text: "3.2 features" },
      {
        type: "table",
        columns: ["Group", "Features", "Handling"],
        rows: [
          ["Fire danger", "Burn Index (past values), Energy Release Component", "Past Burn Index is a legitimate input, since it's known at forecast time"],
          ["Moisture", "100-hr and 1000-hr fuel moisture, humidity (min/max), specific humidity, precipitation", "Standardized"],
          ["Heat and air", "Min/max temperature, vapor pressure deficit, wind speed", "Standardized"],
          ["Vegetation", "Vegetation index", "Standardized"],
          ["Circular", "Month, wind direction, aspect", "Sine/cosine pairs, so December sits next to January and 359° next to 1°"],
          ["Static (removed)", "Latitude, longitude, elevation, slope", "Dropped after they appeared to let the model memorize stations"],
        ],
      },
    ],
  },
  {
    title: "data pipeline",
    blocks: [
      { type: "subheading", text: "steps" },
      {
        type: "list",
        numbered: true,
        items: [
          { title: "Load and validate:", text: "check shape (300 stations × 252 months), missing values, date range, and rows per station." },
          { title: "Explore:", text: "distributions, station time series, and correlations with Burn Index." },
          { title: "Engineer features:", text: "circular encodings, then select the final 19 features." },
          { title: "Split and scale:", text: "chronological split, with scalers fit on training data only." },
          { title: "Build sequences:", text: "6 months of inputs → Burn Index for the next 3 months, giving 73,200 windows." },
          { title: "Train and evaluate:", text: "Transformer vs. a persistence baseline, broken down by lead time." },
        ],
      },
      { type: "subheading", text: "engineering details" },
      {
        type: "list",
        items: [
          {
            title: "Assertions at every stage.",
            text: "Expected shapes (75,600 rows, 73,200 windows, 10,800 test windows) are asserted, so silent data problems stop the notebook instead of producing quietly wrong results.",
          },
          {
            title: "Verified windows.",
            text: "The first window is checked against the raw table, confirming its inputs are months 0–5 and its targets months 6–8.",
          },
          {
            title: "Reproducible training.",
            text: "The model and callbacks are rebuilt inside the training cell, so every run starts fresh and results can't mix runs.",
          },
          {
            title: "Real units.",
            text: "Predictions are converted back to Burn Index units before scoring, so errors mean something to the reader.",
          },
        ],
      },
      { type: "subheading", text: "model" },
      {
        type: "text",
        lead: "An encoder-only Transformer.",
        text: "Each month's features are projected to 64 dimensions, and a learned positional embedding tells the model the order of the months. Two encoder blocks follow, each with 4-head self-attention, a feed-forward layer, residual connections, layer normalization and dropout. The output is flattened into three linear outputs, one per lead time. The model has [93,443] parameters and was trained with Adam on MSE, using early stopping and learning-rate reduction.",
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
          { title: "Always compare against a baseline.", text: "A forecast number means little on its own." },
          { text: "Show where the model fails, not just its average score." },
          { text: "Plot forecasts on the dates they predict, so they line up with reality." },
        ],
      },
      {
        type: "table",
        columns: ["View", "Encoding", "Why"],
        rows: [
          ["Correlation ranking", "Sorted correlation list", "Showed moisture, not heat, drives fire danger"],
          ["Station history", "Burn Index over 21 years", "Revealed the strong annual cycle"],
          ["Training curves", "Train vs. validation loss by epoch", "Exposed rapid overfitting"],
          ["Error vs. lead time", "Model and persistence RMSE at 1, 2, 3 months", "The core result in one chart"],
          ["Predicted vs. actual", "Scatter per lead with a 1:1 line", "Showed predictions pulled toward the mean"],
          ["Station forecast", "Actual line with 1- and 3-month forecasts", "Showed timing captured but extremes missed"],
        ],
      },
      {
        type: "figure",
        label: "Error vs. lead time",
        caption: "Model and persistence RMSE at 1, 2 and 3 months.",
      },
      {
        type: "figure",
        label: "Predicted vs. actual",
        caption: "One scatter per lead time, with a 1:1 line.",
      },
      {
        type: "figure",
        label: "Station 1590 forecast",
        caption: "Actual Burn Index with 1- and 3-month forecasts.",
      },
      {
        type: "figure",
        label: "Training curves",
        caption: "Train vs. validation loss by epoch.",
      },
    ],
  },
  {
    title: "validation",
    blocks: [
      { type: "subheading", text: "6.1 checks built into the pipeline" },
      {
        type: "list",
        items: [
          { text: "The dataset has the expected 75,600 rows and 300 stations before anything else runs." },
          { text: "The first sequence matches the raw data exactly, in both inputs and targets." },
          { text: "Split sizes add up (51,600 / 10,800 / 10,800 = 73,200)." },
          { text: "Scaled training features have mean ≈ 0 and standard deviation ≈ 1." },
          { text: "The model produces output of the right shape before training starts." },
        ],
      },
      { type: "subheading", text: "6.2 self-audit: problems I caught" },
      {
        type: "table",
        columns: ["Finding", "What happened", "Fix"],
        rows: [
          ["Partial dataset", "The upload was cut off mid-file, so the notebook silently ran on 206 of 300 stations", "Loaded from cloud storage and asserted the exact shape"],
          ["Mixed training runs", "Re-running fit kept training the same model, inheriting a reduced learning rate", "Rebuilt the model and callbacks inside the training cell"],
          ["Stale plots", "Scatter plots came from a different run than the results table", "Regenerated all outputs from a single run"],
          ["Indentation bug", "Flattening inside the encoder loop removed the time axis and crashed attention", "Diagnosed from the tensor shape in the error"],
          ["Run-to-run variance", "Lead-1 R² ranged from 0.51 to 0.58 across runs", "Reported the variance; averaging over seeds is future work"],
        ],
      },
      {
        type: "callout",
        text: "A pipeline can run without errors and still be wrong. Shape assertions and baseline comparisons caught problems that a working notebook hid.",
      },
    ],
  },
  {
    title: "results",
    blocks: [
      {
        type: "stats",
        items: [
          { value: "0.58", label: "R² at 1 month" },
          { value: "0.71", label: "skill vs. persistence at 3 months" },
          { value: "+14%", label: "model error growth, 1 → 3 months" },
          { value: "+70%", label: "persistence error growth, 1 → 3 months" },
        ],
      },
      {
        type: "table",
        columns: ["Lead", "RMSE (model)", "RMSE (persistence)", "R²", "Skill vs. persistence"],
        rows: [
          ["1 month", "10.6", "13.3", "0.58", "0.37"],
          ["2 months", "11.6", "18.9", "0.50", "0.63"],
          ["3 months", "12.1", "22.6", "0.45", "0.71"],
        ],
      },
      {
        type: "list",
        items: [
          { text: "The model's error grew only modestly with lead time, while persistence error grew by about 70%." },
          { text: "The model's advantage over the baseline widened the further ahead it forecast." },
          { text: "Station forecasts captured the timing of the spring fire season at both 1- and 3-month leads." },
        ],
      },
    ],
  },
  {
    title: "key insights",
    blocks: [
      {
        type: "list",
        items: [
          {
            title: "Moisture beats heat.",
            text: "Fuel moisture and humidity correlated with Burn Index at about −0.86, while maximum temperature was only 0.20. Heat matters only when conditions are dry, which is why vapor pressure deficit (0.45) is more informative.",
          },
          {
            title: "Seasonality carries the long-range skill.",
            text: "The model knows the time of year, which explains its gentle decline. The open question is how much skill comes from current weather rather than the calendar. A climatology baseline would answer it.",
          },
          {
            title: "The model plays it safe.",
            text: "Predictions regress toward the mean: calm months are overpredicted and extreme months underpredicted, and the most dangerous conditions are exactly the ones it softens.",
          },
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
          { title: "Data integrity comes first.", text: "A truncated file produced plausible-looking results. Assertions are cheap insurance." },
          { title: "Baselines give numbers meaning.", text: "An RMSE of 12 only becomes a result next to persistence's 22.6." },
          { title: "Average accuracy can hide operational failure.", text: "For fire management, missing the extremes matters more than the overall score." },
        ],
      },
      {
        type: "text",
        lead: "Next:",
        text: "a climatology baseline, a loss that weights high Burn Index values, seed-averaged results, and drought indices as inputs.",
      },
    ],
  },
]
