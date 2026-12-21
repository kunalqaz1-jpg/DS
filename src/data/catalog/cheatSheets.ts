import { SnippetLanguage, TrackGroup } from './types';

export interface ModuleCheatSheet {
  moduleId: string;
  programOrder: number;
  group: TrackGroup;
  title: string;
  shortTitle: string;
  subtitle: string;
  /** True for Supervised ML which renders the existing 15-algorithm master table */
  usesLegacyMasterTable?: boolean;
  table: {
    headers: string[];
    rows: string[][];
  };
  keyRules: string[];
  snippet?: {
    label: string;
    language: SnippetLanguage;
    code: string;
  };
}

export const MODULE_CHEAT_SHEETS: ModuleCheatSheet[] = [
  {
    moduleId: 'intro-data-science',
    programOrder: 1,
    group: 'foundations',
    title: 'Introduction to Data Science & Git/GitHub',
    shortTitle: 'Intro DS & Git',
    subtitle: 'DS lifecycle stages, GenAI touchpoints, project layouts, and essential Git commands.',
    table: {
      headers: ['Git Command', 'Stage Transition', 'Purpose'],
      rows: [
        ['git init / git clone', 'Remote -> Local', 'Create a new repo or download an existing one'],
        ['git status', 'Inspect', 'Show untracked, modified, and staged files'],
        ['git add <file>', 'Working -> Staging', 'Stage specific changes for the next commit'],
        ['git commit -m "..."', 'Staging -> History', 'Save an atomic snapshot to local history'],
        ['git checkout -b feat', 'Branching', 'Create and switch to a feature branch'],
        ['git pull / git push', 'Local <-> Remote', 'Sync commits with GitHub'],
        ['git lfs track "*.csv"', 'Large Files', 'Store large binaries outside normal Git objects'],
      ],
    },
    keyRules: [
      'DS Lifecycle order: Problem -> Collection -> Preparation -> EDA -> Modeling -> Evaluation -> Deployment.',
      'Separate raw/ and processed/ data folders; never commit secrets (.env) or raw multi-GB datasets to Git.',
      'Use Pull Requests and atomic commit messages on feature branches instead of pushing directly to main.',
      'Use nbdime for readable Jupyter notebook diffs and GitHub Pages/Streamlit for portfolio hosting.',
    ],
    snippet: {
      label: 'Branch & PR Workflow',
      language: 'bash',
      code: `git checkout -b feature-eda
git add notebooks/eda.ipynb README.md
git commit -m "Add initial EDA summary and charts"
git push -u origin feature-eda`,
    },
  },
  {
    moduleId: 'python-for-ds',
    programOrder: 2,
    group: 'foundations',
    title: 'Python for Data Science & REST APIs',
    shortTitle: 'Python & APIs',
    subtitle: 'Core structures, functional helpers, OOP concepts, exceptions, and requests patterns.',
    table: {
      headers: ['Structure', 'Ordered', 'Mutable', 'Unique', 'Best Use Case'],
      rows: [
        ['list []', 'Yes', 'Yes', 'No', 'Ordered sequences, dynamic arrays'],
        ['tuple ()', 'Yes', 'No', 'No', 'Fixed records, dict keys'],
        ['dict {}', 'Yes (3.7+)', 'Yes', 'Keys yes', 'O(1) key-value lookup maps'],
        ['set {}', 'No', 'Yes', 'Yes', 'Fast membership checks, dedup'],
      ],
    },
    keyRules: [
      'Scope resolution follows LEGB: Local -> Enclosing -> Global -> Built-in.',
      'Use generators (yield) for streaming large files in O(1) memory; use with open() for safe file closing.',
      'Always pass timeout= to requests.get()/post() and call resp.raise_for_status().',
      'Never use mutable defaults like def f(items=[]); use None and initialize inside the function.',
    ],
    snippet: {
      label: 'Safe API Fetch & JSON Save',
      language: 'python',
      code: `import requests
resp = requests.get(url, params={"symbol": "BTCUSDT"}, timeout=10)
resp.raise_for_status()
data = resp.json()`,
    },
  },
  {
    moduleId: 'data-collection-viz-eda',
    programOrder: 3,
    group: 'foundations',
    title: 'NumPy, Pandas, Cleaning, Visualization & EDA',
    shortTitle: 'NumPy, Pandas & EDA',
    subtitle: 'Vectorization, missing-value mechanisms, outlier handling, datetime resampling, and plotting.',
    table: {
      headers: ['Task', 'Recommended Method', 'Watch Out For'],
      rows: [
        ['Missing Values', 'fillna(median / mode) or ffill/bfill', 'Audit MCAR vs MAR vs MNAR before imputing'],
        ['Outliers (Skewed)', 'IQR [Q1 - 1.5·IQR, Q3 + 1.5·IQR]', 'Z-score fails on skewed distributions'],
        ['Duplicates', 'drop_duplicates(subset=[...])', 'Trim spaces/case before deduplicating'],
        ['Joins', 'df.merge(..., how="left", validate="m:1")', 'Detect unintended row explosions early'],
        ['Time Series', 'set_index(dt).resample("ME").sum()', 'Normalize timezones to UTC before joins'],
        ['Correlation Plot', 'sns.heatmap(corr, annot=True, center=0)', 'Pearson captures linear correlation only'],
      ],
    },
    keyRules: [
      'Broadcasting aligns NumPy shapes from right to left (equal or 1).',
      'Use object-oriented Matplotlib (fig, ax = plt.subplots()) for clean subplots and annotations.',
      'Seaborn figure-level APIs (relplot, catplot, displot) create FacetGrids for multi-panel comparisons.',
      'Treat Auto-EDA (Sweetviz / ydata-profiling / D-Tale) as a fast audit, never a substitute for domain checks.',
    ],
    snippet: {
      label: 'IQR Clipping & Monthly Resample',
      language: 'python',
      code: `q1, q3 = df["salary"].quantile([0.25, 0.75])
iqr = q3 - q1
df["salary"] = df["salary"].clip(q1 - 1.5 * iqr, q3 + 1.5 * iqr)
monthly = df.set_index("order_date")["sales"].resample("ME").sum()`,
    },
  },
  {
    moduleId: 'working-with-databases',
    programOrder: 4,
    group: 'foundations',
    title: 'Working with Databases (SQL)',
    shortTitle: 'SQL & Databases',
    subtitle: 'Logical execution order, joins, CTEs, window functions, and Python integration.',
    table: {
      headers: ['Window Function', 'Ties Behavior', 'Typical Use Case'],
      rows: [
        ['ROW_NUMBER()', '1, 2, 3 (unique)', 'Deduplicating rows or pagination'],
        ['RANK()', '1, 1, 3 (skips gap)', 'Competition-style leaderboard'],
        ['DENSE_RANK()', '1, 1, 2 (no gap)', 'Top-N distinct salaries per dept'],
        ['LAG() / LEAD()', 'Prev / Next row', 'MoM growth, retention deltas'],
        ['SUM() OVER (...)', 'Running / rolling', 'Cumulative revenue, moving averages'],
      ],
    },
    keyRules: [
      'Execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.',
      'WHERE filters rows before aggregation; HAVING filters grouped aggregates after.',
      'Filtering the right table in WHERE turns a LEFT JOIN into an INNER JOIN—move right-table conditions into ON.',
      'Always pass parameterized queries (?) when querying SQLite/Postgres from Python.',
    ],
    snippet: {
      label: 'Top-N per Group via CTE + DENSE_RANK',
      language: 'sql',
      code: `WITH ranked AS (
  SELECT dept, name, salary,
         DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT * FROM ranked WHERE rnk <= 2;`,
    },
  },
  {
    moduleId: 'essential-statistics-math',
    programOrder: 5,
    group: 'foundations',
    title: 'Essential Statistics & Mathematics for DS',
    shortTitle: 'Statistics & Math',
    subtitle: 'Distributions, skewness, hypothesis testing, Bayes theorem, and linear algebra rules.',
    table: {
      headers: ['Concept', 'Formula / Rule', 'When / How to Use'],
      rows: [
        ['Empirical Rule', '68% / 95% / 99.7% (±1, 2, 3σ)', 'Normal distribution outlier intuition'],
        ['Right Skew', 'Mode < Median < Mean', 'Use median; consider log1p transform'],
        ['Z-Score', 'z = (x - μ) / σ', 'Standardization & |z| > 3 anomaly check'],
        ['Bayes Theorem', 'P(A|B) = P(B|A)·P(A) / P(B)', 'Updating beliefs with base-rate priors'],
        ['Cosine Similarity', '(a · b) / (||a|| · ||b||)', 'Direction similarity in NLP/RAG vectors'],
        ['OLS Normal Eq.', 'w = (XᵀX)⁻¹ Xᵀy', 'Closed-form linear regression weights'],
      ],
    },
    keyRules: [
      'p-value is P(data at least this extreme | H0 is true)—NOT the probability that H0 is true.',
      'Correlation does not imply causation; Spearman handles monotonic non-linear trends.',
      'Use Bessel correction (ddof=1) for sample variance/std dev.',
      'Sampling bias cannot be fixed simply by collecting more rows from the same biased source.',
    ],
    snippet: {
      label: 'Welch Two-Sample t-Test',
      language: 'python',
      code: `from scipy import stats
t_stat, p_val = stats.ttest_ind(variant_a, variant_b, equal_var=False)
print(f"t={t_stat:.3f}, p={p_val:.4f}")`,
    },
  },
  {
    moduleId: 'supervised-ml',
    programOrder: 6,
    group: 'core-ml',
    title: 'Supervised Machine Learning (15-Algorithm Master Sheet)',
    shortTitle: 'Supervised ML',
    subtitle: 'Scaling needs, outlier sensitivity, interpretability, hyperparameters, and model selection guide.',
    usesLegacyMasterTable: true,
    table: { headers: [], rows: [] },
    keyRules: [],
  },
  {
    moduleId: 'unsupervised-ml',
    programOrder: 7,
    group: 'core-ml',
    title: 'Unsupervised Machine Learning',
    shortTitle: 'Unsupervised ML',
    subtitle: 'K-Means, DBSCAN, Hierarchical clustering, dendrograms, PCA, and internal metrics.',
    table: {
      headers: ['Method', 'Needs k?', 'Arbitrary Shapes', 'Noise Handling', 'Complexity / Caveat'],
      rows: [
        ['K-Means (KMeans++)', 'Yes', 'No (spherical)', 'Sensitive to outliers', 'Fast; use Elbow + Silhouette'],
        ['DBSCAN', 'No', 'Yes', 'Labels noise as -1', 'Struggles with varying densities'],
        ['Agglomerative (Ward)', 'Cut level', 'Partial', 'Sensitive (single link)', 'O(n²) memory; great dendrograms'],
        ['PCA', 'n_components', 'Linear only', 'Sensitive to scale', 'Standardize features first!'],
      ],
    },
    keyRules: [
      'Always scale numeric features (StandardScaler) before K-Means, DBSCAN, Hierarchical, or PCA.',
      'Silhouette score ranges from -1 to +1; higher values indicate tighter, better-separated clusters.',
      'For PCA, pass n_components=0.95 to automatically retain 95% of explained variance.',
      'Cluster labels are arbitrary integers—always profile median feature values to name business segments.',
    ],
    snippet: {
      label: 'KMeans++ & Silhouette Evaluation',
      language: 'python',
      code: `from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
labels = KMeans(n_clusters=4, init="k-means++", n_init="auto", random_state=42).fit_predict(X_scaled)
print("Silhouette:", round(silhouette_score(X_scaled, labels), 3))`,
    },
  },
  {
    moduleId: 'streamlit-apps',
    programOrder: 8,
    group: 'core-ml',
    title: 'Streamlit: Building & Deploying Data Apps',
    shortTitle: 'Streamlit Apps',
    subtitle: 'Caching decorators, forms, layouts, CSV uploads, and Streamlit Cloud deployment.',
    table: {
      headers: ['API / Decorator', 'Purpose', 'Best Practice'],
      rows: [
        ['@st.cache_data', 'Cache DataFrames / API calls', 'Use for serializable data outputs'],
        ['@st.cache_resource', 'Cache ML models / DB clients', 'Load once per server process'],
        ['st.form("key")', 'Batch widget inputs', 'Predict only on Submit click'],
        ['st.session_state', 'Persist UI state across reruns', 'Essential for multi-turn chat apps'],
        ['st.secrets', 'API keys / credentials', 'Never hardcode secrets in GitHub'],
      ],
    },
    keyRules: [
      'Streamlit reruns the entire script top-to-bottom on every user interaction.',
      'Guard st.file_uploader() output with `if uploaded is not None:` before reading bytes.',
      'Ship a single sklearn Pipeline (preprocessing + model) to prevent train–serve skew.',
      'Pin versions inside requirements.txt before deploying to Streamlit Cloud.',
    ],
  },
  {
    moduleId: 'neural-networks-dl',
    programOrder: 9,
    group: 'core-ml',
    title: 'Neural Networks & Deep Learning (Keras / TF)',
    shortTitle: 'Neural Networks & DL',
    subtitle: 'Activations, loss pairings, optimizers, CNN sizing, RNN/LSTM/GRU, and regularization.',
    table: {
      headers: ['Task', 'Output Activation', 'Loss Function', 'Typical Metric'],
      rows: [
        ['Regression', 'Linear (none)', 'MSE / Huber', 'MAE / RMSE'],
        ['Binary Classification', 'Sigmoid (1 unit)', 'BinaryCrossentropy', 'ROC-AUC / F1'],
        ['Multi-class (one-hot)', 'Softmax (C units)', 'CategoricalCrossentropy', 'Macro F1 / Accuracy'],
        ['Multi-class (int ID)', 'Softmax (C units)', 'SparseCategoricalCrossentropy', 'Macro F1 / Accuracy'],
        ['Multi-label', 'Sigmoid (C units)', 'BinaryCrossentropy', 'Micro/Macro F1'],
      ],
    },
    keyRules: [
      'Dense params = (in_features × units) + units. Conv2D output size = floor((W - K + 2P) / S) + 1.',
      'Use ReLU/GELU in hidden layers; Dropout + BatchNorm + EarlyStopping(restore_best_weights=True) fight overfitting.',
      'Prefer GlobalAveragePooling2D over huge Flatten layers in CNNs; freeze pretrained backbones before low-LR fine-tuning.',
      'LSTM/GRU mitigate vanishing gradients vs vanilla RNNs; never use Bidirectional for causal real-time forecasting.',
    ],
    snippet: {
      label: 'Transfer Learning Head Setup',
      language: 'python',
      code: `base = ResNet50(weights="imagenet", include_top=False, input_shape=(224, 224, 3))
base.trainable = False  # train custom head first, then unfreeze top block with low LR`,
    },
  },
  {
    moduleId: 'computer-vision',
    programOrder: 10,
    group: 'core-ml',
    title: 'Computer Vision (OpenCV Fundamentals)',
    shortTitle: 'Computer Vision',
    subtitle: 'Color space conversions, array slicing, blurring, Canny edges, and video loops.',
    table: {
      headers: ['Operation', 'OpenCV Call', 'Key Gotcha'],
      rows: [
        ['Load & RGB', 'cv2.cvtColor(img, cv2.COLOR_BGR2RGB)', 'OpenCV reads BGR, not RGB!'],
        ['Grayscale', 'cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)', 'Drops channels to (H, W)'],
        ['Crop', 'img[y1:y2, x1:x2]', 'Rows (height/y) come before cols (x)'],
        ['Denoise', 'cv2.GaussianBlur(gray, (5, 5), 0)', 'Apply before Canny edge detection'],
        ['Edge Detection', 'cv2.Canny(blur, t1, t2)', 'Tune hysteresis thresholds (t1, t2)'],
      ],
    },
    keyRules: [
      'Use opencv-python-headless on Linux cloud servers with no GUI display libraries.',
      'Always release VideoCapture handles inside try/finally with cap.release().',
      'Resize order in cv2.resize(img, (width, height)) is opposite NumPy shape (height, width).',
    ],
  },
  {
    moduleId: 'nlp',
    programOrder: 11,
    group: 'core-ml',
    title: 'Natural Language Processing (NLP)',
    shortTitle: 'NLP',
    subtitle: 'Preprocessing, BoW vs TF-IDF, baseline classifiers, and Hugging Face Transformers.',
    table: {
      headers: ['Approach', 'Strength', 'Weakness', 'When to Pick'],
      rows: [
        ['BoW / CountVectorizer', 'Ultra fast, interpretable', 'Ignores word importance', 'Simple baselines, keyword counts'],
        ['TF-IDF + LogReg', 'Strong sparse baseline', 'Misses deep semantics', 'Spam, ticket triage, sentiment'],
        ['Stemming vs Lemma', 'Normalizes word variants', 'Stemming chops roughly', 'Lemma for readable vocab'],
        ['HF Transformers', 'Context & nuance', 'Higher compute/latency', 'Complex NER, QA, nuanced tone'],
      ],
    },
    keyRules: [
      'Always benchmark TF-IDF (ngram_range=(1,2)) + Logistic Regression before deploying large models.',
      'Default English stopword lists drop "not" and "never"—audit them for sentiment tasks.',
      'Fit TfidfVectorizer inside an sklearn Pipeline so test tokens never leak into IDF weights.',
    ],
  },
  {
    moduleId: 'reinforcement-learning',
    programOrder: 12,
    group: 'core-ml',
    title: 'Reinforcement Learning Fundamentals',
    shortTitle: 'Reinforcement Learning',
    subtitle: 'Agent–Environment loop, paradigm differences, exploration vs exploitation.',
    table: {
      headers: ['Paradigm', 'Feedback Signal', 'Goal', 'Example'],
      rows: [
        ['Supervised', 'Labeled target y', 'Minimize prediction error', 'Fraud classification'],
        ['Unsupervised', 'No labels', 'Find hidden structure', 'Customer clustering'],
        ['Reinforcement', 'Delayed scalar reward', 'Maximize cumulative return', 'Robotics, game AI, recs'],
      ],
    },
    keyRules: [
      'Core loop: State (s) -> Action (a) -> Environment -> Next State (s\') + Reward (r).',
      'Balance exploration (trying uncertain actions via ε-greedy) vs exploitation (picking highest known reward).',
    ],
  },
  {
    moduleId: 'ml-deployment-lifecycle',
    programOrder: 13,
    group: 'core-ml',
    title: 'ML Deployment & Lifecycle Management',
    shortTitle: 'ML Deployment',
    subtitle: 'Batch vs online serving, artifact safety, Flask vs FastAPI, and cloud launch checklist.',
    table: {
      headers: ['Choice', 'Best For', 'Trade-Off'],
      rows: [
        ['Batch Scoring', 'Nightly churn / marketing lists', 'Simplest ops; no live latency SLA'],
        ['Online REST API', 'Live fraud check / interactive UI', 'Needs monitoring, autoscaling, <200ms'],
        ['Flask', 'Minimal lightweight APIs', 'Manual input validation & docs'],
        ['FastAPI', 'Production Python ML APIs', 'Auto Pydantic validation + OpenAPI /docs'],
        ['Joblib vs Pickle', 'Saving sklearn estimators', 'Never unpickle untrusted files'],
      ],
    },
    keyRules: [
      'Always expose a /health endpoint and bind Uvicorn to 0.0.0.0:$PORT in containers.',
      'Pin exact package versions (especially scikit-learn/numpy) so deserialization matches training.',
      'Monitor data drift and prediction distributions continuously after launch.',
    ],
  },
  {
    moduleId: 'intro-gen-ai',
    programOrder: 14,
    group: 'genai',
    title: 'Introduction to Generative AI',
    shortTitle: 'Intro to Gen AI',
    subtitle: 'Discriminative vs generative paradigms, VAEs, GANs, Diffusion, and production checks.',
    table: {
      headers: ['Model Family', 'Core Mechanism', 'Main Strength', 'Key Risk / Caveat'],
      rows: [
        ['Autoencoder / VAE', 'Latent bottleneck + KL loss', 'Smooth latent interpolation', 'Blurry image outputs'],
        ['GAN', 'Generator vs Discriminator game', 'Sharp single-step synthesis', 'Training instability / mode collapse'],
        ['Diffusion', 'Iterative reverse denoising', 'High fidelity & diversity', 'Slower multi-step sampling'],
      ],
    },
    keyRules: [
      'Discriminative models learn P(y|x) boundaries; generative models learn P(x) or P(x,y) to synthesize new samples.',
      'Production checklist: latency budget, token cost per request, safety guardrails, PII redaction, golden eval set.',
    ],
  },
  {
    moduleId: 'transformers-llms',
    programOrder: 15,
    group: 'genai',
    title: 'Transformer Architecture & LLMs',
    shortTitle: 'Transformers & LLMs',
    subtitle: 'Encoder vs Decoder vs Encoder–Decoder, sampling parameters, and Ollama local models.',
    table: {
      headers: ['Family', 'Architecture', 'Attention Mask', 'Primary Use Cases'],
      rows: [
        ['BERT', 'Encoder-only', 'Bidirectional', 'Classification, NER, embeddings'],
        ['GPT', 'Decoder-only', 'Causal (masked)', 'Chat, code, open generation'],
        ['T5', 'Encoder–Decoder', 'Bi + Causal', 'Translation, summarization'],
      ],
    },
    keyRules: [
      'Rule of thumb: ~1 English token ≈ 4 characters ≈ 0.75 words.',
      'Lower temperature (0–0.2) for deterministic extraction/SQL; higher (0.7–1.0) for brainstorming.',
      'Ollama runs open-weights models locally for privacy/offline prototyping without per-token API spend.',
    ],
  },
  {
    moduleId: 'langchain-genai',
    programOrder: 16,
    group: 'genai',
    title: 'LangChain for GenAI Applications',
    shortTitle: 'LangChain',
    subtitle: 'LCEL chains, conversation memory strategies, deterministic tools, and grounded RAG.',
    table: {
      headers: ['Component', 'Role', 'Production Caution'],
      rows: [
        ['PromptTemplate', 'Parameterized instructions', 'Keep untrusted user text clearly delimited'],
        ['LCEL Pipe (|)', 'Compose prompt | llm | parser', 'Prefer plain SDK calls when logic is tiny'],
        ['Memory Buffer', 'Keep last K turns / summary', 'Bound token growth across long chats'],
        ['Custom Tool', 'Exact math / SQL / API calls', 'Strict type hints, docstrings, allowlist'],
      ],
    },
    keyRules: [
      'Never let an LLM guess exact arithmetic or database counts—bind deterministic tools instead.',
      'Explicitly tell RAG chains to abstain ("I don\'t know") when the answer is absent from retrieved context.',
    ],
  },
  {
    moduleId: 'prompt-engineering',
    programOrder: 17,
    group: 'genai',
    title: 'Prompt Engineering',
    shortTitle: 'Prompt Engineering',
    subtitle: '4-part prompt structure, few-shot anchoring, Chain-of-Thought, and hallucination checks.',
    table: {
      headers: ['Technique', 'When to Use', 'Example Cue'],
      rows: [
        ['Zero-Shot', 'Simple, well-known tasks', 'Direct instruction + output format'],
        ['One / Few-Shot', 'Strict style or tricky edge cases', 'Show 1–3 input -> output examples'],
        ['System / Role', 'Persona & safety boundaries', 'Concise rules separated from user input'],
        ['Chain-of-Thought', 'Multi-step math or logic', 'Break down steps, then Final Answer:'],
        ['Structured JSON', 'Downstream parsing / APIs', 'Native JSON schema + Pydantic validation'],
      ],
    },
    keyRules: [
      'Prompt blueprint: Role + Context + Explicit Task + Constraints/Format.',
      'Version prompts alongside a small evaluation set instead of editing blindly.',
    ],
  },
  {
    moduleId: 'rag',
    programOrder: 18,
    group: 'genai',
    title: 'Retrieval-Augmented Generation (RAG)',
    shortTitle: 'RAG',
    subtitle: 'Chunking trade-offs, dense vs hybrid search, vector stores, and dual evaluation.',
    table: {
      headers: ['Stage', 'Common Pitfall', 'Recommended Fix'],
      rows: [
        ['Chunking', 'Facts split across chunk boundary', 'Add 10–20% overlap (e.g., 500/80)'],
        ['Retrieval', 'Vector misses exact IDs/acronyms', 'Use hybrid BM25 + dense embeddings'],
        ['Context Packing', 'Too many noisy low-score chunks', 'Apply reranking / similarity cutoff'],
        ['Generation', 'Unsupported claims', 'Require inline [Source, p. X] citations'],
      ],
    },
    keyRules: [
      'Evaluate RAG on TWO axes separately: Retrieval (Recall@K / MRR) and Generation (faithfulness / groundedness).',
      'RAG updates fast-changing facts immediately without retraining model weights.',
    ],
  },
  {
    moduleId: 'fine-tuning',
    programOrder: 19,
    group: 'genai',
    title: 'Fine-Tuning & Model Customization (LoRA / QLoRA)',
    shortTitle: 'Fine-Tuning & LoRA',
    subtitle: 'Prompt vs RAG vs Fine-Tuning trade-offs and parameter-efficient adapter math.',
    table: {
      headers: ['Method', 'Setup Effort', 'Knowledge Freshness', 'Best For'],
      rows: [
        ['Prompt Engineering', 'Minutes', 'Manual context', 'Fast prototypes & flexible tasks'],
        ['RAG', 'Days (vector DB)', 'Instant doc updates', 'Factual Q&A, proprietary docs'],
        ['Full Fine-Tuning', 'High (multi-GPU)', 'Static in weights', 'Max domain shift with huge budget'],
        ['LoRA / QLoRA (PEFT)', 'Moderate (1 GPU)', 'Static in adapters', 'Style, format, narrow skill at low cost'],
      ],
    },
    keyRules: [
      'Climb the ladder in order: Prompt -> RAG -> Fine-Tune (often combine Fine-Tune + RAG in production).',
      'LoRA trains tiny low-rank matrices A·B (2·d·r params instead of d²) while freezing base weights; QLoRA adds 4-bit base quantization.',
    ],
  },
  {
    moduleId: 'agentic-ai',
    programOrder: 20,
    group: 'genai',
    title: 'Agentic AI & Model Context Protocol (MCP)',
    shortTitle: 'Agentic AI & MCP',
    subtitle: 'ReAct loops, tool allowlists, multi-agent trade-offs, safety gates, and MCP primitives.',
    table: {
      headers: ['Concept / MCP Role', 'Responsibility', 'Safety / Design Rule'],
      rows: [
        ['ReAct Loop', 'Thought -> Action -> Observation', 'Enforce max_steps, timeouts, token cap'],
        ['Tool Dispatcher', 'Map tool names to Python funcs', 'Explicit allowlist; NEVER use eval()'],
        ['Human-in-the-Loop', 'Approve destructive side effects', 'Gate writes, emails, deletes, payments'],
        ['MCP Host / Client / Server', 'Standard JSON-RPC tool transport', 'Least-privilege scopes (read-only DB)'],
        ['MCP Primitives', 'Tools, Resources, Prompts', 'Validate paths against ../ traversal'],
      ],
    },
    keyRules: [
      'Use deterministic workflows when steps are fixed; reserve open-ended agents for ambiguous branching tasks.',
      'Start with ONE reliable agent before adding multi-agent handoffs (extra hops multiply latency and error rate).',
      'Evaluate both final outcome AND execution trajectory (tool arg accuracy, step count, cost).',
    ],
  },
  {
    moduleId: 'dsa-python',
    programOrder: 21,
    group: 'dsa',
    title: 'Data Structures & Algorithms (Python)',
    shortTitle: 'DSA (Python)',
    subtitle: 'Big-O bounds, pattern trigger map, Python stdlib tools, and interview checklist.',
    table: {
      headers: ['Problem Cue', 'Pattern / DS', 'Target Time', 'Python Tool'],
      rows: [
        ['Sorted array / pair sum', 'Binary Search / Two Pointer', 'O(log n) / O(n)', 'l, r indices'],
        ['Contiguous subarray', 'Sliding Window / Prefix Sum', 'O(n)', 'Running sum / map'],
        ['Fast lookup / anagrams', 'Hash Map / Set', 'O(n)', 'dict, Counter, set'],
        ['Matching brackets / undo', 'Stack (LIFO)', 'O(n)', 'list append/pop'],
        ['Shortest unweighted path', 'BFS (FIFO)', 'O(V + E)', 'collections.deque'],
        ['All combos / BST order', 'DFS / Recursion', 'O(n) / exp', 'lru_cache / inorder'],
        ['Overlapping intervals', 'Greedy (sort by end)', 'O(n log n)', 'sort(key=...)'],
      ],
    },
    keyRules: [
      'Rough 1-second input caps: O(n²) <= 10⁴, O(n log n) <= 10⁵, O(n) <= 10⁶.',
      'Never use list.pop(0) as a queue (O(n))—always use collections.deque.popleft() (O(1)).',
      'Python sorted() uses Timsort: O(n log n) worst-case, stable, and O(n) on nearly sorted input.',
      'Interview habit: Clarify constraints -> State brute force -> Optimize pattern -> Dry-run edge cases.',
    ],
  },
];

export function getCheatSheetByModuleId(moduleId: string): ModuleCheatSheet | undefined {
  return MODULE_CHEAT_SHEETS.find((cs) => cs.moduleId === moduleId);
}
