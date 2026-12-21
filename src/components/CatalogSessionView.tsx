import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Copy,
  Lightbulb,
} from 'lucide-react';
import { CatalogSession, CurriculumModule } from '../data/catalog';
import { copyPlainText } from '../lib/formatters';

interface CatalogSessionViewProps {
  module: CurriculumModule;
  session: CatalogSession;
  isCompleted: boolean;
  onToggleComplete: (sessionId: string) => void;
  onPrev: (() => void) | null;
  onNext: (() => void) | null;
  onBackToOverview: () => void;
}

const LANGUAGE_LABELS: Record<CatalogSession['snippet']['language'], string> = {
  python: 'Python',
  sql: 'SQL',
  bash: 'CLI / Bash',
  json: 'JSON',
  text: 'Reference',
};

function buildMarkdownSnippet(
  module: CurriculumModule,
  session: CatalogSession
): string {
  const lines: string[] = [
    `# ${module.name}`,
    `## ${session.title}`,
    '',
    `- Normalized order: ${session.order} of ${module.sessions.length}`,
    `- Original portal number: ${
      session.originalSessionNumber !== null ? session.originalSessionNumber : 'Unnumbered'
    }`,
    `- Portal status: ${session.portalStatus === 'completed' ? 'Completed' : 'Pending'}`,
  ];

  if (session.anomalyNote) {
    lines.push(`- Portal anomaly note: ${session.anomalyNote}`);
  }

  lines.push('', '### Topics Covered', ...session.topics.map((t) => `- ${t}`));
  lines.push(
    '',
    `### ${session.snippet.title}`,
    session.snippet.description,
    '```' + session.snippet.language,
    session.snippet.code,
    '```',
    '',
    '### Interview Tip',
    session.interviewTip
  );

  if (session.todoVerify && session.todoVerify.length > 0) {
    lines.push('', '### TODO_VERIFY (Re-capture Required)', ...session.todoVerify.map((i) => `- ${i}`));
  }

  return lines.join('\n');
}

export function CatalogSessionView({
  module,
  session,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  onBackToOverview,
}: CatalogSessionViewProps) {
  const [copiedState, setCopiedState] = useState<'none' | 'code' | 'md'>('none');

  const flashCopied = (kind: 'code' | 'md') => {
    setCopiedState(kind);
    window.setTimeout(() => setCopiedState('none'), 2200);
  };

  const handleCopyCode = async () => {
    await copyPlainText(session.snippet.code);
    flashCopied('code');
  };

  const handleCopyMarkdown = async () => {
    await copyPlainText(buildMarkdownSnippet(module, session));
    flashCopied('md');
  };

  return (
    <article className="w-full max-w-[820px] mx-auto pb-16">
      {/* Unboxed Header Metadata (zero pills) */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
        <button
          type="button"
          onClick={onBackToOverview}
          className="text-[#0B57D0] hover:underline cursor-pointer"
        >
          Program Roadmap
        </button>
        <span aria-hidden="true">&middot;</span>
        <span>{module.shortName}</span>
        <span aria-hidden="true">&middot;</span>
        <span className="tabular-nums">
          Order {session.order} of {module.sessions.length}
        </span>
        <span aria-hidden="true">&middot;</span>
        <span className="tabular-nums">
          Portal #{session.originalSessionNumber !== null ? session.originalSessionNumber : 'Unnumbered'}
        </span>
        <span aria-hidden="true">&middot;</span>
        <span
          className={
            session.portalStatus === 'completed' ? 'text-emerald-700 font-medium' : 'text-amber-700 font-medium'
          }
        >
          Portal: {session.portalStatus === 'completed' ? 'Completed' : 'Pending'}
        </span>
      </div>

      <h1 className="font-display text-3xl sm:text-[2.05rem] font-semibold leading-tight text-slate-900 mb-5">
        {session.title}
      </h1>

      {/* Action Bar */}
      <div className="no-print flex flex-wrap items-center gap-2.5 pb-6 mb-8 border-b border-slate-200">
        <button
          type="button"
          onClick={() => onToggleComplete(session.id)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {isCompleted ? (
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Circle className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          {isCompleted ? 'Completed' : 'Mark complete'}
        </button>

        <button
          type="button"
          onClick={handleCopyMarkdown}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {copiedState === 'md' ? (
            <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          {copiedState === 'md' ? 'Markdown Copied' : 'Copy Markdown'}
        </button>
      </div>

      {/* Anomaly / Out-of-order / Duplicate Notice */}
      {session.anomalyNote && (
        <div className="mb-8 rounded-lg border border-amber-200 bg-amber-50 p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-amber-900">
            <strong className="font-semibold">Portal numbering note:</strong> {session.anomalyNote}
          </p>
        </div>
      )}

      {/* TODO_VERIFY Callout */}
      {session.todoVerify && session.todoVerify.length > 0 && (
        <div className="mb-8 rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs leading-relaxed text-red-900 space-y-1">
            <p className="font-semibold">TODO_VERIFY — Screenshot truncated or collapsed</p>
            <ul className="list-disc pl-4 space-y-1">
              {session.todoVerify.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Section 1: Extracted Topics */}
      <section className="mb-10">
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-4">
          1. Topics Covered
        </h2>
        <ul className="space-y-2.5 pl-5 list-disc text-[15px] leading-relaxed text-slate-700 max-w-[68ch]">
          {session.topics.map((topic, idx) => (
            <li key={idx}>{topic}</li>
          ))}
        </ul>
      </section>

      {/* Section 2: Practical Snippet */}
      <section className="mb-10 pt-8 border-t border-slate-200">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            2. Practical Snippet
          </h2>
          <span className="text-xs text-slate-500">
            {LANGUAGE_LABELS[session.snippet.language]}
          </span>
        </div>
        <p className="text-sm font-medium text-slate-800 mb-1">
          {session.snippet.title}
        </p>
        <p className="text-sm text-slate-600 mb-4 max-w-[68ch]">
          {session.snippet.description}
        </p>

        <div className="rounded-lg border border-slate-800 bg-[#0F172A] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-[#1E293B]/60">
            <span className="font-mono text-xs text-slate-300">
              {LANGUAGE_LABELS[session.snippet.language]}
            </span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white cursor-pointer px-2 py-1 rounded hover:bg-slate-700/60 transition-colors"
            >
              {copiedState === 'code' ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              {copiedState === 'code' ? 'Copied' : 'Copy snippet'}
            </button>
          </div>
          <pre className="subtle-scroll p-4 overflow-x-auto text-[12.5px] leading-[1.6] text-slate-100 font-mono">
            <code>{session.snippet.code}</code>
          </pre>
        </div>
      </section>

      {/* Section 3: Interview Tip */}
      <section className="mb-10 pt-8 border-t border-slate-200">
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-4">
          3. Interview Tip
        </h2>
        <div className="rounded-lg border border-blue-200 bg-[#F0F6FF] p-5 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-[#0B57D0] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-slate-800">{session.interviewTip}</p>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Catalog session pagination"
        className="no-print pt-6 border-t border-slate-200 flex items-center justify-between gap-4"
      >
        {onPrev ? (
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 bg-white hover:bg-slate-50 rounded-md transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            Previous Session
          </button>
        ) : (
          <div />
        )}
        {onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md transition-colors cursor-pointer"
          >
            Next Session
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
