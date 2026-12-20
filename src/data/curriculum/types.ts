export type ModuleId =
  | 'foundations'
  | 'regression'
  | 'classification'
  | 'evaluation'
  | 'timeseries';

export type BatchId =
  | 'part1'
  | 'part2'
  | 'part3'
  | 'cheatsheet'
  | 'full';

export interface ConceptBlock {
  heading: string;
  summary?: string;
  bullets: string[];
}

export interface FormulaItem {
  label: string;
  expression: string;
  meaning: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CodeBlock {
  title: string;
  description: string;
  code: string;
  libraries: string[];
}

export interface InterviewTip {
  tipTitle: string;
  tipBody: string;
  commonMistake: string;
}

export interface SessionNote {
  number: number;
  id: string;
  title: string;
  shortTitle: string;
  module: ModuleId;
  moduleLabel: string;
  batch: 'part1' | 'part2' | 'part3';
  readMinutes: number;
  topicsCovered: string[];
  coreConcepts: ConceptBlock[];
  formulas: FormulaItem[];
  codeExample: CodeBlock;
  comparisonTable?: ComparisonTable;
  additionalTables?: ComparisonTable[];
  interviewTip: InterviewTip;
  interactiveWidget?: 'bias-variance' | 'sigmoid' | 'confusion-matrix';
}

export interface StudyDocumentMeta {
  id: string;
  name: string;
  modifiedTime: string;
  webViewLink: string;
}

export interface ExportBatchOption {
  id: BatchId;
  label: string;
  subtitle: string;
  docTitle: string;
  sessionRangeLabel: string;
}

export const MODULE_META: Record<
  ModuleId,
  { label: string; range: string; description: string }
> = {
  foundations: {
    label: 'Foundations & Preprocessing',
    range: 'Sessions 1–4',
    description: 'ML workflows, bias–variance tradeoff, missing values, encoding, scaling, selection, and outliers.',
  },
  regression: {
    label: 'Regression & Regularization',
    range: 'Sessions 5–9',
    description: 'Linear, multiple, polynomial regression, evaluation metrics, VIF, Lasso, Ridge, and ElasticNet.',
  },
  classification: {
    label: 'Classification Algorithms',
    range: 'Sessions 10–15',
    description: 'Logistic Regression, KNN, Naive Bayes, Decision Trees, Random Forest, SVM, and Boosting.',
  },
  evaluation: {
    label: 'Evaluation & Tuning',
    range: 'Sessions 16–19',
    description: 'Confusion matrix, ROC/AUC, PR curves, Log Loss, Cross-Validation, Grid/Random Search, and SMOTE.',
  },
  timeseries: {
    label: 'Time Series & Case Study',
    range: 'Sessions 20–22',
    description: 'Decomposition, ADF stationarity, ARIMA, feature engineering, forecasting, and IBM HR Attrition.',
  },
};

export const EXPORT_BATCHES: ExportBatchOption[] = [
  {
    id: 'part1',
    label: 'Part 1: Sessions 1–7',
    subtitle: 'Title, Table of Contents, Foundations & Regression Core',
    docTitle: 'TOPS ML Notes — Part 1 (Sessions 1–7)',
    sessionRangeLabel: 'Sessions 1–7',
  },
  {
    id: 'part2',
    label: 'Part 2: Sessions 8–14',
    subtitle: 'Polynomial, Regularization & Core Classifiers',
    docTitle: 'TOPS ML Notes — Part 2 (Sessions 8–14)',
    sessionRangeLabel: 'Sessions 8–14',
  },
  {
    id: 'part3',
    label: 'Part 3: Sessions 15–22',
    subtitle: 'Boosting, Metrics, CV, Time Series & Attrition Case Study',
    docTitle: 'TOPS ML Notes — Part 3 (Sessions 15–22)',
    sessionRangeLabel: 'Sessions 15–22',
  },
  {
    id: 'cheatsheet',
    label: '1-Page Master Cheat Sheet',
    subtitle: 'Algorithm comparison table for rapid revision & interviews',
    docTitle: 'TOPS ML Master Cheat Sheet',
    sessionRangeLabel: 'Cheat Sheet',
  },
  {
    id: 'full',
    label: 'Complete Handbook (All 22)',
    subtitle: 'Title, TOC, Sessions 1–22 & Master Cheat Sheet in one Google Doc',
    docTitle: 'Supervised Machine Learning — Complete 22-Session Study Notes',
    sessionRangeLabel: 'All 22 Sessions',
  },
];
