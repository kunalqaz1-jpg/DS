import { SessionStudyNotes } from '../types';

export const ML_APPS_NOTES: Record<string, SessionStudyNotes> = {
  // ── Module 7: Unsupervised Machine Learning (uml-01..07) ──
  'uml-01': {
    overview:
      'Unsupervised learning discovers hidden structure, groups, or compact representations directly from unlabeled feature matrices `X`.',
    topicNotes: [
      {
        topic: 'Unlabeled Data Discovery',
        explanation:
          'Unlike supervised learning, there is no target column `y` or ground-truth error—models rely on similarity, density, or variance structure inside `X`.',
      },
      {
        topic: 'Clustering vs Dimensionality Reduction',
        explanation:
          'Clustering groups similar *rows* (customers, documents, anomalies). Dimensionality reduction compresses correlated *columns* (features) for plotting, noise removal, or faster downstream ML.',
      },
      {
        topic: 'TODO_VERIFY Truncated Portal Text',
        explanation:
          'Portal screenshot ended at "Structu"—re-capture Session 1 to confirm the remaining wording.',
      },
    ],
    keyTakeaways: [
      'Always standardize numeric scales (`StandardScaler`) before distance-based unsupervised algorithms.',
      'Validate discovered groups with domain experts, not just mathematical scores.',
    ],
    commonMistake:
      'Applying K-Means or PCA to mixed raw scales (e.g., age 20–60 vs salary 20,000–200,000) without scaling first.',
  },
  'uml-02': {
    overview:
      'K-Means partitions data into `k` spherical clusters by minimizing within-cluster squared distances (inertia / WCSS).',
    topicNotes: [
      {
        topic: 'Centroid Assignment & Update Loop',
        explanation:
          'Initialize `k` centroids, assign every point to its nearest centroid, recompute each centroid as the cluster mean, and repeat until assignments stabilize.',
      },
      {
        topic: 'Elbow Method & Silhouette Score',
        explanation:
          'Plot WCSS (`inertia_`) vs `k` to locate the diminishing-returns "elbow". Pair it with Silhouette Score (`-1` to `+1`) to measure cluster tightness vs separation.',
      },
      {
        topic: 'KMeans++ Initialization',
        explanation:
          'Spreads initial centroids far apart probabilistically, preventing poor local minima and speeding up convergence compared to pure random starts.',
      },
    ],
    keyTakeaways: [
      'K-Means works best on roughly circular, similar-variance clusters.',
      'Set `random_state` and `n_init="auto"` for reproducible experiments.',
    ],
    commonMistake:
      'Picking `k` solely from minimum inertia—inertia always drops to 0 when `k = N`!',
  },
  'uml-03': {
    overview:
      'DBSCAN groups densely packed points together without needing `k` upfront, handling arbitrary shapes and labeling isolated anomalies as noise.',
    topicNotes: [
      {
        topic: '`eps` & `min_samples` Parameters',
        explanation:
          '`eps` defines the neighborhood radius; `min_samples` sets the minimum points inside that radius to qualify as dense. Use a sorted k-distance graph elbow to tune `eps`.',
      },
      {
        topic: 'Core, Border & Noise Points',
        explanation:
          'Core points have `>= min_samples` neighbors; border points lie inside a core\'s radius but aren\'t dense themselves; noise points receive cluster label `-1`.',
      },
      {
        topic: 'Arbitrary Shapes & Caveats',
        explanation:
          'Captures crescents, rings, and curved clusters effortlessly, though a single global `eps` struggles when clusters have sharply varying densities.',
      },
    ],
    keyTakeaways: [
      'DBSCAN requires feature scaling just as strictly as K-Means.',
      'Label `-1` is a built-in anomaly/outlier flag—not a real cluster.',
    ],
    commonMistake:
      'Running DBSCAN on high-dimensional unscaled data where Euclidean distances lose contrast.',
  },
  'uml-04': {
    overview:
      'PCA projects high-dimensional correlated features onto orthogonal directions capturing maximum variance, reducing noise and enabling 2D/3D plots.',
    topicNotes: [
      {
        topic: 'Covariance, Eigenvectors & Explained Variance',
        explanation:
          'PCA computes the covariance matrix of standardized features. Eigenvectors define perpendicular principal axes; eigenvalues rank how much variance each axis preserves.',
      },
      {
        topic: 'Choosing Components & Clustering Eval',
        explanation:
          'Pass `n_components=0.95` to keep 95% variance automatically. Evaluate clusters via internal metrics (Silhouette, Davies-Bouldin, Calinski-Harabasz) when labels don\'t exist.',
      },
      {
        topic: 'TODO_VERIFY Truncated Portal Text',
        explanation:
          'Portal screenshot ended at "Internal Metr"—re-capture Session 4 to verify the full metrics list.',
      },
    ],
    keyTakeaways: [
      'PCA is strictly linear—use t-SNE or UMAP strictly for non-linear visual exploration.',
      'Principal components are mixtures of original features, trading interpretability for compactness.',
    ],
    commonMistake:
      'Fitting PCA on the entire train + test dataset before splitting, leaking test variance into training.',
  },
  'uml-05': {
    overview:
      'Agglomerative hierarchical clustering builds a nested tree of merges bottom-up—every point starts alone until merging into one root cluster. (Unnumbered in portal.)',
    topicNotes: [
      {
        topic: 'Bottom-Up Agglomerative Merging',
        explanation:
          'Compute pairwise distances, merge the closest pair, update distances, and repeat until one tree covers all observations.',
      },
      {
        topic: 'Linkage Criteria',
        explanation:
          'Single (nearest pair, chains easily), Complete (farthest pair, compact), Average (mean pair distance), Ward (minimizes total within-cluster variance—great general default).',
      },
    ],
    keyTakeaways: [
      'No upfront `k` is required to grow the full hierarchy—choose `k` when cutting the tree.',
      'Complexity is roughly `O(n²)` memory, limiting use to smaller/medium datasets.',
    ],
    commonMistake:
      'Using Ward linkage with non-Euclidean distance metrics (Ward requires Euclidean distance).',
  },
  'uml-06': {
    overview:
      'Divisive clustering splits top-down, while dendrograms visualize merge heights so you can pick the most natural cut height. (Unnumbered in portal.)',
    topicNotes: [
      {
        topic: 'Divisive (Top-Down) Intuition',
        explanation:
          'Starts with all points in one cluster and recursively splits the loosest cluster until reaching target granularity—conceptually opposite to Agglomerative.',
      },
      {
        topic: 'Reading & Cutting Dendrograms',
        explanation:
          'Y-axis shows merge dissimilarity. Draw a horizontal cut crossing the tallest vertical jump without intersecting other horizontal merges to pick the cleanest cluster count.',
      },
    ],
    keyTakeaways: [
      'Tall vertical gaps signal genuinely distinct clusters.',
      'Use `truncate_mode="lastp"` in SciPy dendrograms so large datasets stay readable.',
    ],
    commonMistake:
      'Interpreting horizontal x-axis adjacency of leaves as absolute similarity rather than checking branch height.',
  },
  'uml-07': {
    overview:
      'End-to-end customer segmentation turns raw behavioral features (e.g., Recency, Frequency, Monetary) into named, actionable marketing personas.',
    topicNotes: [
      {
        topic: 'Segmentation Pipeline',
        explanation:
          'Clean nulls/outliers -> engineer behavioral features -> scale -> test K-Means/Elbow/Silhouette -> profile each cluster\'s medians -> name segments (e.g., "VIP Loyalists", "At-Risk").',
      },
      {
        topic: 'TODO_VERIFY Remaining Phases',
        explanation:
          'Portal screenshot cut off right after "Phase 3 - K-Means Clustering"—re-capture to verify remaining case-study phases.',
      },
    ],
    keyTakeaways: [
      'Always map cluster numbers back to original unscaled units (USD, days, orders) when reporting.',
      'Attach one concrete business action to every segment.',
    ],
    commonMistake:
      'Reporting "Cluster 0 has z-score +1.4" instead of plain business terms stakeholders understand.',
  },

  // ── Module 8: Streamlit Data Apps (st-01..07) ──
  'st-01': {
    overview:
      'Streamlit turns pure Python scripts into live interactive web apps with automatic browser refresh—no HTML/CSS/JS required.',
    topicNotes: [
      {
        topic: 'Installation & Running',
        explanation:
          'Install with `pip install streamlit` inside your virtual environment and run `streamlit run app.py` from the terminal.',
      },
      {
        topic: 'Execution Model (Top-to-Bottom Rerun)',
        explanation:
          'Every time a user adjusts a slider, text box, or button, Streamlit re-executes the entire script from line 1 using updated widget values.',
      },
    ],
    keyTakeaways: [
      'Save edits in VS Code and click "Always rerun" in the browser for instant feedback.',
      'Understanding the rerun model explains why caching and `st.session_state` matter.',
    ],
    commonMistake:
      'Loading giant CSVs or ML models at top level without caching, causing slow lag on every click.',
  },
  'st-02': {
    overview:
      'Input widgets collect user parameters while columns and sidebars keep dashboards clean and scannable.',
    topicNotes: [
      {
        topic: 'Interactive Inputs',
        explanation:
          '`st.button`, `st.text_input`, `st.number_input`, `st.slider`, `st.selectbox`, and `st.radio` capture values directly into Python variables.',
      },
      {
        topic: 'Layouts (Sidebar & Columns)',
        explanation:
          'Place global filters inside `st.sidebar` and KPI metrics or side-by-side visuals inside `st.columns([1, 2])`.',
      },
    ],
    keyTakeaways: [
      'Wrap multi-field prediction inputs inside `st.form()` so inference only runs when Submit is clicked.',
      'Always pass unique `key=` values if two widgets share identical labels.',
    ],
    commonMistake:
      'Expecting `st.button()` to stay `True` across subsequent clicks—it resets to `False` on the next rerun.',
  },
  'st-03': {
    overview:
      'Let users upload their own CSV files, inspect summaries safely, and slice rows interactively right inside the browser.',
    topicNotes: [
      {
        topic: '`st.file_uploader()`',
        explanation:
          'Returns `None` until a file is uploaded—always guard reading with `if uploaded is not None:`. Restrict extensions with `type=["csv"]`.',
      },
      {
        topic: 'Displaying & Filtering Data',
        explanation:
          'Use `st.dataframe(df)` for scrollable sortable tables and `st.metric()` for headline KPIs like row counts and averages.',
      },
    ],
    keyTakeaways: [
      'Cache expensive file parsing and cleaning helpers using `@st.cache_data`.',
      'Validate required column names exist before running downstream calculations.',
    ],
    commonMistake:
      'Passing `uploaded` straight to `pd.read_csv()` without checking `if uploaded is not None:`.',
  },
  'st-04': {
    overview:
      'Streamlit pairs quick zero-boilerplate native charts with rich interactive Plotly figures for hoverable exploration.',
    topicNotes: [
      {
        topic: 'Built-In Charts',
        explanation:
          '`st.line_chart`, `st.bar_chart`, and `st.area_chart` render clean interactive visuals directly from Pandas DataFrames indexed by x-axis.',
      },
      {
        topic: 'Plotly Integration',
        explanation:
          'Use `st.plotly_chart(fig, use_container_width=True)` when you need custom hover tooltips, annotations, multi-series legends, or heatmaps.',
      },
    ],
    keyTakeaways: [
      'Aggregate high-row logs before plotting to keep browser rendering snappy.',
      'Keep axis titles and units explicit on custom figures.',
    ],
    commonMistake:
      'Passing an un-aggregated 500k-row DataFrame directly to a scatter chart and freezing the browser tab.',
  },
  'st-05': {
    overview:
      'Wrap trained ML models inside a validated prediction form with cached model loading and clear error handling.',
    topicNotes: [
      {
        topic: 'Cached Model Loading',
        explanation:
          'Decorate `joblib.load(...)` with `@st.cache_resource` so model weights stay loaded in memory once per worker process.',
      },
      {
        topic: 'Form & Error Handling',
        explanation:
          'Construct a single-row Pandas DataFrame matching exact training column names/dtypes, wrap `.predict()` in `try/except`, and show probability/confidence alongside the predicted class.',
      },
    ],
    keyTakeaways: [
      'Bundle preprocessing + model into one `sklearn.pipeline.Pipeline` before saving.',
      'Use `st.warning` / `st.error` for clean user-facing validation feedback.',
    ],
    commonMistake:
      'Recreating encoders/scalers manually inside `app.py` with different column orders than training.',
  },
  'st-06': {
    overview:
      'Deploy Streamlit apps publicly from GitHub in minutes with reproducible dependencies and secure secrets.',
    topicNotes: [
      {
        topic: '`requirements.txt` & GitHub',
        explanation:
          'List only imported runtime libraries (`streamlit`, `pandas`, `scikit-learn`, `joblib`) with compatible version bounds. Push clean code without local caches or `.venv`.',
      },
      {
        topic: 'Streamlit Cloud & Secrets',
        explanation:
          'Connect your repo + main script path (`app.py`). Store API keys inside Streamlit Cloud Secrets and read them via `st.secrets["API_KEY"]`.',
      },
    ],
    keyTakeaways: [
      'Keep deployed artifact files small (or fetch from object storage on startup).',
      'Pin `scikit-learn` exact version to avoid pickle/joblib warnings.',
    ],
    commonMistake:
      'Forgetting packages inside `requirements.txt` (causing `ModuleNotFoundError` on deploy).',
  },
  'st-07': {
    overview:
      'Combine EDA visuals, CSV upload, interactive filtering, ML prediction, and CSV download into one polished portfolio app.',
    topicNotes: [
      {
        topic: 'End-to-End UX Polish',
        explanation:
          'Organize sections with `st.tabs(["Overview", "Predict", "Batch Score"])`, add a clear description header, and include `st.download_button` for scored outputs.',
      },
    ],
    keyTakeaways: [
      'Test your app on empty uploads and unexpected inputs before sharing the URL.',
      'Add a screenshot or GIF + live link to your GitHub README.',
    ],
    commonMistake:
      'Cramming every chart, table, and widget vertically onto one endless scrolling column.',
  },

  // ── Module 9: Neural Network & Deep Learning (dl-01..32) ──
  'dl-01': {
    overview:
      'Deep learning trains multi-layer neural networks to learn hierarchical representations automatically from raw images, audio, text, and sequences.',
    topicNotes: [
      {
        topic: 'AI vs ML vs DL',
        explanation:
          'AI is the broad umbrella; ML learns patterns from data; DL uses deep neural networks capable of learning features directly without heavy manual engineering.',
      },
      {
        topic: 'When DL Shines (vs Classical ML)',
        explanation:
          'DL dominates unstructured modalities (vision, speech, NLP) with large datasets and GPUs. Tabular datasets under ~10k–50k rows often still perform best with boosted trees.',
      },
    ],
    keyTakeaways: [
      'Verify GPU acceleration early before launching multi-epoch CNN/RNN runs.',
      'Always establish a simple non-deep baseline first.',
    ],
    commonMistake:
      'Throwing a deep network at a 500-row CSV spreadsheet where Logistic Regression or XGBoost generalizes better.',
  },
  'dl-02': {
    overview:
      'Single perceptrons draw one straight boundary and cannot solve XOR—stacking hidden layers with non-linear activations solves complex regions.',
    topicNotes: [
      {
        topic: 'Perceptron Boundary',
        explanation:
          'Computes weighted sum `w·x + b` followed by a step threshold—separates linearly separable gates like AND/OR.',
      },
      {
        topic: 'XOR Limitation & MLPs',
        explanation:
          'No single straight line separates XOR `(0,1),(1,0)` from `(0,0),(1,1)`. Adding a hidden layer + non-linear activation lets MLPs bend decision boundaries freely.',
      },
    ],
    keyTakeaways: [
      'Without non-linear activations, any stack of linear layers collapses mathematically into one linear layer.',
    ],
    commonMistake:
      'Forgetting activation functions on hidden Dense layers in Keras.',
  },
  'dl-03': {
    overview:
      'Weights scale input importance while biases shift activation thresholds—understanding matrix shapes and parameter counts prevents runtime errors.',
    topicNotes: [
      {
        topic: 'Weights, Biases & Matrix Shapes',
        explanation:
          'For input batch `(B, in_dim)` and layer of `u` units, weight matrix `W` has shape `(in_dim, u)` and bias `b` has shape `(u,)`.',
      },
      {
        topic: 'Parameter Counting',
        explanation:
          'Every Dense layer holds `(in_dim * u) + u` trainable parameters. Check `model.summary()` to spot unexpectedly huge layers.',
      },
    ],
    keyTakeaways: [
      'Weights start randomly initialized (e.g., He/Glorot) to break symmetry; biases usually start at `0`.',
    ],
    commonMistake:
      'Initializing all weights to identical zeros—every neuron computes identical gradients and fails to diversify.',
  },
  'dl-04': {
    overview:
      'Activations introduce non-linearity so networks approximate curved relationships; choosing the right one keeps gradients healthy.',
    topicNotes: [
      {
        topic: 'Sigmoid & Tanh',
        explanation:
          'Sigmoid squashes to `(0, 1)` (great for binary outputs); Tanh squashes to `(-1, 1)` (zero-centered). Both saturate at extremes, causing vanishing gradients in deep stacks.',
      },
      {
        topic: 'ReLU (`max(0, z)`)',
        explanation:
          'Fast, sparse, derivative is `1` for positive values—solves saturation on positive branch and became the default hidden-layer activation.',
      },
    ],
    keyTakeaways: [
      'Use ReLU for hidden layers; Sigmoid strictly for binary/multi-label output units.',
    ],
    commonMistake:
      'Placing Sigmoid on hidden layers of deep networks and stalling training due to vanishing gradients.',
  },
  'dl-05': {
    overview:
      'Modern activations fix "dying ReLU" neurons and output calibrated class probability distributions.',
    topicNotes: [
      {
        topic: 'Leaky ReLU, PReLU & GELU',
        explanation:
          'Leaky ReLU/PReLU keep a tiny negative slope (`αz`) so neurons never permanently die. GELU smooths near zero and dominates modern Transformers.',
      },
      {
        topic: 'Softmax & Hard Sigmoid',
        explanation:
          'Softmax turns a vector of raw logits into probabilities summing to `1` for mutually exclusive multi-class heads (subtract `max(z)` for numerical stability).',
      },
    ],
    keyTakeaways: [
      'Pair Softmax with cross-entropy loss; never apply Softmax before `from_logits=True` losses.',
    ],
    commonMistake:
      'Double-applying Softmax (once in the layer, once inside a `from_logits=True` loss function).',
  },
  'dl-06': {
    overview:
      'Forward propagation passes input tensors layer by layer (`z = XW + b`, `a = g(z)`) to produce predictions and compute loss.',
    topicNotes: [
      {
        topic: 'Matrix Forward Pass & Shape Checking',
        explanation:
          'Trace `(batch, features)` through each layer carefully. Confirm output dimensions match loss targets before running training loops.',
      },
    ],
    keyTakeaways: [
      'Verify tensor shapes immediately on a dummy batch when building custom architectures.',
    ],
    commonMistake:
      'Passing a single 1D sample `(features,)` instead of adding a batch axis `(1, features)`.',
  },
  'dl-07': {
    overview:
      'Loss functions quantify prediction error and give backpropagation a smooth scalar objective to minimize.',
    topicNotes: [
      {
        topic: 'Regression Losses (MSE, MAE)',
        explanation:
          'MSE squares errors (penalizes large misses sharply); MAE is linear and more robust to outliers. Huber blends both smoothly.',
      },
      {
        topic: 'Cross-Entropy Losses',
        explanation:
          'Binary Cross-Entropy pairs with Sigmoid. Use `CategoricalCrossentropy` for one-hot targets or `SparseCategoricalCrossentropy` for integer class IDs.',
      },
    ],
    keyTakeaways: [
      'Cross-entropy heavily penalizes confident wrong predictions.',
    ],
    commonMistake:
      'Using MSE loss for classification with Sigmoid outputs—it creates flat gradients that learn slowly.',
  },
  'dl-08': {
    overview:
      'Gradient Descent iteratively nudges weights opposite the loss slope; batch size balances gradient stability and training speed.',
    topicNotes: [
      {
        topic: 'Batch, Mini-Batch & Stochastic GD',
        explanation:
          'Full-batch uses all rows (stable, slow/heavy RAM); SGD uses 1 row (noisy, fast); Mini-batch (32/64/128) gets the best GPU throughput and healthy gradient noise.',
      },
      {
        topic: 'Learning Rate Intuition',
        explanation:
          'Too small crawls forever; too large bounces wildly and diverges to `NaN`.',
      },
    ],
    keyTakeaways: [
      'Watch training loss on epoch 1—if it turns `NaN`, lower learning rate or check input scaling.',
    ],
    commonMistake:
      'Feeding unscaled features (e.g., 0–1,000,000) into Gradient Descent, causing explosive unstable steps.',
  },
  'dl-09': {
    overview:
      'Backpropagation applies the calculus chain rule efficiently from output back to input weights so frameworks automate gradients. (Appended TF overview truncated — `TODO_VERIFY`.)',
    topicNotes: [
      {
        topic: 'Chain Rule Gradient Flow',
        explanation:
          'Each layer multiplies its local derivative by the upstream gradient received from the next layer, storing intermediate activations during the forward pass.',
      },
      {
        topic: 'Appended TensorFlow Overview (`TODO_VERIFY`)',
        explanation:
          'Screenshot appended a TensorFlow overview cut off at "Keras AP"—re-capture Session 9 to confirm the remaining text.',
      },
    ],
    keyTakeaways: [
      '`tf.GradientTape` records operations to differentiate arbitrary custom losses automatically.',
    ],
    commonMistake:
      'Computing gradients with NumPy operations inside `GradientTape`, which disconnects the autodiff graph.',
  },
  'dl-10': {
    overview:
      'Regularization and normalization keep deep networks generalizing well instead of memorizing training noise.',
    topicNotes: [
      {
        topic: 'L1 / L2 Weight Decay & Dropout',
        explanation:
          'L2 penalizes large weights smoothly; Dropout randomly zeros a fraction of activations during training so neurons stop co-adapting.',
      },
      {
        topic: 'BatchNorm & Early Stopping',
        explanation:
          'BatchNorm stabilizes layer activation distributions for faster training; EarlyStopping halts when `val_loss` stops improving and restores the best weights.',
      },
    ],
    keyTakeaways: [
      'Dropout turns off automatically during `.evaluate()` and `.predict()`.',
      'Always set `restore_best_weights=True` in EarlyStopping.',
    ],
    commonMistake:
      'Monitoring `loss` (training loss) instead of `val_loss` in EarlyStopping.',
  },
  'dl-11': {
    overview:
      'Modern optimizers add momentum and adaptive per-parameter step sizes to converge faster across curved loss landscapes.',
    topicNotes: [
      {
        topic: 'SGD + Momentum & RMSProp',
        explanation:
          'Momentum smooths zig-zag updates like a rolling ball; RMSProp scales steps down for steep noisy parameters and up for flat directions.',
      },
      {
        topic: 'Adam Optimizer',
        explanation:
          'Combines momentum (first moment) and RMSProp (second moment)—strong default starting at `lr=1e-3` (drop to `1e-4`/`1e-5` when fine-tuning pretrained models).',
      },
    ],
    keyTakeaways: [
      'Pair Adam/SGD with a learning-rate scheduler (`ReduceLROnPlateau` or Cosine decay) for peak accuracy.',
    ],
    commonMistake:
      'Keeping Adam\'s default `1e-3` when fine-tuning an already-trained CNN/LLM and destroying learned features.',
  },
  'dl-12': {
    overview:
      'TensorFlow + Keras provides a clean three-step workflow: define architecture -> `compile()` -> `fit()` / `evaluate()`.',
    topicNotes: [
      {
        topic: 'Compile / Fit / Evaluate Lifecycle',
        explanation:
          '`compile` binds optimizer, loss, and metrics; `fit` runs epochs and returns a `history` object; `evaluate` scores unseen test sets.',
      },
    ],
    keyTakeaways: [
      'Always plot `loss` vs `val_loss` curves from `history.history` after training.',
    ],
    commonMistake:
      'Tuning architecture decisions directly on the final held-out test set instead of a validation split.',
  },
  'dl-13': {
    overview:
      'Keras `Sequential` stacks layers linearly for straightforward single-input, single-output models.',
    topicNotes: [
      {
        topic: 'Building Linear Stacks',
        explanation:
          'Use `layers.Input(shape=...)` explicitly as the first element so `model.summary()` compiles immediately before fitting.',
      },
    ],
    keyTakeaways: [
      'Fastest way to build tabular MLPs and simple CNN baselines.',
    ],
    commonMistake:
      'Trying to express multi-branch, residual, or multi-input networks using `Sequential`.',
  },
  'dl-14': {
    overview:
      'Keras Functional API treats layers as callable functions on tensors, unlocking skip connections, multi-inputs, and multi-head outputs.',
    topicNotes: [
      {
        topic: 'Graphs & Skip Connections',
        explanation:
          'Connect `out = layers.Add()([inp, x])` to pass gradients unimpeded across deep blocks—the exact idea behind ResNet.',
      },
    ],
    keyTakeaways: [
      'Use Functional API whenever topology branches, merges, or needs multiple outputs.',
    ],
    commonMistake:
      'Mismatched tensor shapes when adding residual tensors (`layers.Add` requires identical dimensions).',
  },
  'dl-15': {
    overview:
      'Systematic monitoring catches overfitting, underfitting, and plateaued runs early so you stop wasting compute.',
    topicNotes: [
      {
        topic: 'Diagnosing Learning Curves',
        explanation:
          'Both losses high = underfitting (bigger model/features). Train low & val rising = overfitting (regularization/data/dropout).',
      },
      {
        topic: 'Checkpoints & TensorBoard',
        explanation:
          '`ModelCheckpoint(save_best_only=True)` preserves the peak validation snapshot even if later epochs overfit.',
      },
    ],
    keyTakeaways: [
      'Always compare against a dummy/baseline score to judge whether accuracy is meaningful.',
    ],
    commonMistake:
      'Saving only the final epoch weights after validation loss has already degraded.',
  },
  'dl-16': {
    overview:
      'KerasTuner automates searching learning rate, layer width, and dropout systematically instead of manual guesswork.',
    topicNotes: [
      {
        topic: 'Search Spaces & Strategies',
        explanation:
          'RandomSearch tests diverse combos efficiently; Hyperband allocates more epochs only to promising early trials.',
      },
    ],
    keyTakeaways: [
      'Tune learning rate first—it almost always moves validation metrics the most.',
    ],
    commonMistake:
      'Launching huge Cartesian grid searches over 6+ hyperparameters and running out of compute.',
  },
  'dl-17': {
    overview:
      'Serialize trained models cleanly with matching metadata so inference apps reproduce exact training predictions.',
    topicNotes: [
      {
        topic: '`.keras` vs `.h5` Formats',
        explanation:
          'Prefer modern `.keras` zip format in TensorFlow 2.13+ to capture architecture, weights, and optimizer state cleanly.',
      },
    ],
    keyTakeaways: [
      'Save class label names and preprocessing params alongside the model artifact.',
    ],
    commonMistake:
      'Forgetting exact `labels = [...]` index ordering when reloading a multi-class classifier.',
  },
  'dl-18': {
    overview:
      'Convolutional Neural Networks exploit 2D spatial locality and weight sharing to process images vastly better than flat MLPs.',
    topicNotes: [
      {
        topic: 'Why MLPs Fail on Images',
        explanation:
          'Flattening breaks neighbor pixel relationships and explodes parameter counts on even modest photos.',
      },
      {
        topic: 'Translation Invariance',
        explanation:
          'Sliding the same learned filter everywhere lets CNNs recognize edges/objects regardless of image position.',
      },
    ],
    keyTakeaways: [
      'TensorFlow defaults to channels-last `(batch, H, W, C)`.',
    ],
    commonMistake:
      'Feeding PyTorch channels-first `(C, H, W)` tensors into Keras `Conv2D`.',
  },
  'dl-19': {
    overview:
      'Convolutional filters scan input grids using kernel size, stride, and padding to extract hierarchical visual features.',
    topicNotes: [
      {
        topic: 'Kernel, Stride & Padding',
        explanation:
          '`padding="same"` keeps height/width constant (at stride 1); `"valid"` shrinks borders slightly. Formula: `floor((W - K + 2P) / S) + 1`.',
      },
      {
        topic: 'Hierarchical Features',
        explanation:
          'Early layers detect simple edges and color blobs; middle layers detect textures/parts; deep layers recognize whole faces/objects.',
      },
    ],
    keyTakeaways: [
      'Stacking two `3×3` convs matches a `5×5` receptive field with fewer params and extra non-linearity.',
    ],
    commonMistake:
      'Using stride `2` + huge kernels right away and throwing away fine spatial details too early.',
  },
  'dl-20': {
    overview:
      'Pooling downsamples feature maps to lower compute, expand receptive fields, and reduce overfitting.',
    topicNotes: [
      {
        topic: 'Max vs Average vs GlobalAveragePooling',
        explanation:
          'MaxPooling keeps the strongest activation per patch; AveragePooling smooths; `GlobalAveragePooling2D()` averages each whole channel to a single number—slashing final Dense parameters dramatically.',
      },
    ],
    keyTakeaways: [
      'Prefer `GlobalAveragePooling2D()` over huge `Flatten()` layers in modern CNN heads.',
    ],
    commonMistake:
      'Keeping giant `Flatten() -> Dense(1024)` layers that hold 90% of model params and overfit immediately.',
  },
  'dl-21': {
    overview:
      'Combine `Conv2D -> BatchNorm -> ReLU -> MaxPool` blocks into a clean end-to-end Keras image classifier.',
    topicNotes: [
      {
        topic: 'Standard Block Pattern',
        explanation:
          'Gradually double filter counts (`32 -> 64 -> 128`) as spatial dimensions halve so channel capacity grows as detail abstracts.',
      },
    ],
    keyTakeaways: [
      'Check `model.summary()` to verify spatial sizes stay positive all the way to the pooling head.',
    ],
    commonMistake:
      'Scaling pixels unevenly (mixing `0..255` and `0..1`) across train and test generators.',
  },
  'dl-22': {
    overview:
      'Image augmentation synthesizes realistic label-preserving variations during training to boost generalization.',
    topicNotes: [
      {
        topic: 'Rescaling & Geometric Transforms',
        explanation:
          'Rescale pixels (`1./255` or model-specific `preprocess_input`) and apply flips, small rotations, zooms, or brightness shifts.',
      },
    ],
    keyTakeaways: [
      'Augment **training** images only—keep validation and test images untouched.',
    ],
    commonMistake:
      'Applying horizontal/vertical flips that alter label meaning (e.g., medical left/right markers or digits `6`/`9`).',
  },
  'dl-23': {
    overview:
      'Transfer learning reuses visual features learned on ImageNet (VGG16, ResNet50, Inception) to hit high accuracy on small datasets.',
    topicNotes: [
      {
        topic: 'Feature Extraction vs Fine-Tuning',
        explanation:
          'Phase 1: freeze pretrained base (`base.trainable = False`) and train your new classification head. Phase 2: unfreeze top blocks and fine-tune with a tiny learning rate (`1e-5`).',
      },
    ],
    keyTakeaways: [
      'Always use each backbone\'s matching `preprocess_input()` normalization.',
    ],
    commonMistake:
      'Unfreezing the entire pretrained base with a high learning rate on epoch 1 and wiping out ImageNet weights.',
  },
  'dl-24': {
    overview:
      'Recurrent Neural Networks process sequences step-by-step while passing a hidden state forward through time.',
    topicNotes: [
      {
        topic: 'BPTT & Vanishing Gradients',
        explanation:
          'Backpropagation Through Time unrolls steps backward; multiplying weights repeatedly causes gradients to vanish (or explode), making vanilla RNNs forget distant context.',
      },
    ],
    keyTakeaways: [
      'Recurrent layers expect 3D input `(batch, timesteps, features)`.',
    ],
    commonMistake:
      'Passing 2D tabular shapes `(batch, features)` directly into `LSTM`/`RNN`.',
  },
  'dl-25': {
    overview:
      'LSTMs add a cell-state conveyor belt regulated by three learned gates so long-range context survives across many timesteps.',
    topicNotes: [
      {
        topic: 'Forget, Input & Output Gates',
        explanation:
          'Forget gate drops stale info; Input gate writes new facts into the cell state; Output gate exposes the relevant hidden slice.',
      },
    ],
    keyTakeaways: [
      'Use `return_sequences=True` on every stacked LSTM layer except the final one.',
    ],
    commonMistake:
      'Omitting `return_sequences=True` when stacking two LSTMs, causing a shape mismatch error.',
  },
  'dl-26': {
    overview:
      'Apply LSTMs hands-on to sequence forecasting or text modeling with recurrent regularization.',
    topicNotes: [
      {
        topic: 'Regularization & Scaling',
        explanation:
          'Scale time-series windows using stats fitted only on the training split. Use `dropout` and monitor MAE alongside MSE.',
      },
    ],
    keyTakeaways: [
      'Compare every LSTM forecast against a naive "yesterday = today" baseline.',
    ],
    commonMistake:
      'Splitting sequential time series randomly with `train_test_split(shuffle=True)` and leaking future points.',
  },
  'dl-27': {
    overview:
      'GRUs merge the cell and hidden state using just two gates (update & reset), delivering LSTM-like power with fewer parameters.',
    topicNotes: [
      {
        topic: 'Update & Reset Gates',
        explanation:
          'Update controls how much prior memory carries over; Reset decides how much past state informs the new candidate.',
      },
    ],
    keyTakeaways: [
      'Try GRU first on smaller datasets or latency-sensitive tasks.',
    ],
    commonMistake:
      'Assuming LSTM is always better without running a quick GRU benchmark.',
  },
  'dl-28': {
    overview:
      'Compare GRU vs LSTM cleanly and add Bidirectional wrappers when full past + future context is available.',
    topicNotes: [
      {
        topic: 'Bidirectional Wrappers',
        explanation:
          '`Bidirectional(GRU(64))` runs one pass left-to-right and another right-to-left—great for completed sentences, invalid for live forecasting.',
      },
    ],
    keyTakeaways: [
      'Match causal vs bidirectional architecture strictly to inference-time data availability.',
    ],
    commonMistake:
      'Using `Bidirectional` in real-time stock or sensor forecasting where future steps do not exist.',
  },
  'dl-29': {
    overview:
      'Train the baseline 7-class Facial Emotion Recognition (FER) CNN and audit per-class confusion patterns.',
    topicNotes: [
      {
        topic: 'Imbalanced Emotion Metrics',
        explanation:
          'FER-2013 severely underrepresents `Disgust`. Track Macro F1 and inspect the confusion matrix (e.g., Fear vs Sad overlap).',
      },
    ],
    keyTakeaways: [
      'Save baseline metrics in a table so every later improvement is measured honestly.',
    ],
    commonMistake:
      'Reporting only overall accuracy while ignoring 0% recall on the minority emotion class.',
  },
  'dl-30': {
    overview:
      'Improve FER performance systematically with class weighting, augmentation, and pretrained transfer learning.',
    topicNotes: [
      {
        topic: 'Balanced Class Weights & Ablations',
        explanation:
          'Upweight rare classes in the loss via `compute_class_weight("balanced", ...)`, test augmentation, then compare a pretrained backbone.',
      },
    ],
    keyTakeaways: [
      'Change one major idea per experiment so you know what actually helped.',
    ],
    commonMistake:
      'Stacking 5 unmeasured tweaks at once and losing track of which caused a regression.',
  },
  'dl-31': {
    overview:
      'Ship the trained FER CNN inside an interactive Streamlit image-upload app showing predicted emotions and probability bars.',
    topicNotes: [
      {
        topic: 'Inference Preprocessing Parity',
        explanation:
          'Convert uploaded photos to grayscale, resize to `48×48`, divide by `255.0`, and reshape to `(1, 48, 48, 1)` identically to training.',
      },
    ],
    keyTakeaways: [
      'Display probability bars for all 7 classes—not just the top-1 guess.',
    ],
    commonMistake:
      'Forgetting `/ 255.0` or grayscale conversion in the Streamlit app.',
  },
  'dl-32': {
    overview:
      'FER dataset layout, imbalance audit, and sample inspection. (Portal lists Session 32 *after* Session 31 Deployment—study before Session 29!)',
    topicNotes: [
      {
        topic: 'Dataset Audit First',
        explanation:
          'Count images per emotion folder, visualize corrupt/blank faces, and note duplicate or mislabeled samples before training.',
      },
    ],
    keyTakeaways: [
      'In real workflows, always finish data understanding before building the baseline CNN.',
    ],
    commonMistake:
      'Skipping raw image inspection and training on mislabeled or mismatched channel files.',
  },

  // ── Module 10: Computer Vision (cv-01..05) ──
  'cv-01': {
    overview:
      'Set up OpenCV (`cv2`) to load, inspect, manipulate, and analyze images and video frames as NumPy arrays.',
    topicNotes: [
      {
        topic: 'OpenCV Setup',
        explanation:
          'Use `opencv-python` locally for webcam GUI windows, or `opencv-python-headless` on Linux servers without display drivers.',
      },
    ],
    keyTakeaways: [
      'Every loaded OpenCV image is simply a `uint8` NumPy array.',
    ],
    commonMistake:
      'Installing `opencv-python` on headless cloud containers and crashing on missing `libGL.so`.',
  },
  'cv-02': {
    overview:
      'Master color spaces (`BGR`, `RGB`, `Grayscale`), array channels, and resizing basics.',
    topicNotes: [
      {
        topic: 'BGR vs RGB vs Grayscale',
        explanation:
          'OpenCV reads images in **BGR** channel order by default. Always convert `BGR2RGB` before Matplotlib/PIL display or RGB-trained neural nets.',
      },
    ],
    keyTakeaways: [
      'Grayscale drops the channel axis (`(H, W)`), speeding up classical filtering 3×.',
    ],
    commonMistake:
      'Displaying raw `cv2.imread()` arrays in Matplotlib and wondering why skin tones look blue.',
  },
  'cv-03': {
    overview:
      'Resize, rotate, crop, and flip images cleanly for preprocessing and data augmentation.',
    topicNotes: [
      {
        topic: 'Transforms & Axis Order',
        explanation:
          'Crop via NumPy slicing `img[y1:y2, x1:x2]`. Resize via `cv2.resize(img, (width, height))` (note width comes first!). Mirror via `cv2.flip(img, 1)`.',
      },
    ],
    keyTakeaways: [
      'Use `INTER_AREA` when shrinking images cleanly; `INTER_CUBIC` when enlarging.',
    ],
    commonMistake:
      'Swapping `(width, height)` in `cv2.resize` vs `(height, width)` in NumPy `.shape`.',
  },
  'cv-04': {
    overview:
      'Smooth out high-frequency sensor noise with Gaussian blurring before extracting crisp structural edges with Canny.',
    topicNotes: [
      {
        topic: 'Blurring & Canny Edges',
        explanation:
          'Apply `cv2.GaussianBlur(gray, (5, 5), 0)` first, then `cv2.Canny(blur, t1, t2)` using low/high hysteresis thresholds to trace connected contours.',
      },
    ],
    keyTakeaways: [
      'Kernel dimensions in `GaussianBlur` must always be odd positive integers (`3, 5, 7`).',
    ],
    commonMistake:
      'Running Canny directly on noisy raw images and drowning real outlines in speckle noise.',
  },
  'cv-05': {
    overview:
      'Capture live webcam frames, detect faces inside each frame, draw bounding boxes, and release hardware safely.',
    topicNotes: [
      {
        topic: 'Frame-by-Frame Video Loop',
        explanation:
          'Read frames inside `while cap.isOpened():`, convert to grayscale for detector speed, draw rectangles with `cv2.rectangle()`, and quit on `"q"`.',
      },
    ],
    keyTakeaways: [
      'Always release resources via `cap.release(); cv2.destroyAllWindows()` inside `finally:`.',
    ],
    commonMistake:
      'Forgetting `cv2.waitKey(1)`, which freezes the OpenCV display window completely.',
  },

  // ── Module 11: NLP (nlp-01..05) ──
  'nlp-01': {
    overview:
      'NLP transforms unstructured human text into structured numeric features for classification, search, extraction, and generation.',
    topicNotes: [
      {
        topic: 'Core NLP Applications',
        explanation:
          'Sentiment analysis, spam detection, named entity recognition (NER), machine translation, semantic search, and conversational agents.',
      },
    ],
    keyTakeaways: [
      'Always benchmark a fast TF-IDF + linear model baseline before spending on heavy LLMs.',
    ],
    commonMistake:
      'Starting immediately with a massive generative API when simple classification meets 95%+ accuracy at pennies.',
  },
  'nlp-02': {
    overview:
      'Text normalization reduces vocabulary noise so models generalize better across phrasing variants.',
    topicNotes: [
      {
        topic: 'Cleaning, Tokenization & Stopwords',
        explanation:
          'Lowercase, strip noisy punctuation/HTML, split into tokens, and filter uninformative stopwords *carefully* (preserve negations like `"not"` for sentiment!).',
      },
      {
        topic: 'Stemming vs Lemmatization',
        explanation:
          'Stemming chops suffixes fast (`"studies" -> "studi"`); lemmatization uses dictionaries to yield real base words (`"better" -> "good"`).',
      },
    ],
    keyTakeaways: [
      'For modern Transformers/LLMs, skip heavy stemming/stopword removal—subword tokenizers need natural phrasing.',
    ],
    commonMistake:
      'Stripping `"not"` / `"no"` inside generic stopword lists and turning `"not bad"` into `"bad"`.',
  },
  'nlp-03': {
    overview:
      'Convert cleaned text documents into sparse numeric vectors reflecting word frequency and discriminative importance.',
    topicNotes: [
      {
        topic: 'Bag of Words (BoW) vs TF-IDF',
        explanation:
          'BoW counts raw occurrences. TF-IDF multiplies term frequency by inverse document frequency, downweighting words appearing everywhere and spotlighting distinctive terms.',
      },
      {
        topic: 'N-Grams',
        explanation:
          '`ngram_range=(1, 2)` captures short key phrases like `"not good"` or `"credit card"`.',
      },
    ],
    keyTakeaways: [
      'Use `min_df` / `max_df` to prune ultra-rare typos and ubiquitous noise terms.',
    ],
    commonMistake:
      'Fitting `TfidfVectorizer` on the full dataset before splitting train/test (IDF leakage!).',
  },
  'nlp-04': {
    overview:
      'Linear and probabilistic models excel on high-dimensional sparse text matrices for fast, interpretable classification.',
    topicNotes: [
      {
        topic: 'Naive Bayes & Logistic Regression',
        explanation:
          'Multinomial Naive Bayes is blazingly fast on word counts; Logistic Regression delivers strong calibrated probabilities and clear top-feature inspection.',
      },
    ],
    keyTakeaways: [
      'Wrap vectorization + classifier together using `make_pipeline(TfidfVectorizer(), LogisticRegression())`.',
    ],
    commonMistake:
      'Judging spam/fraud text classifiers with raw accuracy instead of Precision/Recall/F1.',
  },
  'nlp-05': {
    overview:
      'Transformers replace sequential RNN bottlenecks with parallel self-attention, unlocking deep contextual language understanding.',
    topicNotes: [
      {
        topic: 'Self-Attention & Hugging Face Pipelines',
        explanation:
          'Attention lets every word weigh relevance to every other word in parallel. Hugging Face `pipeline(...)` runs pretrained sentiment, NER, summarization, or QA in two lines.',
      },
    ],
    keyTakeaways: [
      'Fine-tuned compact encoders (DistilBERT/RoBERTa) offer fast, low-cost classification in production.',
    ],
    commonMistake:
      'Calling giant decoder LLMs for simple batch sentiment tagging when DistilBERT is 50× cheaper and faster.',
  },

  // ── Module 12: Reinforcement Learning (rl-01) ──
  'rl-01': {
    overview:
      'Reinforcement Learning trains an agent to maximize long-term cumulative reward via trial-and-error interaction with an environment.',
    topicNotes: [
      {
        topic: 'Agent–Environment–Reward Loop',
        explanation:
          'At each step: observe state `s`, pick action `a`, receive next state `s\'` and scalar reward `r`. Learn a policy maximizing discounted future rewards.',
      },
      {
        topic: 'Diff from Supervised & Unsupervised',
        explanation:
          'No labeled answer key per step (unlike Supervised) and no static clustering target (unlike Unsupervised)—feedback arrives delayed from actions.',
      },
      {
        topic: 'Applications & Explore vs Exploit',
        explanation:
          'Powers Game AI (AlphaGo), robotics control, autonomous driving, and dynamic recommendation ranking. Balance trying new options (explore) vs picking the best known option (exploit) via ε-greedy.',
      },
    ],
    keyTakeaways: [
      'Delayed credit assignment ("which earlier move won the game?") is the core challenge of RL.',
    ],
    commonMistake:
      'Picking pure greedy actions (`ε = 0`) too early and getting stuck in a suboptimal local reward loop.',
  },

  // ── Module 13: ML Deployment & Lifecycle (dep-01..06) ──
  'dep-01': {
    overview:
      'Deployment moves trained models from notebooks into reliable software delivering predictions on product SLAs.',
    topicNotes: [
      {
        topic: 'Batch vs Online Serving',
        explanation:
          'Batch runs on a schedule (nightly churn scores saved to a table)—simple and cheap. Online serves live HTTP requests in `<200ms` (fraud check, search ranking).',
      },
      {
        topic: 'Drift & Latency Monitoring',
        explanation:
          'Track input feature drift, missingness spikes, prediction distribution shifts, and endpoint p95 latency after launch.',
      },
    ],
    keyTakeaways: [
      'Always choose batch scoring unless the user genuinely requires a live synchronous prediction.',
    ],
    commonMistake:
      'Over-engineering a real-time microservice for a marketing list updated once a week.',
  },
  'dep-02': {
    overview:
      'Serialize complete inference pipelines safely with version metadata so production matches notebook metrics exactly.',
    topicNotes: [
      {
        topic: 'Pickle vs Joblib & Versioning',
        explanation:
          'Joblib compresses large NumPy arrays faster than standard pickle. Save a dict bundle (`model`, `version`, `feature_names`, `threshold`) together.',
      },
    ],
    keyTakeaways: [
      'Consider ONNX when serving models outside Python or targeting tight CPU latency.',
    ],
    commonMistake:
      'Loading untrusted `.pkl` files from the internet (pickle executes arbitrary code during load).',
  },
  'dep-03': {
    overview:
      'Expose a clean Flask REST API returning structured JSON predictions and reliable health checks.',
    topicNotes: [
      {
        topic: 'REST Prediction & Health Routes',
        explanation:
          'Accept JSON via `POST /predict`, validate required keys, return JSON with model version + score, and add a lightweight `GET /health` check.',
      },
    ],
    keyTakeaways: [
      'Never run Flask\'s built-in dev server (`app.run(debug=True)`) in production—use Gunicorn.',
    ],
    commonMistake:
      'Returning unstructured plain text or `500` stack traces instead of proper `400` validation JSON.',
  },
  'dep-04': {
    overview:
      'FastAPI adds automatic Pydantic schema validation, async support, and interactive Swagger docs (`/docs`) out of the box.',
    topicNotes: [
      {
        topic: 'Pydantic Validation & Postman Testing',
        explanation:
          'Declare expected request types (`tenure: int`, `monthly_charges: float`). FastAPI rejects invalid payloads with clear `422` errors automatically. Verify edge cases via `/docs` or Postman.',
      },
    ],
    keyTakeaways: [
      'Add realistic example values in Pydantic models so `/docs` works as live API documentation.',
    ],
    commonMistake:
      'Accepting untyped `dict` payloads and losing FastAPI\'s schema validation advantage.',
  },
  'dep-05': {
    overview:
      'Package and ship your API or dashboard cleanly to Streamlit Cloud, Hugging Face Spaces, or container platforms.',
    topicNotes: [
      {
        topic: 'Host Binding & Dependencies',
        explanation:
          'Bind Uvicorn to `--host 0.0.0.0 --port $PORT`. Pin exact dependency versions in `requirements.txt` and configure secrets in platform env vars.',
      },
    ],
    keyTakeaways: [
      'Test installing from a fresh empty virtual environment before pushing cloud configs.',
    ],
    commonMistake:
      'Binding the server to `127.0.0.1`, making it unreachable outside the container.',
  },
  'dep-06': {
    overview:
      'Tie everything together in one production-ready project: train -> save Pipeline -> serve FastAPI/Streamlit -> smoke test -> deploy.',
    topicNotes: [
      {
        topic: 'End-to-End Smoke Testing',
        explanation:
          'Verify live predictions with `curl`/Postman against normal, boundary, and malformed inputs after deployment.',
      },
    ],
    keyTakeaways: [
      'Document architecture, live URL, example JSON request, and retraining notes in `README.md`.',
    ],
    commonMistake:
      'Skipping live curl/smoke tests after deploying and missing broken path/env config bugs.',
  },
};
