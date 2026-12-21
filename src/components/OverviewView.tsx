import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Table2,
} from 'lucide-react';
import {
  ALL_SESSIONS,
  BatchId,
  MODULE_META,
  ModuleId,
} from '../data/curriculum';
import {
  ALL_ANOMALIES,
  ALL_MODULES,
  ALL_TODO_VERIFY,
  PROGRAM_GROUP_ORDER,
  PROGRAM_PORTAL_COMPLETED_SESSIONS,
  PROGRAM_TOTAL_SESSIONS,
  PortalCompletionStatus,
  TRACK_GROUP_META,
} from '../data/catalog';

interface OverviewViewProps {
  completedSessions: number[];
  catalogCompletedIds: string[];
  onSelectSession: (sessionNumber: number) => void;
  onSelectCatalogModule: (moduleId: string, sessionId?: string) => void;
  onOpenExportBatch: (batch: BatchId) => void;
  onOpenCheatSheet: (moduleId?: string) => void;
}

const MODULE_ORDER: ModuleId[] = [
  'foundations',
  'regression',
  'classification',
  'evaluation',
  'timeseries',
];

const STATUS_FILTERS: { id: PortalCompletionStatus | 'all'; label: string }[] = [
  { id: 'all', label: 'All (21)' },
  { id: 'completed', label: 'Completed' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'pending', label: 'Pending' },
];

const STATUS_LABELS: Record<PortalCompletionStatus, string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
  pending: 'Pending',
};

