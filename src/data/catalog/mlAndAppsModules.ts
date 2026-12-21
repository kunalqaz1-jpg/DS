import { CurriculumModule } from './types';

export const ML_AND_APPS_MODULES: CurriculumModule[] = [
  {
    id: 'supervised-ml',
    slug: 'supervised-ml',
    programOrder: 6,
    name: 'Supervised Machine Learning',
    shortName: 'Supervised ML (Deep)',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description:
      'Flagship 22-session deep-notes track already included with full runnable Python code, formulas, comparison tables, interactive labs, and Google Docs export.',
    portalCompletedCount: 22,
    portalTotalCount: 22,
    portalStatus: 'completed',
    isFlagshipDeepModule: true,
    anomalies: [
      'In the TOPS portal screenshot, Session 7 is listed before Session 6; the flagship notes remain cleanly ordered Sessions 1–22.',
      'Portal Session 1 text ends truncated at "Hands-o" (TODO_VERIFY); existing complete study notes are preserved untouched.',
    ],
    sessions: [],
  },
  {
    id: 'unsupervised-ml',
    slug: 'unsupervised-ml',
    programOrder: 7,
    name: 'Unsupervised Machine Learning',
    shortName: 'Unsupervised ML',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description:
      'Clustering (K-Means, DBSCAN, Hierarchical Agglomerative & Divisive), PCA dimensionality reduction, clustering metrics, and Customer Segmentation case study.',
    portalCompletedCount: 7,
    portalTotalCount: 7,
    portalStatus: 'completed',
    anomalies: [
      'Entries 5 and 6 (Hierarchical Clustering & Divisive Clustering) are unnumbered in the portal; normalized sequentially as 5 and 6.',
      'Screenshot edge truncations flagged as TODO_VERIFY on Sessions 1, 4, and 7.',
      'Minor portal typo noted on Session 3 ("wellP").',
    ],
    sessions: [
      {
        id: 'uml-01',
        slug: 'intro-unsupervised-learning',
        order: 1,
        originalSessionNumber: 1,
        title: 'Session 1 — Intro to Unsupervised Learning',
        shortTitle: 'Intro to Unsupervised ML',
        portalStatus: 'completed',
        topics: ['Unlabeled data discovery', 'Clustering vs Dimensionality Reduction', 'TODO_VERIFY: trailing word truncated ("Structu...")'],
        todoVerify: ['Unsupervised ML Session 1 text truncated at "Structu" on the screenshot edge.'],
        snippet: {
          title: 'Scaling Before Clustering',
          language: 'python',
          description: 'Unsupervised distance methods require standardized features.',
          code: `from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
# X_scaled = scaler.fit_transform(X)`,
        },
        interviewTip: 'Without target labels `y`, evaluation relies on internal metrics (Silhouette, Davies-Bouldin) and business coherence.',
      },
      {
        id: 'uml-02',
        slug: 'kmeans-clustering',
        order: 2,
        originalSessionNumber: 2,
        title: 'Session 2 — K-Means Clustering (Full Deep Dive)',
        shortTitle: 'K-Means Clustering',
        portalStatus: 'completed',
        topics: ['Centroid assignment & update loop', 'Elbow method (WCSS / inertia)', 'KMeans++ initialization'],
        snippet: {
          title: 'K-Means & Silhouette Check',
          language: 'python',
          description: 'Fit KMeans++ and evaluate cluster separation.',
          code: `from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

km = KMeans(n_clusters=4, init="k-means++", random_state=42, n_init="auto")
labels = km.fit_predict(X_scaled)
print("Inertia:", km.inertia_, "Silhouette:", silhouette_score(X_scaled, labels))`,
        },
        interviewTip: 'K-Means assumes roughly spherical, equal-sized clusters and is sensitive to outliers and feature scale.',
      },
      {
        id: 'uml-03',
        slug: 'dbscan-clustering',
        order: 3,
        originalSessionNumber: 3,
        title: 'Session 3 — DBSCAN & Density-Based Clustering',
        shortTitle: 'DBSCAN',
        portalStatus: 'completed',
        anomalyNote: 'Portal text contains typo "wellP"',
        topics: ['eps & min_samples parameters', 'Core, border, and noise (-1) points', 'Handling arbitrary shapes'],
        snippet: {
          title: 'DBSCAN Noise Detection',
          language: 'python',
          description: 'Points assigned label `-1` are treated as density noise/outliers.',
          code: `from sklearn.cluster import DBSCAN

db = DBSCAN(eps=0.6, min_samples=5)
labels = db.fit_predict(X_scaled)
print("Noise points:", (labels == -1).sum())`,
        },
        interviewTip: 'Use a k-distance plot to pick `eps` systematically rather than guessing blindly.',
      },
      {
        id: 'uml-04',
        slug: 'pca-clustering-metrics',
        order: 4,
        originalSessionNumber: 4,
        title: 'Session 4 — Dimensionality Reduction & Clustering Eval Metrics',
        shortTitle: 'PCA & Eval Metrics',
        portalStatus: 'completed',
        topics: ['PCA: covariance, eigenvectors, explained variance', 'Silhouette / clustering validation', 'TODO_VERIFY: trailing line truncated ("Internal Metr...")'],
        todoVerify: ['Unsupervised ML Session 4 text truncated at "Internal Metr" on the screenshot edge.'],
        snippet: {
          title: 'PCA Retaining 95% Variance',
          language: 'python',
          description: 'Select principal components automatically via variance ratio.',
          code: `from sklearn.decomposition import PCA

pca = PCA(n_components=0.95, random_state=42)
X_pca = pca.fit_transform(X_scaled)
print("Components kept:", pca.n_components_)`,
        },
        interviewTip: 'Always standardize features before PCA—otherwise high-unit features dominate variance directions.',
      },
      {
        id: 'uml-05',
        slug: 'hierarchical-agglomerative',
        order: 5,
        originalSessionNumber: null,
        title: 'What is Hierarchical Clustering (Agglomerative)',
        shortTitle: 'Hierarchical (Agglom.)',
        portalStatus: 'completed',
        anomalyNote: 'Unnumbered in portal',
        topics: ['Bottom-up agglomerative clustering', 'Linkage criteria: Single, Complete, Average, Ward'],
        snippet: {
          title: 'Agglomerative Clustering with Ward Linkage',
          language: 'python',
          description: 'Ward linkage minimizes within-cluster variance at each merge.',
          code: `from sklearn.cluster import AgglomerativeClustering

agg = AgglomerativeClustering(n_clusters=3, linkage="ward")
labels = agg.fit_predict(X_scaled)`,
        },
        interviewTip: 'Hierarchical clustering scales poorly (`O(n²)` memory) on very large datasets compared to K-Means.',
      },
      {
        id: 'uml-06',
        slug: 'divisive-dendrogram',
        order: 6,
        originalSessionNumber: null,
        title: 'Types — Divisive (Top-Down) & Dendrograms',
        shortTitle: 'Divisive & Dendrograms',
        portalStatus: 'completed',
        anomalyNote: 'Unnumbered in portal',
        topics: ['Top-down divisive clustering intuition', 'Dendrogram cutting & linkage visualization'],
        snippet: {
          title: 'Plot SciPy Dendrogram',
          language: 'python',
          description: 'Cut horizontally across the longest vertical linkage gap.',
          code: `from scipy.cluster.hierarchy import linkage, dendrogram
import matplotlib.pyplot as plt

Z = linkage(X_scaled, method="ward")
dendrogram(Z, truncate_mode="lastp", p=12)
plt.tight_layout()`,
        },
        interviewTip: 'A tall vertical line in a dendrogram indicates well-separated clusters right before they merge.',
      },
      {
        id: 'uml-07',
        slug: 'customer-segmentation-case-study',
        order: 7,
        originalSessionNumber: 7,
        title: 'Session 7 — Case Study: Customer Segmentation (End-to-End)',
        shortTitle: 'Case Study: Segmentation',
        portalStatus: 'completed',
        topics: ['Kaggle customer dataset setup', 'Phase 3 — K-Means Clustering', 'TODO_VERIFY: remaining phases truncated at screenshot edge'],
        todoVerify: ['Unsupervised ML Session 7 truncated right after "Phase 3 - K-Means Clustering".'],
        snippet: {
          title: 'Cluster Profiling Summary',
          language: 'python',
          description: 'Translate numeric clusters back into actionable marketing personas.',
          code: `# df["cluster"] = labels
# profile = df.groupby("cluster")[["recency", "frequency", "monetary"]].median()
# print(profile)`,
        },
        interviewTip: 'A clustering model only adds business value once each cluster has a clear name and targeted action.',
      },
    ],
  },
  {
    id: 'streamlit-apps',
    slug: 'streamlit-apps',
    programOrder: 8,
    name: 'STREAMLIT: Building & Deploying Data Apps',
    shortName: 'Streamlit Data Apps',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description:
      'Build interactive Python dashboards, upload CSVs, embed charts, wrap trained ML models with forms, and deploy on Streamlit Cloud.',
    portalCompletedCount: 7,
    portalTotalCount: 7,
    portalStatus: 'completed',
    anomalies: [],
    sessions: [
      {
        id: 'st-01',
        slug: 'streamlit-intro',
        order: 1,
        originalSessionNumber: 1,
        title: 'Session 1 — Intro, pip Setup & Hello World',
        shortTitle: 'Streamlit Intro',
        portalStatus: 'completed',
        topics: ['pip install streamlit', 'Running via terminal & auto-refresh workflow'],
        snippet: {
          title: 'Run First Streamlit App',
          language: 'bash',
          description: 'Launch live-reloading local dev server.',
          code: `pip install streamlit
streamlit run app.py`,
        },
        interviewTip: 'Remember Streamlit re-runs the entire Python script top-to-bottom on every widget interaction.',
      },
      {
        id: 'st-02',
        slug: 'ui-components-inputs',
        order: 2,
        originalSessionNumber: 2,
        title: 'Session 2 — UI Components & Inputs',
        shortTitle: 'UI Inputs & Layout',
        portalStatus: 'completed',
        topics: ['Buttons, text/number inputs, sliders, selectbox, radio', 'Columns & sidebar layouts'],
        snippet: {
          title: 'Sidebar & Two-Column Layout',
          language: 'python',
          description: 'Keep filter controls organized in the sidebar.',
          code: `import streamlit as st

region = st.sidebar.selectbox("Region", ["North", "South", "East", "West"])
threshold = st.sidebar.slider("Confidence", 0.1, 0.9, 0.5)
col1, col2 = st.columns(2)
col1.metric("Region", region)
col2.metric("Threshold", f"{threshold:.2f}")`,
        },
        interviewTip: 'Group multi-input ML prediction controls inside `st.form()` so inference only fires on Submit.',
      },
      {
        id: 'st-03',
        slug: 'csv-upload-display',
        order: 3,
        originalSessionNumber: 3,
        title: 'Session 3 — CSV Upload & Data Display',
        shortTitle: 'CSV Upload & Tables',
        portalStatus: 'completed',
        topics: ['st.file_uploader()', 'Pandas head(), counts & dynamic filtering'],
        snippet: {
          title: 'Safe CSV Uploader',
          language: 'python',
          description: 'Guard against `None` before reading uploaded bytes.',
          code: `import streamlit as st, pandas as pd

uploaded = st.file_uploader("Upload CSV", type=["csv"])
if uploaded is not None:
    df = pd.read_csv(uploaded)
    st.dataframe(df.head(20), use_container_width=True)`,
        },
        interviewTip: 'Decorate expensive loaders with `@st.cache_data` so uploads and queries stay snappy.',
      },
      {
        id: 'st-04',
        slug: 'data-visualization',
        order: 4,
        originalSessionNumber: 4,
        title: 'Session 4 — Data Visualization',
        shortTitle: 'Charts & Plotly',
        portalStatus: 'completed',
        topics: ['line_chart, bar_chart, area_chart', 'Plotly interactive chart intro'],
        snippet: {
          title: 'Interactive Line Chart',
          language: 'python',
          description: 'Native charting with zero boilerplate.',
          code: `import streamlit as st, pandas as pd
chart_df = pd.DataFrame({"Q": ["Q1", "Q2", "Q3"], "Sales": [120, 165, 190]}).set_index("Q")
st.bar_chart(chart_df)`,
        },
        interviewTip: 'Use Plotly inside `st.plotly_chart()` when users need hover tooltips, zooming, or multi-series filtering.',
      },
      {
        id: 'st-05',
        slug: 'ml-prediction-app',
        order: 5,
        originalSessionNumber: 5,
        title: 'Session 5 — ML Prediction App',
        shortTitle: 'ML Prediction App',
        portalStatus: 'completed',
        topics: ['Load serialized model', 'Input form, predict & error handling'],
        snippet: {
          title: 'Cached Model Loader',
          language: 'python',
          description: 'Load model artifacts once per server process using `@st.cache_resource`.',
          code: `import joblib, streamlit as st

@st.cache_resource
def load_model():
    return joblib.load("models/pipeline.joblib")`,
        },
        interviewTip: 'Save your preprocessing + estimator as ONE `sklearn.pipeline.Pipeline` so Streamlit avoids train-serve skew.',
      },
      {
        id: 'st-06',
        slug: 'deploying-streamlit',
        order: 6,
        originalSessionNumber: 6,
        title: 'Session 6 — Deploying Streamlit App',
        shortTitle: 'Deploy to Cloud',
        portalStatus: 'completed',
        topics: ['requirements.txt preparation', 'GitHub push & Streamlit Cloud deploy'],
        snippet: {
          title: 'Minimal requirements.txt',
          language: 'text',
          description: 'Pin major dependencies to prevent breaking cloud rebuilds.',
          code: `streamlit>=1.38.0
pandas>=2.2.0
scikit-learn>=1.5.0
joblib>=1.4.0`,
        },
        interviewTip: 'Store API keys in Streamlit Cloud Secrets (`st.secrets`), never inside your GitHub repo.',
      },
      {
        id: 'st-07',
        slug: 'streamlit-mini-project',
        order: 7,
        originalSessionNumber: 7,
        title: 'Session 7 — Mini Project: End-to-End App',
        shortTitle: 'Mini Project',
        portalStatus: 'completed',
        topics: ['Combined EDA + prediction + export dashboard'],
        snippet: {
          title: 'Downloadable Predictions CSV',
          language: 'python',
          description: 'Offer one-click export of scored tables.',
          code: `import streamlit as st
# st.download_button("Download Predictions", df.to_csv(index=False), "preds.csv", "text/csv")`,
        },
        interviewTip: 'Add clear empty states and input validation so non-technical reviewers cannot crash the demo.',
      },
    ],
  },
  {
    id: 'neural-networks-dl',
    slug: 'neural-networks-dl',
    programOrder: 9,
    name: 'Neural Network and Deep Learning',
    shortName: 'Neural Networks & DL',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description:
      'Perceptrons, activations, backpropagation, regularization, optimizers, Keras Sequential & Functional APIs, CNNs, RNN/LSTM/GRU, and FER deployment capstone.',
    portalCompletedCount: 14,
    portalTotalCount: 32,
    portalStatus: 'in_progress',
    anomalies: [
      'Session 9 (Backprop Pt 2) has an appended TensorFlow overview truncated at "Keras AP" (TODO_VERIFY).',
      'Session 32 (Case Study Setup: FER Data Understanding) appears AFTER Session 31 (Deployment in Streamlit), out of logical order relative to Sessions 29–31.',
    ],
    sessions: [
      { id: 'dl-01', slug: 'intro-dl', order: 1, originalSessionNumber: 1, title: 'Session 1 — Intro to Deep Learning', shortTitle: 'Intro to DL', portalStatus: 'completed', topics: ['AI vs ML vs DL', 'When DL beats classical ML'], snippet: { title: 'Check TensorFlow & GPU', language: 'python', description: 'Verify hardware acceleration availability.', code: `import tensorflow as tf\nprint("TF:", tf.__version__, "GPUs:", tf.config.list_physical_devices("GPU"))` }, interviewTip: 'Tabular datasets with <10k rows often still favor Gradient Boosted Trees over deep neural networks.' },
      { id: 'dl-02', slug: 'perceptron-mlp', order: 2, originalSessionNumber: 2, title: 'Session 2 — Perceptron & MLP (XOR)', shortTitle: 'Perceptron & MLP', portalStatus: 'completed', topics: ['Single perceptron linear boundary', 'XOR limitation & hidden layers'], snippet: { title: 'Weighted Sum + Step', language: 'python', description: 'Core linear decision unit.', code: `import numpy as np\ndef perceptron(x, w, b):\n    return int((np.dot(x, w) + b) >= 0)` }, interviewTip: 'A stack of linear layers without non-linear activations collapses into a single linear transformation.' },
      { id: 'dl-03', slug: 'neurons-weights-biases', order: 3, originalSessionNumber: 3, title: 'Session 3 — Neurons, Weights & Biases', shortTitle: 'Neurons & Weights', portalStatus: 'completed', topics: ['Weight matrix shapes', 'Bias shifting activation threshold'], snippet: { title: 'Count Dense Layer Params', language: 'python', description: 'Params = (inputs × units) + units.', code: `in_features, units = 128, 64\nprint("Trainable params:", in_features * units + units)` }, interviewTip: 'Always be ready to calculate parameter counts for Dense and Conv2D layers in DL interviews.' },
      { id: 'dl-04', slug: 'activation-functions-1', order: 4, originalSessionNumber: 4, title: 'Session 4 — Activation Functions (Part 1: Sigmoid, Tanh, ReLU)', shortTitle: 'Activations Pt 1', portalStatus: 'completed', topics: ['Sigmoid, Tanh, ReLU', 'Vanishing gradient behavior'], snippet: { title: 'NumPy Activations', language: 'python', description: 'Compare output ranges side by side.', code: `import numpy as np\nsigmoid = lambda z: 1 / (1 + np.exp(-z))\nrelu = lambda z: np.maximum(0, z)` }, interviewTip: 'ReLU dominates hidden layers because its derivative is 1 for positive values, mitigating vanishing gradients.' },
      { id: 'dl-05', slug: 'activation-functions-2', order: 5, originalSessionNumber: 5, title: 'Session 5 — Activation Functions (Part 2)', shortTitle: 'Activations Pt 2', portalStatus: 'completed', topics: ['Leaky ReLU, PReLU, Softmax, Hard sigmoid, GELU'], snippet: { title: 'Stable Softmax', language: 'python', description: 'Subtract max logit before `exp` to prevent overflow.', code: `import numpy as np\ndef softmax(z):\n    e = np.exp(z - np.max(z))\n    return e / e.sum()` }, interviewTip: 'Use Leaky ReLU or GELU if dying-ReLU units become an issue in deep networks.' },
      { id: 'dl-06', slug: 'forward-propagation', order: 6, originalSessionNumber: 6, title: 'Session 6 — Forward Propagation (Math)', shortTitle: 'Forward Prop Math', portalStatus: 'completed', topics: ['Matrix forward pass z = XW + b, a = g(z)', 'Shape checking across layers'], snippet: { title: 'Two-Layer Forward Pass', language: 'python', description: 'Verify matrix inner dimensions match.', code: `import numpy as np\nX = np.random.randn(4, 3)\nW1, b1 = np.random.randn(3, 5), np.zeros(5)\nH = np.maximum(0, X @ W1 + b1)\nprint(H.shape)  # (4, 5)` }, interviewTip: 'Most DL runtime bugs are simply mismatched tensor shapes—print `.shape` at each layer while debugging.' },
      { id: 'dl-07', slug: 'loss-functions-1', order: 7, originalSessionNumber: 7, title: 'Session 7 — Loss Functions (Part 1: MSE, MAE, Cross-Entropy)', shortTitle: 'Loss Functions Pt 1', portalStatus: 'completed', topics: ['MSE & MAE for regression', 'Binary & Categorical Cross-Entropy'], snippet: { title: 'Binary Cross-Entropy', language: 'python', description: 'Clip probabilities to avoid log(0).', code: `import numpy as np\ndef bce(y, p):\n    p = np.clip(p, 1e-7, 1 - 1e-7)\n    return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))` }, interviewTip: 'Use `SparseCategoricalCrossentropy` when targets are integer class IDs rather than one-hot vectors.' },
      { id: 'dl-08', slug: 'gd-backprop-1', order: 8, originalSessionNumber: 8, title: 'Session 8 — Gradient Descent & Backprop (Part 1)', shortTitle: 'GD & Backprop Pt 1', portalStatus: 'completed', topics: ['Batch, Mini-batch, Stochastic GD', 'Learning rate intuition'], snippet: { title: 'Single GD Update Step', language: 'python', description: 'Move parameters opposite the gradient.', code: `w = 5.0\nlr = 0.1\nfor _ in range(5):\n    grad = 2 * w  # derivative of w^2\n    w -= lr * grad\n    print(round(w, 4))` }, interviewTip: 'Too-high learning rate diverges; too-low gets stuck crawling for hundreds of epochs.' },
      { id: 'dl-09', slug: 'backprop-2-tf-overview', order: 9, originalSessionNumber: 9, title: 'Session 9 — Backprop (Part 2) + Appended TF Overview', shortTitle: 'Backprop Pt 2 & TF', portalStatus: 'completed', topics: ['Chain rule gradient flow', 'Appended TensorFlow overview', 'TODO_VERIFY: tail truncated at "Keras AP..."'], todoVerify: ['Neural Network & DL Session 9 appended TensorFlow overview truncated at "Keras AP".'], snippet: { title: 'Autodiff with GradientTape', language: 'python', description: 'TensorFlow automates chain-rule differentiation.', code: `import tensorflow as tf\nx = tf.Variable(3.0)\nwith tf.GradientTape() as tape:\n    y = x ** 2 + 2 * x\nprint("dy/dx:", tape.gradient(y, x).numpy())` }, interviewTip: 'Backprop is simply applying the calculus chain rule efficiently from output layer back to input weights.' },
      { id: 'dl-10', slug: 'regularization-normalization', order: 10, originalSessionNumber: 10, title: 'Session 10 — Regularization & Normalization', shortTitle: 'Dropout & BatchNorm', portalStatus: 'completed', topics: ['L1/L2 weight decay', 'Dropout, BatchNorm, Early Stopping'], snippet: { title: 'EarlyStopping Callback', language: 'python', description: 'Restore best validation weights automatically.', code: `from tensorflow.keras.callbacks import EarlyStopping\ncb = EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True)` }, interviewTip: 'BatchNorm runs differently during training (batch stats) vs inference (moving average stats).' },
      { id: 'dl-11', slug: 'optimizers', order: 11, originalSessionNumber: 11, title: 'Session 11 — Optimizers (SGD, Momentum, RMSProp, Adam)', shortTitle: 'Optimizers', portalStatus: 'completed', topics: ['SGD + Momentum', 'RMSProp adaptive scaling', 'Adam default best practices'], snippet: { title: 'Compile with Adam', language: 'python', description: 'Strong default combining momentum and adaptive learning rates.', code: `from tensorflow.keras.optimizers import Adam\nopt = Adam(learning_rate=1e-3)` }, interviewTip: 'Adam converges fast early, while SGD + Momentum sometimes generalizes slightly better in long vision runs.' },
      { id: 'dl-12', slug: 'intro-tf-keras', order: 12, originalSessionNumber: 12, title: 'Session 12 — Intro to TensorFlow & Keras', shortTitle: 'TensorFlow & Keras', portalStatus: 'completed', topics: ['Tensors, layers, compile/fit/evaluate lifecycle'], snippet: { title: 'Keras Training Loop Skeleton', language: 'python', description: 'Standard three-step Keras API.', code: `# model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])\n# history = model.fit(X_train, y_train, validation_split=0.2, epochs=20)` }, interviewTip: 'Inspect `history.history["loss"]` vs `val_loss` curves after every training run.' },
      { id: 'dl-13', slug: 'keras-sequential', order: 13, originalSessionNumber: 13, title: 'Session 13 — Building NNs in Keras (Part 1: Sequential)', shortTitle: 'Keras Sequential API', portalStatus: 'completed', topics: ['Sequential linear stack of layers', 'Dense + Dropout classifier'], snippet: { title: 'Sequential MLP Classifier', language: 'python', description: 'Clean stack for single-input tabular baselines.', code: `from tensorflow.keras import Sequential, layers\nmodel = Sequential([\n    layers.Input(shape=(16,)),\n    layers.Dense(64, activation="relu"),\n    layers.Dropout(0.3),\n    layers.Dense(1, activation="sigmoid"),\n])` }, interviewTip: 'Use `Sequential` only for straight single-input/single-output stacks.' },
      { id: 'dl-14', slug: 'keras-functional', order: 14, originalSessionNumber: 14, title: 'Session 14 — Building NNs in Keras (Part 2: Functional API)', shortTitle: 'Keras Functional API', portalStatus: 'completed', topics: ['Multi-input / multi-output graphs', 'Skip/residual connections'], snippet: { title: 'Residual Skip Block', language: 'python', description: 'Add input tensor directly to block output.', code: `from tensorflow.keras import layers, Model\ninp = layers.Input(shape=(64,))\nx = layers.Dense(64, activation="relu")(inp)\nout = layers.Add()([inp, x])\nmodel = Model(inp, out)` }, interviewTip: 'Skip connections let gradients flow unimpeded through very deep architectures like ResNet.' },
      { id: 'dl-15', slug: 'model-eval-monitoring', order: 15, originalSessionNumber: 15, title: 'Session 15 — Model Eval & Monitoring', shortTitle: 'Eval & Monitoring', portalStatus: 'pending', topics: ['Learning curves, overfitting gaps', 'TensorBoard / checkpoint monitoring'], snippet: { title: 'ModelCheckpoint Callback', language: 'python', description: 'Keep the lowest validation-loss snapshot.', code: `from tensorflow.keras.callbacks import ModelCheckpoint\nckpt = ModelCheckpoint("best.keras", save_best_only=True, monitor="val_loss")` }, interviewTip: 'Rising `val_loss` with falling `train_loss` is the textbook signature of overfitting.' },
      { id: 'dl-16', slug: 'hyperparameter-tuning', order: 16, originalSessionNumber: 16, title: 'Session 16 — Hyperparameter Tuning (KerasTuner intro)', shortTitle: 'KerasTuner', portalStatus: 'pending', topics: ['Tuning units, dropout, learning rate', 'RandomSearch & Hyperband overview'], snippet: { title: 'Define Search Space', language: 'python', description: 'Tune layer width and learning rate cleanly.', code: `# def build_model(hp):\n#     units = hp.Int("units", 32, 128, step=32)\n#     lr = hp.Choice("lr", [1e-2, 1e-3, 1e-4])` }, interviewTip: 'Tune learning rate first—it usually has the biggest impact on deep network convergence.' },
      { id: 'dl-17', slug: 'saving-loading-models', order: 17, originalSessionNumber: 17, title: 'Session 17 — Saving & Loading Models', shortTitle: 'Saving Models', portalStatus: 'pending', topics: ['model.save() / .keras / .h5', 'Loading for inference'], snippet: { title: 'Save & Reload Keras Model', language: 'python', description: 'Prefer the modern `.keras` format in TensorFlow 2.13+.', code: `# model.save("artifacts/classifier.keras")\n# loaded = tf.keras.models.load_model("artifacts/classifier.keras")` }, interviewTip: 'Version saved models alongside their exact preprocessing metadata and class index mapping.' },
      { id: 'dl-18', slug: 'intro-cnns', order: 18, originalSessionNumber: 18, title: 'Session 18 — Intro to CNNs', shortTitle: 'Intro to CNNs', portalStatus: 'pending', topics: ['Why MLPs struggle on raw images', 'Spatial hierarchy & translation invariance'], snippet: { title: 'Minimal CNN Input Shape', language: 'python', description: 'Channels-last image tensor format `(batch, H, W, C)`.', code: `batch, H, W, C = 32, 48, 48, 1  # grayscale FER image\nprint((batch, H, W, C))` }, interviewTip: 'Weight sharing in convolutions slashes parameter counts vs fully connected image layers.' },
      { id: 'dl-19', slug: 'convolution-feature-extraction', order: 19, originalSessionNumber: 19, title: 'Session 19 — Convolution & Feature Extraction', shortTitle: 'Convolution Layers', portalStatus: 'pending', topics: ['Filters/kernels, stride, padding (valid/same)', 'Edge to object feature maps'], snippet: { title: 'Conv2D Output Size Formula', language: 'python', description: 'Quick sanity check before wiring Flatten/Dense.', code: `def conv_out(size, k=3, p=0, s=1):\n    return (size - k + 2 * p) // s + 1\nprint(conv_out(48, k=3, p=0, s=1))  # 46` }, interviewTip: 'Early conv layers capture edges/textures; deeper layers compose parts and objects.' },
      { id: 'dl-20', slug: 'pooling-layers', order: 20, originalSessionNumber: 20, title: 'Session 20 — Pooling Layers', shortTitle: 'Pooling Layers', portalStatus: 'pending', topics: ['MaxPooling vs AveragePooling', 'GlobalAveragePooling2D'], snippet: { title: 'Spatial Downsampling', language: 'python', description: 'GlobalAveragePooling dramatically reduces final Dense parameters.', code: `from tensorflow.keras import layers\npool = layers.MaxPooling2D(pool_size=(2, 2))\ngap = layers.GlobalAveragePooling2D()` }, interviewTip: 'Replace huge `Flatten()` layers with `GlobalAveragePooling2D()` to curb overfitting.' },
      { id: 'dl-21', slug: 'building-cnns-keras', order: 21, originalSessionNumber: 21, title: 'Session 21 — Building CNNs in Keras', shortTitle: 'CNNs in Keras', portalStatus: 'pending', topics: ['Conv → BatchNorm → ReLU → Pool blocks', 'Multi-class softmax head'], snippet: { title: 'Compact Emotion CNN', language: 'python', description: 'Baseline block layout for 48x48 grayscale faces.', code: `from tensorflow.keras import Sequential, layers\ncnn = Sequential([\n    layers.Input(shape=(48, 48, 1)),\n    layers.Conv2D(32, 3, activation="relu", padding="same"),\n    layers.MaxPooling2D(),\n    layers.GlobalAveragePooling2D(),\n    layers.Dense(7, activation="softmax"),\n])` }, interviewTip: 'Always pair `softmax` outputs with `CategoricalCrossentropy` or `SparseCategoricalCrossentropy`.' },
      { id: 'dl-22', slug: 'image-augmentation', order: 22, originalSessionNumber: 22, title: 'Session 22 — Image Preprocessing & Augmentation', shortTitle: 'Image Augmentation', portalStatus: 'pending', topics: ['Rescaling 1./255', 'ImageDataGenerator / rotation / flip / zoom'], snippet: { title: 'Keras Augmentation Block', language: 'python', description: 'Augment training images only—never validation or test sets.', code: `from tensorflow.keras import layers, Sequential\naug = Sequential([\n    layers.RandomFlip("horizontal"),\n    layers.RandomRotation(0.1),\n    layers.RandomZoom(0.1),\n])` }, interviewTip: 'Be careful with flips/rotations that change label meaning (e.g., digits `6` vs `9`).' },
      { id: 'dl-23', slug: 'transfer-learning-cnns', order: 23, originalSessionNumber: 23, title: 'Session 23 — Transfer Learning & Pretrained CNNs', shortTitle: 'Transfer Learning', portalStatus: 'pending', topics: ['VGG16, ResNet50, Inception', 'Feature extraction vs selective fine-tuning'], snippet: { title: 'Freeze Pretrained Base', language: 'python', description: 'Train custom head first before unfreezing top blocks with low LR.', code: `from tensorflow.keras.applications import ResNet50\nbase = ResNet50(weights="imagenet", include_top=False, input_shape=(224, 224, 3))\nbase.trainable = False` }, interviewTip: 'When unfreezing pretrained layers, drop the learning rate 10×–100× to preserve learned weights.' },
      { id: 'dl-24', slug: 'intro-rnns', order: 24, originalSessionNumber: 24, title: 'Session 24 — Intro to RNNs', shortTitle: 'Intro to RNNs', portalStatus: 'pending', topics: ['Sequential hidden states', 'BPTT & vanishing gradient problem'], snippet: { title: 'Sequence Tensor Shape', language: 'python', description: 'Recurrent layers expect `(batch, timesteps, features)`.', code: `batch, timesteps, features = 16, 30, 5\nprint((batch, timesteps, features))` }, interviewTip: 'Vanilla RNNs forget long-range dependencies due to vanishing gradients during BPTT.' },
      { id: 'dl-25', slug: 'lstm-part-1', order: 25, originalSessionNumber: 25, title: 'Session 25 — LSTM', shortTitle: 'LSTM Pt 1', portalStatus: 'pending', topics: ['Cell state conveyor belt', 'Forget, input, and output gates'], snippet: { title: 'Stacked LSTM Layer', language: 'python', description: 'Set `return_sequences=True` on all except the last recurrent layer.', code: `from tensorflow.keras import layers\nlstm = layers.LSTM(64, return_sequences=True)` }, interviewTip: 'Additive cell-state updates let LSTMs retain information over much longer spans than vanilla RNNs.' },
      { id: 'dl-26', slug: 'lstm-part-2', order: 26, originalSessionNumber: 26, title: 'Session 26 — LSTM (cont.)', shortTitle: 'LSTM Pt 2', portalStatus: 'pending', topics: ['Hands-on sequence forecasting / text modeling', 'Dropout & recurrent_dropout'], snippet: { title: 'Compile Sequence Model', language: 'python', description: 'Track MAE alongside MSE for interpretable forecast errors.', code: `# model.compile(optimizer="adam", loss="mse", metrics=["mae"])` }, interviewTip: 'Always scale sequential time-series inputs using stats computed on the training window only.' },
      { id: 'dl-27', slug: 'gru-part-1', order: 27, originalSessionNumber: 27, title: 'Session 27 — What is GRU?', shortTitle: 'GRU Pt 1', portalStatus: 'pending', topics: ['Update & reset gates', 'Simpler alternative to LSTM'], snippet: { title: 'GRU Layer Example', language: 'python', description: 'Fewer parameters often means faster training with comparable accuracy.', code: `from tensorflow.keras import layers\ngru = layers.GRU(64)` }, interviewTip: 'Try GRU when datasets are smaller or latency budgets are tight; LSTM when very long contexts dominate.' },
      { id: 'dl-28', slug: 'gru-part-2', order: 28, originalSessionNumber: 28, title: 'Session 28 — GRU (cont.)', shortTitle: 'GRU Pt 2', portalStatus: 'pending', topics: ['Comparative evaluation LSTM vs GRU', 'Bidirectional wrappers'], snippet: { title: 'Bidirectional GRU', language: 'python', description: 'Reads context both forward and backward for NLP tasks.', code: `from tensorflow.keras import layers\nbi_gru = layers.Bidirectional(layers.GRU(64))` }, interviewTip: 'Never use `Bidirectional` for causal real-time forecasting where future tokens do not exist yet.' },
      { id: 'dl-29', slug: 'fer-baseline-cnn', order: 29, originalSessionNumber: 29, title: 'Session 29 — Baseline CNN Model (FER)', shortTitle: 'FER Baseline CNN', portalStatus: 'pending', topics: ['Facial Emotion Recognition baseline training', 'Confusion matrix error audit'], snippet: { title: 'FER Emotion Labels', language: 'python', description: 'Canonical 7-class mapping for FER-2013.', code: `EMOTIONS = ["Angry", "Disgust", "Fear", "Happy", "Sad", "Surprise", "Neutral"]` }, interviewTip: 'Disgust is heavily underrepresented in FER-2013—monitor macro F1, not just raw accuracy.' },
      { id: 'dl-30', slug: 'fer-transfer-learning', order: 30, originalSessionNumber: 30, title: 'Session 30 — Improving Model + Transfer Learning (FER)', shortTitle: 'FER Transfer Learning', portalStatus: 'pending', topics: ['Class weights, augmentation, pretrained backbone', 'Comparing baseline vs tuned macro F1'], snippet: { title: 'Balanced Class Weights', language: 'python', description: 'Upweight rare classes during CNN loss calculation.', code: `from sklearn.utils.class_weight import compute_class_weight\nimport numpy as np\n# cw = compute_class_weight("balanced", classes=np.unique(y), y=y)` }, interviewTip: 'Document every ablation (aug, dropout, transfer learning) in a compact validation table.' },
      { id: 'dl-31', slug: 'fer-streamlit-deploy', order: 31, originalSessionNumber: 31, title: 'Session 31 — Deployment in Streamlit (FER App)', shortTitle: 'FER Streamlit App', portalStatus: 'pending', topics: ['Upload face image → preprocess → predict probabilities', 'Render top emotion + bar chart'], snippet: { title: 'Preprocess Image for FER', language: 'python', description: 'Resize and normalize uploaded pixels identically to training.', code: `import numpy as np\ndef prep_gray(img_48):\n    arr = np.asarray(img_48, dtype="float32") / 255.0\n    return arr.reshape(1, 48, 48, 1)` }, interviewTip: 'Verify channel order (RGB vs BGR vs Grayscale) matches the exact training loader.' },
      { id: 'dl-32', slug: 'fer-data-understanding', order: 32, originalSessionNumber: 32, title: 'Session 32 — Case Study Setup: FER Data Understanding', shortTitle: 'FER Data Setup', portalStatus: 'pending', anomalyNote: 'Appears AFTER S31 Deployment in portal (out of workflow order)', topics: ['Dataset layout, class imbalance audit, sample visualization'], snippet: { title: 'Inspect Class Counts', language: 'python', description: 'Spot minority classes before building the baseline CNN.', code: `from pathlib import Path\nroot = Path("fer2013/train")\n# counts = {p.name: len(list(p.glob("*.png"))) for p in root.iterdir() if p.is_dir()}` }, interviewTip: 'Logically study this session right before Session 29 (Baseline CNN Model) when working through the FER capstone.' },
    ],
  },
  {
    id: 'computer-vision',
    slug: 'computer-vision',
    programOrder: 10,
    name: 'COMPUTER VISION (CV) FUNDAMENTALS + PROJECTS',
    shortName: 'Computer Vision',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description: 'OpenCV fundamentals, image transforms, Gaussian/Canny filtering, Haar face detection, and webcam video frame pipelines.',
    portalCompletedCount: 0,
    portalTotalCount: 5,
    portalStatus: 'pending',
    anomalies: [],
    sessions: [
      { id: 'cv-01', slug: 'cv-intro-opencv', order: 1, originalSessionNumber: 1, title: 'Session 1 — Intro & OpenCV Setup', shortTitle: 'OpenCV Setup', portalStatus: 'pending', topics: ['Computer vision use cases', 'pip install opencv-python'], snippet: { title: 'Verify OpenCV', language: 'bash', description: 'Install headless or standard OpenCV package.', code: `pip install opencv-python` }, interviewTip: 'Use `opencv-python-headless` on Linux servers without display libraries.' },
      { id: 'cv-02', slug: 'image-processing-basics', order: 2, originalSessionNumber: 2, title: 'Session 2 — Image Processing Basics', shortTitle: 'RGB, Gray & Channels', portalStatus: 'pending', topics: ['Resize, RGB vs BGR vs grayscale', 'Inspecting height, width, channels'], snippet: { title: 'Convert BGR to RGB & Gray', language: 'python', description: 'OpenCV loads BGR by default—convert before plotting in Matplotlib.', code: `import cv2\nimg = cv2.imread("sample.jpg")\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\nrgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)` }, interviewTip: 'Forgetting BGR→RGB conversion is the #1 bug causing blue-tinted images in Matplotlib.' },
      { id: 'cv-03', slug: 'image-transformations', order: 3, originalSessionNumber: 3, title: 'Session 3 — Image Transformations', shortTitle: 'Resize, Rotate & Crop', portalStatus: 'pending', topics: ['Resize, rotate, crop (NumPy slicing), flip'], snippet: { title: 'Crop & Flip Frame', language: 'python', description: 'Images are simply NumPy arrays `[y1:y2, x1:x2]`.', code: `import cv2\n# resized = cv2.resize(img, (224, 224))\n# flipped = cv2.flip(img, 1)  # horizontal mirror` }, interviewTip: 'Remember NumPy indexes rows (`y`/height) before columns (`x`/width).' },
      { id: 'cv-04', slug: 'filters-edge-detection', order: 4, originalSessionNumber: 4, title: 'Session 4 — Filters & Edge Detection', shortTitle: 'Blur & Canny Edges', portalStatus: 'pending', topics: ['Blur, Gaussian smoothing, Canny edge detector'], snippet: { title: 'Gaussian + Canny Pipeline', language: 'python', description: 'Blur first to suppress false high-frequency noise edges.', code: `import cv2\n# blur = cv2.GaussianBlur(gray, (5, 5), 0)\n# edges = cv2.Canny(blur, 100, 200)` }, interviewTip: 'Always tune Canny hysteresis thresholds (`t1`, `t2`) after denoising.' },
      { id: 'cv-05', slug: 'face-detection-video', order: 5, originalSessionNumber: 5, title: 'Session 5 — Face Detection & Video Processing', shortTitle: 'Face & Video Loops', portalStatus: 'pending', topics: ['Webcam capture loop', 'Drawing bounding rectangles', 'Frame-by-frame processing'], snippet: { title: 'Webcam Loop Template', language: 'python', description: 'Release camera handles cleanly on exit.', code: `import cv2\n# cap = cv2.VideoCapture(0)\n# while cap.isOpened():\n#     ok, frame = cap.read()\n#     if not ok or cv2.waitKey(1) & 0xFF == ord("q"): break\n# cap.release(); cv2.destroyAllWindows()` }, interviewTip: 'Always call `cap.release()` inside a `try/finally` block so the webcam unlocks cleanly.' },
    ],
  },
  {
    id: 'nlp',
    slug: 'nlp',
    programOrder: 11,
    name: 'NATURAL LANGUAGE PROCESSING (NLP)',
    shortName: 'NLP',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description: 'Text preprocessing, BoW/TF-IDF features, spam & sentiment classifiers, and modern Transformers with Hugging Face pipelines.',
    portalCompletedCount: 0,
    portalTotalCount: 5,
    portalStatus: 'pending',
    anomalies: [],
    sessions: [
      { id: 'nlp-01', slug: 'nlp-intro', order: 1, originalSessionNumber: 1, title: 'Session 1 — Intro & Use Cases', shortTitle: 'NLP Intro', portalStatus: 'pending', topics: ['Sentiment, NER, translation, search, chatbots'], snippet: { title: 'Text Token Quick Check', language: 'python', description: 'Split raw prose into tokens cleanly.', code: `doc = "NLP turns unstructured text into features."\nprint(doc.lower().split())` }, interviewTip: 'Always benchmark a fast TF-IDF + Logistic Regression baseline before jumping to heavy LLMs.' },
      { id: 'nlp-02', slug: 'text-cleaning', order: 2, originalSessionNumber: 2, title: 'Session 2 — Text Cleaning & Preprocessing', shortTitle: 'Text Cleaning', portalStatus: 'pending', topics: ['Lowercase, punctuation, stopwords', 'Tokenization, stemming vs lemmatization'], snippet: { title: 'Clean Text Helper', language: 'python', description: 'Strip punctuation and collapse extra whitespace.', code: `import re\ndef clean(text: str) -> str:\n    return re.sub(r"[^a-z0-9\\s]", "", text.lower()).strip()\nprint(clean("Great Product!!! 10/10"))` }, interviewTip: 'Lemmatization yields real dictionary words; stemming chops suffixes faster but can produce non-words.' },
      { id: 'nlp-03', slug: 'bow-tfidf', order: 3, originalSessionNumber: 3, title: 'Session 3 — Feature Engineering (BoW, TF-IDF)', shortTitle: 'BoW & TF-IDF', portalStatus: 'pending', topics: ['Bag of Words counts', 'TF-IDF term weighting & n-grams'], snippet: { title: 'TF-IDF Vectorizer', language: 'python', description: 'Include bigrams to preserve phrases like "not good".', code: `from sklearn.feature_extraction.text import TfidfVectorizer\nvec = TfidfVectorizer(ngram_range=(1, 2), stop_words="english")\nX = vec.fit_transform(["good movie", "not good plot"])\nprint(X.shape)` }, interviewTip: 'Removing "not" in generic stopword lists can invert sentiment—audit stopwords carefully.' },
      { id: 'nlp-04', slug: 'text-classification', order: 4, originalSessionNumber: 4, title: 'Session 4 — Text Classification Models', shortTitle: 'Spam & Sentiment ML', portalStatus: 'pending', topics: ['Spam & sentiment pipelines', 'Naive Bayes & Logistic Regression'], snippet: { title: 'TF-IDF + Logistic Regression Pipeline', language: 'python', description: 'Bundle vectorization and classification to prevent leakage.', code: `from sklearn.pipeline import make_pipeline\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nclf = make_pipeline(TfidfVectorizer(), LogisticRegression())` }, interviewTip: 'Linear models excel on sparse high-dimensional TF-IDF text matrices.' },
      { id: 'nlp-05', slug: 'dl-for-nlp', order: 5, originalSessionNumber: 5, title: 'Session 5 — Deep Learning for NLP (Transformers & Hugging Face)', shortTitle: 'Transformers & HF', portalStatus: 'pending', topics: ['Self-attention intuition', 'Hugging Face pipelines'], snippet: { title: 'Hugging Face Sentiment Pipeline', language: 'python', description: 'Zero-setup inference with pretrained transformers.', code: `# pip install transformers torch\n# from transformers import pipeline\n# pipe = pipeline("sentiment-analysis")\n# print(pipe("This course roadmap is super clear!"))` }, interviewTip: 'Fine-tuned encoder models (DistilBERT/RoBERTa) offer fast, low-cost classification compared to prompting giant LLMs.' },
    ],
  },
  {
    id: 'reinforcement-learning',
    slug: 'reinforcement-learning',
    programOrder: 12,
    name: 'REINFORCEMENT LEARNING',
    shortName: 'Reinforcement Learning',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description: 'RL fundamentals distinguishing agent-environment reward loops from supervised and unsupervised learning across real-world robotics and games.',
    portalCompletedCount: 0,
    portalTotalCount: 1,
    portalStatus: 'pending',
    anomalies: [],
    sessions: [
      { id: 'rl-01', slug: 'what-is-rl', order: 1, originalSessionNumber: 1, title: 'Session 1 — What is Reinforcement Learning? (Fundamentals Pt 1)', shortTitle: 'RL Fundamentals', portalStatus: 'pending', topics: ['RL definition & Agent-Environment-Reward loop', 'Diff from Supervised & Unsupervised ML', 'Applications: Game AI, Self-driving cars, Robotics, Recommendation systems'], snippet: { title: 'Epsilon-Greedy Action Choice', language: 'python', description: 'Balance exploration vs exploitation simply.', code: `import random\ndef choose_action(q_values, eps=0.1):\n    if random.random() < eps:\n        return random.randrange(len(q_values))\n    return max(range(len(q_values)), key=lambda i: q_values[i])` }, interviewTip: 'Know the core trade-off: exploration (try new actions) vs exploitation (pick the best known action).' },
    ],
  },
  {
    id: 'ml-deployment-lifecycle',
    slug: 'ml-deployment-lifecycle',
    programOrder: 13,
    name: 'ML DEPLOYMENT & LIFECYCLE MANAGEMENT',
    shortName: 'ML Deployment',
    group: 'core-ml',
    groupLabel: 'Machine Learning, Deep Learning & Apps',
    description: 'Batch vs real-time serving, model serialization, Flask & FastAPI endpoints, Postman testing, cloud deployment, and end-to-end capstone.',
    portalCompletedCount: 0,
    portalTotalCount: 6,
    portalStatus: 'pending',
    anomalies: [],
    sessions: [
      { id: 'dep-01', slug: 'intro-ml-deployment', order: 1, originalSessionNumber: 1, title: 'Session 1 — Intro to ML Deployment', shortTitle: 'Online vs Batch', portalStatus: 'pending', topics: ['Online/real-time vs offline/batch prediction', 'Monitoring latency & drift'], snippet: { title: 'Architecture Choice Notes', language: 'text', description: 'Pick the simplest serving mode matching product SLA.', code: `Batch: nightly scoring table (churn lists, email campaigns)\nOnline: <200ms REST API (fraud check, search ranking)` }, interviewTip: 'Default to batch scoring unless the user genuinely needs a live response inside a request.' },
      { id: 'dep-02', slug: 'saving-models', order: 2, originalSessionNumber: 2, title: 'Session 2 — Saving & Loading Models', shortTitle: 'Pickle & Joblib', portalStatus: 'pending', topics: ['Pickle, Joblib, versioning metadata'], snippet: { title: 'Joblib Artifact Save', language: 'python', description: 'Joblib compresses large NumPy arrays faster than raw pickle.', code: `import joblib\n# joblib.dump({"model": pipe, "version": "1.0.0"}, "model_v1.joblib")` }, interviewTip: 'Never load untrusted `.pkl` files—pickle can execute arbitrary code on deserialization.' },
      { id: 'dep-03', slug: 'flask-prediction-api', order: 3, originalSessionNumber: 3, title: 'Session 3 — Flask Prediction API', shortTitle: 'Flask REST API', portalStatus: 'pending', topics: ['REST endpoint, JSON request/response', 'Health check route'], snippet: { title: 'Minimal Flask Route', language: 'python', description: 'Return structured JSON predictions and proper HTTP codes.', code: `from flask import Flask, request, jsonify\napp = Flask(__name__)\n\n@app.post("/predict")\ndef predict():\n    data = request.get_json(force=True)\n    return jsonify({"received": data, "prediction": 1})` }, interviewTip: 'Always expose a lightweight `/health` route for container orchestrators and uptime monitors.' },
      { id: 'dep-04', slug: 'fastapi-postman', order: 4, originalSessionNumber: 4, title: 'Session 4 — FastAPI + Postman Testing', shortTitle: 'FastAPI & Postman', portalStatus: 'pending', topics: ['Pydantic schema validation', 'Swagger `/docs` & Postman testing'], snippet: { title: 'FastAPI Typed Endpoint', language: 'python', description: 'Automatic validation and OpenAPI docs out of the box.', code: `from fastapi import FastAPI\nfrom pydantic import BaseModel\n\nclass Payload(BaseModel):\n    tenure: int\n    monthly_charges: float\n\napp = FastAPI()\n@app.post("/predict")\ndef predict(item: Payload):\n    return {"churn_risk": 0.42}` }, interviewTip: 'FastAPI enforces input types automatically via Pydantic, catching malformed client requests with 422 errors.' },
      { id: 'dep-05', slug: 'cloud-deployment', order: 5, originalSessionNumber: 5, title: 'Session 5 — Cloud Deployment', shortTitle: 'Cloud Deploy', portalStatus: 'pending', topics: ['Streamlit Cloud, Hugging Face Spaces', 'requirements.txt & env secrets'], snippet: { title: 'Start Command Check', language: 'bash', description: 'Bind server to `0.0.0.0` and platform `$PORT`.', code: `uvicorn main:app --host 0.0.0.0 --port 8000` }, interviewTip: 'Pin exact library versions (`scikit-learn==...`) so cloud deserialization matches training.' },
      { id: 'dep-06', slug: 'deployment-capstone', order: 6, originalSessionNumber: 6, title: 'Session 6 — Final End-to-End Project', shortTitle: 'End-to-End Capstone', portalStatus: 'pending', topics: ['Train → serialize → FastAPI/Streamlit → cloud deploy'], snippet: { title: 'Endpoint Smoke Test', language: 'bash', description: 'Verify live JSON response with curl.', code: `curl -X POST http://localhost:8000/predict \\\n  -H "Content-Type: application/json" \\\n  -d '{"tenure": 12, "monthly_charges": 79.5}'` }, interviewTip: 'Show an end-to-end live demo URL + architecture diagram in your portfolio README.' },
    ],
  },
];
