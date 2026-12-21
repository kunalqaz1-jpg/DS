import { SessionStudyNotes } from '../types';

export const DATA_SQL_STATS_NOTES: Record<string, SessionStudyNotes> = {
  // ── Module 3: Data Collection, Cleaning, Visualization & EDA (dcv-01..15) ──
  'dcv-01': {
    overview:
      'NumPy provides fast, contiguous, homogeneous N-dimensional arrays (`ndarray`) that power Pandas, SciPy, scikit-learn, and deep learning.',
    topicNotes: [
      {
        topic: 'Arrays & Creation Helpers',
        explanation:
          'Build arrays via `np.array(...)`, `np.zeros((r,c))`, `np.ones(...)`, `np.arange(start, stop, step)`, and `np.linspace(start, stop, n)`.',
      },
      {
        topic: 'Core Attributes (`dtype`, `shape`, `ndim`)',
        explanation:
          '`shape` shows axis dimensions, `ndim` counts axes, and `dtype` defines exact numeric storage (`float32`, `float64`, `int64`).',
      },
      {
        topic: 'Vectorized Computation',
        explanation:
          'Operations like `arr * 2 + 5` execute inside compiled C loops rather than slow Python bytecode loops—often 10×–100× faster.',
      },
    ],
    keyTakeaways: [
      'Mixing a float inside an integer list silently upcasts the whole NumPy array to `float64`.',
      'Inspect `.shape` and `.dtype` first whenever debugging numeric code.',
    ],
    commonMistake:
      'Using Python `for` loops to multiply NumPy arrays element-by-element instead of vectorized expressions.',
  },
  'dcv-02': {
    overview:
      'Indexing, boolean masking, and broadcasting let you filter subsets and align shapes cleanly without duplicating data in memory.',
    topicNotes: [
      {
        topic: '1D / 2D Indexing & Slicing',
        explanation:
          'Select row/col slices with `X[row_slice, col_slice]`. Slices return *views* sharing underlying memory—use `.copy()` when mutating safely.',
      },
      {
        topic: 'Boolean Masking',
        explanation:
          'Build element-wise masks (`(arr > 10) & (arr < 50)` using `&`/`|`/`~` with parentheses) to extract matching values cleanly.',
      },
      {
        topic: 'Broadcasting Rules',
        explanation:
          'NumPy compares shapes right-to-left: dimensions match when equal or when one equals `1`. Example: `(100, 3) - (3,)` subtracts each column mean effortlessly.',
      },
    ],
    keyTakeaways: [
      'Always parenthesize compound boolean masks (`(a > 0) & (b < 5)`).',
      'Basic slicing produces a view; fancy/boolean indexing returns a copy.',
    ],
    commonMistake:
      'Using Python `and`/`or` inside NumPy masks instead of bitwise `&`/`|`, triggering `ValueError`.',
  },
  'dcv-03': {
    overview:
      'Linear algebra operations, axis aggregations, and array reshaping underpin every ML algorithm from Linear Regression to neural layers.',
    topicNotes: [
      {
        topic: 'Matrix Multiplication (`@`, `np.dot`)',
        explanation:
          'Use `@` (or `np.matmul`) for true matrix multiplication `(m×n) @ (n×p) -> (m×p)`. `*` performs element-wise multiplication.',
      },
      {
        topic: 'Transpose, Reshape & Stacking',
        explanation:
          '`.T` swaps axes; `.reshape(-1, 1)` infers one dimension automatically; `np.vstack`/`np.hstack` concatenate rows or columns.',
      },
      {
        topic: 'Axis Aggregations',
        explanation:
          '`axis=0` collapses down rows (returns one stat per column); `axis=1` collapses across columns (returns one stat per row).',
      },
    ],
    keyTakeaways: [
      'Remember `axis=0` = column-wise summary, `axis=1` = row-wise summary.',
      'Check inner shapes match before every `@` matrix product.',
    ],
    commonMistake:
      'Confusing element-wise `*` with matrix multiplication `@` on 2D arrays.',
  },
  'dcv-04': {
    overview:
      'Pandas loads tabular files into labeled DataFrames and gives rapid structural audits before any cleaning or modeling begins.',
    topicNotes: [
      {
        topic: '`read_csv()` & `read_excel()`',
        explanation:
          'Configure `sep`, `encoding`, `parse_dates`, `usecols`, and `na_values` upfront to load cleaner, smaller DataFrames.',
      },
      {
        topic: '`chunksize` for Large Files',
        explanation:
          'Pass `chunksize=50_000` to stream huge CSVs as an iterator of chunks when the full file exceeds available RAM.',
      },
      {
        topic: '`info()` & `describe()` Audit',
        explanation:
          '`df.info()` reveals row count, non-null counts, dtypes, and RAM footprint. `df.describe(include="all")` summarizes numeric quartiles plus categorical counts/tops.',
      },
    ],
    keyTakeaways: [
      'Always check `df.shape`, `df.info()`, `df.head()`, and `df.isna().sum()` right after loading.',
      'Use `usecols=` and Parquet format for faster repeat reads.',
    ],
    commonMistake:
      'Loading multi-GB CSVs whole and ignoring silently mis-typed numeric columns stored as `object`.',
  },
  'dcv-05': {
    overview:
      'Real-world datasets live across SQL databases, APIs, and multiple tables—Pandas connects and merges them with explicit join checks.',
    topicNotes: [
      {
        topic: 'SQL, URLs & JSON APIs',
        explanation:
          'Read database tables directly via `pd.read_sql_query()`, public tables/CSVs from URLs, and nested JSON objects via `pd.json_normalize()`.',
      },
      {
        topic: '`merge()` vs `concat()`',
        explanation:
          '`concat()` stacks DataFrames vertically (`axis=0`) or horizontally (`axis=1`) by index. `merge()` performs SQL-style key joins (`inner`, `left`, `right`, `outer`).',
      },
      {
        topic: '`pathlib` File Handling',
        explanation:
          'Pair `Path("data/raw").glob("*.csv")` with `pd.concat()` to load partitioned daily exports reliably across OSes.',
      },
    ],
    keyTakeaways: [
      'Pass `validate="many_to_one"` to `df.merge()` to catch accidental duplicate keys.',
      'Log row counts before and after every join.',
    ],
    commonMistake:
      'Ignoring duplicate join keys that silently multiply row counts (fan-out) and inflate SUM/revenue totals.',
  },
  'dcv-06': {
    overview:
      'Handling missing values requires diagnosing *why* data is missing before deciding whether to drop, impute, or add a missingness flag.',
    topicNotes: [
      {
        topic: 'Detecting Nulls (`isna`, `dropna`, `fillna`)',
        explanation:
          'Measure missing % per column (`df.isna().mean() * 100`). Drop rows/columns only when safe; impute skewed numerics with median, symmetric with mean, categories with mode or `"Unknown"`.',
      },
      {
        topic: 'Forward Fill (`ffill`) & Backward Fill (`bfill`)',
        explanation:
          'Ideal for ordered time series (e.g., carrying forward last known stock price) after sorting strictly by timestamp.',
      },
      {
        topic: 'MCAR, MAR & MNAR Mechanisms',
        explanation:
          'MCAR: missing completely at random; MAR: depends on other observed columns; MNAR: depends on the missing value itself (e.g., high earners skipping income)—MNAR warrants an explicit `is_missing` indicator.',
      },
    ],
    keyTakeaways: [
      'Fit imputers ONLY on training data to avoid leaking test statistics.',
      'Consider keeping a binary `col_was_missing` feature when missingness carries signal.',
    ],
    commonMistake:
      'Filling numeric nulls blindly with `0`, which distorts averages and creates fake outliers.',
  },
  'dcv-07': {
    overview:
      'Detecting extreme outliers and correcting wrong data types keeps statistical summaries, plots, and distance-based ML models trustworthy.',
    topicNotes: [
      {
        topic: 'Boxplot, Z-Score & IQR Detection',
        explanation:
          'Boxplots flag points beyond whiskers (`Q1 - 1.5*IQR`, `Q3 + 1.5*IQR`) robustly even on skewed data; Z-score (`|z| > 3`) works best on roughly normal features.',
      },
      {
        topic: 'Winsorization (Capping) & Log Transform',
        explanation:
          'Clip extreme tails with `.clip(lower, upper)` to keep row count intact, or apply `np.log1p()` to compress right-skewed income/sales distributions.',
      },
      {
        topic: 'Type Conversions (`astype`)',
        explanation:
          'Cast strings to `category`, `float`, `int`, or `datetime` (`pd.to_numeric(..., errors="coerce")`) to shrink memory and unlock correct sorting/math.',
      },
    ],
    keyTakeaways: [
      'Always verify whether an outlier is a data-entry typo or a genuine rare event (like fraud).',
      'Use `errors="coerce"` to inspect unparseable string entries safely.',
    ],
    commonMistake:
      'Blindly deleting every outlier flagged by IQR without asking whether it matters to the business outcome.',
  },
  'dcv-08': {
    overview:
      'Duplicate records and inconsistent spelling ("Ahm", "ahmedabad", "Ahmedabad ") silently split groups and double-count KPIs.',
    topicNotes: [
      {
        topic: 'Detecting & Dropping Duplicates',
        explanation:
          'Inspect exact or key-based repeats via `df.duplicated(subset=["order_id"])`, then remove safely with `drop_duplicates(keep="last")` or `"first"`.',
      },
      {
        topic: 'Standardization & `replace()`',
        explanation:
          'Strip spaces, unify casing (`.str.strip().str.title()`), and map shorthand aliases via `.replace({"Blr": "Bengaluru"})`.',
      },
      {
        topic: 'Fuzzy Matching (Intro)',
        explanation:
          'Libraries like `rapidfuzz` compute edit similarity to cluster near-duplicate company/city spellings on dirty imports.',
      },
    ],
    keyTakeaways: [
      'Always normalize text casing/whitespace *before* calling `groupby()`, `merge()`, or `drop_duplicates()`.',
      'Inspect `.value_counts(dropna=False)` on every categorical column.',
    ],
    commonMistake:
      'Dropping duplicates blindly without sorting by timestamp first to keep the freshest record.',
  },
  'dcv-09': {
    overview:
      'Converting raw date strings to proper `datetime64` columns unlocks calendar features, time-based slicing, rolling windows, and resampling.',
    topicNotes: [
      {
        topic: '`pd.to_datetime()` & Components',
        explanation:
          'Use `.dt.year`, `.dt.month`, `.dt.day`, `.dt.dayofweek`, `.dt.quarter` to engineer seasonality features for ML.',
      },
      {
        topic: 'DatetimeIndex & Resampling',
        explanation:
          'Setting the timestamp as index lets you slice `"2026-01":"2026-03"` and aggregate with `.resample("W").mean()` or `.resample("ME").sum()`.',
      },
      {
        topic: 'Timezone Handling',
        explanation:
          'Localize naive timestamps carefully (`tz_localize`), then convert everything to `UTC` (`tz_convert("UTC")`) before joining across regions.',
      },
    ],
    keyTakeaways: [
      'Pass `dayfirst=True` when parsing European/Indian `DD/MM/YYYY` dates.',
      'For cyclical features (`month`, `hour`), sin/cos encoding preserves wrap-around continuity.',
    ],
    commonMistake:
      'Letting `DD/MM` strings parse silently as `MM/DD`, swapping months and days.',
  },
  'dcv-10': {
    overview:
      'Matplotlib is Python\'s foundational plotting engine—pick the chart type that matches the variable relationship, then label clearly.',
    topicNotes: [
      {
        topic: 'Core Plot Types',
        explanation:
          'Line plots track trends over time; bar charts compare categories; scatter plots inspect two numeric relationships; histograms show a single variable\'s distribution.',
      },
      {
        topic: 'Titles, Labels & Legends',
        explanation:
          'Every chart needs a descriptive title, axis labels *with units*, readable ticks, and a legend only when multiple series appear.',
      },
      {
        topic: 'Object-Oriented API (`fig, ax`)',
        explanation:
          'Prefer `fig, ax = plt.subplots()` over global `plt.plot()` so styling scales cleanly to dashboards and multi-panel figures.',
      },
    ],
    keyTakeaways: [
      'Start bar chart y-axes at `0` so bar heights stay proportional and honest.',
      'Remove clutter (redundant borders/spines) so the data stands out.',
    ],
    commonMistake:
      'Presenting unlabeled plots or truncating bar chart baselines, misleading readers visually.',
  },
  'dcv-11': {
    overview:
      'Session 11 builds publication-quality Matplotlib figures using subplot grids, purposeful visual styling, dual axes (when justified), direct annotations, and crisp high-DPI exports.',
    topicNotes: [
      {
        topic: 'Subplots & Layout Grids',
        explanation:
          'Create structured multi-chart figures via `fig, axes = plt.subplots(rows, cols, figsize=(10, 4), constrained_layout=True)` (or `plt.tight_layout()`). Use `sharex`/`sharey` to keep comparisons honest on matching scales, and `GridSpec` when one hero chart should span wider than supporting panels.',
        syntax: 'fig, axes = plt.subplots(1, 2, figsize=(10, 4), constrained_layout=True)',
      },
      {
        topic: 'Styling & Multi-Axis Plots',
        explanation:
          'Apply consistent color palettes, line styles (`--`, `:`), subtle gridlines (`alpha=0.25`), and top/right spine removal (`ax.spines["top"].set_visible(False)`). Create a secondary y-axis via `ax2 = ax.twinx()` ONLY when two related series genuinely require different units (e.g., revenue vs. conversion %), and color-match each y-label to its line to prevent confusion.',
        syntax: 'ax2 = ax.twinx(); ax2.set_ylabel("Margin %", color="#0B57D0")',
      },
      {
        topic: 'Annotations & Saving High-DPI PNGs',
        explanation:
          'Call out peaks, launches, or anomalies directly on the canvas with `ax.annotate("Promo launch", xy=(x, y), xytext=(x2, y2), arrowprops=...)` and reference lines (`ax.axhline`/`ax.axvline`). Export crisp report-ready assets using `fig.savefig("chart.png", dpi=300, bbox_inches="tight")` — or `.svg`/`.pdf` for infinitely sharp vector slides.',
        syntax: 'fig.savefig("report_chart.png", dpi=300, bbox_inches="tight")',
      },
    ],
    keyTakeaways: [
      'Always use `fig, axes = plt.subplots(...)` instead of global `plt.subplot()` for maintainable multi-panel code.',
      'Use `dpi=300` and `bbox_inches="tight"` so saved PNG titles and axis labels never clip.',
      'Annotate the "so what?" directly on the chart instead of forcing readers to hunt through paragraphs.',
    ],
    commonMistake:
      'Calling `plt.show()` *before* `fig.savefig(...)` (which can save a blank white image), or overusing dual y-axes when two stacked subplots tell the story more honestly.',
  },
  'dcv-12': {
    overview:
      'Seaborn wraps Matplotlib with smart statistical defaults, Pandas DataFrame integration, and cohesive themes for rapid exploratory plotting.',
    topicNotes: [
      {
        topic: 'Axes-Level vs Figure-Level APIs',
        explanation:
          'Axes-level functions (`histplot`, `boxplot`, `scatterplot`) draw onto a single `ax=` inside Matplotlib subplots. Figure-level functions (`displot`, `catplot`, `relplot`) own the whole `FacetGrid` for easy `col=`/`row=` small multiples.',
      },
      {
        topic: 'Distribution & Categorical Plots',
        explanation:
          '`histplot`/`kdeplot` show shape and skewness; `boxplot`/`violinplot` compare subgroup medians and spread; `countplot` summarizes category frequencies.',
      },
      {
        topic: 'Themes & Palettes',
        explanation:
          '`sns.set_theme(style="whitegrid")` improves readability instantly; pick colorblind-safe palettes like `"colorblind"` or `"viridis"`.',
      },
    ],
    keyTakeaways: [
      'Use `hue=` to add a clean third categorical dimension to almost any Seaborn chart.',
      'Use axes-level calls when combining charts inside `plt.subplots()`.',
    ],
    commonMistake:
      'Passing `ax=` to a figure-level function (`relplot`, `catplot`, `displot`)—they ignore `ax=` and spawn a new figure.',
  },
  'dcv-13': {
    overview:
      'Multivariate Seaborn plots expose feature correlations, clusters, linear trends, and subgroup interactions in a few lines of code.',
    topicNotes: [
      {
        topic: 'Pairplot & Correlation Heatmap',
        explanation:
          '`sns.pairplot(df, hue="target")` previews pairwise scatter relationships; `sns.heatmap(corr, annot=True, center=0, cmap="coolwarm")` spotlights strongly correlated numeric columns.',
      },
      {
        topic: '`relplot`, `catplot`, `displot` & `jointplot`',
        explanation:
          'Use `relplot` for numeric trends split by facets, `catplot` for grouped summaries, and `jointplot` to inspect a scatter/hexbin alongside marginal histograms.',
      },
      {
        topic: 'Trend Bars & Confidence Intervals',
        explanation:
          '`sns.barplot` and `sns.lineplot` plot group means with bootstrapped 95% confidence intervals automatically (configurable via `errorbar=`).',
      },
    ],
    keyTakeaways: [
      'Always set `center=0` on diverging correlation heatmaps.',
      'Sample large datasets before running `pairplot()` so rendering stays fast and readable.',
    ],
    commonMistake:
      'Running `.corr()` without `select_dtypes("number")` on newer Pandas versions, raising a `ValueError`.',
  },
  'dcv-14': {
    overview:
      'Exploratory Data Analysis investigates distributions, anomalies, and relationships systematically to form testable modeling hypotheses.',
    topicNotes: [
      {
        topic: 'Univariate Analysis',
        explanation:
          'Study one column at a time: numeric mean/median/skew/outliers (histograms, boxplots) and categorical balance/rare levels (value counts, bar charts).',
      },
      {
        topic: 'Bivariate Analysis',
        explanation:
          'Compare pairs: numeric vs numeric (scatter, correlation), categorical vs numeric (boxplot, grouped median), categorical vs categorical (crosstab, stacked bars).',
      },
      {
        topic: 'Multivariate Interactions',
        explanation:
          'Layer `hue`, facets, and heatmaps to spot Simpson\'s paradox, interaction terms, and collinear predictors.',
      },
    ],
    keyTakeaways: [
      'Start every EDA section with a clear question, show one chart, and record a 1-sentence takeaway.',
      'Look specifically for target leakage features that wouldn\'t exist at prediction time.',
    ],
    commonMistake:
      'Generating 30 random charts with no written observations or actionable next steps.',
  },
  'dcv-15': {
    overview:
      'Auto-EDA tools accelerate first-pass audits, setting up the Superstore Sales Kaggle case study cleanly.',
    topicNotes: [
      {
        topic: 'Auto-EDA Tools',
        explanation:
          '`ydata-profiling` (formerly Pandas Profiling), `Sweetviz`, and `D-Tale` generate interactive HTML summaries of missingness, distributions, duplicates, and correlations in seconds.',
      },
      {
        topic: 'Interpreting Reports Safely',
        explanation:
          'Focus on high-missing columns, constant columns, high cardinality IDs, suspicious duplicates, and unexpected correlations with the target.',
      },
      {
        topic: 'Superstore Sales Case Study Setup',
        explanation:
          'Frame questions across sales, profit margin, discounts, regional performance, and customer segments—watch how high discounts erode profitability.',
      },
    ],
    keyTakeaways: [
      'Use Auto-EDA for speed, then verify key insights manually with focused queries and plots.',
      'Do not run heavy HTML profilers on raw un-sampled multi-million-row tables.',
    ],
    commonMistake:
      'Trusting Auto-EDA warnings blindly without checking business definitions (e.g., valid zero discounts vs nulls).',
  },

  // ── Module 4: Working with Databases / SQL (db-01..19) ──
  'db-01': {
    overview:
      'Relational databases organize structured records into linked tables enforced by schemas, keys, and SQL (Structured Query Language).',
    topicNotes: [
      {
        topic: 'Tables, Primary & Foreign Keys',
        explanation:
          'A Primary Key uniquely identifies every row in a table; a Foreign Key points to a Primary Key in another table to preserve referential integrity.',
      },
      {
        topic: 'SQL Sub-Languages (DDL, DML, DQL)',
        explanation:
          'DDL defines structure (`CREATE`, `ALTER`, `DROP`); DML modifies rows (`INSERT`, `UPDATE`, `DELETE`); DQL queries data (`SELECT`).',
      },
    ],
    keyTakeaways: [
      'Always inspect table schemas and key relationships before writing multi-table joins.',
      'Normalization reduces redundant updates; analytics warehouses may denormalize for faster reads.',
    ],
    commonMistake:
      'Joining two tables on non-unique name strings instead of stable numeric ID keys.',
  },
  'db-02': {
    overview:
      'Well-designed `CREATE TABLE` schemas enforce data quality directly inside the database engine.',
    topicNotes: [
      {
        topic: 'Schema Design & Data Types',
        explanation:
          'Pick exact types: `INT` for IDs/counts, `DECIMAL(10,2)` for exact money (never float!), `VARCHAR`/`TEXT` for strings, `DATE`/`TIMESTAMP` for time.',
      },
      {
        topic: 'Constraints',
        explanation:
          '`PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK (amount >= 0)`, and `DEFAULT` stop invalid rows at write time.',
      },
    ],
    keyTakeaways: [
      'Store monetary values as `DECIMAL`/`NUMERIC`, never floating-point `FLOAT`.',
      'Enforce critical invariants in DB constraints, not just frontend forms.',
    ],
    commonMistake:
      'Leaving dates stored as plain text strings (`"03-04-2026"`), which breaks range filtering and chronological sorting.',
  },
  'db-03': {
    overview:
      'DML statements add, edit, and remove table rows—always guard mutations carefully with exact `WHERE` conditions.',
    topicNotes: [
      {
        topic: 'INSERT Single & Multiple Rows',
        explanation:
          'Always list explicit column names (`INSERT INTO t (a, b) VALUES ...`) so future column additions never break existing scripts.',
      },
      {
        topic: 'Safe UPDATE & DELETE',
        explanation:
          'Run a matching `SELECT` first with the exact same `WHERE` filter to preview affected rows before executing `UPDATE` or `DELETE`—preferably inside a transaction.',
      },
    ],
    keyTakeaways: [
      'Preview with `SELECT COUNT(*)` before modifying production data.',
      'Soft deletes (`is_active = FALSE`) protect historical audit trails.',
    ],
    commonMistake:
      'Running `UPDATE` or `DELETE` without a `WHERE` clause and wiping or overwriting every row in the table.',
  },
  'db-04': {
    overview:
      '`SELECT` reads tabular subsets, renames columns cleanly for stakeholders, removes duplicates, and caps output previews.',
    topicNotes: [
      {
        topic: 'Explicit Columns & Aliases',
        explanation:
          'Select only needed columns rather than `SELECT *`. Rename outputs clearly using `AS` aliases.',
      },
      {
        topic: 'DISTINCT & LIMIT',
        explanation:
          '`DISTINCT` deduplicates the entire selected tuple; `LIMIT N` previews top rows quickly (use `ORDER BY` for deterministic results).',
      },
    ],
    keyTakeaways: [
      'Avoid `SELECT *` in production queries and ETL pipelines.',
      '`DISTINCT` is applied across ALL selected columns combined, not just the first column.',
    ],
    commonMistake:
      'Expecting `LIMIT 10` without `ORDER BY` to return the same 10 rows every time.',
  },
  'db-05': {
    overview:
      '`WHERE` filters rows before grouping using comparison operators, ranges, membership lists, and pattern wildcards.',
    topicNotes: [
      {
        topic: 'Operators, AND/OR, BETWEEN & IN',
        explanation:
          '`BETWEEN` is inclusive on both ends; `IN (...)` replaces long `OR` chains. Wrap `OR` clauses in parentheses when mixed with `AND`.',
      },
      {
        topic: 'LIKE Pattern Matching',
        explanation:
          '`%` matches zero or more characters; `_` matches exactly one character. Prefix matches (`\'A%\'`) can use B-tree indexes; leading wildcards (`\'%a\'`) trigger full table scans.',
      },
    ],
    keyTakeaways: [
      '`AND` binds tighter than `OR`—always parenthesize mixed logic.',
      'Check `NULL` with `IS NULL` / `IS NOT NULL`, never `= NULL`.',
    ],
    commonMistake:
      'Writing `WHERE col = NULL` (always evaluates to unknown/false) instead of `WHERE col IS NULL`.',
  },
  'db-06': {
    overview:
      '`ORDER BY` sorts final result sets deterministically across one or multiple columns. (Portal lists S7 before S6; normalized here.)',
    topicNotes: [
      {
        topic: 'ASC / DESC & Tie-Breakers',
        explanation:
          'Default sort is ascending (`ASC`). Add a unique key (e.g., `order_id ASC`) as the final sort column for stable pagination.',
      },
      {
        topic: 'NULL Ordering',
        explanation:
          'Different SQL engines sort `NULL`s first or last—use `NULLS LAST` explicitly where supported (PostgreSQL, DuckDB).',
      },
    ],
    keyTakeaways: [
      '`ORDER BY` runs near the very end of SQL execution, so it can reference `SELECT` aliases.',
      'Always pair `LIMIT` with `ORDER BY` for reproducible Top-N queries.',
    ],
    commonMistake:
      'Assuming database storage order is reliable without an explicit `ORDER BY`.',
  },
  'db-07': {
    overview:
      'Aggregate functions collapse multiple rows into single KPI metrics (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`).',
    topicNotes: [
      {
        topic: 'Core Aggregations',
        explanation:
          'Compute row totals, revenue sums, averages, and extremes directly in SQL rather than transferring raw rows to Python.',
      },
      {
        topic: 'NULL Behavior (`COUNT(*)` vs `COUNT(col)`)',
        explanation:
          '`COUNT(*)` counts every row including `NULL`s; `COUNT(col)`, `SUM`, `AVG`, `MIN`, `MAX` skip `NULL`s silently.',
      },
    ],
    keyTakeaways: [
      'Use `COUNT(DISTINCT customer_id)` for unique buyers.',
      'Wrap nullable numerics in `COALESCE(col, 0)` when missing should dilute `AVG()`.',
    ],
    commonMistake:
      'Forgetting that `AVG(discount)` skips `NULL` rows, overstating average discount per order.',
  },
  'db-08': {
    overview:
      '`GROUP BY` rolls rows into dimension buckets; `HAVING` filters those aggregated buckets after grouping.',
    topicNotes: [
      {
        topic: 'Logical Execution Order',
        explanation:
          '`FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`. Knowing this instantly explains why aliases aren\'t valid in `WHERE`.',
      },
      {
        topic: 'WHERE vs HAVING',
        explanation:
          'Filter individual raw rows with `WHERE` *before* aggregation (faster!); filter computed metrics like `SUM(amount) > 50000` with `HAVING` *after*.',
      },
    ],
    keyTakeaways: [
      'Every non-aggregated column in `SELECT` must appear in `GROUP BY`.',
      'Push row-level filters into `WHERE` so less data enters the grouping step.',
    ],
    commonMistake:
      'Putting an aggregate function like `SUM(sales) > 1000` inside `WHERE` instead of `HAVING`.',
  },
  'db-09': {
    overview:
      'JOINs recombine normalized tables horizontally by matching shared keys while controlling whether unmatched rows survive.',
    topicNotes: [
      {
        topic: 'INNER, LEFT & RIGHT JOIN',
        explanation:
          '`INNER JOIN` keeps only matched keys; `LEFT JOIN` keeps every left-table row (filling unmatched right cols with `NULL`); `RIGHT JOIN` mirrors it.',
      },
      {
        topic: 'Anti-Join Pattern',
        explanation:
          '`LEFT JOIN ... WHERE right_table.id IS NULL` finds customers with zero orders or orphaned records cleanly.',
      },
    ],
    keyTakeaways: [
      'Standardize on `LEFT JOIN` over `RIGHT JOIN` for readability.',
      'Place right-table filters inside the `ON` clause to preserve unmatched left rows.',
    ],
    commonMistake:
      'Putting `WHERE right_table.status = \'paid\'` after a `LEFT JOIN`, silently converting it into an `INNER JOIN`.',
  },
  'db-10': {
    overview:
      'Advanced joins handle full comparisons, table hierarchies (`SELF JOIN`), and multi-hop relational analytics safely.',
    topicNotes: [
      {
        topic: 'FULL OUTER & SELF JOIN',
        explanation:
          '`FULL OUTER JOIN` preserves unmatched rows from both sides. A `SELF JOIN` aliases one table twice (e.g., `employees e LEFT JOIN employees m ON e.manager_id = m.emp_id`).',
      },
      {
        topic: 'Diagnosing Fan-Out Duplicates',
        explanation:
          'Check row counts after each join in multi-table queries—joining two 1-to-many tables accidentally creates a Cartesian explosion per key.',
      },
    ],
    keyTakeaways: [
      'Pre-aggregate detail tables in CTEs *before* joining at a higher grain.',
      'Always compare `COUNT(*)` before and after joining.',
    ],
    commonMistake:
      'Summing revenue after joining orders to line items AND shipments without deduplicating granularity.',
  },
  'db-11': {
    overview:
      'Subqueries nest one query inside another to filter against dynamic thresholds or test record existence.',
    topicNotes: [
      {
        topic: 'Scalar, List & Correlated Subqueries',
        explanation:
          'Scalar returns one value (`> (SELECT AVG(amount) ...)`); list feeds `IN`; correlated references the outer row (often replaceable by faster joins or window functions).',
      },
      {
        topic: 'EXISTS vs IN',
        explanation:
          '`EXISTS` short-circuits on the first matching row and stays immune to `NULL` traps that break `NOT IN (...)`.',
      },
    ],
    keyTakeaways: [
      'Never use `NOT IN (subquery)` if the subquery might return any `NULL`—use `NOT EXISTS`.',
      'Prefer CTEs over deeply nested subqueries for readability.',
    ],
    commonMistake:
      'Getting zero rows back from `NOT IN` because a single `NULL` appeared inside the subquery list.',
  },
  'db-12': {
    overview:
      'Common Table Expressions (`WITH`) break complex SQL pipelines into readable, reusable, top-to-bottom named steps.',
    topicNotes: [
      {
        topic: 'Chained CTE Pipelines',
        explanation:
          'Define step 1 (`WITH clean_orders AS (...)`), then step 2 referencing step 1, finishing with a clean final `SELECT`.',
      },
      {
        topic: 'Recursive CTEs (Intro)',
        explanation:
          'Useful for traversing org charts, category trees, or generating continuous date spines with an anchor + recursive union member.',
      },
    ],
    keyTakeaways: [
      'Debug complex analytics queries by selecting from intermediate CTEs one by one.',
      'Great CTE naming mirrors business logic (`paid_orders`, `monthly_cohorts`).',
    ],
    commonMistake:
      'Adding a trailing comma after the last CTE right before the final `SELECT`.',
  },
  'db-13': {
    overview:
      'Window functions calculate rankings and group statistics *without* collapsing individual rows like `GROUP BY` does. (Note: final portal bullet marked `TODO_VERIFY`.)',
    topicNotes: [
      {
        topic: 'OVER() & PARTITION BY',
        explanation:
          '`PARTITION BY` divides rows into logical groups (similar to `GROUP BY`) while preserving full row detail. `ORDER BY` sets order inside each window.',
      },
      {
        topic: 'ROW_NUMBER vs RANK vs DENSE_RANK',
        explanation:
          'For tied scores `[100, 100, 90]`: `ROW_NUMBER()` gives `1, 2, 3`; `RANK()` gives `1, 1, 3` (skips 2); `DENSE_RANK()` gives `1, 1, 2` (no gaps).',
      },
      {
        topic: 'TODO_VERIFY Portal Bullet',
        explanation:
          'The final bullet line under Session 13 in the TOPS portal screenshot was clipped at the bottom edge—re-capture to confirm if any extra window topic was listed.',
      },
    ],
    keyTakeaways: [
      'Filter window outputs by wrapping the query in a CTE (`WHERE rnk <= 2`).',
      'Window functions run *after* `WHERE`, `GROUP BY`, and `HAVING`.',
    ],
    commonMistake:
      'Attempting `WHERE DENSE_RANK() OVER (...) <= 2` directly inside `WHERE` (invalid in standard SQL).',
  },
  'db-14': {
    overview:
      'Analytic offset and framing window functions power time-series deltas, cumulative running totals, and moving averages right in SQL.',
    topicNotes: [
      {
        topic: 'LAG() & LEAD()',
        explanation:
          '`LAG(col, 1)` reads the prior row\'s value (ideal for MoM growth); `LEAD(col, 1)` peeks ahead. Pass a default value as the 3rd argument to avoid `NULL`s.',
      },
      {
        topic: 'Running Totals & Moving Averages',
        explanation:
          '`SUM(rev) OVER (ORDER BY day ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` accumulates running totals; `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` builds a 7-row rolling average.',
      },
    ],
    keyTakeaways: [
      'Use `ROWS BETWEEN` (physical rows) rather than default `RANGE` when tied dates exist.',
      'Always handle zero denominators with `NULLIF(prev_val, 0)` when computing % change.',
    ],
    commonMistake:
      'Forgetting `NULLIF(..., 0)` in growth formulas and hitting divide-by-zero errors.',
  },
  'db-15': {
    overview:
      'Combining SQL engines with Python lets databases do heavy filtering/joining while Pandas handles modeling, statistics, and plotting.',
    topicNotes: [
      {
        topic: '`sqlite3` Lifecycle',
        explanation:
          'Open connections using `with sqlite3.connect("db.sqlite") as conn:` and commit writes explicitly when modifying tables.',
      },
      {
        topic: 'Pandas `read_sql_query()`',
        explanation:
          'Load filtered SQL directly into DataFrames using parameter placeholders (`params=(region,)`), never raw string formatting.',
      },
    ],
    keyTakeaways: [
      'Push heavy `WHERE` filters and `GROUP BY` down to SQL before pulling data into Pandas memory.',
      'Parameterization prevents both SQL injection and quoting syntax bugs.',
    ],
    commonMistake:
      'Interpolating user input into SQL strings with Python f-strings (`f"... WHERE name = \'{x}\'"`).',
  },
  'db-16': {
    overview:
      'Sales analysis project combining grouping, window share-of-revenue, and retention metrics to drive business decisions.',
    topicNotes: [
      {
        topic: 'Revenue Trends & Top Products',
        explanation:
          'Aggregate monthly revenue, compute category share (`SUM(rev) / SUM(SUM(rev)) OVER ()`), and surface Pareto top-20% SKUs.',
      },
      {
        topic: 'Repeat-Buyer & Cohort Queries',
        explanation:
          'Track first purchase month per customer in a CTE, then measure returning orders in months +1, +2, +3.',
      },
    ],
    keyTakeaways: [
      'Always distinguish gross revenue vs net revenue (after discounts & returns).',
      'Lead every analytical report with 3 concrete business takeaways.',
    ],
    commonMistake:
      'Counting cancelled/refunded orders inside total sales revenue.',
  },
  'db-17': {
    overview:
      'HR analytics project measuring department headcount, attrition rates, salary bands, and tenure patterns.',
    topicNotes: [
      {
        topic: 'Conditional Attrition Rate',
        explanation:
          'Use `AVG(CASE WHEN status = \'Left\' THEN 1.0 ELSE 0.0 END)` inside `GROUP BY department` to compute clean percentages.',
      },
      {
        topic: 'Salary & Tenure Distributions',
        explanation:
          'Segment pay medians via `NTILE(4)` quartiles or `CASE` bands and check promotion wait times.',
      },
    ],
    keyTakeaways: [
      'Watch integer division (`1 / 2 == 0` in SQLite/Postgres)—multiply by `100.0` explicitly.',
      'Report both absolute headcount and % attrition so tiny teams don\'t mislead.',
    ],
    commonMistake:
      'Comparing raw averages across departments with wildly different sizes or seniority mixes.',
  },
  'db-18': {
    overview:
      'Consolidate the classic SQL interview patterns so you can reason cleanly on whiteboards and live coding rounds.',
    topicNotes: [
      {
        topic: 'Classic Interview Patterns',
        explanation:
          'Nth highest salary (`DENSE_RANK`), finding duplicates (`GROUP BY ... HAVING COUNT(*) > 1`), anti-joins (`LEFT JOIN ... IS NULL`), and gaps-and-islands consecutive days.',
      },
      {
        topic: 'Window vs GROUP BY Trade-Offs',
        explanation:
          'Use `GROUP BY` when you want one summary row per bucket; use window functions when each detail row needs to keep its own columns alongside group metrics.',
      },
    ],
    keyTakeaways: [
      'Clarify tie-handling and `NULL` rules out loud before writing the first line of SQL.',
      'Explain logical execution order cleanly when asked about `WHERE` vs `HAVING`.',
    ],
    commonMistake:
      'Using `OFFSET 1 LIMIT 1` for second-highest salary without thinking about tied top earners.',
  },
  'db-19': {
    overview:
      'Apply end-to-end SQL cleaning and ranking on the Zomato Bangalore Restaurants Kaggle dataset (unnumbered case-study row in portal).',
    topicNotes: [
      {
        topic: 'Exploratory Profiling',
        explanation:
          'Inspect missing ratings (`NEW`, `-`, `NULL`), parse string costs (`"1,200"`), and standardize cuisine strings.',
      },
      {
        topic: 'Neighborhood & Cost Ranking',
        explanation:
          'Always filter out tiny sample sizes (`HAVING COUNT(*) >= 30`) before ranking average restaurant ratings.',
      },
    ],
    keyTakeaways: [
      'Combine volume (`COUNT(*)`) alongside average rating to avoid 1-restaurant outliers dominating rankings.',
      'Clean raw text strings into proper numeric types before running `AVG()`.',
    ],
    commonMistake:
      'Ranking neighborhoods with only 1–2 restaurants at the top due to missing minimum-sample thresholds.',
  },

  // ── Module 5: Essential Statistics & Mathematics (stat-01..12) ──
  'stat-01': {
    overview:
      'Statistics separates real signal from random noise and classifies variable scales so you pick the right summary metric and test.',
    topicNotes: [
      {
        topic: 'Descriptive vs Inferential',
        explanation:
          'Descriptive stats summarize the observed dataset (mean, median, charts). Inferential stats generalize conclusions from a sample to a broader population with uncertainty bounds.',
      },
      {
        topic: 'Measurement Scales',
        explanation:
          'Nominal (unordered labels like city), Ordinal (ranked like Low/Med/High), Discrete (counts), Continuous (real numbers like height/salary).',
      },
    ],
    keyTakeaways: [
      'Never average nominal numeric IDs (like zip codes or customer IDs).',
      'Always understand variable scale before picking encoders or hypothesis tests.',
    ],
    commonMistake:
      'Treating ordinal codes (`1=Poor, 5=Excellent`) as strictly equal-interval numbers without checking assumptions.',
  },
  'stat-02': {
    overview:
      'Central tendency summarizes where a distribution centers—choose the measure that matches skewness and data type.',
    topicNotes: [
      {
        topic: 'Mean, Median & Mode',
        explanation:
          'Mean is arithmetic average (sensitive to extremes); Median is the 50th percentile (robust to outliers); Mode is the most frequent value (works for categories).',
      },
      {
        topic: 'Outlier Sensitivity',
        explanation:
          'Adding one billionaire to a room of engineers sends mean income soaring while median income barely budges.',
      },
    ],
    keyTakeaways: [
      'Symmetric numeric -> Mean; skewed numeric -> Median; categorical -> Mode.',
      'Report Mean *and* Median together to spot skewness immediately.',
    ],
    commonMistake:
      'Using mean salary or mean house price as the "typical" value in heavily right-skewed datasets.',
  },
  'stat-03': {
    overview:
      'Two datasets with identical averages can behave completely differently—variance and standard deviation quantify spread around the mean.',
    topicNotes: [
      {
        topic: 'Variance vs Standard Deviation',
        explanation:
          'Variance averages squared deviations from the mean (penalizes big errors heavily, squared units). Standard deviation takes the square root, returning original data units.',
      },
      {
        topic: 'Population vs Sample (`ddof=1`)',
        explanation:
          'Divide by `n - 1` (Bessel correction) for sample estimates to avoid systematically underestimating population variance.',
      },
    ],
    keyTakeaways: [
      'Low std dev = tightly clustered/consistent; high std dev = wide spread/volatile.',
      'NumPy `np.std` defaults to `ddof=0`; Pandas `.std()` defaults to `ddof=1`.',
    ],
    commonMistake:
      'Forgetting the `ddof` default mismatch between NumPy (`0`) and Pandas (`1`).',
  },
  'stat-04': {
    overview:
      'Skewness measures distribution asymmetry—it tells you which tail stretches longer and which summary metrics or transforms to use.',
    topicNotes: [
      {
        topic: 'Symmetrical, Right & Left Skew',
        explanation:
          'Symmetrical: `Mean ≈ Median ≈ Mode`. Right-skewed (income, clicks): long tail right, `Mode < Median < Mean`. Left-skewed (retirement age): long tail left, `Mean < Median < Mode`.',
      },
      {
        topic: 'Impact on Modeling',
        explanation:
          'Tree models handle skew effortlessly; linear/distance models benefit from `log1p`, Box-Cox, or Yeo-Johnson transforms.',
      },
    ],
    keyTakeaways: [
      'Absolute skewness > 1 typically signals notable skew worth inspecting.',
      'Visualizing a histogram beats relying solely on a single skew number.',
    ],
    commonMistake:
      'Applying `np.log(x)` directly to data containing zeros (use `np.log1p(x)` instead).',
  },
  'stat-05': {
    overview:
      'Sampling studies a representative subset when measuring the whole population is impractical—bias ruins estimates even at huge sample sizes.',
    topicNotes: [
      {
        topic: 'Population vs Sample & Sampling Types',
        explanation:
          'Random sampling gives every unit equal chance; Stratified sampling preserves key group proportions; Cluster samples whole groups; Systematic picks every k-th row.',
      },
      {
        topic: 'Sampling Bias',
        explanation:
          'Selection bias, survivorship bias (only looking at surviving companies), and non-response bias skew conclusions regardless of sample size.',
      },
    ],
    keyTakeaways: [
      'In ML, always use `stratify=y` inside `train_test_split` for imbalanced classification.',
      'Quality/representativeness beats raw sample volume.',
    ],
    commonMistake:
      'Assuming a huge biased sample (e.g., 100k voluntary online clicks) beats a smaller random sample.',
  },
  'stat-06': {
    overview:
      'Hypothesis testing and A/B tests quantify whether an observed difference is likely real or explainable by random chance.',
    topicNotes: [
      {
        topic: 'H0, H1, Alpha & p-Value',
        explanation:
          'Null (`H0`) assumes no effect. If `p-value < alpha` (commonly `0.05`), reject `H0`. Remember: `p` is the probability of data this extreme *assuming H0 is true*, NOT `P(H0 true)`.',
      },
      {
        topic: 'Type I vs Type II Errors & A/B Tests',
        explanation:
          'Type I (false positive, rate α) rejects a true null; Type II (false negative, rate β) misses a real effect. Always check statistical significance *and* practical effect size.',
      },
    ],
    keyTakeaways: [
      'Fix sample size and stopping rules *before* starting an A/B test (avoid peeking!).',
      'Huge samples make tiny useless differences statistically "significant"—check effect size.',
    ],
    commonMistake:
      'Misinterpreting `p = 0.03` as "there is a 97% chance my new feature works."',
  },
  'stat-07': {
    overview:
      'Correlation quantifies how tightly two numeric variables move together (`-1` to `+1`), never whether one causes the other.',
    topicNotes: [
      {
        topic: 'Pearson vs Spearman',
        explanation:
          'Pearson measures *linear* co-movement and is sensitive to outliers. Spearman ranks values first, capturing *monotonic* curved trends robustly.',
      },
      {
        topic: 'Correlation vs Causation',
        explanation:
          'Confounding variables (e.g., hot weather driving both ice cream sales and drownings) create strong spurious correlations. Proving causation requires controlled experiments (A/B tests) or causal inference.',
      },
    ],
    keyTakeaways: [
      'Always scatter-plot correlated variables—Anscombe\'s Quartet proves identical `r` can hide wildly different shapes.',
      'Zero Pearson `r` does not rule out a strong U-shaped relationship.',
    ],
    commonMistake:
      'Concluding causation purely from a high correlation coefficient in observational logs.',
  },
  'stat-08': {
    overview:
      'Probability models uncertainty mathematically and sets the foundation for classification likelihoods, loss functions, and Bayesian reasoning.',
    topicNotes: [
      {
        topic: 'Core Rules',
        explanation:
          'Probabilities lie in `[0, 1]`. Addition: `P(A or B) = P(A)+P(B)-P(A and B)`. Multiplication: `P(A and B) = P(A)*P(B|A)` (simplifies to `P(A)*P(B)` only if independent).',
      },
      {
        topic: 'Conditional Probability `P(A | B)`',
        explanation:
          'Restricts the sample space to cases where `B` already happened—crucial for churn, fraud, and diagnostic tests.',
      },
    ],
    keyTakeaways: [
      'Mutually exclusive events cannot be independent (if both have non-zero probability).',
      'Always check independence before multiplying probabilities.',
    ],
    commonMistake:
      'Confusing `P(A | B)` with `P(B | A)` (the prosecutor\'s fallacy).',
  },
  'stat-09': {
    overview:
      'The Gaussian (normal) bell curve underpins Z-scores, confidence intervals, and the Central Limit Theorem for sample means.',
    topicNotes: [
      {
        topic: 'Empirical Rule (68–95–99.7%)',
        explanation:
          'Within ±1σ lies ~68% of values; ±2σ holds ~95%; ±3σ holds ~99.7%—making `|z| > 3` rare under normality.',
      },
      {
        topic: 'Z-Scores',
        explanation:
          '`z = (x - μ) / σ` expresses how many standard deviations away from the mean a point sits, putting different units on one shared scale.',
      },
    ],
    keyTakeaways: [
      'StandardScaler converts features into Z-scores (mean 0, std 1).',
      'The Central Limit Theorem makes sample *means* approximately normal at large `n` even when raw data is skewed.',
    ],
    commonMistake:
      'Assuming Linear Regression requires every input feature `X` to be normally distributed (only residuals matter for p-values/CIs).',
  },
  'stat-10': {
    overview:
      'Bayes\' theorem flips conditional probabilities, updating a prior belief cleanly as new evidence arrives.',
    topicNotes: [
      {
        topic: 'Formula & Intuition',
        explanation:
          '`P(A|B) = P(B|A) * P(A) / P(B)`. Multiply prior `P(A)` by likelihood `P(B|A)`, then normalize by total evidence `P(B)`.',
      },
      {
        topic: 'Base-Rate Neglect (Rare Events)',
        explanation:
          'Even a 99%-accurate test produces mostly false positives when the disease is very rare (e.g., 0.1% prevalence)—always factor in the prior!',
      },
    ],
    keyTakeaways: [
      'Bayes\' theorem powers Naive Bayes spam filters and Bayesian A/B testing.',
      'Posterior = normalized (Prior × Likelihood).',
    ],
    commonMistake:
      'Ignoring low base rates (priors) when interpreting high test sensitivity.',
  },
  'stat-11': {
    overview:
      'Vectors represent data points in feature space; dot products and cosine similarity measure how closely two vectors align.',
    topicNotes: [
      {
        topic: 'Vectors, Norms & Dot Product',
        explanation:
          'Each dataset row is a feature vector. L2 norm `||v||` measures length; dot product `a · b = sum(a_i * b_i)` combines alignment and magnitude.',
      },
      {
        topic: 'Cosine Similarity',
        explanation:
          '`(a · b) / (||a|| * ||b||)` ranges from `-1` to `+1`, ignoring vector length—ideal for comparing document embeddings in NLP and RAG.',
      },
    ],
    keyTakeaways: [
      'Unit-normalized vectors turn cosine similarity into a single fast dot product.',
      'Transpose `(m×n).T` flips matrix dimensions to `(n×m)`.',
    ],
    commonMistake:
      'Comparing unnormalized embedding vectors by Euclidean distance when text length differs sharply.',
  },
  'stat-12': {
    overview:
      'Vectorized matrix notation expresses entire datasets and regression predictions in one compact equation: `y_hat = Xw + b`.',
    topicNotes: [
      {
        topic: 'Matrix Multiplication Shapes',
        explanation:
          '`(m × n)` times `(n × p)` yields `(m × p)`—inner dimensions (`n`) must always match. Order matters (`AB ≠ BA` generally).',
      },
      {
        topic: 'OLS Normal Equation Intuition',
        explanation:
          'Minimizing squared residuals directly yields `w = (XᵀX)⁻¹ Xᵀy`, solving linear weights in closed form for small feature counts.',
      },
    ],
    keyTakeaways: [
      'Always add a column of `1`s to `X` if incorporating the intercept term `b` inside matrix `w`.',
      'Use `np.linalg.pinv` (pseudo-inverse) instead of raw `inv` for numerical stability when features are collinear.',
    ],
    commonMistake:
      'Using matrix inversion on millions of rows or thousands of features instead of switching to Gradient Descent.',
  },
};
