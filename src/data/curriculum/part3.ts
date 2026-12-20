import { SessionNote } from './types';

export const SESSIONS_PART_3: SessionNote[] = [
  {
    number: 15,
    id: 'session-15',
    title: 'Session 15 – Classification Algorithms (Part 6: Boosting)',
    shortTitle: 'Classification Pt. 6: Boosting',
    module: 'classification',
    moduleLabel: 'Classification Algorithms',
    batch: 'part3',
    readMinutes: 12,
    topicsCovered: [
      'Boosting concept: weak -> strong learners',
      'AdaBoost (re-weighting misclassified rows)',
      'Gradient Boosting (fitting residual errors)',
      'Real-world use cases & hands-on GradientBoostingClassifier',
    ],
    coreConcepts: [
      {
        heading: 'Bagging vs. Boosting Intuition',
        bullets: [
          'Weak Learner: A simple model barely better than random guessing (e.g., a depth-1 Decision Stump or depth-3 shallow tree).',
          'Sequential Correction: Unlike Bagging (which trains deep independent trees in parallel to reduce variance), Boosting trains shallow trees sequentially — each new model deliberately fixes the mistakes made by all previous models combined, driving down BIAS.',
        ],
      },
      {
        heading: 'AdaBoost vs. Gradient Boosting',
        bullets: [
          'AdaBoost (Adaptive Boosting): Starts with equal row weights. After each weak stump, increases the weight of misclassified rows so the next stump focuses heavily on the hard cases. Final vote weights each stump by its accuracy. Very sensitive to noisy/mislabeled outliers!',
          'Gradient Boosting (GBM / XGBoost / LightGBM): Fits each new shallow tree directly to the negative gradient of the loss function (for regression MSE, literally the residuals y - y_hat). Combines trees smoothly using a learning_rate (shrinkage factor like 0.05 or 0.1).',
          'Real-World Use Cases: Credit underwriting, fraud detection, click-through rate (CTR) prediction, insurance pricing, customer churn — boosting dominates structured tabular ML competitions and enterprise deployments.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Gradient Boosting Additive Update',
        expression: 'F_m(x) = F_(m-1)(x) + learning_rate * h_m(x)',
        meaning: 'Each new weak tree h_m corrects the residual error left by the previous ensemble F_(m-1).',
      },
      {
        label: 'Learning Rate vs. Estimators Tradeoff',
        expression: 'Smaller learning_rate  <-->  More n_estimators needed (better generalization)',
        meaning: 'Common starting point: learning_rate = 0.05–0.1, max_depth = 3–5.',
      },
    ],
    comparisonTable: {
      title: 'Bagging (Random Forest) vs. Boosting (AdaBoost / Gradient Boosting)',
      headers: ['Aspect', 'Bagging (Random Forest)', 'Boosting (GBM / AdaBoost)'],
      rows: [
        ['Tree Order', 'Parallel & independent', 'Sequential (each fixes prior errors)'],
        ['Base Learners', 'Deep low-bias trees', 'Shallow high-bias trees (stumps / depth 3)'],
        ['Primary Error Reduced', 'Variance', 'Bias (and variance when regularized)'],
        ['Overfitting Risk', 'Low (robust defaults)', 'Higher if too many trees / high LR'],
        ['Noise Sensitivity', 'Low', 'High in AdaBoost; Moderate in GBM'],
      ],
    },
    codeExample: {
      title: 'AdaBoost vs. GradientBoostingClassifier + Learning Rate Effect',
      description: 'Compares AdaBoost and Gradient Boosting with varying learning rates on a realistic binary dataset.',
      libraries: ['scikit-learn'],
      code: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.ensemble import AdaBoostClassifier, GradientBoostingClassifier
from sklearn.metrics import accuracy_score, roc_auc_score

data = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(
    data.data, data.target, test_size=0.25, random_state=42, stratify=data.target
)

models = {
    "AdaBoost (100 stumps)": AdaBoostClassifier(n_estimators=100, learning_rate=0.5, random_state=42),
    "GBM (lr=0.5, n=100)": GradientBoostingClassifier(n_estimators=100, learning_rate=0.5, max_depth=3, random_state=42),
    "GBM (lr=0.1, n=150)": GradientBoostingClassifier(n_estimators=150, learning_rate=0.1, max_depth=3, random_state=42),
    "GBM (lr=0.05, n=250)": GradientBoostingClassifier(n_estimators=250, learning_rate=0.05, max_depth=3, random_state=42),
}

for name, model in models.items():
    model.fit(X_train, y_train)
    probs = model.predict_proba(X_test)[:, 1]
    preds = model.predict(X_test)
    print(f"{name:<24} | Acc: {accuracy_score(y_test, preds):.3f} | ROC-AUC: {roc_auc_score(y_test, probs):.3f}")`,
    },
    interviewTip: {
      tipTitle: 'How is Gradient Boosting different from Random Forest when adding trees?',
      tipBody:
        'In Random Forest, adding more trees virtually never causes overfitting. In Gradient Boosting, adding too many trees (especially with a large learning rate) WILL eventually memorize residual noise and overfit — use early stopping or cross-validation!',
      commonMistake:
        'Setting max_depth=15 inside GradientBoostingClassifier. Boosting wants weak shallow learners (depth 2–5), not full unpruned trees.',
    },
  },
  {
    number: 16,
    id: 'session-16',
    title: 'Session 16 – Classification Evaluation Metrics (Part 1)',
    shortTitle: 'Classification Metrics Pt. 1',
    module: 'evaluation',
    moduleLabel: 'Evaluation & Tuning',
    batch: 'part3',
    readMinutes: 11,
    topicsCovered: [
      'Confusion Matrix (TP, TN, FP, FN)',
      'Accuracy, Precision, Recall, F1 Score',
      'Hands-on: Manual calculation + sklearn confusion matrix',
    ],
    interactiveWidget: 'confusion-matrix',
    coreConcepts: [
      {
        heading: 'Confusion Matrix Cells',
        bullets: [
          'True Positive (TP): Actual = Positive (1), Predicted = Positive (1). Example: Correctly caught fraud.',
          'True Negative (TN): Actual = Negative (0), Predicted = Negative (0). Example: Legitimate transaction approved.',
          'False Positive (FP — Type I Error / False Alarm): Actual = Negative (0), Predicted = Positive (1). Example: Innocent email dumped into spam.',
          'False Negative (FN — Type II Error / Missed Case): Actual = Positive (1), Predicted = Negative (0). Example: Cancer patient mistakenly sent home healthy.',
        ],
      },
      {
        heading: 'Choosing Between Precision, Recall & F1',
        bullets: [
          'Accuracy: Works ONLY when classes are roughly balanced. Misleading on 99%/1% imbalanced data.',
          'Precision: "Of everything the model flagged positive, how many truly were positive?" Prioritize when False Positives are expensive (spam filter deleting boss’s email, innocent customer card declined).',
          'Recall (Sensitivity / TPR): "Of all actual positives in the world, how many did we catch?" Prioritize when False Negatives are catastrophic (cancer screening, fraud rings, plane turbine failure).',
          'F1 Score: Harmonic mean of Precision and Recall. Punishes extreme imbalance — you only get a high F1 if BOTH Precision AND Recall are strong.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Accuracy',
        expression: 'Accuracy = (TP + TN) / (TP + TN + FP + FN)',
        meaning: 'Overall share of correct predictions (avoid on imbalanced data).',
      },
      {
        label: 'Precision',
        expression: 'Precision = TP / (TP + FP)',
        meaning: 'Controls False Alarms (Type I errors).',
      },
      {
        label: 'Recall (Sensitivity / TPR)',
        expression: 'Recall = TP / (TP + FN)',
        meaning: 'Controls Missed Positives (Type II errors).',
      },
      {
        label: 'F1 Score (Harmonic Mean)',
        expression: 'F1 = 2 * (Precision * Recall) / (Precision + Recall)',
        meaning: 'Balances Precision & Recall better than a simple arithmetic average.',
      },
    ],
    comparisonTable: {
      title: 'When to Optimize Each Metric',
      headers: ['Metric', 'Penalizes Most', 'Real-World Priority Example'],
      rows: [
        ['Precision', 'False Positives (FP)', 'Spam filters, hiring shortlists, YouTube kids safe-list'],
        ['Recall', 'False Negatives (FN)', 'Disease screening, fraud detection, predictive maintenance'],
        ['F1 Score', 'Both FP & FN equally', 'Imbalanced classification needing a balanced single score'],
        ['Accuracy', 'All errors equally', 'Balanced 50/50 datasets where error costs are symmetric'],
      ],
    },
    codeExample: {
      title: 'Manual Metric Calculation Verified Against sklearn',
      description: 'Computes TP, TN, FP, FN, Accuracy, Precision, Recall, and F1 by hand and matches sklearn exactly.',
      libraries: ['numpy', 'scikit-learn'],
      code: `import numpy as np
from sklearn.metrics import (
    confusion_matrix, accuracy_score, precision_score, recall_score, f1_score
)

# 1 = Positive (e.g., Fraud), 0 = Negative (Legitimate)
y_true = np.array([1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 0])
y_pred = np.array([1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0])

# sklearn confusion_matrix returns [[TN, FP], [FN, TP]]
cm = confusion_matrix(y_true, y_pred)
tn, fp, fn, tp = cm.ravel()
print("Confusion Matrix:\\n", cm)
print(f"TN={tn}, FP={fp}, FN={fn}, TP={tp}\\n")

# Manual calculations
acc_m = (tp + tn) / (tp + tn + fp + fn)
prec_m = tp / (tp + fp)
rec_m = tp / (tp + fn)
f1_m = 2 * (prec_m * rec_m) / (prec_m + rec_m)

print(f"Manual  -> Acc: {acc_m:.3f} | Prec: {prec_m:.3f} | Rec: {rec_m:.3f} | F1: {f1_m:.3f}")
print(f"sklearn -> Acc: {accuracy_score(y_true, y_pred):.3f} | "
      f"Prec: {precision_score(y_true, y_pred):.3f} | "
      f"Rec: {recall_score(y_true, y_pred):.3f} | "
      f"F1: {f1_score(y_true, y_pred):.3f}")`,
    },
    interviewTip: {
      tipTitle: 'Why does F1 use the HARMONIC mean instead of the arithmetic mean?',
      tipBody:
        'Suppose a dummy model achieves Precision = 0.02 and Recall = 1.00. The arithmetic average looks decent (0.51), hiding that 98% of alerts are junk. The harmonic mean collapses to 0.039 — immediately exposing the broken balance.',
      commonMistake:
        'Mixing up rows and columns of sklearn’s confusion_matrix(). In scikit-learn, ROWS are Actual labels and COLUMNS are Predicted labels: [[TN, FP], [FN, TP]].',
    },
  },
  {
    number: 17,
    id: 'session-17',
    title: 'Session 17 – Classification Evaluation Metrics (Part 2)',
    shortTitle: 'Classification Metrics Pt. 2',
    module: 'evaluation',
    moduleLabel: 'Evaluation & Tuning',
    batch: 'part3',
    readMinutes: 11,
    topicsCovered: [
      'ROC Curve & AUC score',
      'Precision–Recall (PR) curve & Average Precision',
      'Log Loss (Binary Cross-Entropy)',
      'Why accuracy is misleading on imbalanced data',
      'Hands-on: Plotting ROC & PR curves',
    ],
    coreConcepts: [
      {
        heading: 'Threshold-Independent Curves: ROC vs. PR',
        bullets: [
          'ROC Curve: Plots True Positive Rate (Recall) vs. False Positive Rate (FP / (FP + TN)) across every threshold from 1.0 down to 0.0. Diagonal line = random guessing (AUC = 0.50). Perfect classifier hugs top-left (AUC = 1.0).',
          'AUC Score (ROC-AUC): Probability that the model ranks a randomly chosen Positive example higher than a randomly chosen Negative example. Great for comparing overall ranking quality.',
          'Precision–Recall (PR) Curve: Plots Precision vs. Recall across all thresholds. Strongly preferred over ROC-AUC on SEVERELY imbalanced data (e.g., 0.5% fraud) because ROC’s FPR denominator includes massive TN counts, making mediocre models look overly optimistic!',
          'Log Loss: Evaluates probability calibration directly. Predicting 0.99 when actual is 0 incurs a huge penalty — great when downstream systems depend on true probability risk scores.',
        ],
      },
      {
        heading: 'The Accuracy Paradox (Imbalanced Data)',
        bullets: [
          'If 99% of transactions are legitimate and 1% are fraud, a useless model that predicts "Legitimate" for every row scores 99.0% accuracy — yet catches 0% of fraud!',
        ],
      },
    ],
    formulas: [
      {
        label: 'False Positive Rate (ROC X-Axis)',
        expression: 'FPR = FP / (FP + TN)',
        meaning: 'Share of actual negatives falsely flagged as positive.',
      },
      {
        label: 'Log Loss (Binary Cross-Entropy)',
        expression: 'LogLoss = -(1/n) * sum( y*ln(p) + (1 - y)*ln(1 - p) )',
        meaning: 'Lower is better (0.0 = perfect confident probabilities).',
      },
    ],
    comparisonTable: {
      title: 'ROC-AUC vs. PR-AUC (Average Precision)',
      headers: ['Aspect', 'ROC-AUC', 'PR-AUC'],
      rows: [
        ['Axes', 'Recall (TPR) vs. FPR', 'Precision vs. Recall'],
        ['Random Baseline', 'Always 0.50', 'Equals positive class prevalence (e.g., 0.02)'],
        ['Uses True Negatives?', 'Yes (via FPR)', 'No (focuses strictly on minority class)'],
        ['Best For', 'Moderately balanced ranking evaluation', 'Rare events (fraud, disease, click ads)'],
      ],
    },
    codeExample: {
      title: 'Imbalanced Classification: Plotting ROC & Precision–Recall Curves',
      description: 'Generates a 95/5 imbalanced dataset, prints accuracy paradox contrast, computes Log Loss, and plots ROC + PR curves.',
      libraries: ['matplotlib', 'scikit-learn'],
      code: `import matplotlib.pyplot as plt
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    roc_curve, roc_auc_score, precision_recall_curve,
    average_precision_score, log_loss, accuracy_score
)

# 95% class 0, 5% class 1 (imbalanced fraud-like data)
X, y = make_classification(
    n_samples=2000, n_features=12, weights=[0.95, 0.05], flip_y=0.01, random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

clf = LogisticRegression(class_weight="balanced", max_iter=500).fit(X_train, y_train)
probs = clf.predict_proba(X_test)[:, 1]
preds = clf.predict(X_test)

# Compare naive all-zero baseline vs. real classifier
print(f"Dummy all-0 Accuracy: {(y_test == 0).mean():.3f} | Recall: 0.000")
print(f"Model Accuracy      : {accuracy_score(y_test, preds):.3f}")
print(f"ROC-AUC             : {roc_auc_score(y_test, probs):.3f}")
print(f"PR-AUC (Avg Prec)   : {average_precision_score(y_test, probs):.3f}")
print(f"Log Loss            : {log_loss(y_test, probs):.3f}")

# Side-by-side ROC and PR curves
fpr, tpr, _ = roc_curve(y_test, probs)
prec, rec, _ = precision_recall_curve(y_test, probs)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10.5, 4.3))
ax1.plot(fpr, tpr, color="#0B57D0", linewidth=2, label=f"AUC = {roc_auc_score(y_test, probs):.2f}")
ax1.plot([0, 1], [0, 1], "--", color="#94A3B8", label="Random")
ax1.set(title="ROC Curve", xlabel="False Positive Rate", ylabel="True Positive Rate (Recall)")
ax1.legend(); ax1.grid(alpha=0.25)

ax2.plot(rec, prec, color="#059669", linewidth=2, label=f"AP = {average_precision_score(y_test, probs):.2f}")
ax2.axhline(y_test.mean(), linestyle="--", color="#94A3B8", label="Baseline")
ax2.set(title="Precision-Recall Curve", xlabel="Recall", ylabel="Precision")
ax2.legend(); ax2.grid(alpha=0.25)

plt.tight_layout()
plt.show()`,
    },
    interviewTip: {
      tipTitle: 'Why is PR-AUC more informative than ROC-AUC for 1% fraud detection?',
      tipBody:
        'Suppose you generate 1,000 false alarms out of 100,000 legitimate transactions. Your FPR is tiny (0.01), so ROC looks wonderful — but your Precision is awful if there are only 100 real frauds! PR-AUC exposes those false alarms immediately.',
      commonMistake:
        'Passing hard class predictions (0/1 from .predict()) into roc_auc_score() or log_loss(). Always pass continuous probabilities (.predict_proba()[:, 1]).',
    },
  },
  {
    number: 18,
    id: 'session-18',
    title: 'Session 18 – Model Evaluation & Improvement (Part 1: Cross-Validation)',
    shortTitle: 'Cross-Validation (K-Fold & Stratified)',
    module: 'evaluation',
    moduleLabel: 'Evaluation & Tuning',
    batch: 'part3',
    readMinutes: 10,
    topicsCovered: [
      'Need for cross-validation',
      'K-Fold CV & Stratified K-Fold CV',
      'Reducing evaluation variance',
      'Hands-on: cross_val_score() & selecting best k',
    ],
    coreConcepts: [
      {
        heading: 'Why a Single Train/Test Split Isn’t Enough',
        bullets: [
          'With a single split, your score depends heavily on luck — moving random_state=42 to random_state=7 can swing accuracy by 5–10% on small datasets!',
          'K-Fold CV splits training data into K equal folds. It trains K times, holding out a different fold each time as validation, then averages all K scores and reports standard deviation (mean ± std).',
          'Stratified K-Fold: Ensures every single fold preserves the exact class distribution of the full dataset. Always use StratifiedKFold for classification (sklearn’s cross_val_score uses it automatically for classifiers!).',
          'Bias-Variance of K: K=5 or K=10 is the industry sweet spot. Larger K (like Leave-One-Out) uses more training data per fold but takes longer and has higher variance between fold scores.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Cross-Validation Score Summary',
        expression: 'CV Score = mean(score_1, ..., score_K) ± std(score_1, ..., score_K)',
        meaning: 'Always report both the mean AND standard deviation to judge model stability.',
      },
    ],
    comparisonTable: {
      title: 'Cross-Validation Strategies',
      headers: ['Method', 'Best Used For', 'Shuffles Safely?'],
      rows: [
        ['K-Fold (k=5 or 10)', 'Balanced regression datasets', 'Yes'],
        ['Stratified K-Fold', 'All classification (especially imbalanced)', 'Yes (preserves class ratio)'],
        ['TimeSeriesSplit', 'Time-ordered forecasting data', 'No (expanding past -> future window)'],
        ['GroupKFold', 'Multiple rows per patient/customer', 'By group ID (no patient split leakage)'],
      ],
    },
    codeExample: {
      title: 'Comparing Fold Values with StratifiedKFold & cross_val_score()',
      description: 'Runs leak-free scaling + model inside a Pipeline across k = 3, 5, and 10 folds and reports mean ± std.',
      libraries: ['numpy', 'scikit-learn'],
      code: `import numpy as np
from sklearn.datasets import load_wine
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.svm import SVC

X, y = load_wine(return_X_y=True)

# Always place scaling INSIDE the Pipeline so each fold scales strictly on its own train folds!
pipe = Pipeline([
    ("scaler", StandardScaler()),
    ("svm", SVC(kernel="rbf", C=1.0)),
])

print(f"{'Folds (k)':<10} | {'Mean Accuracy':>13} | {'Std Dev':>9} | Individual Folds")
print("-" * 68)
for k in [3, 5, 10]:
    cv = StratifiedKFold(n_splits=k, shuffle=True, random_state=42)
    scores = cross_val_score(pipe, X, y, cv=cv, scoring="accuracy")
    folds_str = ", ".join(f"{s:.2f}" for s in scores)
    print(f"k={k:<8} | {scores.mean():>13.3f} | {scores.std():>9.3f} | [{folds_str}]")`,
    },
    interviewTip: {
      tipTitle: 'Can you use standard K-Fold CV on stock prices or patient scans?',
      tipBody:
        'NO to both! Stock prices need TimeSeriesSplit so future days never leak into past training. Multiple scans from the same patient need GroupKFold so the model cannot memorize a specific patient across train and validation folds.',
      commonMistake:
        'Scaling X outside cross_val_score()! Always wrap scalers, imputers, encoders, and SMOTE inside a Pipeline so every fold fits them strictly inside the K-1 training folds.',
    },
  },
  {
    number: 19,
    id: 'session-19',
    title: 'Session 19 – Model Evaluation & Improvement (Part 2: Hyperparameter Tuning)',
    shortTitle: 'Hyperparameter Tuning & SMOTE',
    module: 'evaluation',
    moduleLabel: 'Evaluation & Tuning',
    batch: 'part3',
    readMinutes: 13,
    topicsCovered: [
      'GridSearchCV vs. RandomizedSearchCV',
      'Choosing search parameters & preventing tuning overfitting',
      'Handling imbalanced data (class_weight, SMOTE oversampling)',
      'Hands-on: Tuning Random Forest inside a CV-safe Pipeline',
    ],
    coreConcepts: [
      {
        heading: 'Parameters vs. Hyperparameters',
        bullets: [
          'Parameters: Learned automatically by the model during .fit() (e.g., regression weights, tree split thresholds).',
          'Hyperparameters: Set by the engineer BEFORE training (e.g., n_estimators, max_depth, C, gamma, alpha).',
          'GridSearchCV: Exhaustively tests EVERY combination in a small defined grid. Thorough, exact, but slows down exponentially as parameters grow.',
          'RandomizedSearchCV: Samples n_iter random combinations from wide ranges/distributions. Often matches or beats GridSearch in a fraction of the time when tuning 4+ hyperparameters.',
          'Preventing Overfitting During Tuning: Use a clean Pipeline inside CV, pick a wide enough CV (5-fold), use refit=True on the full training set, and evaluate the final winner ONCE on the locked hold-out test set.',
        ],
      },
      {
        heading: 'Handling Imbalanced Data: class_weight vs. SMOTE',
        bullets: [
          'class_weight="balanced": Simply penalizes mistakes on the minority class more heavily during training. Fast, zero synthetic data risk — great first step!',
          'SMOTE (Synthetic Minority Over-sampling Technique): Interpolates new synthetic minority examples between existing minority points and their nearest minority neighbors. CRITICAL RULE: Apply SMOTE strictly INSIDE each CV training fold using imblearn.pipeline.Pipeline — NEVER before train_test_split!',
        ],
      },
    ],
    formulas: [
      {
        label: 'Balanced Class Weight Formula (sklearn)',
        expression: 'w_class = n_samples / (n_classes * count_of_class)',
        meaning: 'Rare classes automatically receive proportionally higher loss weights.',
      },
      {
        label: 'Total Grid Search Runs',
        expression: 'Total Fits = (product of param grid sizes) * K_folds',
        meaning: 'Example: 4 × 3 × 2 grid with 5-fold CV = 120 full model fits.',
      },
    ],
    comparisonTable: {
      title: 'GridSearchCV vs. RandomizedSearchCV',
      headers: ['Aspect', 'GridSearchCV', 'RandomizedSearchCV'],
      rows: [
        ['Search Strategy', 'Tests every combination', 'Samples random combinations (n_iter)'],
        ['Best For', 'Small focused grids (2–3 params)', 'Broad exploration across 4+ params'],
        ['Runtime Growth', 'Exponential', 'Fixed budget (you set n_iter)'],
        ['Risk of Missing Best', 'Between grid ticks only', 'Low with sufficient n_iter'],
      ],
    },
    codeExample: {
      title: 'CV-Safe SMOTE + GridSearchCV on Random Forest',
      description: 'Uses imblearn Pipeline so SMOTE never leaks into validation folds, then compares best CV vs. holdout test score.',
      libraries: ['scikit-learn', 'imbalanced-learn'],
      code: `from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split, StratifiedKFold, GridSearchCV
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, f1_score
from imblearn.pipeline import Pipeline as ImbPipeline   # IMPORTANT: imblearn Pipeline, not sklearn!
from imblearn.over_sampling import SMOTE

X, y = make_classification(
    n_samples=1200, n_features=12, weights=[0.90, 0.10], random_state=42
)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# SMOTE runs ONLY on the training folds inside CV — zero leakage!
pipe = ImbPipeline([
    ("smote", SMOTE(random_state=42)),
    ("rf", RandomForestClassifier(random_state=42, n_jobs=-1)),
])

param_grid = {
    "rf__n_estimators": [100, 200],
    "rf__max_depth": [5, 10, None],
    "rf__min_samples_leaf": [1, 4],
}

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
grid = GridSearchCV(pipe, param_grid, cv=cv, scoring="f1", n_jobs=-1)
grid.fit(X_train, y_train)

print("Best Hyperparameters:", grid.best_params_)
print(f"Best CV F1 Score    : {grid.best_score_:.3f}")

y_pred = grid.predict(X_test)
print(f"Final Test F1 Score : {f1_score(y_test, y_pred):.3f}")
print("\\nClassification Report:\\n", classification_report(y_test, y_pred))`,
    },
    interviewTip: {
      tipTitle: 'Why is running SMOTE before train_test_split a fatal bug?',
      tipBody:
        'SMOTE generates synthetic copies close to original minority points. If done before splitting, near-duplicates land in both train AND test sets, causing artificially inflated validation F1/AUC that completely collapses in production!',
      commonMistake:
        'Using sklearn.pipeline.Pipeline with SMOTE (raises an error because SMOTE implements fit_resample, not transform). Always import Pipeline from imblearn.pipeline.',
    },
  },
  {
    number: 20,
    id: 'session-20',
    title: 'Session 20 – Time Series Analysis Intro',
    shortTitle: 'Time Series & ARIMA Intro',
    module: 'timeseries',
    moduleLabel: 'Time Series & Case Study',
    batch: 'part3',
    readMinutes: 13,
    topicsCovered: [
      'Time series components (Trend, Seasonality, Cyclic, Noise)',
      'Stationarity & Augmented Dickey-Fuller (ADF) test',
      'Preprocessing (resampling, smoothing, transformations)',
      'AR, MA, ARMA, and ARIMA models',
    ],
    coreConcepts: [
      {
        heading: 'The 4 Components of a Time Series',
        bullets: [
          'Trend (T): Long-term upward or downward direction (e.g., annual e-commerce growth).',
          'Seasonality (S): Repeating fixed-period patterns (daily peak traffic, weekly weekend dips, December holiday spikes).',
          'Cyclic (C): Multi-year non-fixed oscillations tied to macroeconomic cycles (recessions/booms).',
          'Noise / Residual (R): Unpredictable random fluctuations left after removing T, S, and C.',
          'Additive (Y = T + S + R) vs. Multiplicative (Y = T * S * R — when seasonal swings grow taller as trend rises).',
        ],
      },
      {
        heading: 'Stationarity & ADF Test',
        bullets: [
          'A stationary series has constant mean, constant variance, and constant autocorrelation over time. Classical models (AR, MA, ARIMA) require stationarity!',
          'ADF Test (Augmented Dickey-Fuller): Null hypothesis H0 = series is NON-stationary. If p-value < 0.05 -> reject H0 (stationary!). If p-value >= 0.05 -> apply differencing (d=1: Y_t - Y_(t-1)) and/or log transform for stabilizing variance.',
        ],
      },
      {
        heading: 'AR, MA, ARMA & ARIMA(p, d, q)',
        bullets: [
          'AR(p) — AutoRegressive: Predicts today using p lagged past VALUES (e.g., today’s temp from yesterday & 2 days ago).',
          'MA(q) — Moving Average: Predicts today using q lagged forecast ERRORS (shock corrections).',
          'ARMA(p, q): Combines AR + MA for already-stationary series.',
          'ARIMA(p, d, q): Adds Integration (d = number of differences needed to make the series stationary). For strong seasonality, upgrade to SARIMA.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Time Series Decomposition',
        expression: 'Additive: Y_t = T_t + S_t + R_t   |   Multiplicative: Y_t = T_t * S_t * R_t',
        meaning: 'Use multiplicative (or log-transform) when seasonal amplitude grows with the level.',
      },
      {
        label: 'First-Order Differencing (d = 1)',
        expression: 'Y\'_t = Y_t - Y_(t-1)',
        meaning: 'Removes linear trend to help achieve stationarity.',
      },
      {
        label: 'ADF Test Rule',
        expression: 'p-value < 0.05  -->  Stationary   |   p-value >= 0.05  -->  Difference again',
        meaning: 'Tests H0: unit root present (non-stationary).',
      },
    ],
    comparisonTable: {
      title: 'AR vs. MA vs. ARMA vs. ARIMA',
      headers: ['Model', 'Uses Past Values?', 'Uses Past Errors?', 'Differences Series?', 'Requires Stationarity?'],
      rows: [
        ['AR(p)', 'Yes (p lags)', 'No', 'No', 'Yes'],
        ['MA(q)', 'No', 'Yes (q error lags)', 'No', 'Yes'],
        ['ARMA(p, q)', 'Yes', 'Yes', 'No', 'Yes'],
        ['ARIMA(p, d, q)', 'Yes', 'Yes', 'Yes (d times)', 'Handles via d'],
      ],
    },
    codeExample: {
      title: 'Decomposition, ADF Stationarity Test & ARIMA Forecasting',
      description: 'Generates monthly trending series, runs ADF test before & after differencing, decomposes, and fits ARIMA(1,1,1).',
      libraries: ['numpy', 'pandas', 'statsmodels'],
      code: `import numpy as np
import pandas as pd
from statsmodels.tsa.stattools import adfuller
from statsmodels.tsa.seasonal import seasonal_decompose
from statsmodels.tsa.arima.model import ARIMA

# Build 6 years of monthly data with upward trend + seasonality + noise
rng = np.random.default_rng(42)
dates = pd.date_range("2020-01-01", periods=72, freq="ME")
trend = np.linspace(100, 175, 72)
season = 12 * np.sin(2 * np.pi * np.arange(72) / 12)
values = trend + season + rng.normal(0, 3.0, 72)
ts = pd.Series(values, index=dates, name="sales")

# 1. Smoothing (12-month rolling mean reveals trend clearly)
rolling_12 = ts.rolling(12).mean()

# 2. Check stationarity using Augmented Dickey-Fuller test
def check_adf(series, label):
    stat, pval, *_ = adfuller(series.dropna())
    status = "STATIONARY" if pval < 0.05 else "NON-STATIONARY"
    print(f"{label:<22} | ADF={stat:6.2f} | p={pval:.4f} -> {status}")

check_adf(ts, "Original series")
check_adf(ts.diff(), "1st difference (d=1)")

# 3. Seasonal decomposition (additive)
decomp = seasonal_decompose(ts, model="additive", period=12)
print(f"\\nSeasonal amplitude range: [{decomp.seasonal.min():.1f}, {decomp.seasonal.max():.1f}]")

# 4. Chronological split (last 6 months held out for test)
train, test = ts.iloc[:-6], ts.iloc[-6:]
model = ARIMA(train, order=(1, 1, 1)).fit()
forecast = model.forecast(steps=6)
mae = np.mean(np.abs(test - forecast))
print(f"\\nARIMA(1,1,1) 6-Month Holdout MAE: {mae:.2f}")
print(pd.DataFrame({"Actual": test.round(1), "Forecast": forecast.round(1)}))`,
    },
    interviewTip: {
      tipTitle: 'How do you pick p, d, q for ARIMA quickly?',
      tipBody:
        'Start with d using the ADF test (usually 0, 1, or rarely 2). Read q (MA order) from where the ACF plot cuts off sharply, and read p (AR order) from where the PACF plot cuts off sharply — then verify lower AIC/BIC and holdout RMSE.',
      commonMistake:
        'Calling train_test_split(shuffle=True) on time-series data. That trains the model on tomorrow to predict yesterday!',
    },
  },
  {
    number: 21,
    id: 'session-21',
    title: 'Session 21 – Time Series Feature Engineering & Forecasting',
    shortTitle: 'Time Series Feature Engineering',
    module: 'timeseries',
    moduleLabel: 'Time Series & Case Study',
    batch: 'part3',
    readMinutes: 12,
    topicsCovered: [
      'Lag features, rolling statistics & date-time features',
      'ML for time series (Random Forest / Gradient Boosting forecasting)',
      'Forecasting evaluation metrics (MAE, RMSE, MAPE, SMAPE)',
    ],
    coreConcepts: [
      {
        heading: 'Turning Time Series into Tabular ML Features',
        bullets: [
          'Lag Features: Previous target values (lag_1 = yesterday, lag_7 = same day last week, lag_30 = last month).',
          'Rolling Window Statistics: Moving mean/std/min/max over past windows. CRITICAL: Always apply .shift(1) BEFORE .rolling() so today’s actual value never leaks into today’s feature row!',
          'Calendar / Date-Time Features: Day of week, month, quarter, is_weekend, day_of_year, plus cyclical sin/cos encodings so December (12) sits right next to January (1).',
          'Why ML Excels Over ARIMA: Random Forest / XGBoost effortlessly absorb external covariates (promotions, weather, holidays, price changes) and non-linear interactions across multiple series at once.',
        ],
      },
      {
        heading: 'Forecast Evaluation Metrics',
        bullets: [
          'MAE & RMSE: Same definitions as Session 7, reported in units sold / revenue.',
          'MAPE (Mean Absolute Percentage Error): Expresses average error as a % — easy for executives! Breaks down (divides by zero or explodes) when actual y_t = 0.',
          'SMAPE (Symmetric MAPE): Divides by the average of |actual| and |forecast|, preventing extreme skew and handling near-zero values more gracefully.',
        ],
      },
    ],
    formulas: [
      {
        label: 'MAPE (Mean Absolute Percentage Error)',
        expression: 'MAPE = (100 / n) * sum( |y_i - y_hat_i| / |y_i| )',
        meaning: 'Easy stakeholder % metric; undefined when any actual value y_i = 0.',
      },
      {
        label: 'SMAPE (Symmetric MAPE)',
        expression: 'SMAPE = (100 / n) * sum( |y_i - y_hat_i| / ( (|y_i| + |y_hat_i|) / 2 ) )',
        meaning: 'Bounded between 0% and 200%; penalizes under- and over-forecasts symmetrically.',
      },
    ],
    comparisonTable: {
      title: 'Forecasting Metrics: When to Pick Each',
      headers: ['Metric', 'Scale', 'Zero-Actual Safe?', 'Executive Readability'],
      rows: [
        ['MAE', 'Original units', 'Yes', 'High ("off by 14 units/day")'],
        ['RMSE', 'Original units', 'Yes', 'Moderate (penalizes stockout spikes)'],
        ['MAPE', 'Percentage (%)', 'No (explodes at 0)', 'Very High ("6.2% average error")'],
        ['SMAPE', 'Percentage (0–200%)', 'Better than MAPE', 'High'],
      ],
    },
    codeExample: {
      title: 'Lag + Rolling + Date Features with Random Forest Forecaster',
      description: 'Engineers leak-free lag/rolling/calendar features, trains Random Forest chronologically, and computes MAE, RMSE, MAPE, and SMAPE.',
      libraries: ['numpy', 'pandas', 'scikit-learn'],
      code: `import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error

# Create 365 days of synthetic daily store demand with weekly seasonality
rng = np.random.default_rng(42)
dates = pd.date_range("2025-01-01", periods=365, freq="D")
df = pd.DataFrame({"date": dates})
df["demand"] = (
    120 + 0.1 * np.arange(365)
    + 25 * (df["date"].dt.dayofweek >= 5).astype(int)  # Weekend bump
    + rng.normal(0, 8, 365)
)

# Feature Engineering (STRICTLY past data only!)
df["lag_1"] = df["demand"].shift(1)
df["lag_7"] = df["demand"].shift(7)
df["roll_mean_7"] = df["demand"].shift(1).rolling(7).mean()  # shift(1) avoids leakage!
df["roll_std_7"] = df["demand"].shift(1).rolling(7).std()
df["day_of_week"] = df["date"].dt.dayofweek
df["month"] = df["date"].dt.month
df["is_weekend"] = (df["day_of_week"] >= 5).astype(int)

df = df.dropna().reset_index(drop=True)

feature_cols = ["lag_1", "lag_7", "roll_mean_7", "roll_std_7", "day_of_week", "month", "is_weekend"]

# Chronological split: last 30 days as test set
train, test = df.iloc[:-30], df.iloc[-30:]
rf = RandomForestRegressor(n_estimators=200, max_depth=8, random_state=42)
rf.fit(train[feature_cols], train["demand"])
preds = rf.predict(test[feature_cols])
actual = test["demand"].values

mae = mean_absolute_error(actual, preds)
rmse = np.sqrt(mean_squared_error(actual, preds))
mape = np.mean(np.abs((actual - preds) / actual)) * 100
smape = np.mean(np.abs(actual - preds) / ((np.abs(actual) + np.abs(preds)) / 2)) * 100

print(f"30-Day Holdout -> MAE: {mae:.2f} | RMSE: {rmse:.2f} | MAPE: {mape:.2f}% | SMAPE: {smape:.2f}%")`,
    },
    interviewTip: {
      tipTitle: 'What is the #1 bug in time-series feature engineering?',
      tipBody:
        'Forgetting .shift(1) before computing .rolling().mean()! Without .shift(1), the rolling average includes TODAY’s target value y_t as an input feature to predict y_t — instant target leakage.',
      commonMistake:
        'Computing MAPE on daily SKU demand filled with zeros. One single zero day causes infinity; filter zeros or report WAPE / SMAPE instead.',
    },
  },
  {
    number: 22,
    id: 'session-22',
    title: 'Session 22 – End-to-End Case Study (Employee Attrition Prediction)',
    shortTitle: 'Case Study: Employee Attrition',
    module: 'timeseries',
    moduleLabel: 'Time Series & Case Study',
    batch: 'part3',
    readMinutes: 16,
    topicsCovered: [
      'IBM HR Analytics Attrition Dataset workflow',
      'Clean missing values, cap outliers, encode & scale inside ColumnTransformer',
      'Train-test split & compare Logistic Regression vs. Random Forest',
      'Feature importance extraction & ROC-AUC comparison',
      'Handle imbalance using SMOTE inside a CV-safe Pipeline',
      'Cross-validation, GridSearchCV tuning & final business insights',
    ],
    coreConcepts: [
      {
        heading: 'Case Study Goal & Imbalance Challenge',
        bullets: [
          'Objective: Predict whether an employee will leave the company (Attrition = Yes/1 vs. No/0) using HR attributes (MonthlyIncome, OverTime, YearsAtCompany, JobSatisfaction, WorkLifeBalance, Department, etc.).',
          'Dataset Reality: Typical attrition rate is ~16% Yes vs. 84% No — classic class imbalance! Optimizing raw accuracy would hide missed flight-risk employees.',
          'Primary Metrics: ROC-AUC (ranking risk probabilities) and Recall/F1 on Attrition=Yes so HR can intervene proactively with retention offers before top performers resign.',
        ],
      },
      {
        heading: 'Production-Grade Leak-Free Pipeline Checklist',
        bullets: [
          '1. Inspect & Clean: Check shape, data types, missing values, drop constant columns (EmployeeCount, Over18, StandardHours, EmployeeNumber).',
          '2. Split First: Stratified 80/20 split BEFORE any imputation, capping, encoding, scaling, or SMOTE.',
          '3. ColumnTransformer: Numeric columns -> median impute + StandardScaler; Categorical columns -> most_frequent impute + OneHotEncoder(handle_unknown="ignore").',
          '4. Imbalance Safe-Handling: Wrap preprocessor + SMOTE + classifier inside imblearn.pipeline.Pipeline so SMOTE ONLY touches each CV training fold.',
          '5. Compare, Tune & Interpret: Benchmark Logistic Regression vs. Random Forest with 5-fold Stratified CV, tune the winner via GridSearchCV, evaluate final holdout ROC-AUC & F1, and extract actionable HR feature importances.',
        ],
      },
      {
        heading: 'Typical Business Insights from IBM HR Attrition',
        bullets: [
          'Top Drivers: OverTime=Yes, low MonthlyIncome, fewer YearsAtCompany / TotalWorkingYears, high DistanceFromHome, and low JobSatisfaction consistently emerge as strongest attrition signals.',
          'Actionable Recommendations: Audit chronic overtime teams, review compensation bands for early-tenure (0–2 yr) staff, pilot hybrid remote schedules for long-commute employees, and run targeted quarterly stay-interviews for the top 15% highest-risk probability cohort.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Leak-Free CV Pipeline Order',
        expression: 'Split(Stratified) -> [ ColumnTransformer -> SMOTE -> Classifier ] inside CV',
        meaning: 'Every learned step (imputer, scaler, encoder, SMOTE, weights) executes inside each training fold only.',
      },
    ],
    comparisonTable: {
      title: 'Attrition Model Selection Summary',
      headers: ['Model', 'Strengths for HR Analytics', 'Key Tradeoff'],
      rows: [
        ['Logistic Regression + SMOTE', 'Transparent odds ratios for HR policy defense; well-calibrated risk scores', 'Misses complex non-linear interactions (e.g., OverTime × low Pay)'],
        ['Random Forest + SMOTE', 'Captures interactions automatically; handles outliers well; strong AUC', 'Slightly less directly explainable per individual without SHAP'],
      ],
    },
    codeExample: {
      title: 'Complete End-to-End Employee Attrition Pipeline (IBM HR Schema)',
      description: 'Runs cleanly standalone using a synthetic IBM-HR-schema DataFrame (swap line 1 for pd.read_csv("WA_Fn-UseC_-HR-Employee-Attrition.csv") when using the Kaggle CSV!).',
      libraries: ['numpy', 'pandas', 'scikit-learn', 'imbalanced-learn'],
      code: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score, GridSearchCV
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score, classification_report
from imblearn.pipeline import Pipeline as ImbPipeline
from imblearn.over_sampling import SMOTE

# --- 1. LOAD DATASET (Replace with pd.read_csv("WA_Fn-UseC_-HR-Employee-Attrition.csv") in lab) ---
rng = np.random.default_rng(42)
n = 1470
income = np.round(rng.lognormal(mean=8.6, sigma=0.55, size=n))
overtime = rng.choice(["Yes", "No"], size=n, p=[0.28, 0.72])
years = rng.integers(0, 25, size=n)
satisfaction = rng.integers(1, 5, size=n)
dept = rng.choice(["Sales", "R&D", "HR"], size=n, p=[0.30, 0.65, 0.05])
distance = rng.integers(1, 30, size=n)

# Inject realistic ~16% attrition probability driven by OverTime, pay, tenure & satisfaction
logit = (
    -2.2 + 1.35 * (overtime == "Yes") - 0.00018 * income
    - 0.07 * years - 0.32 * satisfaction + 0.03 * distance
)
attrition = np.where(rng.random(n) < 1 / (1 + np.exp(-logit)), "Yes", "No")

df = pd.DataFrame({
    "MonthlyIncome": income, "OverTime": overtime, "YearsAtCompany": years,
    "JobSatisfaction": satisfaction, "Department": dept,
    "DistanceFromHome": distance, "Attrition": attrition,
})
# Inject a few realistic missing values to exercise imputation
df.loc[[5, 19, 102], "MonthlyIncome"] = np.nan
df.loc[[12, 44], "Department"] = np.nan

print("Dataset shape:", df.shape)
print("Attrition distribution:\\n", df["Attrition"].value_counts(normalize=True).round(3))

# --- 2. SPLIT FIRST (STRATIFIED) ---
X = df.drop(columns=["Attrition"])
y = (df["Attrition"] == "Yes").astype(int)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)

# --- 3. PREPROCESSING COLUMN TRANSFORMER ---
num_cols = ["MonthlyIncome", "YearsAtCompany", "JobSatisfaction", "DistanceFromHome"]
cat_cols = ["OverTime", "Department"]

preprocessor = ColumnTransformer([
    ("num", Pipeline([
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler()),
    ]), num_cols),
    ("cat", Pipeline([
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("ohe", OneHotEncoder(drop="first", handle_unknown="ignore")),
    ]), cat_cols),
])

# --- 4. COMPARE LOGISTIC REGRESSION vs. RANDOM FOREST (SMOTE INSIDE CV!) ---
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
candidates = {
    "LogisticRegression + SMOTE": ImbPipeline([
        ("prep", preprocessor),
        ("smote", SMOTE(random_state=42)),
        ("clf", LogisticRegression(max_iter=1000, random_state=42)),
    ]),
    "RandomForest + SMOTE": ImbPipeline([
        ("prep", preprocessor),
        ("smote", SMOTE(random_state=42)),
        ("clf", RandomForestClassifier(n_estimators=200, random_state=42, n_jobs=-1)),
    ]),
}

print("\\n5-Fold Stratified CV ROC-AUC Comparison:")
for name, pipe in candidates.items():
    scores = cross_val_score(pipe, X_train, y_train, cv=cv, scoring="roc_auc", n_jobs=-1)
    print(f"  {name:<28}: {scores.mean():.3f} ± {scores.std():.3f}")

# --- 5. HYPERPARAMETER TUNING (GridSearchCV ON RANDOM FOREST) ---
param_grid = {
    "clf__n_estimators": [150, 300],
    "clf__max_depth": [4, 8, None],
    "clf__min_samples_leaf": [2, 5],
}
grid = GridSearchCV(
    candidates["RandomForest + SMOTE"], param_grid, cv=cv, scoring="roc_auc", n_jobs=-1
)
grid.fit(X_train, y_train)
best_model = grid.best_estimator_

print("\\nBest Tuned Params:", grid.best_params_)
probs_test = best_model.predict_proba(X_test)[:, 1]
preds_test = best_model.predict(X_test)
print(f"Final Holdout Test ROC-AUC: {roc_auc_score(y_test, probs_test):.3f}")
print("\\nHoldout Classification Report:\\n", classification_report(y_test, preds_test, target_names=["Stay", "Leave"]))

# --- 6. EXTRACT FEATURE IMPORTANCES FOR BUSINESS INSIGHTS ---
feat_names = best_model.named_steps["prep"].get_feature_names_out()
importances = pd.Series(
    best_model.named_steps["clf"].feature_importances_, index=feat_names
).sort_values(ascending=False)
print("Top Business Attrition Drivers:")
print(importances.round(3))`,
    },
    interviewTip: {
      tipTitle: 'How should you present an Employee Attrition model to an HR VP?',
      tipBody:
        'Never lead with "My model got 0.81 ROC-AUC." Translate probabilities into business actions: "Out of the top 15% highest-risk staff, our model flags ~65% of actual resignations early—primarily driven by chronic overtime and sub-market pay—giving HR 60 days to intervene."',
      commonMistake:
        'Leaving unique identifiers (EmployeeNumber) or zero-variance columns (Over18, StandardHours) inside X, or applying SMOTE outside imblearn.pipeline.Pipeline.',
    },
  },
];
