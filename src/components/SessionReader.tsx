import { useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Circle,
  Lightbulb,
} from 'lucide-react';
import { SessionNote } from '../data/curriculum';
import {
  buildSingleSessionHtml,
  copyPlainText,
  copyRichForGoogleDocs,
  sessionToMarkdown,
} from '../lib/formatters';
import {
  BiasVarianceLab,
  ConfusionMatrixLab,
  SigmoidThresholdLab,
} from './InteractiveLabs';

interface SessionReaderProps {
  session: SessionNote;
  isCompleted: boolean;
  onToggleComplete: (num: number) => void;
  onPrev: (() => void) | null;
  onNext: (() => void) | null;
  onExportSession: (session: SessionNote) => void;
  isExporting: boolean;
}

function renderBulletWithBoldLead(bullet: string) {
  const colonIdx = bullet.indexOf(':');
  if (colonIdx > 0 && colonIdx < 68) {
    return (
      <>
        <strong className="font-semibold text-slate-900">
          {bullet.slice(0, colonIdx + 1)}
        </strong>
        {bullet.slice(colonIdx + 1)}
      </>
    );
  }
  return bullet;
}

export function SessionReader({
  session,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  onExportSession,
  isExporting,
}: SessionReaderProps) {
  const [copiedState, setCopiedState] = useState<'none' | 'code' | 'docs' | 'md'>('none');

  const flashCopied = (kind: 'code' | 'docs' | 'md') => {
    setCopiedState(kind);
    window.setTimeout(() => setCopiedState('none'), 2200);
  };

  const handleCopyCode = async () => {
    await copyPlainText(session.codeExample.code);
    flashCopied('code');
  };

  const handleCopyForDocs = async () => {
    const html = buildSingleSessionHtml(session);
    const md = sessionToMarkdown(session);
    await copyRichForGoogleDocs(html, md);
    flashCopied('docs');
  };

  const handleCopyMarkdown = async () => {
    await copyPlainText(sessionToMarkdown(session));
    flashCopied('md');
  };

  return (
    <article className="w-full max-w-[820px] mx-auto pb-16">
      {/* Unboxed Header Metadata */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
        <span>{session.moduleLabel}</span>
        <span aria-hidden="true">&middot;</span>
        <span className="tabular-nums">Session {session.number} of 22</span>
        <span aria-hidden="true">&middot;</span>
        <span className="tabular-nums">{session.readMinutes} min study</span>
      </div>

      <h1 className="font-display text-3xl sm:text-[2.1rem] font-semibold leading-tight text-slate-900 mb-5">
        {session.title}
      </h1>

      {/* Action Bar */}
      <div className="no-print flex flex-wrap items-center gap-2.5 pb-6 mb-8 border-b border-slate-200">
        <button
          type="button"
          onClick={() => onToggleComplete(session.number)}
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
          onClick={handleCopyForDocs}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {copiedState === 'docs' ? (
            <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          {copiedState === 'docs' ? 'Copied for Docs' : 'Copy for Google Docs'}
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

        <button
          type="button"
          onClick={() => onExportSession(session)}
          disabled={isExporting}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#0B57D0] hover:bg-[#0842A0] text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          {isExporting ? 'Exporting...' : 'Save as Google Doc'}
        </button>
      </div>

      {/* Section 1: Core Concepts & Intuition */}
      <section className="mb-10">
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-4">
          1. Core Concepts &amp; Intuition
        </h2>
        <div className="space-y-6">
          {session.coreConcepts.map((block) => (
            <div key={block.heading}>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {block.heading}
              </h3>
              {block.summary && (
                <p className="text-[15px] leading-relaxed text-slate-700 mb-3 max-w-[68ch]">
                  {block.summary}
                </p>
              )}
              <ul className="space-y-2 pl-5 list-disc text-[15px] leading-relaxed text-slate-700 max-w-[68ch]">
                {block.bullets.map((bullet, idx) => (
                  <li key={idx}>{renderBulletWithBoldLead(bullet)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Optional Embedded Interactive Lab */}
      {session.interactiveWidget === 'bias-variance' && <BiasVarianceLab />}
      {session.interactiveWidget === 'sigmoid' && <SigmoidThresholdLab />}
      {session.interactiveWidget === 'confusion-matrix' && <ConfusionMatrixLab />}

      {/* Section 2: Formulas / Key Rules */}
      {session.formulas.length > 0 && (
        <section className="mb-10 pt-8 border-t border-slate-200">
          <h2 className="font-display text-xl font-semibold text-slate-900 mb-4">
            2. Formulas &amp; Key Rules
          </h2>
          <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {session.formulas.map((f) => (
              <div key={f.label} className="p-4">
                <p className="text-xs font-semibold text-slate-700 mb-1.5">{f.label}</p>
                <p className="font-mono text-sm text-[#0B57D0] bg-[#F1F5F9] rounded px-3 py-2 overflow-x-auto mb-1.5">
                  {f.expression}
                </p>
                <p className="text-xs text-slate-600">{f.meaning}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 3: Practical Python Code */}
      <section className="mb-10 pt-8 border-t border-slate-200">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h2 className="font-display text-xl font-semibold text-slate-900">
            3. Practical Python Code
          </h2>
          <span className="text-xs text-slate-500">
            {session.codeExample.libraries.join(' · ')}
          </span>
        </div>
        <p className="text-sm font-medium text-slate-800 mb-1">
          {session.codeExample.title}
        </p>
        <p className="text-sm text-slate-600 mb-4 max-w-[68ch]">
          {session.codeExample.description}
        </p>

        <div className="rounded-lg border border-slate-800 bg-[#0F172A] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-[#1E293B]/60">
            <span className="font-mono text-xs text-slate-300">Python</span>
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
              {copiedState === 'code' ? 'Copied' : 'Copy code'}
            </button>
          </div>
          <pre className="subtle-scroll p-4 overflow-x-auto text-[12.5px] leading-[1.6] text-slate-100 font-mono">
            <code>{session.codeExample.code}</code>
          </pre>
        </div>
      </section>

      {/* Section 4: Comparison Table */}
      {session.comparisonTable && (
        <section className="mb-10 pt-8 border-t border-slate-200">
          <h2 className="font-display text-xl font-semibold text-slate-900 mb-1">
            4. Comparison Table
          </h2>
          <p className="text-sm text-slate-600 mb-4">{session.comparisonTable.title}</p>

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  {session.comparisonTable.headers.map((header) => (
                    <th
                      key={header}
                      className="px-4 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {session.comparisonTable.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={rIdx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'}
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top text-[13px] leading-relaxed ${
                          cIdx === 0
                            ? 'font-semibold text-slate-900'
                            : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Section 5: Interview Tip / Common Mistake */}
      <section className="mb-10 pt-8 border-t border-slate-200">
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-4">
          5. Interview Tip &amp; Common Mistake
        </h2>
        <div className="rounded-lg border border-blue-200 bg-[#F0F6FF] p-5 space-y-3">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-[#0B57D0] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2.5 text-sm leading-relaxed text-slate-800">
              <p>
                <strong className="font-semibold text-slate-900">
                  Interview Tip — {session.interviewTip.tipTitle}
                </strong>{' '}
                {session.interviewTip.tipBody}
              </p>
              <p className="pt-2.5 border-t border-blue-200/80">
                <strong className="font-semibold text-red-800">
                  Common Mistake:
                </strong>{' '}
                {session.interviewTip.commonMistake}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Session pagination"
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
