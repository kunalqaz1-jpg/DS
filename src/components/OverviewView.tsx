import { CheckCircle2, FileText, ArrowRight, BookOpen } from 'lucide-react';
import {
  ALL_SESSIONS,
  BatchId,
  MODULE_META,
  ModuleId,
} from '../data/curriculum';

interface OverviewViewProps {
  completedSessions: number[];
  onSelectSession: (sessionNumber: number) => void;
  onOpenExportBatch: (batch: BatchId) => void;
  onOpenCheatSheet: () => void;
}

const MODULE_ORDER: ModuleId[] = [
  'foundations',
  'regression',
  'classification',
  'evaluation',
  'timeseries',
];

export function OverviewView({
  completedSessions,
  onSelectSession,
  onOpenExportBatch,
  onOpenCheatSheet,
}: OverviewViewProps) {
  const completedCount = completedSessions.length;
  const pct = Math.round((completedCount / ALL_SESSIONS.length) * 100);

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-12 space-y-14">
      {/* Editorial Title Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-slate-200">
        <div className="lg:col-span-8">
          <p className="text-xs font-medium text-[#0B57D0] mb-3">
            TOPS Technologies Data Science Program &middot; Google Docs Ready
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-tight text-slate-900 mb-4">
            Supervised Machine Learning Study Notes
          </h1>
          <p className="text-base leading-relaxed text-slate-600 max-w-[60ch]">
            A complete 22-session reference guide covering core ML foundations,
            preprocessing pipelines, regression, regularization, classification,
            evaluation metrics, cross-validation, time-series forecasting, and an
            end-to-end Employee Attrition case study—formatted cleanly for Google Docs.
          </p>
        </div>

        <div className="lg:col-span-4 rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium text-slate-600">Study progress</span>
            <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {completedCount} / {ALL_SESSIONS.length} ({pct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-[#0B57D0] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSelectSession(1)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Read Session 1
            </button>
            <button
              type="button"
              onClick={() => onOpenExportBatch('part1')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Export Pt. 1
            </button>
          </div>
        </div>
      </section>

      {/* Recommended Google Docs Export Batches */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Export Batches for Google Docs
          </h2>
          <span className="text-xs text-slate-500">
            Export in focused parts or as one complete handbook
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              id: 'part1' as BatchId,
              title: 'Part 1: Sessions 1–7',
              meta: 'Title, TOC & Core Regression',
              desc: 'ML intro, bias–variance tradeoff, cleaning/encoding, scaling/outliers, simple & multiple linear regression, and evaluation metrics.',
            },
            {
              id: 'part2' as BatchId,
              title: 'Part 2: Sessions 8–14',
              meta: 'Regularization & Classifiers',
              desc: 'Polynomial regression, Lasso/Ridge/ElasticNet, Logistic Regression, KNN, Naive Bayes, Decision Trees, Random Forest, and SVM.',
            },
            {
              id: 'part3' as BatchId,
              title: 'Part 3: Sessions 15–22',
              meta: 'Boosting, Time Series & Capstone',
              desc: 'AdaBoost/GBM, confusion matrix, ROC/PR curves, K-Fold CV, GridSearchCV + SMOTE, ARIMA, lag forecasting, and IBM HR Attrition.',
            },
          ].map((card) => (
            <div
              key={card.id}
              className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between gap-5"
            >
              <div>
                <p className="text-xs text-slate-500 mb-1.5">{card.meta}</p>
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{card.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenExportBatch(card.id)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B57D0] border border-blue-200 bg-[#F0F6FF] hover:bg-blue-100 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Export to Google Docs
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Clickable Table of Contents */}
      <section>
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 mb-6 border-b border-slate-200">
          <h2 className="font-display text-2xl font-semibold text-slate-900">
            Table of Contents
          </h2>
          <button
            type="button"
            onClick={onOpenCheatSheet}
            className="inline-flex items-center gap-1 text-sm font-medium text-[#0B57D0] hover:underline cursor-pointer"
          >
            Jump to 1-Page Master Cheat Sheet
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8">
          {MODULE_ORDER.map((modId) => {
            const meta = MODULE_META[modId];
            const items = ALL_SESSIONS.filter((s) => s.module === modId);
            return (
              <div key={modId}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-base font-semibold text-slate-900">
                    {meta.label}
                  </h3>
                  <span className="text-xs text-slate-500">{meta.range}</span>
                </div>
                <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                  {items.map((session) => {
                    const done = completedSessions.includes(session.number);
                    return (
                      <button
                        key={session.id}
                        type="button"
                        onClick={() => onSelectSession(session.number)}
                        className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-xs text-slate-400 w-6 shrink-0 tabular-nums">
                            {String(session.number).padStart(2, '0')}
                          </span>
                          <span className="text-sm font-medium text-slate-900 truncate">
                            {session.shortTitle}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="hidden sm:inline text-xs text-slate-500 tabular-nums">
                            {session.readMinutes} min
                          </span>
                          {done ? (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-600"
                              aria-label="Completed"
                            />
                          ) : (
                            <ArrowRight
                              className="w-4 h-4 text-slate-400"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
