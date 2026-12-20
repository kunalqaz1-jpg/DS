import { SessionNote } from './types';

export const SESSIONS_PART_2: SessionNote[] = [
  {
    number: 8,
    id: 'session-8',
    title: 'Session 8 – Regression Algorithms (Part 3: Polynomial Regression)',
    shortTitle: 'Regression Pt. 3: Polynomial',
    module: 'regression',
    moduleLabel: 'Regression & Regularization',
    batch: 'part2',
    readMinutes: 10,
    topicsCovered: [
      'Why linear models fail on curved patterns',
      'Adding polynomial features (quadratic, cubic)',
      'Underfitting vs. overfitting at higher degrees',
      'Need for regularization',
      'Hands-on: PolynomialFeatures comparison',
    ],
    coreConcepts: [
      {
        heading: 'Why Straight-Line Models Fail',
        bullets: [
          'Real-world relationships often curve: diminishing returns on ad spend, braking distance vs. speed (quadratic), enzyme reaction curves, or housing age vs. value.',
          'Polynomial Regression still uses Linear Regression under the hood! It is "linear in the parameters (weights)" even though the plotted curve is non-linear in x.',
        ],
      },
      {
        heading: 'Polynomial Feature Expansion (Quadratic, Cubic & Interactions)',
        bullets: [
          'For degree = 2 on one feature x: adds x² so the line bends into a parabola (y = b0 + b1*x + b2*x²).',
          'For degree = 3: adds x³ (S-curves with an inflection point).',
          'With multiple features (x1, x2), PolynomialFeatures(degree=2) also creates interaction terms like x1*x2, allowing one feature’s effect to depend on another.',
          'Explosion Risk: Number of generated features grows combinatorially as degree increases — creating severe multicollinearity and huge variance.',
        ],
      },
      {
        heading: 'Degree Selection & Why Regularization Is Needed',
        bullets: [
          'Degree 1 (too low): Underfits a curved dataset (high bias).',
          'Degree 2–3 (balanced): Smoothly matches the underlying curve with low train and test error.',
          'Degree 10–15 (too high): Wiggles wildly to hit every single noisy training dot (severe overfitting). Coefficients can blow up to ±1,000,000 — which motivates L1/L2 Regularization (Session 9)!',
        ],
      },
    ],
    formulas: [
      {
        label: 'Quadratic Polynomial (Degree 2)',
        expression: 'y_hat = b0 + b1*x + b2*x²',
        meaning: 'Fits a single bend / U-shaped curve.',
      },
      {
        label: 'Cubic Polynomial (Degree 3)',
        expression: 'y_hat = b0 + b1*x + b2*x² + b3*x³',
        meaning: 'Captures S-shaped curves with two bends.',
      },
    ],
    comparisonTable: {
      title: 'Effect of Polynomial Degree on Fit & Error',
      headers: ['Degree', 'Model Behavior', 'Train Error', 'Test Error', 'Recommendation'],
      rows: [
        ['Degree 1', 'Straight line (underfits curves)', 'High', 'High', 'Use only if residual plot shows no curve'],
        ['Degree 2–3', 'Smooth parabola / cubic', 'Low', 'Lowest (optimal)', 'Ideal starting point for curved data'],
        ['Degree 8+', 'Oscillates wildly (Runge phenomenon)', 'Near zero', 'Very high (explodes at edges)', 'Avoid or pair strictly with Ridge/Lasso + CV'],
      ],
    },
    codeExample: {
      title: 'Comparing Linear vs. Quadratic vs. Overfit Polynomial Regression',
      description: 'Uses PolynomialFeatures inside a Pipeline with StandardScaler to compare degree 1, 2, 3, and 12 curves.',
      libraries: ['numpy', 'scikit-learn'],
      code: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_squared_error, r2_score

# True relationship is quadratic: y = 0.8*x² - 2*x + 5 + noise
rng = np.random.default_rng(42)
X = np.linspace(-4, 4, 80).reshape(-1, 1)
y = 0.8 * X.ravel()**2 - 2.0 * X.ravel() + 5 + rng.normal(0, 1.8, size=80)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

print(f"{'Degree':<8} | {'Train RMSE':>10} | {'Test RMSE':>10} | {'Test R²':>8} | {'Max |Coef|':>12}")
print("-" * 60)
for deg in [1, 2, 3, 12]:
    pipe = Pipeline([
        ("poly", PolynomialFeatures(degree=deg, include_bias=False)),
        ("scaler", StandardScaler()),       # Prevents numeric overflow on x^12
        ("reg", LinearRegression()),
    ])
    pipe.fit(X_train, y_train)
    tr_rmse = np.sqrt(mean_squared_error(y_train, pipe.predict(X_train)))
    te_rmse = np.sqrt(mean_squared_error(y_test, pipe.predict(X_test)))
    te_r2 = r2_score(y_test, pipe.predict(X_test))
    max_coef = np.max(np.abs(pipe.named_steps["reg"].coef_))
    print(f"{deg:<8} | {tr_rmse:>10.2f} | {te_rmse:>10.2f} | {te_r2:>8.3f} | {max_coef:>12.1f}")`,
    },
    interviewTip: {
      tipTitle: 'Is Polynomial Regression a linear or non-linear model?',
      tipBody:
        'It is a LINEAR model with respect to its learned coefficients (weights β), even though its curve is non-linear with respect to input x. That is why OLS and Ridge/Lasso solve it directly.',
      commonMistake:
        'Extrapolating high-degree polynomial predictions outside the training x-range. Degree-5+ tails shoot steeply toward ±infinity just past the last training point.',
    },
  },
  {
    number: 9,
    id: 'session-9',
    title: 'Session 9 – Regularization Techniques (L1 & L2)',
    shortTitle: 'Regularization (L1, L2, ElasticNet)',
    module: 'regression',
    moduleLabel: 'Regression & Regularization',
    batch: 'part2',
    readMinutes: 12,
    topicsCovered: [
      'Why regularization is needed & overfitting prevention',
      'L1 (Lasso): shrinking coefficients to zero & feature selection',
      'L2 (Ridge): penalizing large weights smoothly',
      'ElasticNet combining L1 & L2',
      'Hands-on: Compare coefficient shrinkage across Lasso, Ridge, ElasticNet',
    ],
    coreConcepts: [
      {
        heading: 'Why Regularization Works',
        bullets: [
          'Regularization adds a penalty term directly to the cost function that discourages overly large weights.',
          'Large weights make predictions twitch violently when test features shift slightly. Shrinking weights adds a tiny amount of bias while dramatically reducing variance — lowering overall test error.',
          'Critical Prerequisite: ALWAYS scale features with StandardScaler before applying Ridge, Lasso, or ElasticNet so the penalty treats all features fairly regardless of units.',
        ],
      },
      {
        heading: 'L1 (Lasso), L2 (Ridge), and ElasticNet',
        bullets: [
          'Ridge (L2 Regularization): Adds alpha * sum(w_j²). Smoothly shrinks weights toward zero (especially sharing weight evenly across correlated predictors), but almost never hits exact zero.',
          'Lasso (L1 Regularization): Adds alpha * sum(|w_j|). Because the absolute value penalty has sharp diamond corners along the axes, it drives weak feature weights to EXACT zero — performing automatic embedded feature selection.',
          'ElasticNet (L1 + L2): Blends both penalties using l1_ratio (0 = pure Ridge, 1 = pure Lasso). Ideal when you have many correlated features AND want sparse feature selection (Lasso alone arbitrarily picks only one feature from a correlated pair).',
        ],
      },
    ],
    formulas: [
      {
        label: 'Ridge Cost Function (L2)',
        expression: 'Loss = MSE + alpha * sum(w_j²)',
        meaning: 'Penalizes squared weight magnitude; handles multicollinearity stably.',
      },
      {
        label: 'Lasso Cost Function (L1)',
        expression: 'Loss = MSE + alpha * sum(|w_j|)',
        meaning: 'Produces sparse models by setting unimportant weights exactly to 0.',
      },
      {
        label: 'ElasticNet Cost Function (L1 + L2)',
        expression: 'Loss = MSE + alpha * [ r * sum(|w_j|) + 0.5 * (1 - r) * sum(w_j²) ]',
        meaning: 'r is l1_ratio between 0 (Ridge) and 1 (Lasso). Note: intercept b0 is NOT penalized.',
      },
    ],
    comparisonTable: {
      title: 'Ridge (L2) vs. Lasso (L1) vs. ElasticNet',
      headers: ['Feature', 'Ridge (L2)', 'Lasso (L1)', 'ElasticNet (L1 + L2)'],
      rows: [
        ['Penalty Term', 'Sum of squared weights', 'Sum of absolute weights', 'Weighted blend of both'],
        ['Zeroes Out Weights?', 'No (shrinks close to 0)', 'Yes (exact 0s)', 'Yes (grouped sparsity)'],
        ['Feature Selection', 'No', 'Yes (automatic)', 'Yes'],
        ['Correlated Features', 'Shares weight evenly (stable)', 'Keeps one arbitrarily, drops rest', 'Keeps or drops correlated group together'],
        ['Key Hyperparameter', 'alpha', 'alpha', 'alpha, l1_ratio'],
      ],
    },
    codeExample: {
      title: 'Comparing Coefficient Shrinkage: OLS vs. Ridge vs. Lasso vs. ElasticNet',
      description: 'Trains all four models on a noisy dataset with 4 true features and 6 pure noise features to show exact sparsity.',
      libraries: ['numpy', 'pandas', 'scikit-learn'],
      code: `import numpy as np
import pandas as pd
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression, Ridge, Lasso, ElasticNet
from sklearn.metrics import mean_squared_error

# 10 features total, only 4 carry true signal (6 are noise)
X, y = make_regression(
    n_samples=200, n_features=10, n_informative=4, noise=18.0, random_state=42
)
cols = [f"f{i}" for i in range(1, 11)]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

# Scaling is MANDATORY for fair regularization penalties
scaler = StandardScaler()
X_tr = scaler.fit_transform(X_train)
X_te = scaler.transform(X_test)

models = {
    "OLS": LinearRegression(),
    "Ridge(a=10)": Ridge(alpha=10.0),
    "Lasso(a=3)": Lasso(alpha=3.0, max_iter=5000),
    "ElasticNet": ElasticNet(alpha=2.0, l1_ratio=0.5, max_iter=5000),
}

coef_table = {}
for name, model in models.items():
    model.fit(X_tr, y_train)
    rmse = np.sqrt(mean_squared_error(y_test, model.predict(X_te)))
    n_zero = np.sum(model.coef_ == 0)
    print(f"{name:<13} | Test RMSE: {rmse:6.2f} | Zeroed features: {n_zero}/10")
    coef_table[name] = np.round(model.coef_, 2)

print("\\nCoefficient Comparison Table:")
print(pd.DataFrame(coef_table, index=cols))`,
    },
    interviewTip: {
      tipTitle: 'Why does Lasso produce exact zeros while Ridge does not?',
      tipBody:
        'Geometrically, the L1 constraint region is a diamond with sharp corners sitting directly on the coordinate axes, so expanding loss ellipses hit an axis (where a weight equals zero) first. The L2 constraint is a smooth circle whose tangent point almost always keeps all weights nonzero.',
      commonMistake:
        'Applying Lasso or Ridge without StandardScaler first, causing features with larger units (like salary) to receive artificially tiny penalties compared to small-unit features (like years of experience).',
    },
  },
  {
    number: 10,
    id: 'session-10',
    title: 'Session 10 – Classification Algorithms (Part 1: Logistic Regression)',
    shortTitle: 'Classification Pt. 1: Logistic Reg',
    module: 'classification',
    moduleLabel: 'Classification Algorithms',
    batch: 'part2',
    readMinutes: 12,
    topicsCovered: [
      'What is classification (binary vs. multi-class)',
      'Logistic Regression & sigmoid function',
      'Log-odds interpretation',
      'Decision boundary & threshold-based predictions',
      'Hands-on: Logistic Regression + plotting sigmoid',
    ],
    interactiveWidget: 'sigmoid',
    coreConcepts: [
      {
        heading: 'Classification: Binary vs. Multi-Class',
        bullets: [
          'Binary Classification: Two mutually exclusive outcomes (0 or 1): Spam vs. Ham, Churn vs. Stay, Default vs. Repay.',
          'Multi-Class Classification: Three or more mutually exclusive outcomes: Sentiment (Positive/Neutral/Negative), Iris species (0/1/2). Handled via One-vs-Rest (OvR) or Multinomial (Softmax) Logistic Regression.',
          'Why Linear Regression Fails for Classification: Straight lines can output impossible probabilities like -0.4 or +1.7 and shift drastically when extreme outliers appear.',
        ],
      },
      {
        heading: 'Sigmoid Function, Log-Odds & Decision Boundary',
        bullets: [
          'Sigmoid (Logistic) Function: Squashes any real linear score z = b0 + b1*x1 + ... into a smooth S-curve bounded strictly between 0 and 1, interpretable as P(y = 1 | X).',
          'Log-Odds (Logit): Logistic Regression actually fits a linear line to the natural log of the odds: ln(p / (1 - p)) = b0 + b1*x1. Exponentiating a weight (e^b_j) gives the Odds Ratio — the multiplicative change in odds per +1 unit of x_j.',
          'Decision Boundary & Threshold: Default threshold is 0.50 (p >= 0.5 predicts class 1, corresponding to z = 0). In high-cost domains (cancer screening, fraud), LOWER the threshold (e.g., 0.25) to catch more positives (higher Recall).',
        ],
      },
    ],
    formulas: [
      {
        label: 'Sigmoid Function',
        expression: 'p = sigmoid(z) = 1 / (1 + e^(-z))   where z = b0 + b1*x1 + ... + bp*xp',
        meaning: 'z = 0 -> p = 0.5 | large positive z -> p ≈ 1 | large negative z -> p ≈ 0.',
      },
      {
        label: 'Odds & Log-Odds (Logit)',
        expression: 'Odds = p / (1 - p)   |   ln( p / (1 - p) ) = b0 + b1*x1 + ... + bp*xp',
        meaning: 'A 1-unit increase in x_j multiplies the odds by e^(b_j).',
      },
      {
        label: 'Binary Cross-Entropy (Log Loss)',
        expression: 'Loss = -(1/n) * sum( y_i * ln(p_i) + (1 - y_i) * ln(1 - p_i) )',
        meaning: 'Convex loss minimized by Logistic Regression (severely punishes confident wrong predictions).',
      },
    ],
    comparisonTable: {
      title: 'Linear Regression vs. Logistic Regression',
      headers: ['Dimension', 'Linear Regression', 'Logistic Regression'],
      rows: [
        ['Task', 'Regression (continuous y)', 'Classification (categorical y)'],
        ['Output Range', '-∞ to +∞', 'Probability strictly in (0, 1)'],
        ['Link Function', 'Identity (y = z)', 'Sigmoid / Logit (p = 1 / (1 + e^-z))'],
        ['Loss Function', 'Mean Squared Error (MSE)', 'Binary Cross-Entropy (Log Loss)'],
        ['Boundary Shape', 'N/A (predicts value)', 'Linear hyperplane at threshold t'],
      ],
    },
    codeExample: {
      title: 'Logistic Regression Binary Classifier + Sigmoid Curve Plot',
      description: 'Trains Logistic Regression, extracts probabilities and odds ratios, tests a custom threshold, and plots the S-curve.',
      libraries: ['numpy', 'matplotlib', 'scikit-learn'],
      code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, recall_score

# Example: Study hours -> Pass (1) or Fail (0)
rng = np.random.default_rng(7)
hours = np.linspace(0.5, 9.5, 100)
prob_true = 1 / (1 + np.exp(-(1.2 * hours - 5.5)))
passed = rng.binomial(1, prob_true)

X_train, X_test, y_train, y_test = train_test_split(
    hours.reshape(-1, 1), passed, test_size=0.25, random_state=42, stratify=passed
)

clf = LogisticRegression()
clf.fit(X_train, y_train)

# Interpret slope as Odds Ratio
beta1 = clf.coef_[0][0]
print(f"Slope (log-odds per hour): {beta1:.3f} | Odds Ratio e^beta1: {np.exp(beta1):.2f}x")

# Compare default threshold 0.50 vs. stricter recall-oriented threshold 0.35
probs = clf.predict_proba(X_test)[:, 1]
for thr in [0.50, 0.35]:
    preds = (probs >= thr).astype(int)
    print(f"Threshold={thr:.2f} -> Accuracy: {accuracy_score(y_test, preds):.3f} | Recall: {recall_score(y_test, preds):.3f}")

# Plot the learned sigmoid probability curve
x_grid = np.linspace(0, 10, 200).reshape(-1, 1)
p_grid = clf.predict_proba(x_grid)[:, 1]

plt.figure(figsize=(8, 4.5))
plt.scatter(X_train, y_train, alpha=0.55, color="#475569", label="Observed (0/1)")
plt.plot(x_grid, p_grid, color="#0B57D0", linewidth=2.4, label="Learned Sigmoid P(Pass)")
plt.axhline(0.5, color="#DC2626", linestyle="--", linewidth=1.2, label="Threshold = 0.50")
plt.title("Logistic Regression: Sigmoid Probability Curve")
plt.xlabel("Hours Studied")
plt.ylabel("Predicted Probability of Passing")
plt.legend()
plt.grid(alpha=0.25)
plt.tight_layout()
plt.show()`,
    },
    interviewTip: {
      tipTitle: 'Why is Logistic Regression named "regression" if it solves classification?',
      tipBody:
        'Because internally it fits a linear regression equation to predict continuous log-odds (ln(p / (1 - p))), then passes that continuous score through a sigmoid function to produce class probabilities.',
      commonMistake:
        'Using .predict() blindly with the default 0.50 cutoff on imbalanced datasets. Always inspect .predict_proba() and tune the classification threshold based on precision/recall business costs.',
    },
  },
  {
    number: 11,
    id: 'session-11',
    title: 'Session 11 – Classification Algorithms (Part 2: KNN + Naive Bayes)',
    shortTitle: 'Classification Pt. 2: KNN & Naive Bayes',
    module: 'classification',
    moduleLabel: 'Classification Algorithms',
    batch: 'part2',
    readMinutes: 13,
    topicsCovered: [
      'KNN, distance metrics (Euclidean, Manhattan), choosing k, pros & cons',
      'Naive Bayes & Bayes’ theorem',
      'Gaussian NB & Multinomial NB',
      'Text classification & basic image classification examples',
    ],
    coreConcepts: [
      {
        heading: 'K-Nearest Neighbors (KNN)',
        bullets: [
          'Core Idea: A lazy, instance-based learner — stores the training set instead of fitting parameters. To classify a new point, compute its distance to every training point, grab the k closest neighbors, and take a majority vote.',
          'Euclidean Distance (L2): Straight-line distance. Best for smooth continuous numeric spaces.',
          'Manhattan Distance (L1): Grid / city-block distance. Preferred in higher dimensions or with axis-aligned/sparse features.',
          'Choosing k: Small k (e.g., k=1) overfits noise (high variance). Very large k oversmooths boundaries (high bias). Pick an odd k for binary classes to prevent ties, and tune k with Cross-Validation.',
          'Pros: Zero training cost, handles arbitrary non-linear boundaries naturally. Cons: Slow prediction on large datasets, suffers badly from the Curse of Dimensionality, requires feature scaling.',
        ],
      },
      {
        heading: 'Naive Bayes & Variants',
        bullets: [
          'Core Idea: Applies Bayes’ theorem with the "naive" assumption that all features are conditionally independent given the class label. Despite this simplification, it performs surprisingly well and trains in milliseconds!',
          'Gaussian NB: Assumes continuous features follow a normal (Gaussian) distribution within each class. Good for quick continuous tabular baselines and simple pixel-intensity image classification (like sklearn digits).',
          'Multinomial NB: Built for discrete frequency/count features such as word counts or TF-IDF scores. The classic champion baseline for email spam filtering, sentiment analysis, and news categorization.',
          'Laplace Smoothing (alpha=1): Prevents multiplying by zero when a word seen in test data never appeared in a given training class.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Euclidean Distance (L2)',
        expression: 'd(p, q) = sqrt( sum( (p_i - q_i)² ) )',
        meaning: 'Straight-line distance; requires StandardScaler/MinMaxScaler.',
      },
      {
        label: 'Manhattan Distance (L1)',
        expression: 'd(p, q) = sum( |p_i - q_i| )',
        meaning: 'City-block distance; less sensitive to single-axis spikes.',
      },
      {
        label: 'Bayes’ Theorem',
        expression: 'P(Class | X) = ( P(X | Class) * P(Class) ) / P(X)',
        meaning: 'Posterior = (Likelihood * Prior) / Evidence.',
      },
    ],
    comparisonTable: {
      title: 'KNN vs. Gaussian NB vs. Multinomial NB',
      headers: ['Aspect', 'KNN', 'Gaussian Naive Bayes', 'Multinomial Naive Bayes'],
      rows: [
        ['Feature Scaling?', 'Mandatory', 'Not required', 'Not required (non-negative counts)'],
        ['Training Speed', 'Instant (memorizes data)', 'Very fast', 'Ultra fast'],
        ['Prediction Speed', 'Slow on large N', 'Instant', 'Instant'],
        ['Ideal Data Type', 'Small/medium dense numeric', 'Continuous bell-shaped features', 'Word counts / TF-IDF text vectors'],
        ['Handles High Dim?', 'Poor (curse of dimensionality)', 'Good', 'Excellent (10,000+ vocab terms)'],
      ],
    },
    codeExample: {
      title: 'KNN Tuning, Multinomial NB (Text) & Gaussian NB (Digits Image)',
      description: 'Runs all three labs cleanly in one copy-pasteable script using built-in sklearn datasets.',
      libraries: ['scikit-learn'],
      code: `from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB, MultinomialNB
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics import accuracy_score

# --- PART A: Basic Image Classification (8x8 handwritten digits) ---
digits = load_digits()
X_tr, X_te, y_tr, y_te = train_test_split(
    digits.data, digits.target, test_size=0.25, random_state=42, stratify=digits.target
)

print("KNN Digit Accuracy by k (Euclidean vs. Manhattan):")
for k in [1, 3, 5, 9]:
    pipe = Pipeline([
        ("scaler", StandardScaler()),
        ("knn", KNeighborsClassifier(n_neighbors=k, metric="euclidean")),
    ])
    pipe.fit(X_tr, y_tr)
    print(f"  k={k} -> {accuracy_score(y_te, pipe.predict(X_te)):.3f}")

gnb = GaussianNB().fit(X_tr, y_tr)
print(f"GaussianNB Digit Accuracy: {accuracy_score(y_te, gnb.predict(X_te)):.3f}")

# --- PART B: Text Spam Classification with Multinomial Naive Bayes ---
texts = [
    "Win free cash prize claim now",
    "Meeting rescheduled to 3pm tomorrow",
    "Urgent offer buy cheap pills free",
    "Please review attached quarterly report",
    "Congratulations you won a free gift card",
    "Can we catch up for lunch on Friday",
]
labels = [1, 0, 1, 0, 1, 0]  # 1 = Spam, 0 = Ham

text_pipe = Pipeline([
    ("vec", CountVectorizer()),
    ("nb", MultinomialNB(alpha=1.0)),  # Laplace smoothing prevents zero probabilities
])
text_pipe.fit(texts, labels)
samples = ["Claim your free cash offer", "Send project slides before meeting"]
print("\\nSpam predictions:", dict(zip(samples, text_pipe.predict(samples))))`,
    },
    interviewTip: {
      tipTitle: 'What happens to Naive Bayes if a test word never appeared in training?',
      tipBody:
        'Without smoothing, its likelihood is 0, wiping out the entire product of probabilities! Laplace smoothing (alpha=1) adds 1 pseudo-count to every word so unseen words get a small non-zero probability.',
      commonMistake:
        'Using KNN on high-dimensional unscaled datasets (50+ features). In high dimensions, distances between all pairs of points start looking nearly identical, collapsing KNN accuracy.',
    },
  },
  {
    number: 12,
    id: 'session-12',
    title: 'Session 12 – Classification Algorithms (Part 3: Decision Trees)',
    shortTitle: 'Classification Pt. 3: Decision Trees',
    module: 'classification',
    moduleLabel: 'Classification Algorithms',
    batch: 'part2',
    readMinutes: 12,
    topicsCovered: [
      'Tree structure (root, internal nodes, branches, leaves)',
      'Splitting criteria: Gini Impurity vs. Entropy / Information Gain',
      'Depth, leaf nodes, and pruning (pre- & post-pruning)',
      'Interpretability advantages',
      'Hands-on: Visualizing decision tree + feature importance',
    ],
    coreConcepts: [
      {
        heading: 'How a Decision Tree Learns Rules',
        bullets: [
          'Structure: Starts at the Root Node (entire dataset), asks yes/no threshold questions at Internal Nodes (e.g., Petal Length <= 2.45?), follows Branches, and makes predictions at Leaf Nodes.',
          'Greedy Top-Down Splitting: At every node, the tree searches every feature and threshold to pick the single split that creates the purest child nodes (most homogeneous classes).',
          'Interpretability Advantage: Produces transparent human-readable if/else rules — ideal for regulated fields like healthcare triage or loan approval explanations. Requires NO feature scaling.',
        ],
      },
      {
        heading: 'Gini Impurity vs. Entropy (Information Gain)',
        bullets: [
          'Gini Impurity (sklearn default): Measures probability of misclassifying a randomly chosen element. Ranges from 0 (pure node — all one class) to 0.5 (50/50 binary split). Slightly faster because it avoids logarithms.',
          'Entropy & Information Gain: Measures node disorder/uncertainty using log2. Ranges from 0 (pure) to 1.0 (50/50 binary split). Information Gain = Parent Entropy - Weighted Child Entropy. In practice, Gini and Entropy yield nearly identical trees!',
        ],
      },
      {
        heading: 'Controlling Overfitting via Pruning',
        bullets: [
          'An unconstrained tree keeps splitting until every leaf holds 1 pure training row — classic severe overfitting!',
          'Pre-Pruning (Early Stopping): Set max_depth, min_samples_split, min_samples_leaf, or max_leaf_nodes before training.',
          'Post-Pruning (Cost-Complexity Pruning): Grow the tree first, then prune back weak branches using ccp_alpha in sklearn.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Gini Impurity',
        expression: 'Gini = 1 - sum( p_i² )',
        meaning: 'p_i = proportion of class i in the node. Gini = 0 means completely pure.',
      },
      {
        label: 'Entropy',
        expression: 'Entropy = -sum( p_i * log2(p_i) )',
        meaning: 'Entropy = 0 means pure; 1.0 means maximum uncertainty for 2 equal classes.',
      },
      {
        label: 'Information Gain',
        expression: 'IG = Entropy(Parent) - sum( (n_child / n_parent) * Entropy(Child) )',
        meaning: 'Tree picks the split maximizing Information Gain (or minimizing weighted Gini).',
      },
    ],
    comparisonTable: {
      title: 'Gini Impurity vs. Entropy',
      headers: ['Criterion', 'Range (Binary)', 'Formula Uses Log?', 'Computation Speed', 'Tendency'],
      rows: [
        ['Gini Impurity', '0.0 (pure) to 0.5', 'No', 'Slightly faster', 'Often isolates the most frequent class'],
        ['Entropy', '0.0 (pure) to 1.0', 'Yes (log2)', 'Slightly slower', 'Produces slightly more balanced trees'],
      ],
    },
    codeExample: {
      title: 'Visualizing a Pruned Decision Tree & Feature Importance',
      description: 'Compares unpruned vs. pruned Decision Tree accuracy, plots the tree diagram, and ranks feature importances.',
      libraries: ['pandas', 'matplotlib', 'scikit-learn'],
      code: `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree

wine = load_wine(as_frame=True)
X_train, X_test, y_train, y_test = train_test_split(
    wine.data, wine.target, test_size=0.25, random_state=42, stratify=wine.target
)

# Compare unpruned vs. pre-pruned tree
full_tree = DecisionTreeClassifier(random_state=42).fit(X_train, y_train)
pruned_tree = DecisionTreeClassifier(
    criterion="gini", max_depth=3, min_samples_leaf=4, random_state=42
).fit(X_train, y_train)

print(f"Unpruned -> Train: {full_tree.score(X_train, y_train):.3f} | Test: {full_tree.score(X_test, y_test):.3f} | Depth: {full_tree.get_depth()}")
print(f"Pruned   -> Train: {pruned_tree.score(X_train, y_train):.3f} | Test: {pruned_tree.score(X_test, y_test):.3f} | Depth: {pruned_tree.get_depth()}")

# Feature Importance ranking
imp = pd.Series(pruned_tree.feature_importances_, index=wine.feature_names)
print("\\nTop 5 Most Important Features:")
print(imp[imp > 0].sort_values(ascending=False).head(5).round(3))

# Plot clean visual tree diagram
plt.figure(figsize=(13, 6))
plot_tree(
    pruned_tree,
    feature_names=wine.feature_names,
    class_names=wine.target_names,
    filled=True,
    rounded=True,
    fontsize=8,
)
plt.title("Pruned Decision Tree (max_depth=3, Gini Criterion)")
plt.tight_layout()
plt.show()`,
    },
    interviewTip: {
      tipTitle: 'What is the biggest weakness of a single Decision Tree?',
      tipBody:
        'High variance / instability! Changing just 2–3 training rows can pick a completely different root split and reorganize the entire tree below it. Random Forest (Session 13) solves this directly by averaging hundreds of decorrelated trees.',
      commonMistake:
        'Standardizing features before training a Decision Tree expecting better accuracy, or letting max_depth=None in production without cross-validating.',
    },
  },
  {
    number: 13,
    id: 'session-13',
    title: 'Session 13 – Classification Algorithms (Part 4: Random Forest)',
    shortTitle: 'Classification Pt. 4: Random Forest',
    module: 'classification',
    moduleLabel: 'Classification Algorithms',
    batch: 'part2',
    readMinutes: 11,
    topicsCovered: [
      'Bagging (Bootstrap Aggregating) concept',
      'Random feature selection (decorrelating trees)',
      'Ensemble benefits & avoiding overfitting',
      'Feature importance & OOB score',
      'Hands-on: Random Forest + tuning n_estimators & max_depth',
    ],
    coreConcepts: [
      {
        heading: 'Bagging + Random Feature Selection',
        bullets: [
          'Bagging (Bootstrap Aggregating): Draws multiple random subsets of training rows WITH replacement (bootstrap samples) and trains one independent deep Decision Tree on each subset. Final prediction = majority vote (classification) or average (regression).',
          'Random Feature Selection: At EVERY individual split inside each tree, Random Forest only inspects a random subset of features (commonly sqrt(p) for classification, p/3 for regression). This prevents one dominant feature from making every tree look identical — dramatically lowering ensemble variance.',
          'Out-of-Bag (OOB) Score: Each bootstrap sample leaves out ~37% of training rows. Testing each tree on its own unused rows gives a built-in validation estimate via oob_score=True!',
        ],
      },
      {
        heading: 'Why Random Forest Avoids Overfitting (Mostly)',
        bullets: [
          'Individual deep trees have low bias and high variance. Averaging many decorrelated trees slashes variance while keeping bias low.',
          'Adding more trees (n_estimators) does NOT cause overfitting — it only smooths variance further (with diminishing returns and slower runtime). Overfitting happens if individual trees are too complex for very noisy data -> tune max_depth and min_samples_leaf.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Default Feature Subset Size (Classification)',
        expression: 'max_features = sqrt(total_features)',
        meaning: 'Decorrelates individual trees so their errors cancel out when averaged.',
      },
      {
        label: 'Out-of-Bag Row Fraction',
        expression: 'P(row never sampled in n draws) = (1 - 1/n)^n  ≈  1/e  ≈  36.8%',
        meaning: 'Roughly 37% of rows act as free validation data per tree.',
      },
    ],
    comparisonTable: {
      title: 'Single Decision Tree vs. Random Forest',
      headers: ['Dimension', 'Single Decision Tree', 'Random Forest'],
      rows: [
        ['Variance / Stability', 'High (unstable on data shifts)', 'Low (robust ensemble average)'],
        ['Interpretability', 'Very High (printable rules)', 'Moderate (use feature importance / SHAP)'],
        ['Training Speed', 'Very fast', 'Moderate (parallelizes via n_jobs=-1)'],
        ['Outlier Tolerance', 'Good', 'Very Good'],
        ['Typical Accuracy', 'Moderate', 'Strong out-of-the-box baseline'],
      ],
    },
    codeExample: {
      title: 'Random Forest with OOB Score & Tuning n_estimators / max_depth',
      description: 'Compares a single tree to Random Forest across multiple n_estimators and max_depth combinations.',
      libraries: ['pandas', 'scikit-learn'],
      code: `import pandas as pd
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier

data = load_breast_cancer(as_frame=True)
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.2, random_state=42, stratify=data.target
)

# Baseline single tree for comparison
dt = DecisionTreeClassifier(random_state=42).fit(X_train, y_train)
print(f"Single Decision Tree Test Acc: {dt.score(X_test, y_test):.3f}\\n")

# Tune n_estimators and max_depth
results = []
for n_est in [50, 150, 300]:
    for depth in [4, 8, None]:
        rf = RandomForestClassifier(
            n_estimators=n_est,
            max_depth=depth,
            max_features="sqrt",
            oob_score=True,
            n_jobs=-1,            # Use all CPU cores for parallel tree training
            random_state=42,
        )
        rf.fit(X_train, y_train)
        results.append({
            "n_estimators": n_est,
            "max_depth": "None" if depth is None else depth,
            "OOB_Score": round(rf.oob_score_, 3),
            "Test_Acc": round(rf.score(X_test, y_test), 3),
        })

print(pd.DataFrame(results).to_string(index=False))`,
    },
    interviewTip: {
      tipTitle: 'Does increasing n_estimators in Random Forest cause overfitting?',
      tipBody:
        'Generally NO. Because bagging averages independent trees, adding more trees only reduces variance until accuracy plateaus. You mainly cap n_estimators for compute/memory budgets.',
      commonMistake:
        'Blindly trusting default impurity-based feature_importances_ when numeric columns have high cardinality or strong collinearity — they inflate importance for high-cardinality continuous features. Use permutation_importance to double-check!',
    },
  },
  {
    number: 14,
    id: 'session-14',
    title: 'Session 14 – Classification Algorithms (Part 5: Support Vector Machines)',
    shortTitle: 'Classification Pt. 5: SVM',
    module: 'classification',
    moduleLabel: 'Classification Algorithms',
    batch: 'part2',
    readMinutes: 12,
    topicsCovered: [
      'Hyperplane & maximum margin',
      'Support vectors & C parameter (soft margin)',
      'Linear vs. non-linear separability',
      'Kernel trick (Linear, RBF, Polynomial)',
      'Hands-on: SVM classification + kernel comparisons',
    ],
    coreConcepts: [
      {
        heading: 'Maximum Margin Hyperplane & Support Vectors',
        bullets: [
          'Hyperplane: A decision boundary separating classes (a line in 2D, a flat plane in 3D).',
          'Maximum Margin Principle: Among all lines that separate the classes, SVM chooses the unique hyperplane that maximizes the empty margin gap between the two closest opposing points.',
          'Support Vectors: Only the critical boundary points sitting on or inside the margin! Deleting distant points far from the boundary does NOT change the SVM hyperplane at all.',
          'Soft Margin Parameter (C): Small C = wider margin, tolerates some misclassified training points (smoother, reduces overfitting). Large C = narrower margin, strictly penalizes mistakes (risks overfitting noise).',
        ],
      },
      {
        heading: 'The Kernel Trick (Non-Linear Boundaries)',
        bullets: [
          'When classes form concentric circles or spirals that no straight line can split, the Kernel Trick implicitly projects data into a higher-dimensional space where a flat hyperplane cleanly separates them — without paying the cost of actually computing those high-dimensional coordinates.',
          'Linear Kernel: Best for high-dimensional sparse data (text TF-IDF) or linearly separable datasets.',
          'RBF (Radial Basis Function / Gaussian) Kernel: Most popular non-linear default! Controlled by gamma (small gamma = smooth wide influence; large gamma = tight bumpy islands around points, overfitting).',
          'Polynomial Kernel: Captures curved polynomial boundaries of specified degree.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Margin Width',
        expression: 'Margin = 2 / ||w||',
        meaning: 'Maximizing margin equals minimizing weight vector length ||w||.',
      },
      {
        label: 'RBF (Gaussian) Kernel',
        expression: 'K(x, x\') = exp( -gamma * ||x - x\'||² )',
        meaning: 'Measures similarity between points; high gamma narrows neighborhood radius.',
      },
    ],
    comparisonTable: {
      title: 'SVM Kernels Compared',
      headers: ['Kernel', 'Boundary Shape', 'Key Hyperparameters', 'Best Use Case'],
      rows: [
        ['Linear', 'Flat line / hyperplane', 'C', 'Text classification, very wide sparse datasets'],
        ['RBF (Gaussian)', 'Smooth flexible islands/curves', 'C, gamma', 'Default for small-to-medium non-linear numeric data'],
        ['Polynomial', 'Curved algebraic surfaces', 'C, degree, gamma', 'Image/interaction features with known polynomial degree'],
      ],
    },
    codeExample: {
      title: 'SVM Kernel Comparison (Linear vs. Polynomial vs. RBF)',
      description: 'Compares SVM kernels on non-linear concentric moons data inside StandardScaler pipelines.',
      libraries: ['scikit-learn'],
      code: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score

# Non-linear interleaving half-moons dataset
X, y = make_moons(n_samples=400, noise=0.22, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

configs = [
    ("Linear (C=1)", SVC(kernel="linear", C=1.0)),
    ("Poly (deg=3, C=1)", SVC(kernel="poly", degree=3, C=1.0)),
    ("RBF (C=1, gamma='scale')", SVC(kernel="rbf", C=1.0, gamma="scale")),
    ("RBF Overfit (C=100, gamma=20)", SVC(kernel="rbf", C=100.0, gamma=20.0)),
]

for name, svm in configs:
    # Feature scaling is MANDATORY for SVM margin calculations
    pipe = Pipeline([("scaler", StandardScaler()), ("svm", svm)])
    pipe.fit(X_train, y_train)
    tr_acc = accuracy_score(y_train, pipe.predict(X_train))
    te_acc = accuracy_score(y_test, pipe.predict(X_test))
    n_sv = pipe.named_steps["svm"].support_vectors_.shape[0]
    print(f"{name:<32} | Train: {tr_acc:.3f} | Test: {te_acc:.3f} | Support Vectors: {n_sv}")`,
    },
    interviewTip: {
      tipTitle: 'Why is feature scaling mandatory for SVM?',
      tipBody:
        'SVM maximizes geometric margin distance and computes Euclidean norms inside RBF kernels. An unscaled feature ranging 0–100,000 completely dwarfs one ranging 0–1, distorting the margin orientation.',
      commonMistake:
        'Using RBF SVM directly on huge datasets (100,000+ rows). Kernel SVM training scales roughly between O(n²) and O(n³) — switch to LinearSVC, SGDClassifier, or gradient boosted trees for very large N.',
    },
  },
];
