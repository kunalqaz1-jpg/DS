import { SessionNote } from './types';

export const SESSIONS_PART_1: SessionNote[] = [
  {
    number: 1,
    id: 'session-1',
    title: 'Session 1 – Introduction to Machine Learning',
    shortTitle: 'Intro to Machine Learning',
    module: 'foundations',
    moduleLabel: 'Foundations & Preprocessing',
    batch: 'part1',
    readMinutes: 10,
    topicsCovered: [
      'What is ML & formal definition',
      'ML vs. traditional programming',
      '3 categories: Supervised, Unsupervised, Reinforcement Learning',
      'ML workflow overview',
      'Real-world applications (Banking, E-commerce, Manufacturing)',
    ],
    coreConcepts: [
      {
        heading: 'What is Machine Learning?',
        summary:
          'Machine Learning (ML) is a subfield of Artificial Intelligence where computer systems automatically discover patterns from historical data to make predictions or decisions on new, unseen data without being explicitly programmed with step-by-step rules.',
        bullets: [
          'Formal Definition (Tom Mitchell, 1997): A computer program is said to learn from experience (E) with respect to some class of tasks (T) and performance measure (P), if its performance at tasks in T, as measured by P, improves with experience E.',
          'Example Breakdown: In email spam filtering, T = classifying emails as spam or not spam, E = reading thousands of labeled emails, and P = percentage of emails correctly classified.',
          'Why ML Matters: Many real-world problems (fraud detection, image recognition, speech, churn) have thousands of interacting factors where hand-written if/else rules quickly become brittle and impossible to maintain.',
        ],
      },
      {
        heading: 'ML vs. Traditional Programming',
        bullets: [
          'Traditional Programming: You provide Data + Explicit Rules (code) -> the computer produces Answers/Output. Example: GST tax calculator where rules never shift unless legislation changes.',
          'Machine Learning: You provide Data + Historical Answers (labels) -> the algorithm learns the Rules (model weights/patterns). Later, you feed new Data into that model to predict new Answers.',
          'Core Shift: Engineers move from coding business logic manually to curating quality data, selecting suitable algorithms, evaluating generalization, and maintaining model performance as the world changes.',
        ],
      },
      {
        heading: 'The 3 Core Categories of Machine Learning',
        bullets: [
          'Supervised Learning: Trains on labeled data (input features X paired with known target y). Used for prediction tasks. Two subtypes: Regression (continuous numeric target like house price) and Classification (discrete category like Spam vs. Ham).',
          'Unsupervised Learning: Trains on unlabeled data (only features X, no target y). Discovers hidden structure, natural groupings, or lower-dimensional representations. Common tasks: Clustering (K-Means customer segmentation), Dimensionality Reduction (PCA), Association Rules (market basket analysis).',
          'Reinforcement Learning (RL): An agent interacts with an environment, takes actions, receives rewards or penalties, and learns a policy that maximizes cumulative long-term reward. Examples: game-playing bots, warehouse robotics, dynamic ad bidding, autonomous navigation.',
        ],
      },
      {
        heading: 'End-to-End ML Workflow Overview',
        bullets: [
          '1. Problem Framing & Data Collection: Define the measurable business objective, target variable, and gather raw data from databases, CSVs, APIs, or sensors.',
          '2. Data Preprocessing & EDA: Clean missing values, fix duplicates, handle outliers, explore distributions and correlations, encode categories, and scale numerical features.',
          '3. Modeling & Training: Split data into train/validation/test sets, pick candidate algorithms (starting with a simple baseline), and fit models on training data.',
          '4. Evaluation & Tuning: Measure performance on unseen data using task-specific metrics (RMSE/R² for regression; F1/ROC-AUC for classification) and tune hyperparameters.',
          '5. Deployment & Monitoring: Serve the trained pipeline behind an API or batch job, monitor data drift and prediction accuracy over time, and retrain periodically.',
        ],
      },
      {
        heading: 'Real-World Industry Applications',
        bullets: [
          'Banking — Credit Scoring & Fraud Detection: Supervised classifiers analyze income, repayment history, credit utilization, and transaction velocity to predict loan default risk (binary classification) or flag fraudulent card swipes in milliseconds.',
          'E-Commerce — Product Recommendations: Combines supervised ranking and unsupervised collaborative filtering on browsing history, cart additions, and purchase affinity to surface personalized products that lift conversion and basket size.',
          'Manufacturing — Predictive Maintenance: Sensor streams (vibration, temperature, acoustic pressure, RPM) feed regression and classification models to estimate Remaining Useful Life (RUL) or alert engineers before a turbine fails, minimizing costly unplanned downtime.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Traditional Programming',
        expression: 'Data + Explicit Rules  -->  Output',
        meaning: 'Human engineers write deterministic logic directly.',
      },
      {
        label: 'Machine Learning',
        expression: 'Data + Historical Outputs  -->  Learned Model (f)  -->  New Predictions',
        meaning: 'Algorithm infers mapping function y_hat = f(X) from examples.',
      },
      {
        label: 'Mitchell Learning Framework',
        expression: 'Improve Performance (P) on Task (T) with Experience (E)',
        meaning: 'Evaluation must be measurable and tied to unseen data.',
      },
    ],
    comparisonTable: {
      title: 'Supervised vs. Unsupervised vs. Reinforcement Learning',
      headers: ['Dimension', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning'],
      rows: [
        ['Training Data', 'Labeled (X and y provided)', 'Unlabeled (only X provided)', 'Sequential interaction (states, actions, rewards)'],
        ['Primary Goal', 'Predict outcome y for unseen X', 'Discover hidden structure or patterns', 'Learn optimal policy to maximize cumulative reward'],
        ['Feedback Signal', 'Direct ground-truth error per row', 'No explicit target label', 'Delayed reward or penalty signal'],
        ['Typical Tasks', 'Regression, Classification', 'Clustering, PCA, Anomaly Detection', 'Control, Games, Robotics, Recommendation'],
        ['Example Algorithms', 'Linear/Logistic Regression, RF, SVM, XGBoost', 'K-Means, DBSCAN, PCA, Hierarchical Clustering', 'Q-Learning, Deep Q-Networks, PPO'],
        ['Business Example', 'Loan default prediction, house pricing', 'Customer segmentation, topic modeling', 'Warehouse robot pathing, dynamic pricing'],
      ],
    },
    codeExample: {
      title: 'First End-to-End Supervised ML Workflow (Iris Classification)',
      description: 'Demonstrates the full Data -> Preprocessing -> Modeling -> Evaluation loop in scikit-learn.',
      libraries: ['pandas', 'scikit-learn'],
      code: `import pandas as pd
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

# 1. DATA: Load built-in labeled dataset into a readable DataFrame
iris = load_iris(as_frame=True)
df = iris.frame
X = df[iris.feature_names]           # Independent variables (measurements)
y = df["target"]                     # Dependent variable (species 0, 1, 2)
print("Dataset shape:", df.shape)
print("Class distribution:\\n", y.value_counts().sort_index())

# 2. PREPROCESSING: Split before scaling so test info never leaks into training
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y  # Keep class balance identical
)
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)        # Learn mean & std on train ONLY
X_test_scaled = scaler.transform(X_test)              # Apply same transformation to test

# 3. MODELING: Train a simple, interpretable baseline classifier
model = LogisticRegression(max_iter=200)
model.fit(X_train_scaled, y_train)

# 4. EVALUATION: Check generalization on unseen test rows
y_pred = model.predict(X_test_scaled)
print(f"Test Accuracy: {accuracy_score(y_test, y_pred):.3f}")
print("\\nClassification Report:\\n", classification_report(y_test, y_pred, target_names=iris.target_names))`,
    },
    interviewTip: {
      tipTitle: 'When should you NOT use Machine Learning?',
      tipBody:
        'Start with the simplest deterministic rule or SQL heuristic when business rules are exact, static, and fully known (e.g., invoice tax math), or when you have too little quality data to generalize. Interviewers value candidates who know ML carries maintenance, data drift, and explainability costs.',
      commonMistake:
        'Confusing training accuracy with real-world readiness. A workflow is incomplete if you report scores only on the data used to train the model.',
    },
  },
  {
    number: 2,
    id: 'session-2',
    title: 'Session 2 – Core ML Concepts',
    shortTitle: 'Core ML Concepts',
    module: 'foundations',
    moduleLabel: 'Foundations & Preprocessing',
    batch: 'part1',
    readMinutes: 12,
    topicsCovered: [
      'Features & labels (independent vs. dependent variables)',
      'Dataset splitting (train / validation / test sets)',
      'Overfitting (definition, real examples, why it happens)',
      'Underfitting & causes',
      'Simple vs. complex models',
      'Bias–variance tradeoff & impact on predictions',
    ],
    interactiveWidget: 'bias-variance',
    coreConcepts: [
      {
        heading: 'Features & Labels (Variables Terminology)',
        bullets: [
          'Features (X — Independent Variables / Predictors / Inputs): Measurable attributes describing each observation (row). Example: Square footage, number of bedrooms, location, and house age.',
          'Label (y — Dependent Variable / Target / Output): The quantity or category we want the model to predict. Example: Sale price (regression) or whether the customer churned (classification).',
          'Matrix Convention: X is a 2D matrix of shape (n_samples, n_features), written with an uppercase X. y is a 1D vector of shape (n_samples,), written with a lowercase y.',
        ],
      },
      {
        heading: 'Dataset Splitting: Train, Validation, and Test Sets',
        bullets: [
          'Training Set (typically 60%–80%): The only data the algorithm learns weights/parameters from.',
          'Validation Set (typically 10%–20%): Used during development to compare algorithms, tune hyperparameters (like tree depth or regularization strength), and decide early stopping.',
          'Test Set (typically 10%–20%): Locked away until the very end. Provides an unbiased estimate of final real-world generalization performance. Never tune hyperparameters on the test set.',
          'Stratification: For classification problems—especially imbalanced ones—use stratify=y so every split maintains the exact same class proportions.',
          'Time-Series Warning: Never randomly shuffle time-ordered data; split chronologically so future values never leak into past training.',
        ],
      },
      {
        heading: 'Overfitting vs. Underfitting',
        bullets: [
          'Underfitting (High Bias): The model is too simple to capture the underlying pattern. Both training error AND test error are high. Causes: too few features, overly strong regularization, insufficient training time, or linear model on strongly non-linear data.',
          'Overfitting (High Variance): The model memorizes noise and random quirks in the training set rather than learning the general signal. Training error is very low, but validation/test error is high. Real example: A depth-30 decision tree scoring 100% on past loan applications but failing badly on next month’s applicants; or fitting a degree-15 polynomial curve through 12 noisy house prices.',
          'Good Fit (Balanced): Low training error AND similarly low validation/test error, generalizing smoothly to unseen examples.',
        ],
      },
      {
        heading: 'Simple vs. Complex Models & The Bias–Variance Tradeoff',
        bullets: [
          'Bias: Error from overly strong or erroneous assumptions in the model. High bias causes systematic under- or over-prediction (underfitting). Simple models (e.g., Linear Regression, shallow Decision Stump) have higher bias.',
          'Variance: Error from sensitivity to small fluctuations in the training set. If you draw a new random sample of training rows, a high-variance model changes dramatically (overfitting). Complex models (e.g., deep trees, high-degree polynomials, unregularized KNN with k=1) have higher variance.',
          'Irreducible Error: Noise inherent in the data itself (unmeasured variables, sensor noise). No model can eliminate this term.',
          'The Tradeoff: Increasing model complexity usually reduces bias while increasing variance. The goal is to land at the U-shaped minimum of Total Test Error — not minimum training error.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Total Expected Test Error Decomposition',
        expression: 'Total Error = Bias² + Variance + Irreducible Noise',
        meaning: 'Optimal generalization balances Bias² and Variance at the lowest total error point.',
      },
      {
        label: 'Overfitting Gap Heuristic',
        expression: 'Generalization Gap = Test Error - Train Error',
        meaning: 'A large positive gap signals overfitting (high variance); both errors high signals underfitting (high bias).',
      },
    ],
    comparisonTable: {
      title: 'Underfitting vs. Good Fit vs. Overfitting Diagnostics',
      headers: ['Symptom', 'Underfitting (High Bias)', 'Good Fit (Balanced)', 'Overfitting (High Variance)'],
      rows: [
        ['Training Score', 'Low (high train error)', 'High (low train error)', 'Very High / near 100%'],
        ['Validation / Test Score', 'Low (high test error)', 'High (close to train score)', 'Significantly lower than train'],
        ['Model Complexity', 'Too simple', 'Matched to data complexity', 'Too complex for dataset size'],
        ['Primary Remedies', 'Add features, reduce regularization, use richer model', 'Keep model; monitor drift in production', 'More data, regularization, pruning, CV, simpler model'],
        ['Classic Example', 'Linear line on curved parabola', 'Degree-2 fit on noisy quadratic', 'Degree-15 polynomial through 15 points'],
      ],
    },
    codeExample: {
      title: 'Proper 3-Way Train / Validation / Test Split + Diagnosing Fit',
      description: 'Splits California housing or synthetic data cleanly into 60/20/20 and compares shallow vs. deep decision trees.',
      libraries: ['numpy', 'pandas', 'scikit-learn'],
      code: `import numpy as np
import pandas as pd
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import mean_squared_error

# Create a synthetic non-linear dataset (500 rows, 5 features)
X, y = make_regression(n_samples=500, n_features=5, noise=25.0, random_state=42)
X_df = pd.DataFrame(X, columns=[f"feat_{i}" for i in range(1, 6)])

# Step 1: Hold out 20% as the FINAL untouched test set (80% remains)
X_temp, X_test, y_temp, y_test = train_test_split(
    X_df, y, test_size=0.20, random_state=42
)

# Step 2: Split the remaining 80% into 60% train and 20% validation (0.25 * 0.80 = 0.20)
X_train, X_val, y_train, y_val = train_test_split(
    X_temp, y_temp, test_size=0.25, random_state=42
)
print(f"Split sizes -> Train: {len(X_train)}, Val: {len(X_val)}, Test: {len(X_test)}")

# Compare model complexity to observe Underfitting -> Good Fit -> Overfitting
for depth in [1, 4, None]:
    tree = DecisionTreeRegressor(max_depth=depth, random_state=42)
    tree.fit(X_train, y_train)
    train_rmse = np.sqrt(mean_squared_error(y_train, tree.predict(X_train)))
    val_rmse = np.sqrt(mean_squared_error(y_val, tree.predict(X_val)))
    label = "Unbounded" if depth is None else str(depth)
    print(f"max_depth={label:<9} | Train RMSE: {train_rmse:6.2f} | Val RMSE: {val_rmse:6.2f}")

# Only after selecting the best depth from validation do we evaluate X_test
best_model = DecisionTreeRegressor(max_depth=4, random_state=42).fit(X_train, y_train)
test_rmse = np.sqrt(mean_squared_error(y_test, best_model.predict(X_test)))
print(f"\\nFinal untouched Test RMSE (depth=4): {test_rmse:.2f}")`,
    },
    interviewTip: {
      tipTitle: 'How do you fix high variance vs. high bias in interviews?',
      tipBody:
        'Always diagnose first using train vs. validation curves! For high variance (overfitting), gather more training data, add regularization, prune trees, reduce features, or use bagging (Random Forest). For high bias (underfitting), engineer richer features, reduce regularization, increase model capacity, or use boosting.',
      commonMistake:
        'Adding more rows of data when a model is severely underfitting. If a straight line cannot bend to fit a curve, collecting 10x more points will still leave a high-bias straight line.',
    },
  },
  {
    number: 3,
    id: 'session-3',
    title: 'Session 3 – Data Preprocessing (Part 1: Missing Values & Encoding)',
    shortTitle: 'Preprocessing Pt. 1: Cleaning & Encoding',
    module: 'foundations',
    moduleLabel: 'Foundations & Preprocessing',
    batch: 'part1',
    readMinutes: 13,
    topicsCovered: [
      'Why preprocessing is essential',
      'Handling missing values (drop vs. impute: mean/median/mode/constant)',
      'Encoding categorical variables (Label, One-Hot, Ordinal Encoding)',
      'Practical lab: Cleaning a mixed-type dataset',
    ],
    coreConcepts: [
      {
        heading: 'Why Preprocessing Is Essential',
        bullets: [
          'Garbage In, Garbage Out (GIGO): Most ML algorithms require clean, purely numerical matrices with no NaN values. Poor preprocessing damages performance far more than choosing a slightly worse algorithm.',
          'Preventing Data Leakage: Every statistic used for imputation (mean, median, mode) or encoding categories MUST be fit strictly on the training set and only transformed onto validation/test sets.',
        ],
      },
      {
        heading: 'Handling Missing Values: Drop vs. Impute',
        bullets: [
          'Row Deletion (dropna rows): Safe only when missingness is rare (< 5% of rows) AND Missing Completely At Random (MCAR). Wastes signal if many rows have one blank field.',
          'Column Deletion (drop column): Reasonable when a column is mostly empty (commonly > 60%–70% missing) and carries little predictive signal.',
          'Mean Imputation: Good for symmetric, approximately normal numerical columns with few outliers. Distorted by extreme skew or outliers.',
          'Median Imputation: Preferred default for skewed numeric features (e.g., income, home price, medical bills) because extreme values do not pull the median.',
          'Mode (Most Frequent) Imputation: Standard choice for categorical columns (e.g., City, Department) when missingness is small.',
          'Constant / Indicator Imputation: Fill categorical NaNs with "Unknown" or numeric NaNs with a placeholder plus a binary "is_missing" flag when missingness itself is informative (e.g., missing credit score = no credit history).',
        ],
      },
      {
        heading: 'Encoding Categorical Variables',
        bullets: [
          'Label Encoding: Maps each category to an integer (0, 1, 2, ...). Use primarily for the target variable (y) in classification. Avoid for nominal input features in linear/distance models because it falsely implies ordering (e.g., Pune=2 > Mumbai=1 > Delhi=0).',
          'Ordinal Encoding: Maps categories with a TRUE natural order to ranked integers (e.g., Low=0, Medium=1, High=2, or Bachelor=1, Master=2, PhD=3). Preserves rank without exploding column count.',
          'One-Hot Encoding (OHE): Creates one binary (0/1) column per category. Best for nominal (unordered) features like City, Color, or Payment Method. Use drop="first" (or drop_first=True) for linear regression to avoid the Dummy Variable Trap (perfect multicollinearity). Use handle_unknown="ignore" in sklearn to avoid crashing on unseen test categories.',
        ],
      },
    ],
    formulas: [
      {
        label: 'One-Hot Column Rule (Linear Models)',
        expression: 'Encoded Columns = k - 1  (when drop="first" is enabled)',
        meaning: 'If a feature has k categories, k-1 binary columns prevent exact linear dependence with the intercept.',
      },
      {
        label: 'Missingness Percentage Check',
        expression: 'Missing % = (Count of NaN in column / Total rows) * 100',
        meaning: 'Inspect missingness before deciding between imputation and column removal.',
      },
    ],
    comparisonTable: {
      title: 'Categorical Encoding Methods Compared',
      headers: ['Method', 'Best For', 'Preserves Order?', 'Increases Columns?', 'Watch Out For'],
      rows: [
        ['Label Encoding', 'Target label y (classification)', 'Imposes arbitrary order', 'No (1 column)', 'Misleading numeric distance in linear/KNN/SVM models'],
        ['Ordinal Encoding', 'Ordered features (Low/Med/High)', 'Yes (explicit list)', 'No (1 column)', 'Assumes equal spacing between adjacent ranks'],
        ['One-Hot Encoding', 'Unordered nominal features (low cardinality)', 'No (neutral)', 'Yes (+k or k-1 cols)', 'High cardinality explodes dimensions; use drop="first" for OLS'],
      ],
    },
    codeExample: {
      title: 'Mixed-Type Dataset Cleaning Pipeline (Leak-Free)',
      description: 'Cleans numeric, ordinal, and nominal columns using ColumnTransformer and Pipeline so fit() only sees training data.',
      libraries: ['numpy', 'pandas', 'scikit-learn'],
      code: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import OneHotEncoder, OrdinalEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline

# Build a realistic mixed-type dataset with missing values
df = pd.DataFrame({
    "age": [25, 32, np.nan, 45, 29, 51, np.nan, 38],
    "salary": [42000, 58000, 61000, 180000, np.nan, 95000, 54000, 72000],  # Skewed (180k)
    "city": ["Mumbai", "Pune", np.nan, "Delhi", "Pune", "Mumbai", "Delhi", "Pune"],
    "education": ["Bachelor", "Master", "PhD", "Bachelor", np.nan, "Master", "Bachelor", "PhD"],
    "bought": [0, 1, 1, 1, 0, 1, 0, 1],
})

X = df.drop(columns=["bought"])
y = df["bought"]

# Split FIRST to prevent imputation/encoding leakage from test rows
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

# Define column groups by semantic type
numeric_cols = ["age", "salary"]
nominal_cols = ["city"]
ordinal_cols = ["education"]
education_order = [["Bachelor", "Master", "PhD"]]  # Explicit domain order

# Separate pipelines for each column type
num_pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="median")),   # Median resists the 180k salary outlier
])
nom_pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("ohe", OneHotEncoder(drop="first", handle_unknown="ignore", sparse_output=False)),
])
ord_pipe = Pipeline([
    ("imputer", SimpleImputer(strategy="most_frequent")),
    ("ord", OrdinalEncoder(categories=education_order)),
])

