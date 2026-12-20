import { ExternalLink, FileText, RefreshCw, Trash2, LogOut } from 'lucide-react';
import { StudyDocumentMeta } from '../data/curriculum';

interface MyDocsPanelProps {
  userEmail: string | null;
  docs: StudyDocumentMeta[];
  isLoading: boolean;
  error: string | null;
  needsReauth: boolean;
  onRefresh: () => void;
  onReauth: () => void;
  onSignOut: () => void;
  onOpenExport: () => void;
  onRequestDelete: (doc: StudyDocumentMeta) => void;
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export function MyDocsPanel({
  userEmail,
  docs,
  isLoading,
  error,
  needsReauth,
  onRefresh,
  onReauth,
  onSignOut,
  onOpenExport,
  onRequestDelete,
}: MyDocsPanelProps) {
  return (
    <div className="max-w-[1040px] mx-auto px-6 md:px-10 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
        <div>
          <h1 className="font-display text-3xl font-semibold text-slate-900 mb-1.5">
            My Exported Google Docs
          </h1>
          <p className="text-sm text-slate-600">
            Showing Google Docs created with this app
            {userEmail ? ` · Signed in as ${userEmail}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            Refresh
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-sm text-red-900">{error}</p>
          {needsReauth ? (
            <button
              type="button"
              onClick={onReauth}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-md cursor-pointer"
            >
              Reconnect Google
            </button>
          ) : (
            <button
              type="button"
              onClick={onRefresh}
              className="px-3 py-1.5 text-xs font-semibold text-red-800 border border-red-300 bg-white hover:bg-red-100 rounded-md cursor-pointer"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3" aria-label="Loading Google Docs">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-20 rounded-lg border border-slate-200 bg-white p-5 animate-pulse flex items-center justify-between"
            >
              <div className="space-y-2 w-1/2">
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-3 bg-slate-100 rounded w-1/3" />
              </div>
              <div className="h-8 w-24 bg-slate-100 rounded" />
            </div>
          ))}
        </div>
      ) : docs.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <FileText className="w-8 h-8 text-slate-400 mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900 mb-1.5">
            No study documents exported yet
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
            Export Part 1 (Sessions 1–7), any individual session, or the complete
            22-session handbook to create your first formatted Google Doc.
          </p>
          <button
            type="button"
            onClick={onOpenExport}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-md transition-colors cursor-pointer"
          >
            Export Part 1 (Sessions 1–7)
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <FileText
                  className="w-5 h-5 text-[#0B57D0] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {doc.name}
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                    Updated {formatDate(doc.modifiedTime)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={doc.webViewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B57D0] border border-blue-200 bg-[#F0F6FF] hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap"
                >
                  Open in Docs
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onRequestDelete(doc)}
                  aria-label={`Delete ${doc.name}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 border border-slate-200 hover:border-red-300 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
