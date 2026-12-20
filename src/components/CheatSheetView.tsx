import { useState } from 'react';
import { Check, Copy, FileText } from 'lucide-react';
import {
  MASTER_CHEAT_SHEET_TABLE,
  QUICK_DECISION_GUIDE,
} from '../data/curriculum';
import {
  buildBatchHtml,
  buildBatchMarkdown,
  copyRichForGoogleDocs,
} from '../lib/formatters';

interface CheatSheetViewProps {
  onExportCheatSheet: () => void;
}

export function CheatSheetView({ onExportCheatSheet }: CheatSheetViewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyRichForGoogleDocs(
      buildBatchHtml('cheatsheet'),
      buildBatchMarkdown('cheatsheet')
    );
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-10 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#0B57D0] mb-2">
            Quick Revision &middot; Interview Reference
          </p>
          <h1 className="font-display text-3xl font-semibold text-slate-900">
            1-Page Master Cheat Sheet
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Every supervised machine learning and time-series algorithm covered across
            Sessions 1–22 compared by scaling requirements, outlier sensitivity,
            interpretability, key hyperparameters, and ideal use cases.
          </p>
        </div>

        <div className="no-print flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            {copied ? 'Copied for Docs' : 'Copy Table for Docs'}
          </button>
          <button
            type="button"
            onClick={onExportCheatSheet}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            Export Cheat Sheet
          </button>
        </div>
      </div>

      {/* Master Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              {MASTER_CHEAT_SHEET_TABLE.headers.map((header) => (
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
            {MASTER_CHEAT_SHEET_TABLE.rows.map((row, idx) => (
              <tr key={row[0]} className={idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'}>
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-3 align-top text-[13px] leading-relaxed ${
                      cIdx === 0
                        ? 'font-semibold text-slate-900 whitespace-nowrap'
                        : cIdx === 5
                          ? 'font-mono text-xs text-slate-700'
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

      {/* Decision Guide */}
      <section>
        <h2 className="font-display text-xl font-semibold text-slate-900 mb-3">
          {QUICK_DECISION_GUIDE.title}
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {QUICK_DECISION_GUIDE.headers.map((h) => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-slate-900">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {QUICK_DECISION_GUIDE.rows.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'}>
                  <td className="px-4 py-3 font-medium text-slate-900 text-[13px]">
                    {row[0]}
                  </td>
                  <td className="px-4 py-3 text-slate-700 text-[13px]">{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
