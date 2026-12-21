import { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Search,
  CheckCircle2,
  Loader2,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  ALL_SESSIONS,
  BatchId,
  MODULE_META,
  ModuleId,
  SessionNote,
  StudyDocumentMeta,
} from './data/curriculum';
import {
  clearAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from './lib/firebaseAuth';
import {
  appendToGoogleDoc,
  createFormattedGoogleDoc,
  deleteGoogleDoc,
  listStudyDocs,
  WorkspaceApiError,
} from './lib/googleDocsService';
import {
  buildBatchAppendText,
  buildBatchHtml,
  buildSingleSessionHtml,
} from './lib/formatters';
import { SignedOutLanding } from './components/SignedOutLanding';
import { AppView, TopBar } from './components/TopBar';
import { OverviewView } from './components/OverviewView';
import { SessionReader } from './components/SessionReader';
import { CatalogSessionView } from './components/CatalogSessionView';
import { CheatSheetView } from './components/CheatSheetView';
import { MyDocsPanel } from './components/MyDocsPanel';
import { ExportModal } from './components/ExportModal';
import { ConfirmModal } from './components/ConfirmModal';
import {
  ALL_MODULES,
  EXTENDED_MODULES,
  PROGRAM_GROUP_ORDER,
  TRACK_GROUP_META,
  getModuleById,
  searchCatalogSessions,
} from './data/catalog';

const STORAGE_KEY = 'ml_study_completed_sessions_v1';
const CATALOG_STORAGE_KEY = 'ml_study_catalog_completed_v1';

interface ToastState {
  message: string;
  link?: string;
  kind: 'success' | 'error';
}

export default function App() {
  // Auth state gated per Google Workspace integration pattern
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  // Navigation & study state
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [activeCatalogModuleId, setActiveCatalogModuleId] = useState<string>('supervised-ml');
  const [selectedCatalogSessionId, setSelectedCatalogSessionId] = useState<string | null>(null);
  const [cheatSheetModuleId, setCheatSheetModuleId] = useState<string>('all');
  const [selectedSessionNum, setSelectedSessionNum] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'all'>('all');
  const [completedSessions, setCompletedSessions] = useState<number[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });
  const [catalogCompletedIds, setCatalogCompletedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(CATALOG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Google Docs live Drive state (never seeded with fake data)
  const [docs, setDocs] = useState<StudyDocumentMeta[]>([]);
  const [isLoadingDocs, setIsLoadingDocs] = useState(false);
  const [docsError, setDocsError] = useState<string | null>(null);
  const [docsNeedsReauth, setDocsNeedsReauth] = useState(false);

  // Export & Confirmation modal state
  const [exportOpen, setExportOpen] = useState(false);
  const [exportDefaultBatch, setExportDefaultBatch] = useState<BatchId>('part1');
  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const [pendingAppend, setPendingAppend] = useState<{
    batch: BatchId;
    targetDoc: StudyDocumentMeta;
  } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<StudyDocumentMeta | null>(null);
  const [isConfirmBusy, setIsConfirmBusy] = useState(false);

  const showToast = useCallback((next: ToastState) => {
    setToast(next);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 6500);
    return () => window.clearTimeout(id);
  }, [toast]);

  const fetchDocs = useCallback(async (activeToken: string) => {
    setIsLoadingDocs(true);
    setDocsError(null);
    setDocsNeedsReauth(false);
    try {
      const list = await listStudyDocs(activeToken);
      setDocs(list);
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        clearAccessToken();
        setDocsNeedsReauth(true);
        setDocsError('Your Google session expired. Please reconnect to access Google Docs.');
      } else {
        setDocsError(
          err instanceof Error ? err.message : 'Unable to load your Google Docs right now.'
        );
      }
    } finally {
      setIsLoadingDocs(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
        void fetchDocs(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
        setDocs([]);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, [fetchDocs]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
      setDocsNeedsReauth(false);
      await fetchDocs(result.accessToken);
    } catch (err: unknown) {
      const authErr = err as { code?: string; message?: string };
      const code = authErr?.code ?? '';
      if (code === 'auth/unauthorized-domain') {
        setAuthNotice(
          `This preview domain (${window.location.hostname}) is not authorized in Firebase Authentication yet. Add it under Authentication → Settings → Authorized domains, or open the published app URL.`
        );
      } else if (code === 'auth/popup-blocked') {
        setAuthNotice(
          'Your browser blocked the Google sign-in pop-up. Allow pop-ups for this site or open the app in a standalone browser tab.'
        );
      } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthNotice(
          'The Google sign-in window closed before finishing. Inside the AI Studio preview frame, pop-ups can be blocked—try opening the app in a separate browser tab.'
        );
      } else if (code === 'auth/operation-not-allowed') {
        setAuthNotice(
          'Google sign-in is not enabled in this Firebase project yet. Enable the Google provider under Authentication → Sign-in method.'
        );
      } else {
        setAuthNotice(
          `Could not complete Google sign-in${code ? ` (${code})` : ''}. If you are viewing inside the AI Studio preview frame, try opening the app in a separate browser tab.`
        );
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setDocs([]);
    setNeedsAuth(true);
    setActiveView('overview');
  };

  const handleToggleComplete = (num: number) => {
    setCompletedSessions((prev) => {
      const next = prev.includes(num)
        ? prev.filter((n) => n !== num)
        : [...prev, num].sort((a, b) => a - b);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleToggleCatalogComplete = (sessionId: string) => {
    setCatalogCompletedIds((prev) => {
      const next = prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId];
      try {
        window.localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const handleCreateNewDoc = async (
    batch: BatchId,
    customTitle: string
  ): Promise<StudyDocumentMeta | null> => {
    if (!token) {
      setNeedsAuth(true);
      return null;
    }
    setIsExporting(true);
    try {
      const html = buildBatchHtml(batch);
      const created = await createFormattedGoogleDoc(token, customTitle, html);
      setDocs((prev) => [created, ...prev]);
      showToast({
        kind: 'success',
        message: `Created "${created.name}" in Google Docs.`,
        link: created.webViewLink,
      });
      return created;
    } catch (err) {
      if (err instanceof WorkspaceApiError && err.status === 401) {
        clearAccessToken();
        setDocsNeedsReauth(true);
        showToast({
          kind: 'error',
          message: 'Session expired. Please reconnect your Google account.',
        });
      } else {
        showToast({
          kind: 'error',
          message: err instanceof Error ? err.message : 'Failed to create Google Doc.',
        });
      }
      return null;
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportSingleSession = async (session: SessionNote) => {
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setIsExporting(true);
    try {
      const html = buildSingleSessionHtml(session);
      const created = await createFormattedGoogleDoc(token, session.title, html);
      setDocs((prev) => [created, ...prev]);
      showToast({
        kind: 'success',
        message: `Saved Session ${session.number} to Google Docs.`,
        link: created.webViewLink,
      });
    } catch (err) {
      showToast({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Could not export session.',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleConfirmAppend = async () => {
    if (!pendingAppend || !token) return;
    setIsConfirmBusy(true);
    try {
      const text = buildBatchAppendText(pendingAppend.batch);
      await appendToGoogleDoc(token, pendingAppend.targetDoc.id, text);
      showToast({
        kind: 'success',
        message: `Appended notes to "${pendingAppend.targetDoc.name}".`,
        link: pendingAppend.targetDoc.webViewLink,
      });
      setPendingAppend(null);
      setExportOpen(false);
      await fetchDocs(token);
    } catch (err) {
      showToast({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Failed to append to Google Doc.',
      });
    } finally {
      setIsConfirmBusy(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete || !token) return;
    setIsConfirmBusy(true);
    try {
      await deleteGoogleDoc(token, pendingDelete.id);
      setDocs((prev) => prev.filter((d) => d.id !== pendingDelete.id));
      showToast({
        kind: 'success',
        message: `Deleted "${pendingDelete.name}" from Google Drive.`,
      });
      setPendingDelete(null);
    } catch (err) {
      showToast({
        kind: 'error',
        message: err instanceof Error ? err.message : 'Failed to delete Google Doc.',
      });
    } finally {
      setIsConfirmBusy(false);
    }
  };

  const activeSession = useMemo(
    () => ALL_SESSIONS.find((s) => s.number === selectedSessionNum) ?? ALL_SESSIONS[0],
    [selectedSessionNum]
  );

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SESSIONS.filter((s) => {
      if (moduleFilter !== 'all' && s.module !== moduleFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.topicsCovered.some((t) => t.toLowerCase().includes(q)) ||
        s.codeExample.code.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, moduleFilter]);

  const activeCatalogModule = useMemo(
    () => getModuleById(activeCatalogModuleId) ?? EXTENDED_MODULES[0],
    [activeCatalogModuleId]
  );

  const isViewingDeepModule = activeCatalogModuleId === 'supervised-ml';

  const activeCatalogSessions = useMemo(() => {
    if (isViewingDeepModule) return [];
    const results = searchCatalogSessions(searchQuery, activeCatalogModule.id);
    return results.map((r) => r.session);
  }, [isViewingDeepModule, searchQuery, activeCatalogModule.id]);

  const activeCatalogSession = useMemo(() => {
    if (isViewingDeepModule) return null;
    const pool = activeCatalogModule.sessions;
    return pool.find((s) => s.id === selectedCatalogSessionId) ?? pool[0] ?? null;
  }, [isViewingDeepModule, activeCatalogModule, selectedCatalogSessionId]);

  const activeCatalogIndex = useMemo(() => {
    if (!activeCatalogSession) return -1;
    return activeCatalogModule.sessions.findIndex((s) => s.id === activeCatalogSession.id);
  }, [activeCatalogModule, activeCatalogSession]);

  const openSession = (num: number) => {
    setActiveCatalogModuleId('supervised-ml');
    setSelectedSessionNum(num);
    setActiveView('sessions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalogModule = (moduleId: string, sessionId?: string) => {
    if (moduleId === 'supervised-ml') {
      openSession(1);
      return;
    }
    const mod = getModuleById(moduleId);
    setActiveCatalogModuleId(moduleId);
    setSelectedCatalogSessionId(sessionId ?? mod?.sessions[0]?.id ?? null);
    setSearchQuery('');
    setActiveView('sessions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCheatSheet = (moduleId: string = 'all') => {
    setCheatSheetModuleId(moduleId);
    setActiveView('cheatsheet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExportBatch = (batch: BatchId) => {
    setExportDefaultBatch(batch);
    setExportOpen(true);
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <Loader2 className="w-5 h-5 animate-spin text-[#0B57D0]" aria-hidden="true" />
          <span>Checking Google Workspace connection...</span>
        </div>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <SignedOutLanding
        onSignIn={handleLogin}
        isSigningIn={isLoggingIn}
        notice={authNotice}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A] flex flex-col">
      <TopBar
        activeView={activeView}
        onNavigate={(view) => {
          if (view === 'cheatsheet') {
            setCheatSheetModuleId('all');
          }
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenExport={() => openExportBatch('part1')}
      />

      <main className="flex-1">
        {activeView === 'overview' && (
          <OverviewView
            completedSessions={completedSessions}
            catalogCompletedIds={catalogCompletedIds}
            onSelectSession={openSession}
            onSelectCatalogModule={openCatalogModule}
            onOpenExportBatch={openExportBatch}
            onOpenCheatSheet={openCheatSheet}
          />
        )}

        {activeView === 'sessions' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Left Table of Contents Sidebar */}
            <aside className="no-print lg:col-span-3 lg:sticky lg:top-24 rounded-lg border border-slate-200 bg-white overflow-hidden">
              <div className="p-4 border-b border-slate-200 space-y-3">
                <label className="block">
                  <span className="sr-only">Select program module</span>
                  <select
                    value={activeCatalogModuleId}
                    onChange={(e) => openCatalogModule(e.target.value)}
                    className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#0B57D0]"
                  >
                    {PROGRAM_GROUP_ORDER.map((groupId) => (
                      <optgroup key={groupId} label={TRACK_GROUP_META[groupId].label}>
                        {ALL_MODULES.filter((m) => m.group === groupId).map((mod) => (
                          <option key={mod.id} value={mod.id}>
                            {String(mod.programOrder).padStart(2, '0')}. {mod.shortName} ({mod.portalTotalCount})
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
                    placeholder={
                      isViewingDeepModule
                        ? 'Search 22 sessions...'
                        : `Search ${activeCatalogModule.sessions.length} sessions...`
                    }
                    className="w-full rounded-md border border-slate-200 bg-[#F8FAFC] pl-9 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0B57D0] focus:bg-white"
                  />
                </div>

                {isViewingDeepModule && (
                  <label className="block">
                    <span className="sr-only">Filter by module</span>
                    <select
                      value={moduleFilter}
                      onChange={(e) => setModuleFilter(e.target.value as ModuleId | 'all')}
                      className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-[#0B57D0]"
                    >
                      <option value="all">All 5 Modules (22 Sessions)</option>
                      {(Object.keys(MODULE_META) as ModuleId[]).map((id) => (
                        <option key={id} value={id}>
                          {MODULE_META[id].label}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              <div className="subtle-scroll max-h-[60vh] lg:max-h-[calc(100vh-260px)] overflow-y-auto divide-y divide-slate-100">
                {isViewingDeepModule ? (
                  filteredSessions.length === 0 ? (
                    <p className="p-4 text-xs text-slate-500 text-center">
                      No matching sessions found.
                    </p>
                  ) : (
                    filteredSessions.map((s) => {
                      const active = s.number === activeSession.number;
                      const done = completedSessions.includes(s.number);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => openSession(s.number)}
                          className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#F0F6FF] text-[#0B57D0] font-semibold'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono text-[11px] opacity-60 shrink-0 tabular-nums">
                              {String(s.number).padStart(2, '0')}
                            </span>
                            <span className="text-xs truncate">{s.shortTitle}</span>
                          </div>
                          {done && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                              aria-label="Completed"
                            />
                          )}
                        </button>
                      );
                    })
                  )
                ) : activeCatalogSessions.length === 0 ? (
                  <p className="p-4 text-xs text-slate-500 text-center">
                    No matching sessions found.
                  </p>
                ) : (
                  activeCatalogSessions.map((s) => {
                    const active = activeCatalogSession?.id === s.id;
                    const done = catalogCompletedIds.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSelectedCatalogSessionId(s.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#F0F6FF] text-[#0B57D0] font-semibold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-[11px] opacity-60 shrink-0 tabular-nums">
                            {String(s.order).padStart(2, '0')}
                          </span>
                          <span className="text-xs truncate">{s.shortTitle}</span>
                        </div>
                        {done && (
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                            aria-label="Completed"
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Right Main Reading Column */}
            <div className="lg:col-span-9 min-w-0">
              {isViewingDeepModule ? (
                <SessionReader
                  session={activeSession}
                  isCompleted={completedSessions.includes(activeSession.number)}
                  onToggleComplete={handleToggleComplete}
                  onPrev={
                    activeSession.number > 1
                      ? () => openSession(activeSession.number - 1)
                      : null
                  }
                  onNext={
                    activeSession.number < ALL_SESSIONS.length
                      ? () => openSession(activeSession.number + 1)
                      : null
                  }
                  onExportSession={handleExportSingleSession}
                  isExporting={isExporting}
                />
              ) : (
                activeCatalogSession && (
                  <CatalogSessionView
                    module={activeCatalogModule}
                    session={activeCatalogSession}
                    isCompleted={catalogCompletedIds.includes(activeCatalogSession.id)}
                    onToggleComplete={handleToggleCatalogComplete}
                    onPrev={
                      activeCatalogIndex > 0
                        ? () => {
                            const prev = activeCatalogModule.sessions[activeCatalogIndex - 1];
                            setSelectedCatalogSessionId(prev.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        : null
                    }
                    onNext={
                      activeCatalogIndex < activeCatalogModule.sessions.length - 1
                        ? () => {
                            const next = activeCatalogModule.sessions[activeCatalogIndex + 1];
                            setSelectedCatalogSessionId(next.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        : null
                    }
                    onBackToOverview={() => {
                      setActiveView('overview');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  />
                )
              )}
            </div>
          </div>
        )}

        {activeView === 'cheatsheet' && (
          <CheatSheetView
            key={cheatSheetModuleId}
            initialModuleId={cheatSheetModuleId}
            onExportCheatSheet={() => openExportBatch('cheatsheet')}
            onOpenModule={(modId) => openCatalogModule(modId)}
          />
        )}

        {activeView === 'docs' && (
          <MyDocsPanel
            userEmail={user?.email ?? null}
            docs={docs}
            isLoading={isLoadingDocs}
            error={docsError}
            needsReauth={docsNeedsReauth}
            onRefresh={() => token && void fetchDocs(token)}
            onReauth={() => void handleLogin()}
            onSignOut={() => void handleSignOut()}
            onOpenExport={() => openExportBatch('part1')}
            onRequestDelete={(doc) => setPendingDelete(doc)}
          />
        )}
      </main>

      {/* Modals */}
      <ExportModal
        isOpen={exportOpen}
        defaultBatch={exportDefaultBatch}
        existingDocs={docs}
        isWorking={isExporting}
        onClose={() => setExportOpen(false)}
        onCreateNewDoc={handleCreateNewDoc}
        onRequestAppendDoc={(batch, targetDoc) =>
          setPendingAppend({ batch, targetDoc })
        }
      />

      <ConfirmModal
        isOpen={Boolean(pendingAppend)}
        title="Append notes to existing Google Doc?"
        description={
          pendingAppend
            ? `This will add the selected study notes (${pendingAppend.batch.toUpperCase()}) directly to the end of "${pendingAppend.targetDoc.name}" in Google Docs.`
            : ''
        }
        confirmLabel="Confirm Append"
        isBusy={isConfirmBusy}
        onConfirm={() => void handleConfirmAppend()}
        onCancel={() => setPendingAppend(null)}
      />

      <ConfirmModal
        isOpen={Boolean(pendingDelete)}
        title="Delete Google Doc?"
        description={
          pendingDelete
            ? `Are you sure you want to permanently delete "${pendingDelete.name}" from your Google Drive? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Document"
        isDanger
        isBusy={isConfirmBusy}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setPendingDelete(null)}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-50 max-w-sm rounded-lg border px-4 py-3 shadow-lg flex items-start gap-3 ${
            toast.kind === 'error'
              ? 'border-red-300 bg-red-50 text-red-900'
              : 'border-emerald-300 bg-white text-slate-900'
          }`}
        >
          <div className="flex-1 text-sm">
            <p className="font-medium">{toast.message}</p>
            {toast.link && (
              <a
                href={toast.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B57D0] hover:underline mt-1"
              >
                Open in Google Docs
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