preprocessor = ColumnTransformer(transformers=[
    ("num", num_pipe, numeric_cols),
    ("nom", nom_pipe, nominal_cols),
    ("ord", ord_pipe, ordinal_cols),
])

# Fit ONLY on training data, then transform test data
X_train_clean = preprocessor.fit_transform(X_train)
X_test_clean = preprocessor.transform(X_test)

feature_names = preprocessor.get_feature_names_out()
print("Transformed Train Table:")
print(pd.DataFrame(X_train_clean, columns=feature_names).round(2))
print("\\nAny NaNs left in train?", np.isnan(X_train_clean).any())
print("Any NaNs left in test?", np.isnan(X_test_clean).any())`,
    },
    interviewTip: {
      tipTitle: 'Mean vs. Median — Which should you impute by default?',
      tipBody:
        'Use median whenever a feature is skewed or may contain outliers (income, price, wait time, counts). Use mean only when the distribution is symmetric and outlier-free. Mention adding a binary missing-indicator column when the absence of data itself carries predictive meaning.',
      commonMistake:
        'Calling df.fillna(df.mean()) or pd.get_dummies(df) on the entire DataFrame BEFORE train_test_split. That leaks test distribution information into training and breaks in production when a new unseen category arrives.',
    },
  },
  {
    number: 4,
    id: 'session-4',
    title: 'Session 4 – Data Preprocessing (Part 2: Scaling, Selection, Outliers)',
    shortTitle: 'Preprocessing Pt. 2: Scaling & Outliers',
    module: 'foundations',
    moduleLabel: 'Foundations & Preprocessing',
    batch: 'part1',
    readMinutes: 14,
    topicsCovered: [
      'Feature scaling (StandardScaler, MinMaxScaler, when required)',
      'Feature selection (correlation-based, RFE, tree-based importance)',
      'Outlier detection & handling (IQR, Z-score)',
      'Practical lab: Scaling + selection + cleaning pipeline',
    ],
    coreConcepts: [
      {
        heading: 'Feature Scaling: StandardScaler vs. MinMaxScaler',
        bullets: [
          'Why Scale? Distance-based and gradient-based models treat larger numeric magnitudes as more important. For example, salary (50,000) will completely dominate age (30) inside Euclidean distance calculations if unscaled.',
          'StandardScaler (Z-score Standardization): Centers each feature to mean = 0 and standard deviation = 1. Does NOT bound output to [0, 1], handles mild outliers better than MinMaxScaler, and is the standard default for Linear/Logistic Regression, SVM, KNN, PCA, and Neural Networks.',
          'MinMaxScaler (Normalization): Rescales values strictly into [0, 1]. Great when bounded ranges are needed (image pixels, neural network inputs) and data has few outliers. Highly sensitive to extreme outliers because a single spike compresses every normal point near 0.',
          'When Scaling Is NOT Required: Tree-based algorithms (Decision Trees, Random Forest, Gradient Boosting, XGBoost) split on rank/thresholds of one feature at a time, so monotonic scaling does not change their splits.',
        ],
      },
      {
        heading: 'Feature Selection Methods',
        bullets: [
          'Filter Method — Correlation-Based: Quickly measure Pearson/Spearman correlation between features and target (keep strong predictors) and between pairs of features (drop redundant collinear pairs with |r| > 0.85–0.90). Fast and model-agnostic.',
          'Wrapper Method — RFE (Recursive Feature Elimination): Repeatedly trains an estimator (e.g., Logistic Regression or Random Forest), drops the weakest feature each round, and stops at the desired k features. More accurate than correlation alone, but computationally heavier.',
          'Embedded Method — Tree-Based Feature Importance: Models like Random Forest report feature_importances_ based on average impurity reduction (Gini/MSE drop) across all trees. Captures non-linear interactions automatically.',
        ],
      },
      {
        heading: 'Outlier Detection & Handling (IQR vs. Z-Score)',
        bullets: [
          'IQR Method (Interquartile Range): Non-parametric (makes no normality assumption). Compute Q1 (25th percentile), Q3 (75th percentile), and IQR = Q3 - Q1. Points below Q1 - 1.5*IQR or above Q3 + 1.5*IQR are flagged as outliers.',
          'Z-Score Method: Assumes roughly normal (bell-shaped) data. Computes how many standard deviations a point sits from the mean. Commonly flags points where |Z| > 3.',
          'Handling Options: (1) Investigate first — is it a data-entry typo (age = 250) or a genuine signal (fraud transaction)? (2) Cap/Winsorize to fence limits to keep row count intact. (3) Log-transform right-skewed positive columns (np.log1p). (4) Drop row only if verified corrupted. (5) Use robust models (Trees, Huber Regressor, RobustScaler).',
        ],
      },
    ],
    formulas: [
      {
        label: 'StandardScaler (Z-Score)',
        expression: 'x_scaled = (x - mean) / std',
        meaning: 'Resulting feature has mean = 0 and standard deviation = 1.',
      },
      {
        label: 'MinMaxScaler',
        expression: 'x_scaled = (x - x_min) / (x_max - x_min)',
        meaning: 'Maps training minimum to 0 and maximum to 1.',
      },
      {
        label: 'IQR Outlier Fences',
        expression: 'IQR = Q3 - Q1   |   Lower = Q1 - 1.5 * IQR   |   Upper = Q3 + 1.5 * IQR',
        meaning: 'Works on skewed distributions without assuming normality.',
      },
      {
        label: 'Z-Score Outlier Rule',
        expression: 'Z = (x - mean) / std   |   Flag if |Z| > 3',
        meaning: 'Effective for approximately Gaussian distributions (~99.7% inside ±3 std).',
      },
    ],
    comparisonTable: {
      title: 'StandardScaler vs. MinMaxScaler vs. RobustScaler',
      headers: ['Scaler', 'Output Range', 'Outlier Sensitivity', 'Assumes Normality?', 'Best Algorithms'],
      rows: [
        ['StandardScaler', 'Unbounded (mean 0, std 1)', 'Moderate', 'Works best on bell-shaped', 'SVM, Logistic/Linear Reg, KNN, PCA'],
        ['MinMaxScaler', 'Strictly [0, 1] (default)', 'High (single outlier squishes data)', 'No', 'Neural Nets, KNN (clean bounded data), Images'],
        ['RobustScaler', 'Unbounded (median 0, IQR 1)', 'Low (uses median & IQR)', 'No', 'Skewed data with heavy outliers + linear/SVM'],
      ],
    },
    codeExample: {
      title: 'Outlier Capping (IQR) + Scaling + Feature Selection Pipeline',
      description: 'Detects outliers via IQR & Z-score, caps safely on training bounds, scales features, and compares correlation, RFE, and tree importances.',
      libraries: ['numpy', 'pandas', 'scikit-learn'],
      code: `import numpy as np
