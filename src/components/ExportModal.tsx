import { useEffect, useState } from 'react';
import { X, FileText, Copy, Download, Check, ExternalLink } from 'lucide-react';
import {
  BatchId,
  EXPORT_BATCHES,
  StudyDocumentMeta,
} from '../data/curriculum';
import {
  buildBatchHtml,
  buildBatchMarkdown,
  copyRichForGoogleDocs,
} from '../lib/formatters';

interface ExportModalProps {
  isOpen: boolean;
  defaultBatch?: BatchId;
  existingDocs: StudyDocumentMeta[];
  isWorking: boolean;
  onClose: () => void;
  onCreateNewDoc: (batch: BatchId, customTitle: string) => Promise<StudyDocumentMeta | null>;
  onRequestAppendDoc: (batch: BatchId, targetDoc: StudyDocumentMeta) => void;
}

export function ExportModal({
  isOpen,
  defaultBatch = 'part1',
  existingDocs,
  isWorking,
  onClose,
  onCreateNewDoc,
  onRequestAppendDoc,
}: ExportModalProps) {
  const [selectedBatch, setSelectedBatch] = useState<BatchId>(defaultBatch);
  const [mode, setMode] = useState<'new' | 'append'>('new');
  const [customTitle, setCustomTitle] = useState(
    EXPORT_BATCHES.find((b) => b.id === defaultBatch)?.docTitle ?? ''
  );
  const [targetDocId, setTargetDocId] = useState<string>('');
  const [copiedRich, setCopiedRich] = useState(false);
  const [createdDoc, setCreatedDoc] = useState<StudyDocumentMeta | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSelectedBatch(defaultBatch);
      const match = EXPORT_BATCHES.find((b) => b.id === defaultBatch);
      setCustomTitle(match?.docTitle ?? 'TOPS ML Study Notes');
      setCreatedDoc(null);
      setCopiedRich(false);
      if (existingDocs.length > 0 && !targetDocId) {
        setTargetDocId(existingDocs[0].id);
      }
    }
  }, [isOpen, defaultBatch, existingDocs, targetDocId]);

  if (!isOpen) return null;

  const handleBatchSelect = (id: BatchId) => {
    setSelectedBatch(id);
    const meta = EXPORT_BATCHES.find((b) => b.id === id);
    if (meta) setCustomTitle(meta.docTitle);
  };

  const handleSubmit = async () => {
    if (mode === 'new') {
      const title = customTitle.trim() || 'TOPS ML Study Notes';
      const created = await onCreateNewDoc(selectedBatch, title);
      if (created) setCreatedDoc(created);
    } else {
      const doc = existingDocs.find((d) => d.id === targetDocId);
      if (doc) onRequestAppendDoc(selectedBatch, doc);
    }
  };

  const handleCopyRich = async () => {
    await copyRichForGoogleDocs(
      buildBatchHtml(selectedBatch),
      buildBatchMarkdown(selectedBatch)
    );
    setCopiedRich(true);
    window.setTimeout(() => setCopiedRich(false), 2200);
  };

  const handleDownloadMd = () => {
    const md = buildBatchMarkdown(selectedBatch);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedBatch}-supervised-ml-notes.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="w-full max-w-xl rounded-lg border border-slate-200 bg-white shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 id="export-modal-title" className="font-display text-lg font-semibold text-slate-900">
            Export to Google Docs
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="text-slate-400 hover:text-slate-700 cursor-pointer p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto subtle-scroll space-y-6">
          {createdDoc ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 space-y-3">
              <p className="text-sm font-semibold text-emerald-900">
                Google Doc created successfully
              </p>
              <p className="text-sm text-emerald-800">{createdDoc.name}</p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={createdDoc.webViewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md transition-colors"
                >
                  Open in Google Docs
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Batch selection */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2.5">
                  1. Choose curriculum section
                </p>
                <div className="space-y-2">
                  {EXPORT_BATCHES.map((b) => {
                    const active = selectedBatch === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => handleBatchSelect(b.id)}
                        className={`w-full text-left px-4 py-3 rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#0B57D0] bg-[#F0F6FF]'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            {b.label}
                          </span>
                          <span className="text-xs text-slate-500 whitespace-nowrap">
                            {b.sessionRangeLabel}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">{b.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Destination mode */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2.5">
                  2. Destination in Google Docs
                </p>
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-md mb-4">
                  <button
                    type="button"
                    onClick={() => setMode('new')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                      mode === 'new'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Create New Google Doc
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('append')}
                    disabled={existingDocs.length === 0}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      mode === 'append'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Append to Existing ({existingDocs.length})
                  </button>
                </div>

                {mode === 'new' ? (
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600">
                      Document title
                    </span>
                    <input
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#0B57D0]"
                    />
                  </label>
                ) : (
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600">
                      Select an app-created Google Doc to append to
                    </span>
                    <select
                      value={targetDocId}
                      onChange={(e) => setTargetDocId(e.target.value)}
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-[#0B57D0]"
                    >
                      {existingDocs.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              {/* Offline copy / download alternatives */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyRich}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  {copiedRich ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {copiedRich ? 'Copied formatted notes' : 'Copy Rich HTML'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadMd}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download .md
                </button>
              </div>
            </>
          )}
        </div>

        {!createdDoc && (
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isWorking}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isWorking || (mode === 'append' && !targetDocId)}
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md transition-colors cursor-pointer disabled:opacity-60"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              {isWorking
                ? 'Creating Google Doc...'
                : mode === 'new'
                  ? 'Create Google Doc'
                  : 'Continue to Confirm Append'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
