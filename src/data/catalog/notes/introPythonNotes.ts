import { SessionStudyNotes } from '../types';

export const INTRO_PYTHON_NOTES: Record<string, SessionStudyNotes> = {
  // ── Module 1: Introduction to Data Science & Git/GitHub (ids-01..07) ──
  'ids-01': {
    overview:
      'Data Science extracts actionable decisions from raw, messy data by combining statistical reasoning, software engineering, and domain context.',
    topicNotes: [
      {
        topic: 'Core Pillars (Statistics, Programming, Domain Knowledge)',
        explanation:
          'Statistics validates whether patterns are real or random noise; programming automates collection, cleaning, and modeling at scale; domain knowledge defines the right target metric and prevents nonsense conclusions.',
      },
      {
        topic: 'Business Importance & Competitive Advantage',
        explanation:
          'Replacing gut-feel decisions with measurable experiments lowers risk, uncovers hidden customer segments, automates repetitive forecasting, and compounds value as proprietary data grows.',
      },
      {
        topic: 'Industry Applications (Healthcare Example)',
        explanation:
          'Predictive analytics flags high-risk readmissions early; personalized medicine matches treatments to genetic/biomarker profiles; medical imaging uses deep learning to assist radiologists in detecting anomalies faster.',
      },
    ],
    keyTakeaways: [
      'A brilliant model solving the wrong business question creates zero value.',
      'Start every project by defining the decision, metric, and baseline before writing code.',
    ],
    commonMistake:
      'Treating Data Science as only training ML algorithms while skipping problem framing and domain validation.',
  },
  'ids-02': {
    overview:
      'Every Data Science project follows an iterative lifecycle from business framing through deployment, with modern Generative AI assisting data synthesis and faster prototyping.',
    topicNotes: [
      {
        topic: 'Problem Definition & Data Collection',
        explanation:
          'Translate a business pain point into a measurable ML task (regression, classification, clustering). Collect inputs from relational databases (SQL), REST APIs, CSV/Parquet exports, or compliant web scraping.',
      },
      {
        topic: 'Data Preparation & Exploration (EDA)',
        explanation:
          'Fix nulls, duplicates, bad types, and outliers before exploring distributions, correlations, and subgroup differences. This phase typically consumes 60–70% of total project effort.',
      },
      {
        topic: 'Modeling & Evaluation (Intro)',
        explanation:
          'Fit a fast, simple baseline first (e.g., Linear/Logistic Regression), then iterate toward stronger models judged on unseen validation data using task-appropriate metrics.',
      },
      {
        topic: 'Generative AI in Data Science',
        explanation:
          'Generative AI (ChatGPT, DALL-E, Stable Diffusion) creates new text, images, code, or synthetic tabular rows. In DS workflows it helps generate synthetic minority-class samples, brainstorm engineered features, draft boilerplate scripts, and compare model candidates faster.',
      },
    ],
    keyTakeaways: [
      'The lifecycle is iterative: evaluation errors frequently send you back to data cleaning or feature engineering.',
      'Synthetic data must always be validated so it does not distort real-world distributions or leak test labels.',
    ],
    commonMistake:
      'Jumping straight to complex modeling before inspecting data quality or setting a simple baseline benchmark.',
  },
  'ids-03': {
    overview:
      'Git tracks every change made to your project locally as snapshots, while GitHub hosts those repositories online for backup, collaboration, and portfolio showcase.',
    topicNotes: [
      {
        topic: 'What is Git? (Local vs Remote Version Control)',
        explanation:
          'Git is a distributed version-control system installed on your machine. It stores complete history locally so you can commit, branch, and inspect diffs offline, then sync with a remote server like GitHub.',
      },
      {
        topic: 'Why DA/DS Teams Use Git',
        explanation:
          'Eliminates messy duplicates like final_v2_REAL.ipynb, makes experiments reproducible, enables parallel teamwork via branches, and integrates directly with CI/CD deployment platforms.',
      },
      {
        topic: 'What is GitHub?',
        explanation:
          'A cloud platform hosting Git repositories plus pull requests, code reviews, Issues/project boards, GitHub Actions automation, and open-source collaboration.',
      },
      {
        topic: 'Git Workflow Basics (Three Areas)',
        explanation:
          'Working Directory holds files you edit; Staging Area (index) selects exact changes for the next snapshot; Commit History stores permanent versioned commits synced via push (upload) and pull (download + merge).',
        syntax: 'Edit -> git add -> git commit -> git push',
      },
    ],
    keyTakeaways: [
      'Git is the tool on your laptop; GitHub is the cloud collaboration host.',
      'Staging lets you split mixed edits into clean, separate commits.',
    ],
    commonMistake:
      'Confusing git commit (local save) with git push (uploading commits to GitHub).',
  },
  'ids-04': {
    overview:
      'Install Git once, configure your author identity, and practice the five daily commands that power 90% of version control.',
    topicNotes: [
      {
        topic: 'Installing Git & PATH Setup',
        explanation:
          'Install via winget/Git-for-Windows, Homebrew on macOS, or apt on Linux. Adding Git to PATH makes the `git` CLI available inside every terminal and VS Code shell.',
        syntax: 'git --version',
      },
      {
        topic: 'Global Identity Config',
        explanation:
          'Every commit records an author name and email permanently in repository history—configure them globally once after installation.',
        syntax: 'git config --global user.name "Name" && git config --global user.email "you@mail.com"',
      },
      {
        topic: 'git init, .git Folder & git clone',
        explanation:
          '`git init` turns a local folder into a Git repo by creating the hidden `.git` database containing commits and branches. `git clone <url>` downloads an existing remote repo with its full history.',
      },
      {
        topic: 'Daily Core Commands',
        explanation:
          'Check state with `git status`, stage changes with `git add <file>`, save snapshots with `git commit -m "..."`, upload with `git push`, and sync remote changes with `git pull`.',
      },
      {
        topic: 'Atomic Commit Messages',
        explanation:
          'Bundle one logical change per commit with an imperative, specific message (e.g., "Impute missing income with median" instead of "update").',
      },
    ],
    keyTakeaways: [
      'Run `git status` frequently—it always tells you what is staged, unstaged, or untracked.',
      'Never delete the hidden `.git` folder unless you intentionally want to erase all version history.',
    ],
    commonMistake:
      'Using `git add .` blindly and accidentally committing `.env` files, cache folders, or massive raw CSVs.',
  },
  'ids-05': {
    overview:
      'A predictable folder structure lets teammates and hiring managers understand, reproduce, and run your Data Science repo in under two minutes.',
    topicNotes: [
      {
        topic: 'Why Structure Matters',
        explanation:
          'Clean separation between raw data, notebooks, reusable `.py` modules, trained artifacts, and reports prevents accidental overwrites of raw inputs and speeds up deployment.',
      },
      {
        topic: 'DA vs ML Folder Layouts',
        explanation:
          'Data Analytics repos group `data/raw/`, `data/processed/`, `notebooks/`, `scripts/`, `dashboards/`, and `reports/`. ML repos add `src/` for pipelines, `models/` or `saved_artifacts/` for serialized estimators, and clear entry points.',
      },
      {
        topic: '.gitignore Essentials',
        explanation:
          'List generated files, `.env` secrets, virtual environments (`.venv/`), `__pycache__/`, `.ipynb_checkpoints/`, raw large datasets, and binary model weights so Git stays lightweight and secure.',
      },
      {
        topic: 'Writing a Professional README',
        explanation:
          'Lead with the business problem, dataset source/link, key results/metrics, screenshot or visual, project structure tree, and exact setup + run commands.',
      },
    ],
    keyTakeaways: [
      'Treat `data/raw/` as read-only; write all cleaned outputs to `data/processed/`.',
      'Your `README.md` is the landing page recruiters actually read before opening a single notebook.',
    ],
    commonMistake:
      'Committing API keys or gigabyte CSV files directly to Git history—removing them later requires rewriting history.',
  },
  'ids-06': {
    overview:
      'Branches let you experiment safely in parallel without breaking the working `main` branch; Pull Requests turn merges into documented code reviews.',
    topicNotes: [
      {
        topic: 'main vs Feature Branches',
        explanation:
          '`main` always holds stable, reviewed code. Feature branches (e.g., `feature-EDA`, `fix-scaler-leakage`) isolate new experiments so failed ideas are easy to discard.',
      },
      {
        topic: 'Creating & Switching Branches',
        explanation:
          'List branches with `git branch`; create and switch in one step with `git checkout -b <name>` (or modern `git switch -c <name>`).',
        syntax: 'git checkout -b feature-EDA',
      },
      {
        topic: 'Merging & Merge Conflicts',
        explanation:
          'Fast-forward merges move the branch pointer ahead when no divergence exists; merge commits combine two histories. Conflicts arise when both branches edit the same lines—resolve by picking or blending the right code in VS Code merge editor, then stage and commit.',
      },
      {
        topic: 'Pull Requests & GitHub Flow',
        explanation:
          'GitHub Flow: Branch -> Commit -> Push -> Open Pull Request -> Review/Test -> Merge -> Delete branch. Open-source contributions add Fork -> Clone -> Branch -> PR.',
      },
    ],
    keyTakeaways: [
      'Keep feature branches short-lived and pull from `main` often to minimize merge conflicts.',
      'Resolve notebook JSON merge conflicts carefully or with `nbdime`.',
    ],
    commonMistake:
      'Working directly on `main` during team projects and overwriting a teammate\'s tested changes.',
  },
  'ids-07': {
    overview:
      'Ship polished, reproducible Data Science repositories that showcase end-to-end engineering, visuals, and live demos.',
    topicNotes: [
      {
        topic: 'Publishing Local Projects',
        explanation:
          'Create an empty GitHub repo, link it via `git remote add origin <url>`, and upload with `git push -u origin main`.',
      },
      {
        topic: 'Git LFS (Large File Storage)',
        explanation:
          'Git LFS replaces bulky datasets/models in Git commits with tiny text pointers while storing actual binary blobs separately.',
        syntax: 'git lfs install && git lfs track "*.parquet"',
      },
      {
        topic: 'Notebook Version Control (nbdime)',
        explanation:
          'Raw `.ipynb` files are verbose JSON including cell outputs and images. `nbdime` renders clean side-by-side code diffs and helps resolve notebook conflicts.',
      },
      {
        topic: 'Portfolio Showcase & GitHub Pages',
        explanation:
          'Pair notebooks with clear executive reports, exported plots, reusable scripts, and live links (Streamlit/Flask/Vercel). GitHub Pages hosts static portfolio sites directly from a repo branch.',
      },
    ],
    keyTakeaways: [
      'Clear outputs or commit concise notebooks so diffs remain readable.',
      'Link live demos directly at the top of your `README.md`.',
    ],
    commonMistake:
      'Uploading unorganized raw notebooks with broken local paths like `C:\\Users\\Me\\Desktop\\data.csv`.',
  },

  // ── Module 2: PYTHON FOR Data Science (py-01..26) ──
  'py-01': {
    overview:
      'Python is the lingua franca of Data Science because readable syntax meets a rich ecosystem of compiled libraries (NumPy, Pandas, scikit-learn, PyTorch).',
    topicNotes: [
      {
        topic: 'Why Python for Analytics',
        explanation:
          'Short, expressive code speeds up iteration, while C/C++-backed libraries deliver fast numerical computing without sacrificing readability.',
      },
      {
        topic: 'Python, Anaconda & Jupyter Setup',
        explanation:
          'Anaconda bundles Python, Conda environments, Jupyter, and core DS packages together; lightweight setups install Python + `venv` + VS Code Jupyter extension.',
      },
      {
        topic: '.py Scripts vs .ipynb Notebooks',
        explanation:
          'Notebooks (`.ipynb`) mix prose, code cells, and inline charts for exploration and demos. Scripts (`.py`) are better for reusable modules, automated jobs, Git diffs, and production APIs.',
      },
    ],
    keyTakeaways: [
      'Explore in `.ipynb`, then refactor stable logic into `.py` modules.',
      'Confirm the active Python interpreter/kernel version before installing packages.',
    ],
    commonMistake:
      'Installing packages with `pip` into a global Python interpreter while Jupyter runs a different virtual environment.',
  },
  'py-02': {
    overview:
      'Python uses whitespace indentation to define code blocks, binds variables dynamically at runtime, and favors readable `snake_case` naming.',
    topicNotes: [
      {
        topic: 'Indentation & Naming Conventions',
        explanation:
          'Use 4 spaces per indent level (never mix tabs and spaces). Follow PEP 8: `snake_case` for variables/functions, `PascalCase` for classes, `UPPER_SNAKE` for constants.',
      },
      {
        topic: 'Comments (# and Docstrings)',
        explanation:
          'Use `#` to explain *why* non-obvious logic exists. Use triple-quoted docstrings (`"""..."""`) directly under functions and classes so tools and IDEs display help.',
      },
      {
        topic: 'Dynamic Typing',
        explanation:
          'Variables do not need type declarations—names simply reference objects in memory. Optional type hints (`sales: float = 10.5`) improve readability and static checking.',
      },
    ],
    keyTakeaways: [
      'Avoid shadowing built-ins like `list`, `dict`, `sum`, or `id` as variable names.',
      'Write clear variable names (`net_sales` beats `ns2`).',
    ],
    commonMistake:
      'Mixing tabs and spaces, causing `IndentationError` or `TabError`.',
  },
  'py-03': {
    overview:
      'Understanding Python scalar types and explicit casting prevents silent string concatenation and calculation errors on raw datasets.',
    topicNotes: [
      {
        topic: 'Core Scalar Types',
        explanation:
          '`int` stores arbitrary-precision integers, `float` stores IEEE-754 decimals, `str` stores Unicode text, and `bool` stores `True`/`False` (subclass of `int`).',
      },
      {
        topic: 'type() & Explicit Casting',
        explanation:
          'Inspect runtime types with `type(x)` or `isinstance(x, (int, float))`. Convert raw inputs explicitly with `int()`, `float()`, `str()`, or `bool()`.',
        syntax: 'float("199.50")  # 199.5',
      },
      {
        topic: 'Truthy & Falsy Values',
        explanation:
          '`0`, `0.0`, `""`, `[]`, `{}`, `set()`, and `None` evaluate to `False` in conditions; non-empty values evaluate to `True`.',
      },
    ],
    keyTakeaways: [
      'Raw CSV/API values often arrive as strings—always cast before arithmetic.',
      'Strip currency symbols and commas (`"$1,200"`) before calling `float()`.',
    ],
    commonMistake:
      'Adding two numeric strings (`"10" + "20"` yields `"1020"`, not `30`).',
  },
  'py-04': {
    overview:
      'Strings are immutable Unicode sequences essential for cleaning messy names, categories, logs, and text columns.',
    topicNotes: [
      {
        topic: 'Essential Cleaning Methods',
        explanation:
          '`.strip()` removes leading/trailing spaces; `.lower()` / `.upper()` / `.title()` standardize casing; `.replace(old, new)` swaps substrings; `.split(delim)` tokenizes into lists.',
      },
      {
        topic: 'Indexing, Slicing & f-Strings',
        explanation:
          'Index from `0` (or `-1` from the end). Slice with `s[start:stop:step]`. Format readable outputs cleanly with f-strings (`f"{val:.2f}"`).',
        syntax: 's = " samsung-Mobile ".strip().replace("-", " ").title()',
      },
      {
        topic: 'Immutability Rule',
        explanation:
          'String methods never modify the original string in place—always reassign the returned string (`name = name.strip()`).',
      },
    ],
    keyTakeaways: [
      'Always chain `.strip()` before equality checks or grouping categorical labels.',
      'Use `"".join(parts)` instead of repeated `+=` inside loops.',
    ],
    commonMistake:
      'Calling `text.strip()` without saving the result back to a variable.',
  },
  'py-05': {
    overview:
      'Lists store ordered mutable collections; tuples store ordered immutable records ideal for fixed coordinates or dictionary keys.',
    topicNotes: [
      {
        topic: 'List Operations',
        explanation:
          '`.append(x)` adds one element at the end; `.extend(iterable)` merges multiple items; `.pop(i)` removes and returns an element. List comprehensions create transformed lists concisely.',
      },
      {
        topic: 'Tuple Immutability',
        explanation:
          'Tuples cannot be resized or reassigned after creation, making them slightly lighter and hashable (when contents are immutable) so they can act as dict keys or set members.',
      },
      {
        topic: 'Unpacking & Slicing',
        explanation:
          'Assign elements neatly in one line: `lat, lon = (23.02, 72.57)` or ignore unused positions with `_`.',
      },
    ],
    keyTakeaways: [
      'Use `list` when items change over time; use `tuple` for fixed structured records.',
      'Single-item tuples require a trailing comma: `(42,)`, not `(42)`.',
    ],
    commonMistake:
      'Confusing `.append([3, 4])` (nests a list) with `.extend([3, 4])` (adds each element).',
  },
  'py-06': {
    overview:
      'Dictionaries and sets rely on hash tables to deliver average O(1) key lookups, frequency counting, and fast deduplication.',
    topicNotes: [
      {
        topic: 'Dictionaries (Key-Value Maps)',
        explanation:
          'Store unique hashable keys mapped to arbitrary values. Read safely with `d.get(key, default)`. Iterate cleanly via `for k, v in d.items():`.',
      },
      {
        topic: 'Sets & Set Algebra',
        explanation:
          'Unordered collections of unique hashable elements supporting fast membership (`x in s`), union (`a | b`), intersection (`a & b`), difference (`a - b`), and symmetric difference (`a ^ b`).',
      },
    ],
    keyTakeaways: [
      'Convert lookup lists to `set` outside loops to turn O(n) scans into O(1) checks.',
      'Python 3.7+ guarantees dictionaries preserve insertion order.',
    ],
    commonMistake:
      'Accessing `d[missing_key]` directly instead of `d.get(missing_key)` and triggering `KeyError`.',
  },
  'py-07': {
    overview:
      'Conditional blocks route program execution dynamically based on boolean comparisons and compound logic.',
    topicNotes: [
      {
        topic: 'if / elif / else Chains',
        explanation:
          'Python checks branches top-to-bottom and runs only the first matching block. Order narrower/higher thresholds before broader ones.',
      },
      {
        topic: 'Logical Operators & Short-Circuiting',
        explanation:
          'Use `and`, `or`, and `not`. Short-circuit evaluation stops early—e.g., `if denom != 0 and total / denom > 2:` safely skips division when `denom == 0`.',
      },
      {
        topic: 'Chained Comparisons & Ternary',
        explanation:
          'Python reads `0 <= score <= 100` naturally. Concise inline selection uses `"Pass" if score >= 50 else "Fail"`.',
      },
    ],
    keyTakeaways: [
      'Use `is None` / `is not None` rather than `== None`.',
      'Flatten deeply nested `if` blocks using early returns or `elif`.',
    ],
    commonMistake:
      'Using `=` (assignment) instead of `==` (comparison), or overlapping `elif` conditions in the wrong order.',
  },
  'py-08': {
    overview:
      'Loops automate repetitive passes over rows, files, and API pages—paired with `enumerate()` and `zip()` for clean, readable iteration.',
    topicNotes: [
      {
        topic: 'for vs while Loops',
        explanation:
          '`for` iterates over known collections or ranges; `while` repeats until a dynamic condition turns false (always ensure state moves toward termination).',
      },
      {
        topic: 'break, continue & Loop Helpers',
        explanation:
          '`break` exits the loop immediately; `continue` skips straight to the next item. `enumerate(items, start=1)` yields index + value; `zip(a, b)` pairs elements across parallel sequences.',
      },
    ],
    keyTakeaways: [
      'Prefer vectorized NumPy/Pandas ops over Python loops for large numeric tables.',
      'Use `enumerate()` instead of manual `i = 0; i += 1` counters.',
    ],
    commonMistake:
      'Mutating a list (removing items) while iterating directly over it, which silently skips elements.',
  },
  'py-09': {
    overview:
      'Functions package reusable logic with clear inputs, defaults, return values, and isolated local state.',
    topicNotes: [
      {
        topic: 'def, Parameters & return',
        explanation:
          'Functions without an explicit `return` return `None`. Returning values keeps functions testable and composable compared to only calling `print()`.',
      },
      {
        topic: 'Positional, Keyword & Default Args',
        explanation:
          'Default parameters (`def calc(price, rate=0.1)`) simplify common calls. Passing keyword arguments (`rate=0.2`) improves readability at call sites.',
      },
      {
        topic: '*args & **kwargs',
        explanation:
          '`*args` collects extra positional args into a tuple; `**kwargs` collects extra keyword args into a dict for flexible wrappers.',
      },
    ],
    keyTakeaways: [
      'Keep each function focused on one clear job.',
      'Use `None` as the default for mutable collections (`def f(items=None):`).',
    ],
    commonMistake:
      'Using `def add_item(x, buf=[]):` — the default list is shared across every call!',
  },
  'py-10': {
    overview:
      'Functional helpers transform, filter, and reduce sequences concisely without explicit boilerplate loops. (Note: Sessions 10 & 11 are missing in the portal.)',
    topicNotes: [
      {
        topic: 'Lambda Functions',
        explanation:
          'Single-expression anonymous functions ideal for tiny inline keys like `sorted(rows, key=lambda r: r["sales"])`.',
      },
      {
        topic: 'map(), filter() & reduce()',
        explanation:
          '`map(fn, seq)` applies `fn` lazily to each item; `filter(pred, seq)` keeps items returning truthy; `functools.reduce(fn, seq, init)` folds items into one summary value.',
        syntax: 'list(map(str.strip, names))',
      },
    ],
    keyTakeaways: [
      'Prefer list comprehensions (`[f(x) for x in xs if p(x)]`) when they read clearer than nested `map`/`filter`.',
      'Use built-in `sum()`, `min()`, `max()`, `any()`, `all()` instead of `reduce()` for simple aggregations.',
    ],
    commonMistake:
      'Forgetting that `map()` and `filter()` return lazy single-use iterators in Python 3, not lists.',
  },
  'py-11': {
    overview:
      'Recursion solves self-similar problems by calling itself on smaller inputs until hitting a base case; scope rules determine where variable names live.',
    topicNotes: [
      {
        topic: 'Base Case & Call Stack',
        explanation:
          'Every recursive call pushes a frame onto the call stack. Without a terminating base case, Python halts with `RecursionError` (~1000 frames default).',
      },
      {
        topic: 'LEGB Scope Lookup',
        explanation:
          'Python resolves names in order: Local -> Enclosing (nested function) -> Global (module) -> Built-in. Modify outer module variables only explicitly with `global` (prefer returning values instead).',
      },
    ],
    keyTakeaways: [
      'Verify every recursive branch strictly reduces problem size toward the base case.',
      'Pass data through arguments and return values rather than mutating globals.',
    ],
    commonMistake:
      'Omitting or writing an unreachable base case, causing `RecursionError`.',
  },
  'py-12': {
    overview:
      'Reliable pipelines read and write text, CSV, and JSON files safely across operating systems using `pathlib` and context managers.',
    topicNotes: [
      {
        topic: 'open(), Modes & Context Managers',
        explanation:
          'Modes: `"r"` read, `"w"` overwrite, `"a"` append, `"rb"`/`"wb"` binary. Always use `with open(...) as f:` so files close automatically even if an exception occurs.',
      },
      {
        topic: 'CSV & JSON Modules',
        explanation:
          'Use `csv.DictReader` for header-aware row dicts (pass `newline=""`), and `json.load()`/`json.dump(obj, f, indent=2)` for structured configs and API payloads.',
      },
      {
        topic: 'pathlib Basics',
        explanation:
          '`Path("data") / "raw" / "sales.csv"` builds cross-platform paths cleanly without brittle backslash/slash string concatenation.',
      },
    ],
    keyTakeaways: [
      'Always specify `encoding="utf-8"` when opening text/JSON files.',
      'Check `path.exists()` or handle `FileNotFoundError` gracefully.',
    ],
    commonMistake:
      'Hardcoding OS-specific absolute paths (`C:\\Users\\...`) that break on Linux servers or teammates\' machines.',
  },
  'py-13': {
    overview:
      'Structured exception handling keeps scripts resilient against missing files, malformed rows, and transient network errors without hiding real bugs.',
    topicNotes: [
      {
        topic: 'try / except / else / finally',
        explanation:
          '`try` runs risky code; `except SpecificError` recovers; `else` runs only when no exception occurred; `finally` always runs for cleanup (closing connections/locks).',
      },
      {
        topic: 'Raising Custom Errors',
        explanation:
          'Fail loudly on invalid inputs with `raise ValueError("Discount must be between 0 and 1")` or custom subclasses inheriting from `Exception`.',
      },
    ],
    keyTakeaways: [
      'Catch the narrowest exception type you actually know how to recover from.',
      'Keep the `try` block small so you know exactly which line failed.',
    ],
    commonMistake:
      'Writing bare `except: pass`, which silently swallows `KeyboardInterrupt`, typos, and logic bugs.',
  },
  'py-14': {
    overview:
      'Iterators and generators process elements lazily one at a time, letting you handle massive streams with constant memory.',
    topicNotes: [
      {
        topic: 'Iterator Protocol (iter / next)',
        explanation:
          'Iterables produce iterators via `iter(obj)`; `next(it)` returns the next item until raising `StopIteration`.',
      },
      {
        topic: 'Generator Functions (yield)',
        explanation:
          'Replacing `return` with `yield` pauses the function and saves local state between calls—no giant list needs to sit in RAM.',
      },
      {
        topic: 'Generator Expressions',
        explanation:
          'Use parentheses `(x*x for x in big_range)` inside `sum(...)` or `any(...)` to avoid building intermediate lists.',
      },
    ],
    keyTakeaways: [
      'Generators are single-pass—once exhausted, recreate them to iterate again.',
      'Ideal for streaming logs, database cursors, and ML mini-batches.',
    ],
    commonMistake:
      'Trying to index (`gen[0]`) or call `len(gen)` on a generator object.',
  },
  'py-15': {
    overview:
      'Organizing code into reusable `.py` modules inside isolated virtual environments keeps projects clean and reproducible across machines.',
    topicNotes: [
      {
        topic: 'Imports & Standard Library',
        explanation:
          'Use `import math`, `from pathlib import Path`, and standard helpers (`os`, `datetime`, `json`, `statistics`) before installing extra dependencies.',
      },
      {
        topic: 'Custom Modules (`utils.py`)',
        explanation:
          'Move shared cleaning functions into `utils.py` and import them into notebooks. Wrap runnable script code inside `if __name__ == "__main__":` so imports never trigger side effects.',
      },
      {
        topic: 'Virtual Environments (`venv`) & `pip`',
        explanation:
          'Create isolated dependencies per project via `python -m venv .venv`, activate it, install packages with `pip`, and export `pip freeze > requirements.txt`.',
      },
    ],
    keyTakeaways: [
      'Never use wildcard imports (`from module import *`)—they obscure where names come from.',
      'Commit `requirements.txt` (never the `.venv/` folder itself).',
    ],
    commonMistake:
      'Installing every project\'s packages globally until conflicting versions break older apps.',
  },
  'py-16': {
    overview:
      'Regular Expressions match, extract, and replace structured text patterns such as emails, phone numbers, dates, and IDs.',
    topicNotes: [
      {
        topic: 'Core `re` Functions',
        explanation:
          '`re.search()` finds the first match anywhere; `re.match()` checks only the start; `re.findall()` returns all matches; `re.sub(pat, repl, text)` replaces matches.',
      },
      {
        topic: 'Common Pattern Tokens',
        explanation:
          '`\\d` digit, `\\w` word char, `\\s` whitespace, `.` any char, `+` one or more, `*` zero or more, `?` optional, `^`/`$` anchors, `(...)` capture groups.',
        syntax: 're.findall(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+", text)',
      },
    ],
    keyTakeaways: [
      'Always write patterns as raw strings (`r"..."`) so backslashes aren\'t interpreted by Python.',
      'Pre-compile frequently reused patterns with `re.compile()`.',
    ],
    commonMistake:
      'Forgetting the `r` prefix on patterns containing `\\d` or `\\s`.',
  },
  'py-17': {
    overview:
      'Object-Oriented Programming groups related state (attributes) and behavior (methods) into clean, reusable class blueprints.',
    topicNotes: [
      {
        topic: 'Classes, Objects & `__init__`',
        explanation:
          'A class defines structure; calling `Customer("Riya", 27)` instantiates an object and runs `__init__` to initialize instance attributes.',
      },
      {
        topic: 'Instance Attributes & `self`',
        explanation:
          '`self` refers to the specific instance invoking the method. Always initialize mutable collections (`self.history = []`) inside `__init__`, not at class level.',
      },
    ],
    keyTakeaways: [
      'Keep class names in `PascalCase` and method names in `snake_case`.',
      'Implement `__repr__` so debugging prints readable object summaries.',
    ],
    commonMistake:
      'Declaring `purchase_history = []` on the class body instead of inside `__init__`, causing all instances to share one list.',
  },
  'py-18': {
    overview:
      'Encapsulation protects internal invariants by controlling attribute access; abstraction exposes a simple public interface while hiding complexity.',
    topicNotes: [
      {
        topic: 'Access Conventions',
        explanation:
          '`attr` is public; `_attr` signals protected/internal use by convention; `__attr` invokes name mangling (`_Class__attr`) to reduce accidental collisions.',
      },
      {
        topic: 'Properties (Getters & Setters)',
        explanation:
          'Use `@property` and `@name.setter` to validate assignments (e.g., reject negative salaries) while letting callers read `emp.salary` naturally.',
      },
      {
        topic: 'Abstraction Basics',
        explanation:
          'Use `abc.ABC` and `@abstractmethod` when multiple subclasses must guarantee the same method contract (like `.fit()` / `.predict()`).',
      },
    ],
    keyTakeaways: [
      'Python favors `@property` over Java-style `getSalary()` / `setSalary()` boilerplate.',
      'Validate invariants inside setters or `__init__`.',
    ],
    commonMistake:
      'Thinking `_salary` prevents external modification—it is a convention, not hard enforcement.',
  },
  'py-19': {
    overview:
      'Inheritance shares common code across parent/child classes; polymorphism lets different subclasses respond uniformly to the same method name.',
    topicNotes: [
      {
        topic: 'Single Inheritance & `super()`',
        explanation:
          '`class Manager(Employee):` inherits attributes and methods. Call `super().__init__(...)` so parent initialization runs cleanly without duplication.',
      },
      {
        topic: 'Method Overriding & Polymorphism',
        explanation:
          'Subclasses redefine a method (e.g., `bonus()`) to specialize behavior. Calling `emp.bonus()` on a mixed list automatically dispatches the right implementation.',
      },
    ],
    keyTakeaways: [
      'Prefer composition ("has-a") when inheritance ("is-a") hierarchies start getting deep or awkward.',
      'Keep overridden method signatures compatible with the parent class.',
    ],
    commonMistake:
      'Forgetting `super().__init__()` in a subclass constructor and losing parent attributes.',
  },
  'py-20': {
    overview:
      'REST APIs let Python programs pull live structured data (usually JSON) from external services over HTTP. (Duplicate portal #19 — OOP & APIs share number 19.)',
    topicNotes: [
      {
        topic: 'HTTP Verbs (CRUD)',
        explanation:
          '`GET` reads data (safe/idempotent), `POST` creates or submits payloads, `PUT` replaces a resource, `DELETE` removes it.',
      },
      {
        topic: 'Headers, Query Params & Rate Limits',
        explanation:
          'Headers carry metadata like `Authorization` and `Content-Type`; query params filter results (`?symbol=BTCUSDT`). Rate limits return HTTP `429 Too Many Requests` when quotas are exceeded.',
      },
      {
        topic: 'Status Code Families',
        explanation:
          '2xx success (200 OK, 201 Created), 3xx redirects, 4xx client issues (400 bad request, 401/403 auth, 404 not found, 429 rate limit), 5xx server failures.',
      },
    ],
    keyTakeaways: [
      'Read the API\'s pagination and rate-limit docs before launching bulk loops.',
      'JSON objects map directly to Python `dict` and JSON arrays map to `list`.',
    ],
    commonMistake:
      'Ignoring HTTP status codes and trying to call `.json()` on an HTML 404 or 500 error page.',
  },
  'py-21': {
    overview:
      'Python\'s `requests` library simplifies sending HTTP requests, passing URL parameters safely, and decoding JSON responses.',
    topicNotes: [
      {
        topic: 'GET Requests & Query Params',
        explanation:
          'Pass `params={...}` instead of string-interpolating URLs so special characters are properly URL-encoded.',
      },
      {
        topic: 'Checking `.status_code` & `.json()`',
        explanation:
          'Call `resp.raise_for_status()` right after the request to fail fast on 4xx/5xx codes, then decode JSON with `resp.json()`.',
        syntax: 'r = requests.get(url, params={"q": "ai"}, timeout=10); r.raise_for_status()',
      },
    ],
    keyTakeaways: [
      'Always set `timeout=(5, 10)` so network hiccups never hang scripts forever.',
      'Inspect `resp.headers.get("Content-Type")` if JSON decoding fails unexpectedly.',
    ],
    commonMistake:
      'Calling `requests.get(url)` without `timeout=` inside scheduled production scripts.',
  },
  'py-22': {
    overview:
      'Send structured JSON payloads via `POST`, flatten nested response trees cleanly, and persist snapshots locally for reproducible analysis.',
    topicNotes: [
      {
        topic: 'POST with `json=` vs `data=`',
        explanation:
          '`json=payload` serializes a dict and automatically sets `Content-Type: application/json`; `data=` sends form-encoded pairs.',
      },
      {
        topic: 'Parsing & Saving to CSV / JSON',
        explanation:
          'Use `.get()` chains or `pd.json_normalize()` for deeply nested API responses, then write raw JSON snapshots or cleaned CSVs for downstream Pandas work.',
      },
    ],
    keyTakeaways: [
      'Save raw API responses first so you can re-parse bugs offline without re-hitting rate limits.',
      'Validate expected keys exist before indexing nested dicts.',
    ],
    commonMistake:
      'Passing a dict to `data=` when the API expects JSON (`json=`).',
  },
  'py-23': {
    overview:
      'Production API clients reuse connections, manage authentication securely via environment variables, and understand concurrency basics.',
    topicNotes: [
      {
        topic: '`requests.Session()` Pooling',
        explanation:
          'A `Session` reuses underlying TCP/TLS connections and persists default headers (like Bearer tokens) across repeated requests, cutting latency.',
      },
      {
        topic: 'Authentication Methods',
        explanation:
          'API keys (`X-API-Key` header or param), Bearer tokens (`Authorization: Bearer <token>`), and OAuth 2.0 (delegated user access tokens with expiry/scopes).',
      },
      {
        topic: 'Async Concepts (Intro)',
        explanation:
          'Network calls are I/O-bound—`async`/`await` (e.g., `httpx` or `aiohttp`) lets one thread wait on many API calls concurrently instead of blocking one-by-one.',
      },
    ],
    keyTakeaways: [
      'Load API tokens from `os.environ` / `.env`, never hardcoded in source code.',
      'Combine retries with exponential backoff on HTTP 429 and transient 5xx responses.',
    ],
    commonMistake:
      'Committing private API keys or Bearer tokens into public GitHub repositories.',
  },
  'py-24': {
    overview:
      'Combine multiple public APIs (weather, crypto, NASA/COVID) into clean modular scripts with per-source error isolation.',
    topicNotes: [
      {
        topic: 'Multi-API Aggregation Pattern',
        explanation:
          'Wrap each API call in its own small helper function returning normalized dicts/DataFrames so one flaky endpoint never crashes the entire pipeline.',
      },
      {
        topic: 'Caching & Timestamping',
        explanation:
          'Attach an ISO UTC timestamp (`fetched_at`) to every API pull and cache responses briefly during development.',
      },
    ],
    keyTakeaways: [
      'Keep raw fetch logic separate from transformation and visualization code.',
      'Log which URL failed and why when skipping an endpoint.',
    ],
    commonMistake:
      'Assuming two different APIs share identical date formats, currencies, or city naming conventions.',
  },
  'py-25': {
    overview:
      'Part 1 of the Binance Crypto Price Tracker case study builds a repeatable ingestion script capturing top crypto market metrics into CSV.',
    topicNotes: [
      {
        topic: 'Fetching Top 10 Crypto Pairs',
        explanation:
          'Query Binance\'s 24hr ticker endpoint, filter target quote currency (e.g., `USDT`), cast numeric fields, and select top 10 pairs cleanly.',
      },
      {
        topic: 'Computing Change % & Persisting CSV',
        explanation:
          'Keep key columns (`symbol`, `lastPrice`, `priceChangePercent`, `highPrice`, `lowPrice`, `volume`) and append/write CSV with UTC timestamps.',
      },
    ],
    keyTakeaways: [
      'REST APIs commonly return decimals as strings—cast via `pd.to_numeric(..., errors="coerce")`.',
      'Include a `captured_at` column when tracking snapshots over time.',
    ],
    commonMistake:
      'Sorting prices alphabetically as strings (`"9"` > `"100"`) before casting to floats.',
  },
  'py-26': {
    overview:
      'Part 2 turns raw snapshots into market insights (volatility, volume, ranking) and prepares safe hourly automation.',
    topicNotes: [
      {
        topic: 'Analytical Metrics',
        explanation:
          'Measure intraday range volatility `(high - low) / lastPrice * 100`, flag coins below mean price, sum traded volume, and rank top movers.',
      },
      {
        topic: 'Hourly Automation & Error Handling',
        explanation:
          'Schedule via cron / Task Scheduler / GitHub Actions with `try/except`, timeouts, logging, and backoff for rate limits (429).',
      },
    ],
    keyTakeaways: [
      'Validate non-empty responses before appending to the historical CSV log.',
      'Prefer Parquet or SQLite once snapshots grow past hundreds of thousands of rows.',
    ],
    commonMistake:
      'Running an infinite `while True: time.sleep(...)` loop with zero exception handling or logging.',
  },
};
