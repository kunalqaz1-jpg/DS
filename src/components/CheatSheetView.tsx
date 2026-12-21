import { useMemo, useState } from 'react';
import { Check, Copy, FileText, Search } from 'lucide-react';
import {
  MASTER_CHEAT_SHEET_TABLE,
  QUICK_DECISION_GUIDE,
} from '../data/curriculum';
import {
  MODULE_CHEAT_SHEETS,
  ModuleCheatSheet,
  PROGRAM_GROUP_ORDER,
  TRACK_GROUP_META,
  TrackGroup,
} from '../data/catalog';
import {
  buildBatchHtml,
  buildBatchMarkdown,
  copyPlainText,
  copyRichForGoogleDocs,
} from '../lib/formatters';

interface CheatSheetViewProps {
  initialModuleId?: string;
  onExportCheatSheet: () => void;
  onOpenModule: (moduleId: string) => void;
}

function cheatSheetToMarkdown(cs: ModuleCheatSheet): string {
  const lines = [`# ${cs.title}`, '', cs.subtitle, ''];
  if (cs.table.headers.length > 0) {
    lines.push(`| ${cs.table.headers.join(' | ')} |`);
    lines.push(`| ${cs.table.headers.map(() => '---').join(' | ')} |`);
    for (const row of cs.table.rows) {
      lines.push(`| ${row.join(' | ')} |`);
    }
    lines.push('');
  }
  if (cs.keyRules.length > 0) {
    lines.push('## Key Rules & Interview Takeaways', ...cs.keyRules.map((r) => `- ${r}`), '');
  }
  if (cs.snippet) {
    lines.push(`## ${cs.snippet.label}`, '```' + cs.snippet.language, cs.snippet.code, '```');
  }
  return lines.join('\n');
}