import pandas as pd
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.feature_selection import RFE
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline

# Load real numeric dataset
data = load_breast_cancer(as_frame=True)
X = data.data.iloc[:, :10].copy()   # Use first 10 features for readable output
y = data.target

# Split BEFORE computing outlier fences, scalers, or feature importances
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# 1. IQR Outlier Detection & Capping (learned strictly from X_train)
def cap_iqr(train_df, test_df, cols, factor=1.5):
    tr, te = train_df.copy(), test_df.copy()
    for col in cols:
        q1, q3 = tr[col].quantile(0.25), tr[col].quantile(0.75)
        iqr = q3 - q1
        low, high = q1 - factor * iqr, q3 + factor * iqr
        n_out = ((tr[col] < low) | (tr[col] > high)).sum()
        if n_out > 0:
            print(f"IQR capped {n_out:2d} outliers in '{col}' [{low:.2f}, {high:.2f}]")
        tr[col] = tr[col].clip(low, high)
        te[col] = te[col].clip(low, high)  # Reuse train fences on test set
    return tr, te

X_train_cap, X_test_cap = cap_iqr(X_train, X_test, X_train.columns)

# Quick Z-score check on raw train 'mean area'
col_z = (X_train["mean area"] - X_train["mean area"].mean()) / X_train["mean area"].std()
print(f"\\nZ-score (|Z|>3) outliers in 'mean area': {(col_z.abs() > 3).sum()}")