export function OverviewView({
  completedSessions,
  catalogCompletedIds,
  onSelectSession,
  onSelectCatalogModule,
  onOpenExportBatch,
  onOpenCheatSheet,
}: OverviewViewProps) {
  const [statusFilter, setStatusFilter] = useState<PortalCompletionStatus | 'all'>('all');
  const [showMlToc, setShowMlToc] = useState(false);

  const mlCompletedCount = completedSessions.length;
  const totalLocalCompleted = mlCompletedCount + catalogCompletedIds.length;
  const totalPct = Math.round((totalLocalCompleted / PROGRAM_TOTAL_SESSIONS) * 100);
  const portalPct = Math.round(
    (PROGRAM_PORTAL_COMPLETED_SESSIONS / PROGRAM_TOTAL_SESSIONS) * 100
  );

  return (
    <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-12 space-y-14">
      {/* Full Data Science Program Hero Cover */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-slate-200">
        <div className="lg:col-span-8">
          <p className="text-xs font-medium text-[#0B57D0] mb-3 tabular-nums">
            TOPS Technologies Data Science Program &middot; {ALL_MODULES.length} Modules &middot;{' '}
            {PROGRAM_TOTAL_SESSIONS} Sessions
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.1] tracking-tight text-slate-900 mb-4 text-balance">
            Complete Data Science Study Notes
          </h1>
          <p className="text-base leading-relaxed text-slate-600 max-w-[62ch]">
            One unified study workspace covering Foundations &amp; Git, Python &amp; APIs,
            NumPy/Pandas/EDA, SQL, Statistics, Supervised &amp; Unsupervised ML, Streamlit,
            Deep Learning, Computer Vision, NLP, Reinforcement Learning, Deployment,
            Generative AI, RAG, Fine-Tuning, Agentic AI/MCP, and Python DSA—plus quick
            cheat sheets for every module and Google Docs export.
          </p>
        </div>

        <div className="lg:col-span-4 rounded-lg border border-slate-200 bg-white p-5 space-y-3.5">
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-600">Local study progress</span>
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {totalLocalCompleted} / {PROGRAM_TOTAL_SESSIONS} ({totalPct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-[#0B57D0] transition-all duration-300"
                style={{ width: `${totalPct}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 tabular-nums">
              Portal baseline: {PROGRAM_PORTAL_COMPLETED_SESSIONS} / {PROGRAM_TOTAL_SESSIONS} ({portalPct}%) completed
            </p>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSelectCatalogModule('intro-data-science')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Start Module 01
            </button>
            <button
              type="button"
              onClick={() => onOpenCheatSheet('all')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              Cheat Sheets
            </button>
          </div>
        </div>
      </section>

      {/* Full 21-Module Program Roadmap (Primary Content) */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1.5 tabular-nums">
              4 learning tracks &middot; {ALL_MODULES.length} modules &middot; {PROGRAM_TOTAL_SESSIONS} sessions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
              Program Roadmap
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter modules by portal status"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start md:self-auto"
          >
            {STATUS_FILTERS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === opt.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {PROGRAM_GROUP_ORDER.map((groupId) => {
            const groupModules = ALL_MODULES.filter(
              (m) =>
                m.group === groupId &&
                (statusFilter === 'all' || m.portalStatus === statusFilter)
            );
            if (groupModules.length === 0) return null;

            return (
              <div key={groupId}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-base font-semibold text-slate-900">
                    {TRACK_GROUP_META[groupId].label}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {groupModules.length} {groupModules.length === 1 ? 'module' : 'modules'}
                  </span>
                </div>

                <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                  {groupModules.map((mod) => {
                    const localDone = mod.isFlagshipDeepModule
                      ? mlCompletedCount
                      : mod.sessions.filter((s) => catalogCompletedIds.includes(s.id)).length;
                    const todoCount = mod.sessions.filter(
                      (s) => s.todoVerify && s.todoVerify.length > 0
                    ).length;

                    return (
                      <div
                        key={mod.id}
                        className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (mod.isFlagshipDeepModule) {
                              onSelectSession(1);
                            } else {
                              onSelectCatalogModule(mod.id, mod.sessions[0]?.id);
                            }
                          }}
                          className="min-w-0 flex-1 text-left space-y-1 cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono tabular-nums">
                              {String(mod.programOrder).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">&middot;</span>
                            <span
                              className={
                                mod.portalStatus === 'completed'
                                  ? 'text-emerald-700 font-medium'
                                  : mod.portalStatus === 'in_progress'
                                    ? 'text-[#0B57D0] font-medium'
                                    : 'text-amber-700 font-medium'
                              }
                            >
                              {STATUS_LABELS[mod.portalStatus]}
                            </span>
                            {mod.isFlagshipDeepModule && (
                              <>
                                <span aria-hidden="true">&middot;</span>
                                <span className="text-[#0B57D0] font-medium">
                                  Deep Notes + Labs + Docs Export
                                </span>
                              </>
                            )}
                            {todoCount > 0 && (
                              <>
                                <span aria-hidden="true">&middot;</span>
                                <span className="text-red-700 tabular-nums">
                                  {todoCount} TODO_VERIFY
                                </span>
                              </>
                            )}
                          </div>
                          <p className="text-sm font-semibold text-slate-900">
                            {mod.name}
                          </p>
                          <p className="text-xs text-slate-600 line-clamp-2 max-w-[68ch]">
                            {mod.description}
                          </p>
                        </button>

                        <div className="flex flex-wrap items-center gap-4 shrink-0 text-xs text-slate-500 tabular-nums">
                          <span>
                            Portal {mod.portalCompletedCount}/{mod.portalTotalCount}
                          </span>
                          <span>
                            Local {localDone}/{mod.portalTotalCount}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenCheatSheet(mod.id)}
                            className="text-[#0B57D0] font-medium hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Cheat sheet
                          </button>
                          <button
                            type="button"
                            aria-label={`Open ${mod.name}`}
                            onClick={() => {
                              if (mod.isFlagshipDeepModule) {
                                onSelectSession(1);
                              } else {
                                onSelectCatalogModule(mod.id, mod.sessions[0]?.id);
                              }
                            }}
                            className="text-slate-400 hover:text-slate-700 cursor-pointer"
                          >
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Deep Notes Track: Supervised ML & Google Docs Export */}
      <section className="pt-10 border-t border-slate-200 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#0B57D0] mb-1.5">
              Module 06 &middot; Flagship Deep Handbook &middot; Interactive Labs
            </p>
            <h2 className="font-display text-2xl font-semibold text-slate-900">
              Supervised ML Google Docs Export
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowMlToc((v) => !v)}
            className="text-xs font-semibold text-[#0B57D0] hover:underline cursor-pointer whitespace-nowrap"
          >
            {showMlToc ? 'Hide 22-session list' : 'Show 22-session list'}
          </button>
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

        {showMlToc && (
          <div className="space-y-6 pt-2">
            {MODULE_ORDER.map((modId) => {
              const meta = MODULE_META[modId];
              const items = ALL_SESSIONS.filter((s) => s.module === modId);
              return (
                <div key={modId}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-slate-900">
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
                          className="w-full px-5 py-3 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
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
        )}
      </section>

      {/* Portal Numbering Anomalies & TODO_VERIFY Audit */}
      <section className="pt-8 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-900">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h3 className="text-sm font-semibold">
              Normalized Portal Numbering Notes ({ALL_ANOMALIES.length} modules)
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs leading-relaxed text-amber-950">
            {ALL_ANOMALIES.map((entry) => (
              <li key={entry.moduleId}>
                <strong className="font-semibold">{entry.moduleName}:</strong>{' '}
                {entry.anomalies.join(' ')}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-red-200 bg-red-50/70 p-5 space-y-3">
          <div className="flex items-center gap-2 text-red-900">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <h3 className="text-sm font-semibold">
              TODO_VERIFY — Lines to Re-Capture ({ALL_TODO_VERIFY.length} sessions)
            </h3>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-red-950">
            {ALL_TODO_VERIFY.map((entry, idx) => (
              <li key={idx}>
                <strong className="font-semibold">{entry.moduleName}:</strong>{' '}
                {entry.items.join(' ')}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