export function CheatSheetView({
  initialModuleId = 'all',
  onExportCheatSheet,
  onOpenModule,
}: CheatSheetViewProps) {
  const [selectedId, setSelectedId] = useState<string>(initialModuleId);
  const [groupFilter, setGroupFilter] = useState<TrackGroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const flashCopied = (id: string) => {
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 2200);
  };

  const handleCopyLegacy = async () => {
    await copyRichForGoogleDocs(
      buildBatchHtml('cheatsheet'),
      buildBatchMarkdown('cheatsheet')
    );
    flashCopied('supervised-ml');
  };

  const handleCopyModule = async (cs: ModuleCheatSheet) => {
    await copyPlainText(cheatSheetToMarkdown(cs));
    flashCopied(cs.moduleId);
  };

  const filteredSheets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MODULE_CHEAT_SHEETS.filter((cs) => {
      if (selectedId !== 'all' && cs.moduleId !== selectedId) return false;
      if (selectedId === 'all' && groupFilter !== 'all' && cs.group !== groupFilter) {
        return false;
      }
      if (!q) return true;
      return (
        cs.title.toLowerCase().includes(q) ||
        cs.subtitle.toLowerCase().includes(q) ||
        cs.keyRules.some((r) => r.toLowerCase().includes(q)) ||
        cs.table.rows.some((row) => row.some((cell) => cell.toLowerCase().includes(q)))
      );
    });
  }, [selectedId, groupFilter, searchQuery]);

  return (
    <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#0B57D0] mb-2">
            All 21 Modules &middot; Quick Revision &middot; Interview Reference
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900">
            Data Science Master Cheat Sheets
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Concise comparison tables, key rules, and code references across the entire TOPS
            Technologies Data Science program—from Git, Python, SQL, and Stats through ML,
            Deep Learning, Gen AI, RAG, Agentic AI/MCP, and Python DSA.
          </p>
        </div>

        <button
          type="button"
          onClick={onExportCheatSheet}
          className="no-print inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md cursor-pointer whitespace-nowrap"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          Export ML Sheet to Docs
        </button>
      </div>

      {/* Controls: Track Filter + Module Select + Search */}
      <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter cheat sheets by track"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
        >
          <button
            type="button"
            onClick={() => {
              setGroupFilter('all');
              setSelectedId('all');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              selectedId === 'all' && groupFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All (21)
          </button>
          {PROGRAM_GROUP_ORDER.map((gid) => (
            <button
              key={gid}
              type="button"
              onClick={() => {
                setGroupFilter(gid);
                setSelectedId('all');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedId === 'all' && groupFilter === gid
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {gid === 'foundations'
                ? 'Foundations & SQL'
                : gid === 'core-ml'
                  ? 'ML & DL'
                  : gid === 'genai'
                    ? 'Gen AI & Agents'
                    : 'DSA'}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <label className="block">
            <span className="sr-only">Jump to module cheat sheet</span>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full sm:w-64 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-[#0B57D0]"
            >
              <option value="all">Show All Matching Modules</option>
              {PROGRAM_GROUP_ORDER.map((gid) => (
                <optgroup key={gid} label={TRACK_GROUP_META[gid].label}>
                  {MODULE_CHEAT_SHEETS.filter((cs) => cs.group === gid).map((cs) => (
                    <option key={cs.moduleId} value={cs.moduleId}>
                      {String(cs.programOrder).padStart(2, '0')}. {cs.shortTitle}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts, commands, metrics..."
              className="w-full sm:w-64 rounded-md border border-slate-300 bg-white pl-9 pr-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B57D0]"
            />
          </div>
        </div>
      </div>

      {/* Rendered Cheat Sheets */}
      {filteredSheets.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No cheat sheets matched your search. Clear the filter to view all 21 modules.
        </div>
      ) : (
        <div className="space-y-10">
          {filteredSheets.map((cs) => {
            if (cs.usesLegacyMasterTable) {
              return (
                <section
                  key={cs.moduleId}
                  className="space-y-5 pt-6 first:pt-0 border-t first:border-t-0 border-slate-200"
                >
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500 mb-1 tabular-nums">
                        Module {String(cs.programOrder).padStart(2, '0')} &middot; Flagship ML Reference
                      </p>
                      <h2 className="font-display text-2xl font-semibold text-slate-900">
                        {cs.title}
                      </h2>
                      <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                        {cs.subtitle}
                      </p>
                    </div>
                    <div className="no-print flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenModule(cs.moduleId)}
                        className="px-3 py-1.5 text-xs font-medium text-[#0B57D0] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        Open Sessions
                      </button>
                      <button
                        type="button"
                        onClick={handleCopyLegacy}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                      >
                        {copiedId === 'supervised-ml' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        {copiedId === 'supervised-ml' ? 'Copied for Docs' : 'Copy Table'}
                      </button>
                    </div>
                  </div>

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
                          <tr
                            key={row[0]}
                            className={idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'}
                          >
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

                  <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          {QUICK_DECISION_GUIDE.headers.map((h) => (
                            <th
                              key={h}
                              className="px-4 py-3 text-xs font-semibold text-slate-900"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {QUICK_DECISION_GUIDE.rows.map((row, idx) => (
                          <tr
                            key={idx}
                            className={idx % 2 === 1 ? 'bg-slate-50/40' : 'bg-white'}
                          >
                            <td className="px-4 py-3 font-medium text-slate-900 text-[13px]">
                              {row[0]}
                            </td>
                            <td className="px-4 py-3 text-slate-700 text-[13px]">
                              {row[1]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            }

            return (
              <section
                key={cs.moduleId}
                className="space-y-4 pt-6 first:pt-0 border-t first:border-t-0 border-slate-200"
              >
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-1 tabular-nums">
                      Module {String(cs.programOrder).padStart(2, '0')} &middot;{' '}
                      {TRACK_GROUP_META[cs.group].label}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-slate-900">
                      {cs.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                      {cs.subtitle}
                    </p>
                  </div>
                  <div className="no-print flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenModule(cs.moduleId)}
                      className="px-3 py-1.5 text-xs font-medium text-[#0B57D0] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Open Sessions
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopyModule(cs)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                    >
                      {copiedId === cs.moduleId ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {copiedId === cs.moduleId ? 'Copied Markdown' : 'Copy Markdown'}
                    </button>
                  </div>
                </div>

                {/* Comparison / Reference Table */}
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        {cs.table.headers.map((header) => (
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
                      {cs.table.rows.map((row, rIdx) => (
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

                {/* Key Rules + Optional Snippet */}
                <div
                  className={`grid grid-cols-1 ${
                    cs.snippet ? 'lg:grid-cols-12' : ''
                  } gap-5 items-start`}
                >
                  <div
                    className={`${
                      cs.snippet ? 'lg:col-span-7' : ''
                    } rounded-lg border border-slate-200 bg-white p-5 space-y-2.5`}
                  >
                    <h3 className="text-xs font-semibold text-slate-900">
                      Key Rules &amp; Interview Takeaways
                    </h3>
                    <ul className="list-disc pl-4 space-y-1.5 text-[13px] leading-relaxed text-slate-700">
                      {cs.keyRules.map((rule, idx) => (
                        <li key={idx}>{rule}</li>
                      ))}
                    </ul>
                  </div>

                  {cs.snippet && (
                    <div className="lg:col-span-5 rounded-lg border border-slate-800 bg-[#0F172A] overflow-hidden">
                      <div className="px-4 py-2 border-b border-slate-800 bg-[#1E293B]/60 flex items-center justify-between">
                        <span className="font-mono text-[11px] text-slate-300">
                          {cs.snippet.label}
                        </span>
                      </div>
                      <pre className="subtle-scroll p-4 overflow-x-auto text-[12px] leading-[1.6] text-slate-100 font-mono">
                        <code>{cs.snippet.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