# 2. Correlation-Based Feature Ranking with target
corrs = X_train_cap.apply(lambda c: c.corr(y_train)).abs().sort_values(ascending=False)
print("\\nTop 5 by |Correlation| with target:\\n", corrs.head(5).round(3))

# 3. Pipeline combining StandardScaler + RFE + Logistic Regression
rfe_pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("rfe", RFE(estimator=LogisticRegression(max_iter=500), n_features_to_select=5)),
    ("clf", LogisticRegression(max_iter=500)),
])
rfe_pipeline.fit(X_train_cap, y_train)
selected_rfe = X_train_cap.columns[rfe_pipeline.named_steps["rfe"].support_].tolist()
print("\\nRFE Selected 5 Features:", selected_rfe)
print(f"Pipeline Test Accuracy: {rfe_pipeline.score(X_test_cap, y_test):.3f}")

# 4. Tree-Based Feature Importance (no scaling needed for RF)
rf = RandomForestClassifier(n_estimators=200, random_state=42).fit(X_train_cap, y_train)
rf_imp = pd.Series(rf.feature_importances_, index=X_train_cap.columns).sort_values(ascending=False)
print("\\nTop 5 by Random Forest Importance:\\n", rf_imp.head(5).round(3))`,
    },
    interviewTip: {
      tipTitle: 'Why must you NEVER delete all outliers blindly?',
      tipBody:
        'In fraud detection, cyber intrusion, medical emergencies, or VIP customer spend, the outlier IS the exact event you want to predict! Always investigate domain validity before capping or dropping. Also remember: never drop outliers from the test set just to boost your validation metric.',
      commonMistake:
        'Fitting StandardScaler on the full dataset before train_test_split, or applying scaling to tree-based models thinking it improves Random Forest accuracy.',
    },
  },
  {
    number: 5,
    id: 'session-5',
    title: 'Session 5 – Regression Algorithms (Part 1: Foundations)',
    shortTitle: 'Regression Pt. 1: Simple Linear',
    module: 'regression',
    moduleLabel: 'Regression & Regularization',
    batch: 'part1',
    readMinutes: 12,
    topicsCovered: [
      'What is regression & when to use it',
      'Linear Regression assumptions (LINE + no multicollinearity)',
      'Simple Linear Regression & relationship between two variables',
      'Formula y = mx + c & cost function (MSE / OLS)',
      'Visualizing regression line',
    ],
    coreConcepts: [
      {
        heading: 'What Is Regression & When to Use It?',
        bullets: [
          'Regression is a supervised learning task where the target variable (y) is continuous and numerical (e.g., house price, monthly sales revenue, blood pressure, battery life, temperature).',
          'Simple Linear Regression (SLR) models the straight-line relationship between ONE independent feature (x) and ONE continuous target (y).',
        ],
      },
      {
        heading: 'The Key Assumptions of Linear Regression (Remember: L-I-N-E)',
        bullets: [
          'Linearity: The true relationship between predictors X and target y is linear (straight line in SLR, hyperplane in MLR).',
          'Independence: Residuals (errors) are independent of one another — no autocorrelation (important for time series).',
          'Normality of Residuals: Prediction errors should be roughly normally distributed around zero (critical for p-values and confidence intervals).',
          'Equal Variance (Homoscedasticity): Residuals have constant spread across all predicted values. If error spread fans out into a cone shape (heteroscedasticity), predictions become unreliable.',
          'No Extreme Outliers & Low Multicollinearity: Influential points tilt the fitted line sharply; collinear predictors destabilize weights (covered in Session 6).',
        ],
      },
      {
        heading: 'Understanding y = mx + c and the Cost Function',
        bullets: [
          'Slope (m or β1): The expected change in y when x increases by 1 unit. Example: if price = 5000 * sqft + 200000, every extra sq. ft. adds ₹5,000 to predicted price.',
          'Intercept (c or β0): The predicted value of y when x = 0. Always check whether x = 0 is physically meaningful before interpreting the intercept literally.',
          'Cost Function (Mean Squared Error / OLS): Finds the single unique pair (m, c) that minimizes the average squared vertical distance between actual points (y_i) and the regression line (y_hat_i). Squaring ensures positive and negative errors do not cancel out and penalizes large mistakes heavily.',
        ],
      },
    ],
    formulas: [
      {
        label: 'Simple Linear Regression Equation',
        expression: 'y_hat = m * x + c   (equivalently: y_hat = b0 + b1 * x)',
        meaning: 'b1 (m) is the slope; b0 (c) is the y-intercept.',
      },
      {
        label: 'OLS Cost Function (MSE)',
        expression: 'J(m, c) = (1 / n) * sum( (y_i - y_hat_i)² )',
        meaning: 'Minimizing J finds the best-fitting line (Ordinary Least Squares).',
      },
      {
        label: 'Closed-Form Optimal Slope',
        expression: 'm = sum( (x_i - x_mean) * (y_i - y_mean) ) / sum( (x_i - x_mean)² )',
        meaning: 'Ratio of sample covariance(x, y) to sample variance(x).',
      },
      {
        label: 'Closed-Form Optimal Intercept',
        expression: 'c = y_mean - m * x_mean',
        meaning: 'Guarantees the OLS line always passes directly through (x_mean, y_mean).',
      },
    ],
    comparisonTable: {
      title: 'Regression vs. Classification',
      headers: ['Aspect', 'Regression', 'Classification'],
      rows: [
        ['Target Variable (y)', 'Continuous numeric quantity', 'Discrete category / class label'],
        ['Example Questions', 'How much? How many? What temperature?', 'Yes/No? Which class? Fraud or legitimate?'],
        ['Output Form', 'Real number (e.g., 42.7, ₹85.2L)', 'Class label or probability [0, 1]'],
        ['Baseline Model', 'Linear Regression', 'Logistic Regression'],
        ['Key Metrics', 'MAE, MSE, RMSE, R²', 'Accuracy, Precision, Recall, F1, ROC-AUC'],
      ],
    },
    codeExample: {
      title: 'Simple Linear Regression + Scatter & Fitted Line Plot',
      description: 'Fits SLR on synthetic study-hours vs. exam-score data, prints learned slope & intercept, verifies closed-form math, and plots the regression line.',
      libraries: ['numpy', 'matplotlib', 'scikit-learn'],
      code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

# Generate reproducible data: Hours studied -> Exam score
rng = np.random.default_rng(42)
hours = np.linspace(1, 10, 60)
scores = 7.5 * hours + 22 + rng.normal(0, 5.5, size=60)
X = hours.reshape(-1, 1)  # sklearn requires a 2D feature matrix

X_train, X_test, y_train, y_test = train_test_split(
    X, scores, test_size=0.2, random_state=42
)

# Train Simple Linear Regression (OLS)
model = LinearRegression()
model.fit(X_train, y_train)

slope = model.coef_[0]
intercept = model.intercept_
print(f"Learned Equation: Score = {slope:.2f} * Hours + {intercept:.2f}")

# Predict on test set and measure error
y_pred = model.predict(X_test)
print(f"Test MSE: {mean_squared_error(y_test, y_pred):.2f}")
print(f"Test R² : {r2_score(y_test, y_pred):.3f}")

# Visualize data points + fitted regression line
plt.figure(figsize=(8, 5))
plt.scatter(X_train, y_train, color="#475569", alpha=0.7, label="Train Data")
plt.scatter(X_test, y_test, color="#0B57D0", marker="D", label="Test Data")
line_x = np.linspace(1, 10, 100).reshape(-1, 1)
plt.plot(line_x, model.predict(line_x), color="#DC2626", linewidth=2.2, label="OLS Regression Line")
plt.title("Simple Linear Regression: Study Hours vs. Exam Score")
plt.xlabel("Hours Studied")
plt.ylabel("Exam Score")
plt.legend()
plt.grid(alpha=0.25)
plt.tight_layout()
plt.show()`,
    },
    interviewTip: {
      tipTitle: 'Does Linear Regression require normally distributed FEATURES (X)?',
      tipBody:
        'No! A classic misconception. Linear regression assumes normality of the RESIDUALS (errors), not of the input features X or target y themselves (though transforming heavily skewed features often improves linearity and homoscedasticity).',
      commonMistake:
        'Forgetting X.reshape(-1, 1) when fitting a single feature in scikit-learn, which raises a ValueError expecting a 2D array instead of 1D.',
    },
  },
  {
    number: 6,
    id: 'session-6',
    title: 'Session 6 – Regression Algorithms (Part 2: Multiple Linear Regression)',
    shortTitle: 'Regression Pt. 2: Multiple Linear',
    module: 'regression',
    moduleLabel: 'Regression & Regularization',
    batch: 'part1',
    readMinutes: 13,
    topicsCovered: [
      'Multiple inputs -> single output',
      'Matrix representation',
      'Coefficients & intercept interpretation',
      'Multicollinearity & detecting using VIF',
      'Hands-on: MLR + feature importance interpretation',
    ],
    coreConcepts: [
      {
        heading: 'Multiple Inputs -> Single Output & Matrix Form',
        bullets: [
          'Multiple Linear Regression (MLR) extends a straight line into a flat hyperplane in p-dimensional feature space, predicting y using p features simultaneously.',
          'Matrix Representation: Stacking all n observations into matrix X (with a leading column of 1s for the intercept) lets us compute all optimal weights in one vectorized equation — the Normal Equation.',
          'Computational Tradeoff: The Normal Equation (X^T X)^(-1) X^T y is exact, but inverting X^T X scales poorly when features exceed ~10,000 or when columns are collinear. Gradient Descent handles large feature matrices efficiently.',
        ],
      },
      {
        heading: 'Interpreting Coefficients & Intercept (Ceteris Paribus)',
        bullets: [
          'Holding All Else Constant: Each weight b_j measures the expected change in y for a +1 unit increase in feature x_j, WHILE holding every other feature constant.',
          'Scale Warning for Feature Importance: Raw coefficients cannot be compared directly across features with different units! A weight of 0.02 for annual income (dollars) can matter way more than a weight of 15 for number of bedrooms. To compare importance fairly, standardize X first so all weights reflect change per 1 standard deviation.',
        ],
      },
      {
        heading: 'Multicollinearity & VIF (Variance Inflation Factor)',
        bullets: [
          'What is Multicollinearity? When two or more independent features are strongly linearly correlated (e.g., House_Size_sqft and House_Size_sqm, or Age and Birth_Year).',
          'Why It Hurts: Prediction accuracy may still look fine, BUT coefficients become unstable, flip signs unexpectedly, explode in magnitude, and lose interpretability — standard errors blow up so p-values become unreliable.',
          'Detecting with VIF: Regress each feature x_j against all OTHER features and compute R²_j. VIF_j = 1 / (1 - R²_j). Rule of thumb: VIF = 1 (no correlation), 1–5 (moderate/acceptable), > 5 (investigate), > 10 (severe multicollinearity — drop, combine, or use Ridge/PCA).',
        ],
      },
    ],
    formulas: [
      {
        label: 'Multiple Linear Regression Equation',
        expression: 'y_hat = b0 + b1*x1 + b2*x2 + ... + bp*xp',
        meaning: 'Each coefficient b_j holds all other features constant.',
      },
      {
        label: 'Matrix Form & Normal Equation',
        expression: 'y_hat = X * beta   |   beta_hat = inverse(X^T * X) * X^T * y',
        meaning: 'X includes a column of 1s for the intercept b0.',
      },
      {
        label: 'Variance Inflation Factor (VIF)',
        expression: 'VIF_j = 1 / (1 - R²_j)',
        meaning: 'R²_j is the R² obtained when predicting feature x_j using all other features. VIF > 10 indicates severe multicollinearity.',
      },
    ],
    comparisonTable: {
      title: 'VIF Interpretation Guide',
      headers: ['VIF Value', 'Correlation Level', 'Recommended Action'],
      rows: [
        ['1.0', 'No linear correlation with other features', 'Keep feature as is'],
        ['1.0 – 5.0', 'Low to moderate correlation', 'Generally safe to keep'],
        ['5.0 – 10.0', 'High correlation', 'Investigate domain redundancy; check coefficient stability'],
        ['> 10.0', 'Severe multicollinearity', 'Drop redundant column, combine into ratio/sum, apply PCA, or use Ridge'],
      ],
    },
    codeExample: {
      title: 'Multiple Linear Regression, Standardized Importance & VIF Check',
      description: 'Fits MLR using sklearn & statsmodels, detects injected multicollinearity using VIF, and compares standardized feature importance.',
      libraries: ['numpy', 'pandas', 'scikit-learn', 'statsmodels'],
      code: `import numpy as np
import pandas as pd
import statsmodels.api as sm
from statsmodels.stats.outliers_influence import variance_inflation_factor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score

# Synthetic housing dataset with deliberate multicollinearity
rng = np.random.default_rng(42)
n = 300
sqft = rng.normal(1800, 450, n)
sqm = sqft * 0.0929 + rng.normal(0, 1.2, n)   # Redundant copy of sqft!
bedrooms = np.clip(np.round(sqft / 500 + rng.normal(0, 0.5, n)), 1, 6)
age = rng.integers(0, 40, n)
price = 320 * sqft + 15000 * bedrooms - 2800 * age + rng.normal(0, 35000, n)

df = pd.DataFrame({
    "sqft": sqft, "sqm": sqm, "bedrooms": bedrooms, "age": age, "price": price
})

# 1. Compute VIF for every predictor (include constant column for statsmodels!)
def compute_vif(frame):
    X_const = sm.add_constant(frame)
    vifs = [
        variance_inflation_factor(X_const.values, i + 1)
        for i in range(frame.shape[1])
    ]
    return pd.DataFrame({"feature": frame.columns, "VIF": np.round(vifs, 2)})

features_raw = df[["sqft", "sqm", "bedrooms", "age"]]
print("VIF BEFORE dropping 'sqm':")
print(compute_vif(features_raw))

# Drop redundant 'sqm' to fix severe multicollinearity
features_clean = df[["sqft", "bedrooms", "age"]]
print("\\nVIF AFTER dropping 'sqm':")
print(compute_vif(features_clean))

# 2. Split & Standardize so coefficients are directly comparable in magnitude
X_train, X_test, y_train, y_test = train_test_split(
    features_clean, df["price"], test_size=0.2, random_state=42
)
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)
X_test_s = scaler.transform(X_test)

mlr = LinearRegression().fit(X_train_s, y_train)
imp = pd.Series(mlr.coef_, index=features_clean.columns).sort_values(key=abs, ascending=False)
print("\\nStandardized Coefficients (price change per 1-SD increase):")
print(imp.round(1))
print(f"\\nTest R²: {r2_score(y_test, mlr.predict(X_test_s)):.3f}")`,
    },
    interviewTip: {
      tipTitle: 'Why must you add a constant column before calling variance_inflation_factor?',
      tipBody:
        'Statsmodels’ variance_inflation_factor computes uncentered R² if no intercept column is passed, producing wildly inflated fake VIF values! Always wrap features with sm.add_constant(X) and skip index 0 (the constant itself) when printing VIFs.',
      commonMistake:
        'Reading unstandardized regression coefficients as "feature importance." A large coefficient on a tiny-scale variable (e.g., 0.001–0.009) often has far less real impact than a small coefficient on a variable spanning 0–100,000.',
    },
  },
  {
    number: 7,
    id: 'session-7',
    title: 'Session 7 – Regression Model Evaluation',
    shortTitle: 'Regression Model Evaluation',
    module: 'regression',
    moduleLabel: 'Regression & Regularization',
    batch: 'part1',
    readMinutes: 12,
    topicsCovered: [
      'MSE, RMSE, MAE, R² score (and Adjusted R²)',
      'Residual plots & diagnostic shapes',
      'Interpreting errors in business units',
      'Overfitting detection via train vs. test metrics',
      'Hands-on: Comparing models using metrics',
    ],
    coreConcepts: [
      {
        heading: 'Core Regression Error Metrics',
        bullets: [
          'MAE (Mean Absolute Error): Average absolute gap between predictions and actuals. Same unit as y. Treats every error linearly, making it robust to outliers and very easy to explain to business stakeholders.',
          'MSE (Mean Squared Error): Average squared residual. Penalizes large mistakes quadratically. Hard to interpret directly because units are squared (e.g., dollars²), but ideal as a smooth differentiable loss function.',
          'RMSE (Root Mean Squared Error): Square root of MSE — back in the original unit of y! Always >= MAE; the larger the gap between RMSE and MAE, the bigger the outliers/large error spikes in your residuals.',
          'R² Score (Coefficient of Determination): Proportion of variance in y explained by the model relative to always predicting the simple mean. 1.0 = perfect fit, 0.0 = no better than predicting average y, negative = worse than predicting the average! Always increases (or stays flat) when adding random useless columns.',
          'Adjusted R²: Fixes R² by penalizing every extra feature that does not genuinely improve fit. Essential when comparing models with different numbers of predictors.',
        ],
      },
      {
        heading: 'Reading Residual Plots (Diagnostics)',
        bullets: [
          'Residual = Actual (y) - Predicted (y_hat). Plot residuals on the Y-axis against Predicted Values (y_hat) on the X-axis.',
          'Healthy Pattern: Random, structureless cloud centered symmetrically around horizontal line y = 0.',
          'Curved / U-Shape Pattern: Model missed a non-linear relationship -> try PolynomialFeatures or tree models.',
          'Funnel / Cone Shape (Heteroscedasticity): Error variance grows with prediction size -> try log-transforming y (log1p) or weighted least squares.',
          'Extreme Vertical Outliers: A few mislabeled or anomalous points pulling the line disproportionately.',
        ],
      },
      {
        heading: 'Detecting Overfitting via Metrics',
        bullets: [
          'Always compute MAE, RMSE, and R² on BOTH train and test sets side-by-side.',
          'If Train R² = 0.99 (RMSE = 2) while Test R² = 0.54 (RMSE = 48), your model is severely overfitting.',
          'If both Train R² = 0.35 and Test R² = 0.32, your model is underfitting.',
        ],
      },
    ],
    formulas: [
      {
        label: 'MAE (Mean Absolute Error)',
        expression: 'MAE = (1 / n) * sum( |y_i - y_hat_i| )',
        meaning: 'Original units; robust to large outlier errors.',
      },
      {
        label: 'MSE & RMSE',
        expression: 'MSE = (1 / n) * sum( (y_i - y_hat_i)² )   |   RMSE = sqrt(MSE)',
        meaning: 'RMSE returns errors to the original unit of y and heavily penalizes big misses.',
      },
      {
        label: 'R² (Coefficient of Determination)',
        expression: 'R² = 1 - ( sum((y_i - y_hat_i)²) / sum((y_i - y_mean)²) )',
        meaning: 'Measures fraction of variance explained compared to a flat mean baseline.',
      },
      {
        label: 'Adjusted R²',
        expression: 'Adj R² = 1 - ( (1 - R²) * (n - 1) / (n - p - 1) )',
        meaning: 'n = sample count, p = number of features. Drops if an added feature is pure noise.',
      },
    ],
    comparisonTable: {
      title: 'Regression Evaluation Metrics Compared',
      headers: ['Metric', 'Units', 'Outlier Sensitivity', 'Range (Ideal)', 'When to Prefer'],
      rows: [
        ['MAE', 'Same as y', 'Low (linear)', '0 to +∞ (0)', 'Business reporting, noisy data with outliers'],
        ['MSE', 'Squared units of y', 'Very High (quadratic)', '0 to +∞ (0)', 'Optimization loss function during training'],
        ['RMSE', 'Same as y', 'High (penalizes spikes)', '0 to +∞ (0)', 'When large errors are costly (e.g., ETA, demand)'],
        ['R²', 'Unitless (%)', 'High', '-∞ to 1.0 (1.0)', 'Explaining variance captured on a single model'],
        ['Adjusted R²', 'Unitless', 'High', '-∞ to 1.0 (1.0)', 'Comparing linear models with different feature counts'],
      ],
    },
    codeExample: {
      title: 'Comparing Regression Models + Residual Diagnostics Plot',
      description: 'Compares Linear Regression, shallow Decision Tree, and overfit deep Tree side-by-side on Train vs. Test metrics and plots residuals.',
      libraries: ['numpy', 'pandas', 'matplotlib', 'scikit-learn'],
      code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Load dataset (subset for fast execution in class labs)
X, y = fetch_california_housing(return_X_y=True, as_frame=True)
X, y = X.iloc[:1500], y.iloc[:1500]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

models = {
    "Linear Regression": LinearRegression(),
    "Tree (depth=3)": DecisionTreeRegressor(max_depth=3, random_state=42),
    "Tree (unbounded)": DecisionTreeRegressor(random_state=42),  # Likely overfits!
    "Random Forest": RandomForestRegressor(n_estimators=100, max_depth=10, random_state=42),
}

rows = []
preds = {}
for name, model in models.items():
    model.fit(X_train, y_train)
    tr_pred = model.predict(X_train)
    te_pred = model.predict(X_test)
    preds[name] = te_pred
    rows.append({
        "Model": name,
        "Train RMSE": round(np.sqrt(mean_squared_error(y_train, tr_pred)), 3),
        "Test RMSE": round(np.sqrt(mean_squared_error(y_test, te_pred)), 3),
        "Test MAE": round(mean_absolute_error(y_test, te_pred), 3),
        "Train R2": round(r2_score(y_train, tr_pred), 3),
        "Test R2": round(r2_score(y_test, te_pred), 3),
    })

print(pd.DataFrame(rows).to_string(index=False))

# Plot residuals for Linear Regression vs. Random Forest
fig, axes = plt.subplots(1, 2, figsize=(11, 4.5), sharey=True)
for ax, name in zip(axes, ["Linear Regression", "Random Forest"]):
    residuals = y_test - preds[name]
    ax.scatter(preds[name], residuals, alpha=0.45, s=18, color="#0B57D0")
    ax.axhline(0, color="#DC2626", linestyle="--", linewidth=1.5)
    ax.set_title(f"Residual Plot — {name}")
    ax.set_xlabel("Predicted Median Home Value")
    ax.grid(alpha=0.25)
axes[0].set_ylabel("Residual (Actual - Predicted)")
plt.tight_layout()
plt.show()`,
    },
    interviewTip: {
      tipTitle: 'Can R² ever be negative on the test set?',
      tipBody:
        'YES! While OLS R² on training data is always between 0 and 1 (with an intercept), test-set R² can easily be negative if your model’s predictions are worse than simply guessing the mean of y_test every single time.',
      commonMistake:
        'Choosing the model with the highest R² without checking RMSE/MAE in business units or inspecting the residual plot for funnel shapes and curvature.',
    },
  },
];
