import { CurriculumModule } from './types';

export const FOUNDATIONS_MODULES: CurriculumModule[] = [
  {
    id: 'intro-data-science',
    slug: 'intro-data-science',
    programOrder: 1,
    name: 'Introduction to Data Science',
    shortName: 'Intro to DS & Git',
    group: 'foundations',
    groupLabel: 'Foundations, Python, Data & Stats',
    description:
      'Foundations of Data Science, the DS lifecycle, Generative AI touchpoints, and complete Git/GitHub workflow for analytics and ML projects.',
    portalCompletedCount: 2,
    portalTotalCount: 7,
    portalStatus: 'in_progress',
    anomalies: [
      'Entries 3–7 (Git & GitHub lessons) have no session numbers in the portal; normalized sequentially as 3–7.',
    ],
    sessions: [
      {
        id: 'ids-01',
        slug: 'what-is-data-science',
        order: 1,
        originalSessionNumber: 1,
        title: 'Session 1 — What is Data Science',
        shortTitle: 'What is Data Science',
        portalStatus: 'completed',
        topics: [
          'Foundations: Statistics, Programming, Domain Knowledge',
          'Importance: Data-Driven Decision Making, Innovation, Competitive Advantage',
          'Applications in Industries: Healthcare, Predictive analytics, Personalized medicine, Medical imaging',
        ],
        snippet: {
          title: 'Data Science Pillars Checklist',
          language: 'python',
          description: 'Quick Python summary mapping core DS disciplines to real-world deliverables.',
          code: `pillars = {
    "Statistics": ["Hypothesis testing", "Probability", "Regression"],
    "Programming": ["Python", "SQL", "Git version control"],
    "Domain": ["Healthcare triage", "Credit risk", "Retail demand"],
}

for pillar, skills in pillars.items():
    print(f"{pillar}: {', '.join(skills)}")`,
        },
        interviewTip:
          'Frame Data Science as the intersection of statistics, engineering, and business context—always tie models back to a measurable decision metric.',
      },
      {
        id: 'ids-02',
        slug: 'data-science-lifecycle',
        order: 2,
        originalSessionNumber: 2,
        title: 'Session 2 — Data Science Lifecycle & GenAI',
        shortTitle: 'DS Lifecycle & GenAI',
        portalStatus: 'completed',
        topics: [
          'Problem Definition',
          'Data Collection (DBs, APIs, scraping)',
          'Data Preparation & Data Exploration',
          'Modeling (intro) & Evaluation (intro)',
          'What is Generative AI? Definition & Examples (ChatGPT, DALL-E, Stable Diffusion)',
          'How GenAI relates to DS: Enhancing Data Quality (Synthetic data, Minority class oversampling)',
          'Accelerating Model Development: Feature engineering automation, Model selection assistance',
        ],
        snippet: {
          title: 'Lifecycle Stage Tracker',
          language: 'python',
          description: 'Define clear deliverables before moving between lifecycle phases.',
          code: `lifecycle = [
    ("1. Problem", "Define KPI & target variable"),
    ("2. Collection", "Pull from SQL DBs, REST APIs, or CSVs"),
    ("3. Preparation", "Clean nulls, outliers, and schema types"),
    ("4. Exploration", "EDA distributions & correlations"),
    ("5. Modeling", "Baseline + tuned ML / GenAI-assisted features"),
    ("6. Evaluation", "Validate against holdout & business cost"),
]
for stage, goal in lifecycle:
    print(f"{stage:<16} -> {goal}")`,
        },
        interviewTip:
          'Explain that over 60% of real-world DS project time happens in Problem Definition, Data Collection, and Data Preparation—not model fitting.',
      },
      {
        id: 'ids-03',
        slug: 'git-github-intro',
        order: 3,
        originalSessionNumber: null,
        title: 'GIT-GITHUB (Lecture 1: Introduction)',
        shortTitle: 'Git & GitHub Intro',
        portalStatus: 'pending',
        anomalyNote: 'Unnumbered in portal',
        topics: [
          '1.1 What is Git? Definition, version control, Local vs Remote repositories',
          '1.2 Why DA/DS Use Git: tracking changes, collaboration, avoiding multiple notebook versions, reproducible research, deployment & automation',
          '1.3 What is GitHub? Cloud hosting, open-source contributions, portfolio, issue tracking & project management',
          '1.4 Git Workflow Basics: Working Directory, Staging Area, Commit History, Push & Pull',
        ],
        snippet: {
          title: 'Core Git Three-Tree Flow',
          language: 'bash',
          description: 'Conceptual lifecycle moving edits from local folder to remote GitHub repo.',
          code: `# Working Directory -> Staging Area -> Local Commit -> Remote Repo
git status
git add analysis.ipynb
git commit -m "Add initial EDA summary"
git push origin main`,
        },
        interviewTip:
          'Be clear on the difference between Git (distributed version-control tool) and GitHub (cloud hosting platform for Git repositories and collaboration).',
      },
      {
        id: 'ids-04',
        slug: 'git-installation-fundamentals',
        order: 4,
        originalSessionNumber: null,
        title: 'Git Installation + Fundamentals',
        shortTitle: 'Git Install & Commands',
        portalStatus: 'pending',
        anomalyNote: 'Unnumbered in portal',
        topics: [
          '2.1 Installing Git (Windows, Mac, Linux, Setting PATH)',
          '2.2 Config: git config --global user.name, git config --global user.email',
          '2.3 Repository init & cloning: git init, .git folder, git clone',
          '2.4 Core commands: git status, git add, git commit, git push, git pull',
          '2.5 Commit messages: best practices, atomic commits, meaningful logs',
        ],
        snippet: {
          title: 'One-Time Git Configuration & First Commit',
          language: 'bash',
          description: 'Verify installation, configure identity, and inspect commit history.',
          code: `git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

git init
git add .
git commit -m "Initialize project structure"
git log --oneline -n 5`,
        },
        interviewTip:
          'Keep commits atomic—one logical change per commit makes git bisect and code review dramatically easier.',
      },
      {
        id: 'ids-05',
        slug: 'professional-project-structure',
        order: 5,
        originalSessionNumber: null,
        title: 'Professional Project Structure for DA/DS',
        shortTitle: 'DA/DS Project Structure',
        portalStatus: 'pending',
        anomalyNote: 'Unnumbered in portal',
        topics: [
          '3.1 Why folder structure matters for reproducibility and teams',
          '3.2 DA structure: project/ data/ raw/ processed/ notebooks/ scripts/ dashboards/ reports/ README.md',
          '3.3 ML structure: ml-project/ data/ src/ notebooks/ models/ saved_artifacts/ README.md',
          '3.4 .gitignore essentials (raw data, secrets, model artifacts, caches)',
          '3.5 Writing a professional README',
        ],
        snippet: {
          title: 'Essential .gitignore for Data Science',
          language: 'text',
          description: 'Keep large datasets, checkpoints, and API credentials out of Git history.',
          code: `# Secrets & local env
.env
*.pem

# Large raw datasets & binaries
data/raw/*
models/*.pkl
models/*.h5

# Python & Jupyter caches
__pycache__/
.ipynb_checkpoints/
.venv/`,
        },
        interviewTip:
          'Never commit raw gigabyte CSVs, API keys, or trained model weights directly into standard Git—link datasets and use `.env` + `.gitignore`.',
      },
      {
        id: 'ids-06',
        slug: 'git-branching-collaboration',
        order: 6,
        originalSessionNumber: null,
        title: 'Git Branching & Collaboration',
        shortTitle: 'Git Branching & PRs',
        portalStatus: 'pending',
        anomalyNote: 'Unnumbered in portal',
        topics: [
          '4.1 Branches: main/master vs feature branches',
          '4.2 git branch, git checkout -b feature-EDA',
          '4.3 Merging: fast-forward, merge commits, conflicts',
          '4.4 Merge conflicts: causes, resolution, VS Code merge tool',
          '4.5 Pull Requests (PRs)',
          '4.6 Collaborative workflows: GitHub Flow, Fork → Clone → PR',
        ],
        snippet: {
          title: 'Feature Branch & Pull Request Flow',
          language: 'bash',
          description: 'Isolate exploratory experiments before merging cleanly into main.',
          code: `git checkout -b feature-EDA
# ... edit notebooks/eda.ipynb ...
git add notebooks/eda.ipynb
git commit -m "Add missing value audit to EDA notebook"
git push -u origin feature-EDA
# Open a Pull Request on GitHub for review`,
        },
        interviewTip:
          'Avoid committing straight to `main` on team repos—always branch, test, push, and open a Pull Request.',
      },
      {
        id: 'ids-07',
        slug: 'publishing-ds-portfolio',
        order: 7,
        originalSessionNumber: null,
        title: 'Publishing Projects & Building Your DS Portfolio',
        shortTitle: 'DS Portfolio & LFS',
        portalStatus: 'pending',
        anomalyNote: 'Unnumbered in portal',
        topics: [
          '5.1 Pushing local projects to GitHub',
          '5.2 Git LFS (Large File Storage)',
          '5.3 Version control for notebooks (Nbdime, readable diffs)',
          '5.4 Showcasing DS projects (notebooks, reports, plots, processed datasets, scripts, Streamlit/Flask)',
          '5.5 GitHub Pages portfolio',
        ],
        snippet: {
          title: 'Notebook Diffing & Git LFS Setup',
          language: 'bash',
          description: 'Track large model binaries with LFS and inspect clean notebook diffs.',
          code: `# Install nbdime for readable .ipynb diffs
pip install nbdime
nbdime config-git --enable

# Track large artifacts via Git LFS
git lfs install
git lfs track "*.parquet"`,
        },
        interviewTip:
          'A standout GitHub DS project starts with the business problem, key metrics, architecture/charts, and exact reproduction steps in `README.md`.',
      },
    ],
  },
  {
    id: 'python-for-ds',
    slug: 'python-for-ds',
    programOrder: 2,
    name: 'PYTHON FOR Data Science',
    shortName: 'Python for DS',
    group: 'foundations',
    groupLabel: 'Foundations, Python, Data & Stats',
    description:
      'Core Python syntax, collections, control flow, functional programming, OOP, REST APIs with requests, and a Binance Crypto Price Tracker case study.',
    portalCompletedCount: 19,
    portalTotalCount: 26,
    portalStatus: 'in_progress',
    anomalies: [
      'Sessions 10 and 11 are missing in the portal curriculum list.',
      'Duplicate session numbers 19, 20, and 21 appear twice: first as Completed OOP sessions, then as Pending API sessions (normalized sequentially as orders 17–19 and 20–22).',
    ],
    sessions: [
      {
        id: 'py-01',
        slug: 'python-intro-installation',
        order: 1,
        originalSessionNumber: 1,
        title: 'Session 1 — Introduction to Python & Installation',
        shortTitle: 'Intro & Installation',
        portalStatus: 'completed',
        topics: [
          'What is Python & why it is essential for analytics',
          'Installing Python, Anaconda, and Jupyter Notebook',
          'Understanding .py vs .ipynb',
          'First cell demo: Print "Hello Analyst" in Jupyter Notebook',
        ],
        snippet: {
          title: 'Verify Python & Print Check',
          language: 'python',
          description: 'Confirm Python runtime version inside a script or notebook cell.',
          code: `import sys
print("Python version:", sys.version.split()[0])
print("Hello Analyst")`,
        },
        interviewTip: 'Use `.ipynb` for exploratory visualization and `.py` modules for reusable, testable production pipelines.',
      },
      {
        id: 'py-02',
        slug: 'syntax-keywords-variables',
        order: 2,
        originalSessionNumber: 2,
        title: 'Session 2 — Python Syntax, Keywords, Variables & Comments',
        shortTitle: 'Syntax & Variables',
        portalStatus: 'completed',
        topics: [
          'Indentation rules & naming conventions',
          'Comments (# and multiline)',
          'Variables & dynamic typing',
          'Demo: Create variables for sales, region, discount',
        ],
        snippet: {
          title: 'Sales Variables Example',
          language: 'python',
          description: 'Clear snake_case naming and dynamic type checks.',
          code: `region = "West"
sales = 12450.50
discount = 0.10
net_sales = sales * (1 - discount)
print(f"{region} net sales: {net_sales:.2f}")`,
        },
        interviewTip: 'Python binds names to objects dynamically at runtime, not fixed memory boxes tied to a static type.',
      },
      {
        id: 'py-03',
        slug: 'data-types',
        order: 3,
        originalSessionNumber: 3,
        title: 'Session 3 — Data Types in Python',
        shortTitle: 'Data Types & Casting',
        portalStatus: 'completed',
        topics: [
          'int, float, str, bool',
          'type() function & type casting',
          'Demo: Convert numeric strings to floats for analysis',
        ],
        snippet: {
          title: 'Safe Numeric String Casting',
          language: 'python',
          description: 'Convert raw string metrics into numeric floats before aggregation.',
          code: `raw_prices = ["199.50", "340.00", "89.99"]
prices = [float(p) for p in raw_prices]
print("Total:", sum(prices), "Type:", type(prices[0]))`,
        },
        interviewTip: 'Watch out for commas or currency symbols (`"$1,200"`)—strip them before calling `float()`.',
      },
      {
        id: 'py-04',
        slug: 'strings',
        order: 4,
        originalSessionNumber: 4,
        title: 'Session 4 — Strings',
        shortTitle: 'Strings & Cleaning',
        portalStatus: 'completed',
        topics: [
          'String methods: upper, lower, replace, split',
          'Indexing, slicing, and formatting strings',
          'Demo: Clean product names like " samsung-Mobile "',
        ],
        snippet: {
          title: 'Cleaning Raw Product Labels',
          language: 'python',
          description: 'Normalize whitespace, casing, and delimiter tokens.',
          code: `raw = " samsung-Mobile "
clean = raw.strip().replace("-", " ").title()
print(repr(clean))  # 'Samsung Mobile'`,
        },
        interviewTip: 'Strings are immutable in Python—methods like `.strip()` always return a new string.',
      },
      {
        id: 'py-05',
        slug: 'lists-tuples',
        order: 5,
        originalSessionNumber: 5,
        title: 'Session 5 — Lists & Tuples',
        shortTitle: 'Lists & Tuples',
        portalStatus: 'completed',
        topics: [
          'List operations: append, extend, pop',
          'Tuple immutability & when to use lists vs tuples',
          'Demo: Create a list of customer IDs, update and iterate',
        ],
        snippet: {
          title: 'Mutable List vs Immutable Tuple',
          language: 'python',
          description: 'Store mutable records in lists and fixed coordinates/keys in tuples.',
          code: `customer_ids = [101, 102, 103]
customer_ids.append(104)
customer_ids.extend([105, 106])
coords = (23.0225, 72.5714)  # Immutable tuple
print(customer_ids, coords)`,
        },
        interviewTip: 'Use tuples when values should not change or when you need a hashable dictionary key.',
      },
      {
        id: 'py-06',
        slug: 'dictionaries-sets',
        order: 6,
        originalSessionNumber: 6,
        title: 'Session 6 — Dictionaries & Sets',
        shortTitle: 'Dictionaries & Sets',
        portalStatus: 'completed',
        topics: [
          'Key-value pairs: adding, updating, deleting',
          'Set operations (union, intersection)',
          'Demo: Create product → price dictionary',
        ],
        snippet: {
          title: 'Product Price Map & Set Overlap',
          language: 'python',
          description: 'O(1) key lookups and quick deduplication/overlap checks.',
          code: `prices = {"Laptop": 72000, "Mouse": 950}
prices["Keyboard"] = 2400
online = {"Laptop", "Mouse"}
retail = {"Mouse", "Monitor"}
print("Both channels:", online & retail)`,
        },
        interviewTip: 'Prefer `.get(key, default)` over `d[key]` when a key might be missing to prevent `KeyError`.',
      },
      {
        id: 'py-07',
        slug: 'conditional-statements',
        order: 7,
        originalSessionNumber: 7,
        title: 'Session 7 — Conditional Statements',
        shortTitle: 'Conditionals (if/elif/else)',
        portalStatus: 'completed',
        topics: [
          'if, elif, else & nested conditions',
          'Demo: If revenue >= target → print "Achieved"',
        ],
        snippet: {
          title: 'Revenue Target Check',
          language: 'python',
          description: 'Tiered branching for business KPI classification.',
          code: `revenue, target = 120000, 100000
if revenue >= target * 1.2:
    status = "Exceeded"
elif revenue >= target:
    status = "Achieved"
else:
    status = "Below Target"
print(status)`,
        },
        interviewTip: 'Remember Python evaluates `elif` top-to-bottom and stops at the first truthy condition.',
      },
      {
        id: 'py-08',
        slug: 'loops',
        order: 8,
        originalSessionNumber: 8,
        title: 'Session 8 — Loops',
        shortTitle: 'Loops & enumerate/zip',
        portalStatus: 'completed',
        topics: [
          'for loop, while loop, break / continue',
          'enumerate() helper',
          'Demo: Loop through sales list → calculate total',
        ],
        snippet: {
          title: 'Sales Loop with enumerate()',
          language: 'python',
          description: 'Track index alongside value cleanly without manual counters.',
          code: `sales = [450, 0, 820, 310]
total = 0
for day, amount in enumerate(sales, start=1):
    if amount == 0:
        continue
    total += amount
    print(f"Day {day}: {amount}")
print("Total:", total)`,
        },
        interviewTip: 'Prefer `enumerate()` over `range(len(items))` for cleaner, more Pythonic iteration.',
      },
      {
        id: 'py-09',
        slug: 'functions',
        order: 9,
        originalSessionNumber: 9,
        title: 'Session 9 — Functions',
        shortTitle: 'Functions & Defaults',
        portalStatus: 'completed',
        topics: [
          'def, arguments, return, default arguments',
          'Demo: Define function calculate_discount(price, rate)',
        ],
        snippet: {
          title: 'Reusable Discount Function',
          language: 'python',
          description: 'Default parameter keeps common call sites concise.',
          code: `def calculate_discount(price: float, rate: float = 0.10) -> float:
    return round(price * (1 - rate), 2)

print(calculate_discount(1500))
print(calculate_discount(1500, rate=0.20))`,
        },
        interviewTip: 'Never use a mutable list or dict (`def f(x=[])`) as a default argument—use `None` instead.',
      },
      {
        id: 'py-10',
        slug: 'functions-part-2-lambda',
        order: 10,
        originalSessionNumber: 12,
        title: 'Session 12 — Functions (Part 2: Lambda, Map, Filter, Reduce)',
        shortTitle: 'Lambda, Map, Filter, Reduce',
        portalStatus: 'completed',
        anomalyNote: 'Sessions 10 & 11 absent in portal',
        topics: [
          'Lambda functions & higher-order functions',
          'map(), filter(), reduce() (from functools)',
          'Demo: Use map() to clean product names & reduce() for total sales',
        ],
        snippet: {
          title: 'Functional Pipeline Example',
          language: 'python',
          description: 'Transform, filter, and aggregate sequences cleanly.',
          code: `from functools import reduce

names = ["  pen ", "BOOK ", " tablet"]
cleaned = list(map(lambda s: s.strip().title(), names))
sales = [120, 450, 80, 900]
big_total = reduce(lambda a, b: a + b, filter(lambda x: x >= 100, sales), 0)
print(cleaned, big_total)`,
        },
        interviewTip: 'In everyday Python, list comprehensions are often easier to read than nested `map`/`filter` lambdas.',
      },
      {
        id: 'py-11',
        slug: 'recursion-scope',
        order: 11,
        originalSessionNumber: 13,
        title: 'Session 13 — Recursion + Scope',
        shortTitle: 'Recursion & Scope',
        portalStatus: 'completed',
        topics: [
          'Recursive functions & function call stack',
          'Local vs global scope & variable lifetime',
          'Demo: Recursive factorial or recursive sum',
        ],
        snippet: {
          title: 'Recursive Factorial with Base Case',
          language: 'python',
          description: 'Always define a terminating base case to avoid RecursionError.',
          code: `def factorial(n: int) -> int:
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print("5! =", factorial(5))`,
        },
        interviewTip: 'Python follows the LEGB lookup rule: Local, Enclosing, Global, Built-in.',
      },
      {
        id: 'py-12',
        slug: 'file-handling',
        order: 12,
        originalSessionNumber: 14,
        title: 'Session 14 — File Handling (Text, CSV, JSON)',
        shortTitle: 'File Handling (CSV/JSON)',
        portalStatus: 'completed',
        topics: [
          'open(), file modes, reading and writing text files',
          'CSV reading & JSON parsing with json module',
          'pathlib basics',
          'Demo: Load JSON file → extract key values',
        ],
        snippet: {
          title: 'Safe JSON Read with pathlib',
          language: 'python',
          description: 'Context manager guarantees files close even on exceptions.',
          code: `import json
from pathlib import Path

config_path = Path("config.json")
if config_path.exists():
    with config_path.open("r", encoding="utf-8") as f:
        data = json.load(f)
    print(data.get("model_name"))`,
        },
        interviewTip: 'Always use `with open(...)` so file descriptors are released reliably.',
      },
      {
        id: 'py-13',
        slug: 'error-exception-handling',
        order: 13,
        originalSessionNumber: 15,
        title: 'Session 15 — Error & Exception Handling',
        shortTitle: 'Exceptions (try/except)',
        portalStatus: 'completed',
        topics: [
          'try, except, else, finally',
          'raise custom exceptions',
          'Demo: Build safe division program handling ZeroDivisionError',
        ],
        snippet: {
          title: 'Safe Division Guard',
          language: 'python',
          description: 'Catch specific exceptions rather than using bare `except:`.',
          code: `def safe_divide(a: float, b: float) -> float | None:
    try:
        result = a / b
    except ZeroDivisionError:
        print("Cannot divide by zero.")
        return None
    else:
        return result

print(safe_divide(10, 0))`,
        },
        interviewTip: 'Catch narrow exception classes (`ValueError`, `KeyError`) so you never accidentally swallow bugs.',
      },
      {
        id: 'py-14',
        slug: 'iterators-generators',
        order: 14,
        originalSessionNumber: 16,
        title: 'Session 16 — Iterators & Generators',
        shortTitle: 'Iterators & Generators',
        portalStatus: 'completed',
        topics: [
          'iter(), next(), enumerate(), zip()',
          'Generator functions with yield',
          'Demo: Create generator returning next sales value each call',
        ],
        snippet: {
          title: 'Lazy Sales Generator',
          language: 'python',
          description: 'Yield values one at a time without loading everything into RAM.',
          code: `def sales_stream(records):
    for r in records:
        yield r

gen = sales_stream([120, 240, 360])
print(next(gen))  # 120
print(next(gen))  # 240`,
        },
        interviewTip: 'Generators excel at streaming large CSVs or batches during ML training because memory stays O(1).',
      },
      {
        id: 'py-15',
        slug: 'modules-packages',
        order: 15,
        originalSessionNumber: 17,
        title: 'Session 17 — Modules & Packages',
        shortTitle: 'Modules, venv & pip',
        portalStatus: 'completed',
        topics: [
          'import basics & built-in modules (math, os, datetime, json, statistics)',
          'Creating custom module & virtual environment (venv)',
          'Installing packages via pip',
          'Demo: Create custom utils.py module',
        ],
        snippet: {
          title: 'Create Virtual Environment & Install',
          language: 'bash',
          description: 'Isolate project dependencies cleanly per repository.',
          code: `python -m venv .venv
source .venv/bin/activate
pip install pandas numpy requests
pip freeze > requirements.txt`,
        },
        interviewTip: 'Always isolate projects with `venv` and pin dependencies in `requirements.txt` for reproducible deployment.',
      },
      {
        id: 'py-16',
        slug: 'regex',
        order: 16,
        originalSessionNumber: 18,
        title: 'Session 18 — Regular Expressions (Regex)',
        shortTitle: 'Regular Expressions',
        portalStatus: 'completed',
        topics: [
          're.findall(), re.search(), re.sub()',
          'Patterns: email, phone, number, date',
          'Demo: Extract all valid emails from text file',
        ],
        snippet: {
          title: 'Extract Emails from Raw Text',
          language: 'python',
          description: 'Use raw strings (`r"..."`) so backslashes are preserved for regex.',
          code: `import re

text = "Contact support@company.com or sales.team@acme.org today."
emails = re.findall(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+", text)
print(emails)`,
        },
        interviewTip: 'Always prefix regex patterns with `r""` (raw string) to avoid escape sequence bugs.',
      },
      {
        id: 'py-17',
        slug: 'oop-basics',
        order: 17,
        originalSessionNumber: 19,
        title: 'Session 19 — OOP Basics (Classes, Objects, __init__)',
        shortTitle: 'OOP Basics & __init__',
        portalStatus: 'completed',
        anomalyNote: 'Portal duplicates number 19 (OOP vs APIs)',
        topics: [
          'Class definition, object creation, attributes, methods',
          'Constructor __init__() and self',
          'Demo: Class Customer(name, age, purchase_history)',
        ],
        snippet: {
          title: 'Customer Class Blueprint',
          language: 'python',
          description: 'Encapsulate customer state and purchase logic together.',
          code: `class Customer:
    def __init__(self, name: str, age: int):
        self.name = name
        self.age = age
        self.purchase_history: list[float] = []

    def add_purchase(self, amount: float) -> None:
        self.purchase_history.append(amount)

c = Customer("Riya", 27)
c.add_purchase(1499.0)`,
        },
        interviewTip: '`self` explicitly binds a method call to the specific instance whose data it reads or mutates.',
      },
      {
        id: 'py-18',
        slug: 'encapsulation-abstraction',
        order: 18,
        originalSessionNumber: 20,
        title: 'Session 20 — Encapsulation & Abstraction',
        shortTitle: 'Encapsulation & Abstraction',
        portalStatus: 'completed',
        anomalyNote: 'Portal duplicates number 20 (OOP vs APIs)',
        topics: [
          'Private attributes, getters/setters, abstraction basics',
          'Demo: Create class with private _salary',
        ],
        snippet: {
          title: 'Validated Property Accessor',
          language: 'python',
          description: 'Protect invariants using `@property` instead of raw field mutation.',
          code: `class Employee:
    def __init__(self, salary: float):
        self._salary = salary

    @property
    def salary(self) -> float:
        return self._salary

    @salary.setter
    def salary(self, value: float) -> None:
        if value < 0:
            raise ValueError("Salary cannot be negative")
        self._salary = value`,
        },
        interviewTip: 'In Python, `_attr` signals internal/protected convention; `__attr` triggers name mangling.',
      },
      {
        id: 'py-19',
        slug: 'inheritance-polymorphism',
        order: 19,
        originalSessionNumber: 21,
        title: 'Session 21 — Inheritance & Polymorphism',
        shortTitle: 'Inheritance & Polymorphism',
        portalStatus: 'completed',
        anomalyNote: 'Portal duplicates number 21 (OOP vs APIs)',
        topics: [
          'Single inheritance & method overriding',
          'Polymorphism & real-world example',
          'Demo: Class Employee → Manager → override bonus method',
        ],
        snippet: {
          title: 'Method Overriding Example',
          language: 'python',
          description: 'Subclasses reuse base logic via `super()` while specializing behavior.',
          code: `class Employee:
    def __init__(self, salary: float):
        self.salary = salary
    def bonus(self) -> float:
        return self.salary * 0.10

class Manager(Employee):
    def bonus(self) -> float:
        return self.salary * 0.20

for role in [Employee(50000), Manager(50000)]:
    print(role.__class__.__name__, role.bonus())`,
        },
        interviewTip: 'Polymorphism lets callers invoke `.bonus()` uniformly without writing `if isinstance(...)` chains.',
      },
      {
        id: 'py-20',
        slug: 'apis-introduction',
        order: 20,
        originalSessionNumber: 19,
        title: 'Session 19 (Duplicate #2) — APIs Introduction',
        shortTitle: 'APIs Intro (REST)',
        portalStatus: 'pending',
        anomalyNote: 'Duplicate portal number 19 (OOP & APIs both labeled Session 19)',
        topics: [
          'What is an API? JSON structure',
          'REST verbs: GET, POST, PUT, DELETE',
          'Headers, params, and rate limits',
        ],
        snippet: {
          title: 'Typical REST JSON Payload',
          language: 'json',
          description: 'Structured response format returned by most public web APIs.',
          code: `{
  "status": "ok",
  "symbol": "BTCUSDT",
  "price": 94250.10,
  "rate_limit_remaining": 1190
}`,
        },
        interviewTip: 'Know the HTTP status code families: 2xx success, 3xx redirect, 4xx client error (429 = rate limit), 5xx server error.',
      },
      {
        id: 'py-21',
        slug: 'apis-requests-part-1',
        order: 21,
        originalSessionNumber: 20,
        title: 'Session 20 (Duplicate #2) — APIs Using Requests (Part 1)',
        shortTitle: 'Requests Pt 1 (GET)',
        portalStatus: 'pending',
        anomalyNote: 'Duplicate portal number 20',
        topics: [
          'requests.get(), requests.post()',
          '.status_code and .json()',
          'Query parameters (params={})',
        ],
        snippet: {
          title: 'GET Request with Query Parameters',
          language: 'python',
          description: 'Pass URL query parameters safely and enforce timeouts.',
          code: `import requests

resp = requests.get(
    "https://api.binance.com/api/v3/ticker/price",
    params={"symbol": "BTCUSDT"},
    timeout=10,
)
resp.raise_for_status()
print(resp.json())`,
        },
        interviewTip: 'Always pass `timeout=` to `requests.get()`—without it, a hung server can block your script indefinitely.',
      },
      {
        id: 'py-22',
        slug: 'apis-requests-part-2',
        order: 22,
        originalSessionNumber: 21,
        title: 'Session 21 (Duplicate #2) — APIs Using Requests (Part 2)',
        shortTitle: 'Requests Pt 2 (POST/Save)',
        portalStatus: 'pending',
        anomalyNote: 'Duplicate portal number 21',
        topics: [
          'POST with JSON/data payload',
          'Parsing nested responses',
          'Saving API data to CSV / JSON',
        ],
        snippet: {
          title: 'Save Parsed API Response to JSON',
          language: 'python',
          description: 'Persist fetched payloads cleanly for downstream Pandas ingestion.',
          code: `import json
from pathlib import Path

payload = {"ticker": "ETHUSDT", "price": 3420.55}
Path("eth_snapshot.json").write_text(
    json.dumps(payload, indent=2), encoding="utf-8"
)`,
        },
        interviewTip: 'Separate API fetching from parsing/cleaning so you can debug transformations offline without burning rate limits.',
      },
      {
        id: 'py-23',
        slug: 'advanced-apis',
        order: 23,
        originalSessionNumber: 22,
        title: 'Session 22 — Advanced APIs',
        shortTitle: 'Sessions, Async & Auth',
        portalStatus: 'pending',
        topics: [
          'requests.Session() connection pooling',
          'Basic async concepts',
          'Auth: API key, token, Bearer, OAuth (intro)',
        ],
        snippet: {
          title: 'Authenticated Session Client',
          language: 'python',
          description: 'Reuse TCP connections and attach Bearer headers cleanly.',
          code: `import os, requests

session = requests.Session()
session.headers.update({
    "Authorization": f"Bearer {os.environ.get('API_TOKEN', '')}",
    "Accept": "application/json",
})
# session.get("https://api.example.com/v1/metrics", timeout=10)`,
        },
        interviewTip: 'Never hardcode API keys in Python files—always load them from environment variables or a secret manager.',
      },
      {
        id: 'py-24',
        slug: 'api-mini-projects',
        order: 24,
        originalSessionNumber: 23,
        title: 'Session 23 — API Mini Projects',
        shortTitle: 'API Mini Projects',
        portalStatus: 'pending',
        topics: [
          'Weather API, Crypto prices, NASA / COVID datasets',
          'Multi-API aggregation projects',
        ],
        snippet: {
          title: 'Multi-Endpoint Fetch Helper',
          language: 'python',
          description: 'Handle per-endpoint errors gracefully when combining multiple APIs.',
          code: `def fetch_json(url: str, timeout: int = 8) -> dict | None:
    import requests
    try:
        r = requests.get(url, timeout=timeout)
        r.raise_for_status()
        return r.json()
    except requests.RequestException as exc:
        print(f"Skipping {url}: {exc}")
        return None`,
        },
        interviewTip: 'Discuss caching and retry backoff when designing multi-API pipelines for interviews.',
      },
      {
        id: 'py-25',
        slug: 'binance-tracker-part-1',
        order: 25,
        originalSessionNumber: 24,
        title: 'Session 24 — Case Study: Binance Crypto Price Tracker (Part 1)',
        shortTitle: 'Binance Tracker Pt 1',
        portalStatus: 'pending',
        topics: [
          'Fetch top 10 crypto prices',
          'Save to CSV',
          'Add price change %, high/low',
        ],
        snippet: {
          title: 'Top 10 Crypto Snapshot to CSV',
          language: 'python',
          description: 'Fetch Binance 24h tickers and persist top volume pairs.',
          code: `import requests, pandas as pd

url = "https://api.binance.com/api/v3/ticker/24hr"
rows = requests.get(url, timeout=10).json()[:10]
df = pd.DataFrame(rows)[["symbol", "lastPrice", "priceChangePercent", "highPrice", "lowPrice"]]
df.to_csv("top10_crypto.csv", index=False)`,
        },
        interviewTip: 'Convert string numeric columns from REST APIs with `pd.to_numeric()` before sorting or plotting.',
      },
      {
        id: 'py-26',
        slug: 'binance-tracker-part-2',
        order: 26,
        originalSessionNumber: 25,
        title: 'Session 25 — Case Study: Binance Crypto Price Tracker (Part 2)',
        shortTitle: 'Binance Tracker Pt 2',
        portalStatus: 'pending',
        topics: [
          'Most volatile coin, coins below average price, total traded volume, ranking',
          'Automate hourly script & handle rate limits / errors',
        ],
        snippet: {
          title: 'Volatility Ranking Analysis',
          language: 'python',
          description: 'Compute intraday volatility % and guard hourly polling loops.',
          code: `import pandas as pd

df = pd.read_csv("top10_crypto.csv")
for col in ["lastPrice", "priceChangePercent", "highPrice", "lowPrice"]:
    df[col] = pd.to_numeric(df[col], errors="coerce")
df["range_pct"] = (df["highPrice"] - df["lowPrice"]) / df["lastPrice"] * 100
print(df.sort_values("range_pct", ascending=False).head(3))`,
        },
        interviewTip: 'Combine cron/Task Scheduler with structured logging and exponential backoff when automating scrapers or pollers.',
      },
    ],
  },
  {
    id: 'data-collection-viz-eda',
    slug: 'data-collection-viz-eda',
    programOrder: 3,
    name: 'Data Collection, Cleaning, Visualization & Analysis',
    shortName: 'NumPy, Pandas & EDA',
    group: 'foundations',
    groupLabel: 'Foundations, Python, Data & Stats',
    description:
      'Complete analytics stack covering NumPy, Pandas ingestion & cleaning, datetime features, Matplotlib, Seaborn, and Exploratory Data Analysis (Superstore case study).',
    portalCompletedCount: 15,
    portalTotalCount: 15,
    portalStatus: 'completed',
    anomalies: [],
    sessions: [
      {
        id: 'dcv-01',
        slug: 'numpy-foundations',
        order: 1,
        originalSessionNumber: 1,
        title: 'Session 1 — NumPy Foundations (Part 1: Arrays & Creation)',
        shortTitle: 'NumPy Foundations',
        portalStatus: 'completed',
        topics: ['Arrays & creation helpers', 'dtype, shape, ndim', 'Vectorized computation basics'],
        snippet: {
          title: 'NumPy Array Creation',
          language: 'python',
          description: 'Typed contiguous arrays run significantly faster than Python lists.',
          code: `import numpy as np

arr = np.array([10, 20, 30, 40], dtype=np.float64)
grid = np.zeros((2, 3))
seq = np.arange(0, 10, 2)
print(arr.shape, arr.dtype, seq)`,
        },
        interviewTip: 'NumPy beats Python loops because operations execute in compiled C over contiguous typed memory.',
      },
      {
        id: 'dcv-02',
        slug: 'numpy-intermediate',
        order: 2,
        originalSessionNumber: 2,
        title: 'Session 2 — NumPy Intermediate (Indexing, Slicing, Broadcasting)',
        shortTitle: 'NumPy Indexing & Broadcast',
        portalStatus: 'completed',
        topics: ['1D/2D indexing & slicing', 'Boolean masking', 'Broadcasting rules'],
        snippet: {
          title: 'Boolean Filtering & Broadcasting',
          language: 'python',
          description: 'Center columns without writing nested Python loops.',
          code: `import numpy as np

X = np.array([[10, 200], [20, 250], [30, 300]])
centered = X - X.mean(axis=0)
print(centered[centered[:, 0] > 0])`,
        },
        interviewTip: 'Broadcasting aligns dimensions from right to left—two dimensions match if equal or one is `1`.',
      },
      {
        id: 'dcv-03',
        slug: 'numpy-advanced',
        order: 3,
        originalSessionNumber: 3,
        title: 'Session 3 — NumPy Advanced (Matrix Ops & Manipulation)',
        shortTitle: 'NumPy Matrix Ops',
        portalStatus: 'completed',
        topics: ['Matrix multiplication (@, dot)', 'Transpose, reshape, stacking', 'Aggregations along axis'],
        snippet: {
          title: 'Linear Algebra Basics',
          language: 'python',
          description: 'Matrix multiply features by weights using `@`.',
          code: `import numpy as np

X = np.array([[1.0, 2.0], [3.0, 4.0]])
w = np.array([0.5, -1.0])
y_hat = X @ w
print("Shape:", y_hat.shape, "Values:", y_hat)`,
        },
        interviewTip: 'Distinguish element-wise `*` from matrix multiplication `@` (or `np.dot`).',
      },
      {
        id: 'dcv-04',
        slug: 'pandas-collection-1',
        order: 4,
        originalSessionNumber: 4,
        title: 'Session 4 — Data Collection using Pandas (Part 1)',
        shortTitle: 'Pandas Ingestion Pt 1',
        portalStatus: 'completed',
        topics: ['read_csv(), read_excel()', 'chunksize for large files', 'info() & describe() inspection'],
        snippet: {
          title: 'Inspecting a Dataset with Pandas',
          language: 'python',
          description: 'Run shape, dtypes, and missing counts right after ingestion.',
          code: `import pandas as pd

df = pd.read_csv("sales.csv")
print(df.shape)
print(df.info())
print(df.describe(include="all"))`,
        },
        interviewTip: 'Use `chunksize=` in `pd.read_csv()` when files exceed available memory.',
      },
      {
        id: 'dcv-05',
        slug: 'pandas-collection-2',
        order: 5,
        originalSessionNumber: 5,
        title: 'Session 5 — Data Collection using Pandas (Part 2)',
        shortTitle: 'Pandas SQL/Merge Pt 2',
        portalStatus: 'completed',
        topics: ['Reading from SQL, URLs & JSON APIs', 'merge(), concat()', 'pathlib file management'],
        snippet: {
          title: 'Merging Relational Tables',
          language: 'python',
          description: 'Specify `how` and validate merge cardinality to prevent silent row explosions.',
          code: `import pandas as pd

# orders_enriched = orders.merge(
#     customers, on="customer_id", how="left", validate="many_to_one"
# )`,
        },
        interviewTip: 'Passing `validate="many_to_one"` to `df.merge()` catches duplicate join keys immediately.',
      },
      {
        id: 'dcv-06',
        slug: 'data-cleaning-1',
        order: 6,
        originalSessionNumber: 6,
        title: 'Session 6 — Data Cleaning (Part 1: Missing Values)',
        shortTitle: 'Cleaning: Missing Values',
        portalStatus: 'completed',
        topics: ['isnull(), dropna(), fillna()', 'ffill / bfill for sequences', 'MCAR, MAR, MNAR mechanisms'],
        snippet: {
          title: 'Missing Value Audit & Imputation',
          language: 'python',
          description: 'Use median for skewed numeric features and forward-fill for ordered time series.',
          code: `missing_pct = df.isna().mean().sort_values(ascending=False) * 100
df["income"] = df["income"].fillna(df["income"].median())
df["region"] = df["region"].fillna(df["region"].mode()[0])`,
        },
        interviewTip: 'Be ready to explain MCAR, MAR, and MNAR—imputing MNAR carelessly introduces severe bias.',
      },
      {
        id: 'dcv-07',
        slug: 'data-cleaning-2',
        order: 7,
        originalSessionNumber: 7,
        title: 'Session 7 — Data Cleaning (Part 2: Outliers & Data Types)',
        shortTitle: 'Cleaning: Outliers & Types',
        portalStatus: 'completed',
        topics: ['Boxplot, Z-score, IQR detection', 'Winsorization & log transform', 'astype() type conversions'],
        snippet: {
          title: 'IQR Outlier Capping',
          language: 'python',
          description: 'Clip extreme tails without discarding valid rare records.',
          code: `q1, q3 = df["salary"].quantile([0.25, 0.75])
iqr = q3 - q1
lower, upper = q1 - 1.5 * iqr, q3 + 1.5 * iqr
df["salary_capped"] = df["salary"].clip(lower, upper)`,
        },
        interviewTip: 'Investigate outliers before deleting them—in fraud detection or churn, the outlier is often the signal.',
      },
      {
        id: 'dcv-08',
        slug: 'data-cleaning-3',
        order: 8,
        originalSessionNumber: 8,
        title: 'Session 8 — Data Cleaning (Part 3: Duplicates, Typos, Consistency)',
        shortTitle: 'Cleaning: Duplicates & Typos',
        portalStatus: 'completed',
        topics: ['duplicated(), drop_duplicates()', 'replace() standardization', 'Fuzzy matching intro'],
        snippet: {
          title: 'Normalize Categories & Deduplicate',
          language: 'python',
          description: 'Trim casing and map aliases before running deduplication.',
          code: `df["city"] = df["city"].str.strip().str.title()
df["city"] = df["city"].replace({"Ahm": "Ahmedabad", "Blr": "Bengaluru"})
df = df.drop_duplicates(subset=["order_id"], keep="last")`,
        },
        interviewTip: 'Always standardize text casing/whitespace before checking `.duplicated()` or doing `groupby`.',
      },
      {
        id: 'dcv-09',
        slug: 'datetime-data',
        order: 9,
        originalSessionNumber: 9,
        title: 'Session 9 — Working with Date & Time Data',
        shortTitle: 'Date & Time Features',
        portalStatus: 'completed',
        topics: ['pd.to_datetime(), components (year/month/weekday)', 'DatetimeIndex & resampling', 'Timezone handling & feature engineering'],
        snippet: {
          title: 'Monthly Resampling & Calendar Parts',
          language: 'python',
          description: 'Extract modeling features and resample uneven daily logs.',
          code: `df["order_date"] = pd.to_datetime(df["order_date"])
df["dow"] = df["order_date"].dt.dayofweek
monthly = df.set_index("order_date")["sales"].resample("ME").sum()`,
        },
        interviewTip: 'Convert timestamps to UTC internally before joining logs across regions.',
      },
      {
        id: 'dcv-10',
        slug: 'matplotlib-part-1',
        order: 10,
        originalSessionNumber: 10,
        title: 'Session 10 — Matplotlib (Part 1)',
        shortTitle: 'Matplotlib Pt 1',
        portalStatus: 'completed',
        topics: ['Line, bar, scatter, histogram basics', 'Titles, labels, legends'],
        snippet: {
          title: 'Labeled Bar Chart',
          language: 'python',
          description: 'Use the object-oriented `fig, ax` interface for maintainable charts.',
          code: `import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(7, 4))
ax.bar(["Q1", "Q2", "Q3", "Q4"], [120, 150, 138, 192])
ax.set_title("Quarterly Revenue")
ax.set_ylabel("USD (k)")
plt.tight_layout()`,
        },
        interviewTip: 'Always label axes and include units—unlabeled plots lose credibility in business reviews.',
      },
      {
        id: 'dcv-11',
        slug: 'matplotlib-part-2',
        order: 11,
        originalSessionNumber: 11,
        title: 'Session 11 — Matplotlib (Part 2)',
        shortTitle: 'Matplotlib Pt 2',
        portalStatus: 'completed',
        topics: ['Subplots & layout grids', 'Styling & multi-axis plots', 'Annotations & saving high-DPI PNGs'],
        snippet: {
          title: 'Side-by-Side Subplots',
          language: 'python',
          description: 'Compare distributions cleanly in a single figure.',
          code: `import matplotlib.pyplot as plt

fig, axes = plt.subplots(1, 2, figsize=(10, 4))
axes[0].hist(df["sales"], bins=25)
axes[0].set_title("Sales Distribution")
axes[1].boxplot(df["profit"])
axes[1].set_title("Profit Spread")
plt.tight_layout()`,
        },
        interviewTip: 'Avoid dual-axis charts unless viewers genuinely need to compare trends on different units.',
      },
      {
        id: 'dcv-12',
        slug: 'seaborn-part-1',
        order: 12,
        originalSessionNumber: 12,
        title: 'Session 12 — Seaborn (Part 1)',
        shortTitle: 'Seaborn Pt 1',
        portalStatus: 'completed',
        topics: ['Axes-level vs figure-level APIs', 'Distribution & categorical plots', 'Themes & palettes'],
        snippet: {
          title: 'Seaborn Distribution & Boxplot',
          language: 'python',
          description: 'Quickly inspect skewness and subgroup medians.',
          code: `import seaborn as sns

sns.set_theme(style="whitegrid")
sns.boxplot(data=df, x="region", y="profit")`,
        },
        interviewTip: 'Figure-level functions (`relplot`, `catplot`, `displot`) return a `FacetGrid` for easy small multiples.',
      },
      {
        id: 'dcv-13',
        slug: 'seaborn-part-2',
        order: 13,
        originalSessionNumber: 13,
        title: 'Session 13 — Seaborn (Part 2)',
        shortTitle: 'Seaborn Pt 2',
        portalStatus: 'completed',
        topics: ['pairplot & correlation heatmap', 'relplot, catplot, displot', 'jointplot & trend bars'],
        snippet: {
          title: 'Annotated Correlation Heatmap',
          language: 'python',
          description: 'Spotlight collinear features before regression modeling.',
          code: `import seaborn as sns

corr = df.select_dtypes("number").corr()
sns.heatmap(corr, annot=True, fmt=".2f", cmap="coolwarm", center=0)`,
        },
        interviewTip: 'Always set `center=0` on correlation heatmaps so positive and negative correlations share symmetric color scales.',
      },
      {
        id: 'dcv-14',
        slug: 'eda-part-1',
        order: 14,
        originalSessionNumber: 14,
        title: 'Session 14 — EDA (Part 1: Univariate / Bivariate / Multivariate)',
        shortTitle: 'EDA Pt 1 (Core)',
        portalStatus: 'completed',
        topics: ['Univariate distributions & outliers', 'Bivariate comparisons', 'Multivariate correlations & interactions'],
        snippet: {
          title: 'Quick Segment Aggregation',
          language: 'python',
          description: 'Check volume, central tendency, and spread per business segment.',
          code: `summary = df.groupby("segment").agg(
    orders=("order_id", "nunique"),
    total_sales=("sales", "sum"),
    median_profit=("profit", "median"),
)
print(summary)`,
        },
        interviewTip: 'Structure EDA with questions first—not random charts—so every visual supports a hypothesis.',
      },
      {
        id: 'dcv-15',
        slug: 'eda-part-2-auto-eda',
        order: 15,
        originalSessionNumber: 15,
        title: 'Session 15 — EDA (Part 2: Auto-EDA & Superstore Case Study)',
        shortTitle: 'Auto-EDA & Superstore',
        portalStatus: 'completed',
        topics: ['Auto-EDA: Pandas Profiling (ydata-profiling), Sweetviz, D-Tale', 'Case Study: Superstore Sales Analysis (Kaggle setup)'],
        snippet: {
          title: 'Generate Sweetviz EDA Report',
          language: 'python',
          description: 'Bootstrap fast exploratory profiling before deeper custom slicing.',
          code: `# pip install sweetviz
import sweetviz as sv

report = sv.analyze(df)
report.show_html("superstore_eda_report.html")`,
        },
        interviewTip: 'Use Auto-EDA for rapid first-pass audits, then manually validate domain logic and target leakage.',
      },
    ],
  },
  {
    id: 'working-with-databases',
    slug: 'working-with-databases',
    programOrder: 4,
    name: 'Working with Databases (SQL)',
    shortName: 'SQL & Databases',
    group: 'foundations',
    groupLabel: 'Foundations, Python, Data & Stats',
    description:
      'Relational databases, DDL/DML, filtering, aggregations, JOINs, subqueries, CTEs, window functions, Python SQLite integration, and Sales/HR/Zomato projects.',
    portalCompletedCount: 19,
    portalTotalCount: 19,
    portalStatus: 'completed',
    anomalies: [
      'Session 7 (Aggregate Functions) is listed BEFORE Session 6 (ORDER BY + Sorting) in the portal; normalized order preserved below with original numbers tagged.',
      'Case-Study Dataset (Zomato Bangalore Restaurants) has no session number in the portal.',
      'Session 13 (Window Functions Pt 1) final bullet line was cut off in the screenshot (marked TODO_VERIFY).',
    ],
    sessions: [
      {
        id: 'db-01',
        slug: 'db-intro-sql-basics',
        order: 1,
        originalSessionNumber: 1,
        title: 'Session 1 — Database Intro & SQL Basics',
        shortTitle: 'DB Intro & SQL Basics',
        portalStatus: 'completed',
        topics: ['Relational databases, tables, primary/foreign keys', 'SQL overview (DDL, DML, DQL)'],
        snippet: {
          title: 'Inspect Table Structure',
          language: 'sql',
          description: 'Verify column types and keys before writing joins.',
          code: `PRAGMA table_info(orders);`,
        },
        interviewTip: 'Primary keys uniquely identify rows; foreign keys enforce referential integrity between tables.',
      },
      {
        id: 'db-02',
        slug: 'db-setup-create-table',
        order: 2,
        originalSessionNumber: 2,
        title: 'Session 2 — Database Setup + CREATE TABLE',
        shortTitle: 'CREATE TABLE',
        portalStatus: 'completed',
        topics: ['Schema design & data types', 'Constraints: PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT'],
        snippet: {
          title: 'Create Orders Table',
          language: 'sql',
          description: 'Add explicit NOT NULL and CHECK constraints at schema level.',
          code: `CREATE TABLE orders (
  order_id INT PRIMARY KEY,
  customer_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL CHECK (amount >= 0),
  created_at DATE DEFAULT CURRENT_DATE
);`,
        },
        interviewTip: 'Enforce critical business invariants with database constraints rather than relying purely on app code.',
      },
      {
        id: 'db-03',
        slug: 'insert-update-delete',
        order: 3,
        originalSessionNumber: 3,
        title: 'Session 3 — INSERT, UPDATE & DELETE',
        shortTitle: 'INSERT / UPDATE / DELETE',
        portalStatus: 'completed',
        topics: ['Inserting single & multiple rows', 'UPDATE & DELETE statements', 'Using WHERE safely & best practices'],
        snippet: {
          title: 'Safe DML Operations',
          language: 'sql',
          description: 'Test the WHERE filter with SELECT before running UPDATE or DELETE.',
          code: `INSERT INTO orders (order_id, customer_id, amount)
VALUES (1001, 42, 249.50);

-- Preview first, then update
UPDATE orders
SET amount = 229.50
WHERE order_id = 1001;`,
        },
        interviewTip: 'Never execute `UPDATE` or `DELETE` without first validating the affected rows using a matching `SELECT`.',
      },
      {
        id: 'db-04',
        slug: 'select-statement-basics',
        order: 4,
        originalSessionNumber: 4,
        title: 'Session 4 — SELECT Statement Basics',
        shortTitle: 'SELECT Basics',
        portalStatus: 'completed',
        topics: ['SELECT all & specific columns', 'DISTINCT keyword, column alias, LIMIT', 'Reading query outputs & common mistakes'],
        snippet: {
          title: 'Distinct Aliased Selection',
          language: 'sql',
          description: 'Prefer explicit column names over `SELECT *` in production queries.',
          code: `SELECT DISTINCT city AS customer_city
FROM customers
LIMIT 10;`,
        },
        interviewTip: 'Avoid `SELECT *` in pipelines—explicit columns protect queries from breaking on schema changes.',
      },
      {
        id: 'db-05',
        slug: 'where-clause-like',
        order: 5,
        originalSessionNumber: 5,
        title: 'Session 5 — WHERE Clause + LIKE',
        shortTitle: 'WHERE & LIKE',
        portalStatus: 'completed',
        topics: ['WHERE filtering & comparison operators', 'AND / OR, BETWEEN, IN', 'LIKE with % wildcard & pattern matching'],
        snippet: {
          title: 'Filtering with IN, BETWEEN & LIKE',
          language: 'sql',
          description: 'Parenthesize OR conditions combined with AND.',
          code: `SELECT order_id, customer_name, amount
FROM orders
WHERE status IN ('paid', 'shipped')
  AND amount BETWEEN 500 AND 5000
  AND customer_name LIKE 'A%';`,
        },
        interviewTip: 'Leading wildcards (`LIKE \'%term%\'`) prevent standard B-tree index lookups and trigger full table scans.',
      },
      {
        id: 'db-06',
        slug: 'order-by-sorting',
        order: 6,
        originalSessionNumber: 6,
        title: 'Session 6 — ORDER BY + Sorting',
        shortTitle: 'ORDER BY & Sorting',
        portalStatus: 'completed',
        anomalyNote: 'Portal lists Session 7 before Session 6; normalized to order 6',
        topics: ['ASC / DESC sorting', 'Multi-column tie-breakers', 'Top-N with LIMIT'],
        snippet: {
          title: 'Top Orders with Deterministic Tie-Break',
          language: 'sql',
          description: 'Add a unique column as final sort key for reproducible paging.',
          code: `SELECT order_id, amount, created_at
FROM orders
ORDER BY amount DESC, order_id ASC
LIMIT 5;`,
        },
        interviewTip: 'Remember `NULL` sort order differs between engines (PostgreSQL supports `NULLS LAST`).',
      },
      {
        id: 'db-07',
        slug: 'aggregate-functions',
        order: 7,
        originalSessionNumber: 7,
        title: 'Session 7 — Aggregate Functions',
        shortTitle: 'Aggregate Functions',
        portalStatus: 'completed',
        anomalyNote: 'Portal lists Session 7 before Session 6; normalized to order 7',
        topics: ['COUNT, SUM, AVG, MIN, MAX', 'COUNT(*) vs COUNT(column) NULL behavior'],
        snippet: {
          title: 'Summary KPI Query',
          language: 'sql',
          description: 'Compare total rows vs non-null values in a single scan.',
          code: `SELECT
  COUNT(*) AS total_rows,
  COUNT(discount) AS discounted_rows,
  ROUND(AVG(amount), 2) AS avg_order
FROM orders;`,
        },
        interviewTip: '`AVG()` ignores `NULL` rows—use `COALESCE(col, 0)` if missing should count as zero.',
      },
      {
        id: 'db-08',
        slug: 'group-by-having',
        order: 8,
        originalSessionNumber: 8,
        title: 'Session 8 — GROUP BY + HAVING',
        shortTitle: 'GROUP BY & HAVING',
        portalStatus: 'completed',
        topics: ['Grouping metrics by dimensions', 'Filtering groups with HAVING vs rows with WHERE'],
        snippet: {
          title: 'High-Value Regions',
          language: 'sql',
          description: 'WHERE filters rows before aggregation; HAVING filters groups after.',
          code: `SELECT region, SUM(amount) AS total_sales
FROM orders
WHERE status = 'paid'
GROUP BY region
HAVING SUM(amount) > 50000
ORDER BY total_sales DESC;`,
        },
        interviewTip: 'Know SQL logical execution order: `FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT`.',
      },
      {
        id: 'db-09',
        slug: 'joins-part-1',
        order: 9,
        originalSessionNumber: 9,
        title: 'Session 9 — JOINS (Part 1: INNER / LEFT / RIGHT)',
        shortTitle: 'JOINS Pt 1',
        portalStatus: 'completed',
        topics: ['INNER JOIN, LEFT JOIN, RIGHT JOIN', 'Preserving unmatched dimension records'],
        snippet: {
          title: 'Customers Without Orders (Anti-Join)',
          language: 'sql',
          description: 'LEFT JOIN + IS NULL finds rows with no match.',
          code: `SELECT c.customer_id, c.name
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;`,
        },
        interviewTip: 'Putting a right-table filter in `WHERE` turns a `LEFT JOIN` into an `INNER JOIN`—put it in `ON` instead.',
      },
      {
        id: 'db-10',
        slug: 'joins-part-2',
        order: 10,
        originalSessionNumber: 10,
        title: 'Session 10 — JOINS (Part 2: FULL / SELF / Multi-Join)',
        shortTitle: 'JOINS Pt 2',
        portalStatus: 'completed',
        topics: ['FULL OUTER JOIN & SELF JOIN', 'Multiple joins & diagnosing duplicate explosions'],
        snippet: {
          title: 'Employee–Manager Self Join',
          language: 'sql',
          description: 'Alias the same table twice to query hierarchical relationships.',
          code: `SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id;`,
        },
        interviewTip: 'Check row counts before and after every join to catch unintended many-to-many fan-out.',
      },
      {
        id: 'db-11',
        slug: 'subqueries',
        order: 11,
        originalSessionNumber: 11,
        title: 'Session 11 — Subqueries',
        shortTitle: 'Subqueries',
        portalStatus: 'completed',
        topics: ['Scalar & multi-row subqueries', 'Correlated subqueries & EXISTS'],
        snippet: {
          title: 'Above-Average Orders',
          language: 'sql',
          description: 'Compare each order against the global average.',
          code: `SELECT order_id, amount
FROM orders
WHERE amount > (SELECT AVG(amount) FROM orders);`,
        },
        interviewTip: 'Prefer `EXISTS` over `IN` when checking presence against large subqueries containing potential `NULL`s.',
      },
      {
        id: 'db-12',
        slug: 'cte-with-clause',
        order: 12,
        originalSessionNumber: 12,
        title: 'Session 12 — CTE (WITH Clause)',
        shortTitle: 'CTEs (WITH Clause)',
        portalStatus: 'completed',
        topics: ['Common Table Expressions for readability', 'Chained CTEs & recursive CTE intro'],
        snippet: {
          title: 'Chained CTE Pipeline',
          language: 'sql',
          description: 'Decompose complex analytics into readable named steps.',
          code: `WITH region_totals AS (
  SELECT region, SUM(amount) AS revenue
  FROM orders
  GROUP BY region
)
SELECT region, revenue
FROM region_totals
WHERE revenue >= (SELECT AVG(revenue) FROM region_totals);`,
        },
        interviewTip: 'CTEs improve maintainability and debugging far more than deeply nested subqueries.',
      },
      {
        id: 'db-13',
        slug: 'window-functions-part-1',
        order: 13,
        originalSessionNumber: 13,
        title: 'Session 13 — Window Functions (Part 1)',
        shortTitle: 'Window Functions Pt 1',
        portalStatus: 'completed',
        topics: ['OVER() & PARTITION BY', 'ROW_NUMBER(), RANK(), DENSE_RANK()', 'TODO_VERIFY: final bullet truncated in screenshot'],
        todoVerify: ['Final bullet line under Working with Databases Session 13 (Window Functions Part 1) was cut off at the bottom edge of the screenshot.'],
        snippet: {
          title: 'Top 2 Products per Category',
          language: 'sql',
          description: 'Window functions rank rows without collapsing group detail.',
          code: `WITH ranked AS (
  SELECT
    category, product_name, revenue,
    DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk
  FROM product_sales
)
SELECT * FROM ranked WHERE rnk <= 2;`,
        },
        interviewTip: 'Memorize the difference: `ROW_NUMBER` (1,2,3), `RANK` (1,1,3 — skips), `DENSE_RANK` (1,1,2 — no gaps).',
      },
      {
        id: 'db-14',
        slug: 'window-functions-part-2',
        order: 14,
        originalSessionNumber: 14,
        title: 'Session 14 — Window Functions (Part 2: LAG / LEAD / Running Total)',
        shortTitle: 'Window Functions Pt 2',
        portalStatus: 'completed',
        topics: ['LAG() & LEAD()', 'Running totals with SUM() OVER()', 'Moving averages'],
        snippet: {
          title: 'Month-over-Month Growth & Running Total',
          language: 'sql',
          description: 'Compute period deltas cleanly without self joins.',
          code: `SELECT
  month,
  revenue,
  LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
  SUM(revenue) OVER (ORDER BY month ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM monthly_sales;`,
        },
        interviewTip: 'Always specify `ORDER BY` inside `OVER()` when calculating running totals or moving averages.',
      },
      {
        id: 'db-15',
        slug: 'sql-python-integration',
        order: 15,
        originalSessionNumber: 15,
        title: 'Session 15 — SQL + Python Integration',
        shortTitle: 'SQL + Python (sqlite3)',
        portalStatus: 'completed',
        topics: ['sqlite3 connection lifecycle', 'Loading query results into Pandas DataFrames'],
        snippet: {
          title: 'Parameterized SQLite Query in Pandas',
          language: 'python',
          description: 'Use parameter placeholders (`?`) to prevent SQL injection.',
          code: `import sqlite3, pandas as pd

with sqlite3.connect("analytics.db") as conn:
    df = pd.read_sql_query(
        "SELECT * FROM orders WHERE region = ?",
        conn,
        params=("West",),
    )
print(df.head())`,
        },
        interviewTip: 'Never build SQL queries with f-strings on user input—always pass parameterized values.',
      },
      {
        id: 'db-16',
        slug: 'sql-project-sales',
        order: 16,
        originalSessionNumber: 16,
        title: 'Session 16 — SQL Project: Sales Analysis',
        shortTitle: 'SQL Project: Sales',
        portalStatus: 'completed',
        topics: ['Revenue trends, top products, customer segments', 'Cohort & repeat-buyer SQL queries'],
        snippet: {
          title: 'Revenue Share by Category',
          language: 'sql',
          description: 'Combine GROUP BY with a window SUM for share-of-wallet %.',
          code: `SELECT
  category,
  SUM(revenue) AS rev,
  ROUND(100.0 * SUM(revenue) / SUM(SUM(revenue)) OVER (), 2) AS share_pct
FROM order_items
GROUP BY category;`,
        },
        interviewTip: 'Pair SQL aggregations with concise business recommendations—not just raw tables.',
      },
      {
        id: 'db-17',
        slug: 'sql-project-hr',
        order: 17,
        originalSessionNumber: 17,
        title: 'Session 17 — SQL Project: HR Analysis',
        shortTitle: 'SQL Project: HR',
        portalStatus: 'completed',
        topics: ['Department headcount, attrition rates, salary bands', 'Tenure & promotion analysis'],
        snippet: {
          title: 'Department Attrition Rate',
          language: 'sql',
          description: 'Conditional AVG produces percentages in a single readable line.',
          code: `SELECT
  department,
  COUNT(*) AS headcount,
  ROUND(100.0 * AVG(CASE WHEN status = 'Left' THEN 1 ELSE 0 END), 2) AS attrition_pct
FROM employees
GROUP BY department
ORDER BY attrition_pct DESC;`,
        },
        interviewTip: 'Watch denominator definitions when computing attrition (ending headcount vs average headcount).',
      },
      {
        id: 'db-18',
        slug: 'sql-interview-revision',
        order: 18,
        originalSessionNumber: 18,
        title: 'Session 18 — Interview Questions + Final Revision',
        shortTitle: 'SQL Interview Revision',
        portalStatus: 'completed',
        topics: ['Second-highest salary, duplicates removal, consecutive days', 'Window vs GROUP BY trade-offs'],
        snippet: {
          title: 'Second Highest Salary (Safe)',
          language: 'sql',
          description: 'Handles ties cleanly using DENSE_RANK.',
          code: `WITH ranked AS (
  SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT MAX(salary) AS second_highest FROM ranked WHERE rnk = 2;`,
        },
        interviewTip: 'Practice explaining `WHERE` vs `HAVING`, `UNION` vs `UNION ALL`, and window functions out loud.',
      },
      {
        id: 'db-19',
        slug: 'zomato-case-study',
        order: 19,
        originalSessionNumber: null,
        title: 'Case Study Dataset — Zomato Bangalore Restaurants (Kaggle)',
        shortTitle: 'Case Study: Zomato',
        portalStatus: 'completed',
        anomalyNote: 'Unnumbered case-study entry in portal',
        topics: ['Real-world Kaggle dataset exploration in SQL', 'Ratings, cuisines, locations, cost-for-two analysis'],
        snippet: {
          title: 'Top Rated Neighborhoods',
          language: 'sql',
          description: 'Filter out low-sample locations with HAVING before ranking.',
          code: `SELECT location, COUNT(*) AS restaurants, ROUND(AVG(rating), 2) AS avg_rating
FROM zomato_bangalore
WHERE rating IS NOT NULL
GROUP BY location
HAVING COUNT(*) >= 30
ORDER BY avg_rating DESC
LIMIT 10;`,
        },
        interviewTip: 'Always set a minimum count threshold (`HAVING COUNT(*) >= N`) when ranking averages.',
      },
    ],
  },
  {
    id: 'essential-statistics-math',
    slug: 'essential-statistics-math',
    programOrder: 5,
    name: 'Essential Statistics and Mathematics for Data Science',
    shortName: 'Statistics & Math',
    group: 'foundations',
    groupLabel: 'Foundations, Python, Data & Stats',
    description:
      'Descriptive statistics, skewness, sampling, hypothesis testing, correlation, probability, normal distribution, Bayes theorem, and linear algebra intuition for ML.',
    portalCompletedCount: 0,
    portalTotalCount: 12,
    portalStatus: 'pending',
    anomalies: [],
    sessions: [
      {
        id: 'stat-01',
        slug: 'intro-to-statistics',
        order: 1,
        originalSessionNumber: 1,
        title: 'Session 1 — Intro to Statistics',
        shortTitle: 'Intro to Statistics',
        portalStatus: 'pending',
        topics: ['Descriptive vs inferential statistics', 'Variable types: nominal, ordinal, discrete, continuous'],
        snippet: {
          title: 'Quick Descriptive Stats',
          language: 'python',
          description: 'Compute count, mean, std, and quartiles cleanly.',
          code: `import pandas as pd
s = pd.Series([12, 15, 18, 22, 24, 30, 95])
print(s.describe())`,
        },
        interviewTip: 'Descriptive stats summarize what you observed; inferential stats generalize to a larger population.',
      },
      {
        id: 'stat-02',
        slug: 'mean-median-mode',
        order: 2,
        originalSessionNumber: 2,
        title: 'Session 2 — Mean, Median & Mode',
        shortTitle: 'Mean, Median & Mode',
        portalStatus: 'pending',
        topics: ['Measures of central tendency', 'Sensitivity to outliers'],
        snippet: {
          title: 'Central Tendency Comparison',
          language: 'python',
          description: 'See how one extreme salary pulls the mean far above the median.',
          code: `import numpy as np
salaries = np.array([40, 45, 48, 50, 52, 420])
print("Mean:", salaries.mean(), "Median:", np.median(salaries))`,
        },
        interviewTip: 'Use median for skewed metrics like income or house prices; mode for categorical features.',
      },
      {
        id: 'stat-03',
        slug: 'variance-std-dev',
        order: 3,
        originalSessionNumber: 3,
        title: 'Session 3 — Variance & Standard Deviation',
        shortTitle: 'Variance & Std Dev',
        portalStatus: 'pending',
        topics: ['What is variance & standard deviation', 'Low vs high deviation', 'Real examples using marks/salary & spread interpretation'],
        snippet: {
          title: 'Population vs Sample Std Dev',
          language: 'python',
          description: 'Bessel correction (`ddof=1`) is used for sample estimates.',
          code: `import numpy as np
marks = np.array([72, 75, 78, 80, 85])
print("Sample var:", np.var(marks, ddof=1), "Sample std:", np.std(marks, ddof=1))`,
        },
        interviewTip: 'Standard deviation is preferred for interpretation because it shares the same units as the data.',
      },
      {
        id: 'stat-04',
        slug: 'skewness-basic',
        order: 4,
        originalSessionNumber: 4,
        title: 'Session 4 — Skewness (Basic)',
        shortTitle: 'Skewness',
        portalStatus: 'pending',
        topics: ['What is skewness', 'Left skewed, right skewed, symmetrical distributions', 'How skewness affects mean/median', 'Income data examples & graph understanding'],
        snippet: {
          title: 'Measure Skewness',
          language: 'python',
          description: 'Positive skew indicates a long right tail (e.g., incomes).',
          code: `import pandas as pd
income = pd.Series([25, 30, 32, 35, 38, 42, 180])
print("Skewness:", round(income.skew(), 3))`,
        },
        interviewTip: 'In right-skewed data: `Mode < Median < Mean`. Apply `log1p` when linear models need symmetry.',
      },
      {
        id: 'stat-05',
        slug: 'sampling',
        order: 5,
        originalSessionNumber: 5,
        title: 'Session 5 — Sampling',
        shortTitle: 'Sampling & Bias',
        portalStatus: 'pending',
        topics: ['Population vs sample & why sampling is used', 'Types of sampling & random sampling', 'Bias in sampling & real survey examples', 'Hands-on: Importance in ML'],
        snippet: {
          title: 'Stratified Sample with scikit-learn',
          language: 'python',
          description: 'Preserve minority class ratios during sampling.',
          code: `from sklearn.model_selection import train_test_split
# X_train, X_test, y_train, y_test = train_test_split(
#     X, y, test_size=0.2, stratify=y, random_state=42
# )`,
        },
        interviewTip: 'Sampling bias cannot be fixed by collecting more data from the same biased source.',
      },
      {
        id: 'stat-06',
        slug: 'hypothesis-testing',
        order: 6,
        originalSessionNumber: 6,
        title: 'Session 6 — Hypothesis Testing (Basic, p-value, A/B Testing)',
        shortTitle: 'Hypothesis & A/B Testing',
        portalStatus: 'pending',
        topics: ['Null vs alternative hypotheses', 'p-value & significance level (alpha)', 'A/B testing fundamentals'],
        snippet: {
          title: 'Two-Sample Welch t-Test',
          language: 'python',
          description: 'Test whether two variant means differ significantly.',
          code: `from scipy import stats
a = [12, 14, 15, 13, 16]
b = [15, 17, 16, 18, 19]
t_stat, p_val = stats.ttest_ind(a, b, equal_var=False)
print(f"t={t_stat:.2f}, p={p_val:.4f}")`,
        },
        interviewTip: 'A p-value is NOT the probability that the null hypothesis is true—it is `P(data at least this extreme | H0 true)`.',
      },
      {
        id: 'stat-07',
        slug: 'correlation',
        order: 7,
        originalSessionNumber: 7,
        title: 'Session 7 — Correlation',
        shortTitle: 'Correlation vs Causation',
        portalStatus: 'pending',
        topics: ['Correlation coefficient (Pearson/Spearman)', 'Correlation vs causation'],
        snippet: {
          title: 'Pearson vs Spearman',
          language: 'python',
          description: 'Use Spearman when the relationship is monotonic but non-linear.',
          code: `import pandas as pd
df = pd.DataFrame({"x": [1, 2, 3, 4, 5], "y": [2, 5, 10, 17, 26]})
print("Pearson:", df["x"].corr(df["y"], method="pearson"))
print("Spearman:", df["x"].corr(df["y"], method="spearman"))`,
        },
        interviewTip: 'Pearson only captures linear correlation—a zero value does not rule out a strong curved relationship.',
      },
      {
        id: 'stat-08',
        slug: 'probability-basics',
        order: 8,
        originalSessionNumber: 8,
        title: 'Session 8 — Probability Basics',
        shortTitle: 'Probability Basics',
        portalStatus: 'pending',
        topics: ['Events, sample space, addition/multiplication rules', 'Conditional probability intro'],
        snippet: {
          title: 'Conditional Probability Simulation',
          language: 'python',
          description: 'Estimate P(A | B) directly from event counts.',
          code: `import numpy as np
rng = np.random.default_rng(42)
die = rng.integers(1, 7, size=100_000)
even = die % 2 == 0
gt_3 = die > 3
print("P(die > 3 | even) ≈", (even & gt_3).sum() / even.sum())`,
        },
        interviewTip: 'Always double-check whether two events are independent before multiplying `P(A) * P(B)`.',
      },
      {
        id: 'stat-09',
        slug: 'normal-distribution',
        order: 9,
        originalSessionNumber: 9,
        title: 'Session 9 — Normal Distribution (68-95-99 Rule)',
        shortTitle: 'Normal Distribution',
        portalStatus: 'pending',
        topics: ['Gaussian bell curve', 'Empirical rule: 68% / 95% / 99.7%', 'Z-scores'],
        snippet: {
          title: 'Compute Z-Score Outliers',
          language: 'python',
          description: 'Values beyond |z| > 3 sit outside 99.7% of a normal curve.',
          code: `import numpy as np
x = np.array([10, 12, 11, 13, 12, 35])
z = (x - x.mean()) / x.std()
print("Z-scores:", np.round(z, 2))`,
        },
        interviewTip: 'Linear regression does not require features `X` to be normal—only errors/residuals for valid inference.',
      },
      {
        id: 'stat-10',
        slug: 'bayes-theorem',
        order: 10,
        originalSessionNumber: 10,
        title: 'Session 10 — Bayes Theorem (Basic)',
        shortTitle: 'Bayes Theorem',
        portalStatus: 'pending',
        topics: ['Prior, likelihood, evidence, posterior', 'Medical testing / spam intuition'],
        snippet: {
          title: 'Rare-Disease Posterior Calculator',
          language: 'python',
          description: 'Base-rate neglect explains why positive tests can still have low precision.',
          code: `p_d = 0.01           # prevalence
p_pos_d = 0.99       # sensitivity
p_pos_not_d = 0.05   # false positive rate
p_pos = p_pos_d * p_d + p_pos_not_d * (1 - p_d)
posterior = (p_pos_d * p_d) / p_pos
print(f"P(Disease | Positive) = {posterior:.2%}")`,
        },
        interviewTip: 'Bayes theorem is the backbone of Naive Bayes classifiers and Bayesian A/B testing.',
      },
      {
        id: 'stat-11',
        slug: 'vectors-matrices',
        order: 11,
        originalSessionNumber: 11,
        title: 'Session 11 — Vectors & Matrices (Basic)',
        shortTitle: 'Vectors & Matrices',
        portalStatus: 'pending',
        topics: ['Feature vectors, dot product, norms', 'Matrix shapes and transpose'],
        snippet: {
          title: 'Cosine Similarity Between Two Vectors',
          language: 'python',
          description: 'Core similarity formula used in NLP and RAG vector search.',
          code: `import numpy as np
a, b = np.array([1, 2, 3]), np.array([2, 4, 6])
cos_sim = (a @ b) / (np.linalg.norm(a) * np.linalg.norm(b))
print("Cosine similarity:", round(cos_sim, 4))`,
        },
        interviewTip: 'Dot product measures alignment; cosine similarity normalizes out vector magnitude.',
      },
      {
        id: 'stat-12',
        slug: 'matrix-mult-linear-reg-math',
        order: 12,
        originalSessionNumber: 12,
        title: 'Session 12 — Matrix Multiplication & Linear Regression Math Intuition',
        shortTitle: 'Linear Regression Math',
        portalStatus: 'pending',
        topics: ['Matrix multiplication dimensions (m×n)(n×p)', 'y = Xw + b vectorized notation', 'Normal equation intuition'],
        snippet: {
          title: 'Ordinary Least Squares Normal Equation',
          language: 'python',
          description: 'Closed-form weights solved directly via linear algebra.',
          code: `import numpy as np
X = np.array([[1, 1], [1, 2], [1, 3]])  # bias column + feature
y = np.array([2.0, 4.0, 6.0])
w = np.linalg.pinv(X.T @ X) @ X.T @ y
print("Intercept & Slope:", np.round(w, 3))`,
        },
        interviewTip: 'Closed-form OLS becomes slow for huge feature counts; that is why ML frameworks switch to Gradient Descent.',
      },
    ],
  },
];
