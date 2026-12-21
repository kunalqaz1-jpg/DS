import { useState } from 'react';
import { BookOpen, FileText, Code2, Table2, ExternalLink } from 'lucide-react';

interface SignedOutLandingProps {
  onSignIn: () => void;
  isSigningIn: boolean;
  notice: string | null;
}

const COVER_IMAGE_URL = '/src/assets/images/ml_curriculum_cover_1797767192377.jpg';

export function SignedOutLanding({
  onSignIn,
  isSigningIn,
  notice,
}: SignedOutLandingProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isEmbedded =
    typeof window !== 'undefined' && window.self !== window.top;

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A] flex flex-col">
      <header className="w-full max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between border-b border-slate-200">
        <span className="font-display text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          Data Science Studio
        </span>
        <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
          21 Modules &middot; 246 Sessions
        </span>
      </header>

      <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 md:px-10 py-12 md:py-16 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#0B57D0] tracking-wide mb-4">
              TOPS Technologies Data Science Program &middot; Google Docs Workspace
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold leading-[1.12] tracking-tight text-slate-900 mb-5 text-balance">
              Complete Data Science notes, ready for Google Docs.
            </h1>
            <p className="text-base leading-relaxed text-slate-600 max-w-[58ch] mb-8">
              Connect your Google account to browse all 21 TOPS Technologies Data Science
              modules—from Python, SQL, and Stats through ML, Deep Learning, Gen AI, RAG,
              Agentic AI, and DSA—plus quick-revision cheat sheets for every module,
              interactive labs, and direct Google Docs export.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
              <button
                type="button"
                onClick={onSignIn}
                disabled={isSigningIn}
                className="gsi-material-button"
              >
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      style={{ display: 'block' }}
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                    </svg>
                  </div>
                  <span className="whitespace-nowrap">
                    {isSigningIn ? 'Connecting to Google...' : 'Sign in with Google'}
                  </span>
                </div>
              </button>
              <p className="text-xs text-slate-500">
                Accesses only Google Docs &amp; Drive files created with this app.
              </p>
            </div>

            {isEmbedded && (
              <p className="text-xs text-slate-600 mb-6 flex flex-wrap items-center gap-1.5">
                <span>If Google sign-in does not advance inside the preview pane,</span>
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0B57D0] hover:underline"
                >
                  open in a new tab
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </p>
            )}

            {notice && (
              <div
                role="alert"
                className="mb-6 max-w-lg rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
              >
                {notice}
              </div>
            )}

            <div className="pt-8 mt-2 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <BookOpen className="w-4 h-4 text-slate-500 mb-2" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-900 tabular-nums">21 Modules</p>
                <p className="text-xs text-slate-500">246 total sessions</p>
              </div>
              <div>
                <Code2 className="w-4 h-4 text-slate-500 mb-2" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-900">Code &amp; SQL</p>
                <p className="text-xs text-slate-500">Snippets &amp; labs</p>
              </div>
              <div>
                <Table2 className="w-4 h-4 text-slate-500 mb-2" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-900">Cheat Sheets</p>
                <p className="text-xs text-slate-500">All 21 modules</p>
              </div>
              <div>
                <FileText className="w-4 h-4 text-slate-500 mb-2" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-900">Google Docs</p>
                <p className="text-xs text-slate-500">Direct export</p>
              </div>
            </div>
          </div>

          {/* Right Cover Illustration */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white flex flex-col">
              {!imgFailed ? (
                <img
                  src={COVER_IMAGE_URL}
                  alt="Minimalist editorial illustration of regression curves, decision boundaries, and coordinate grids representing supervised machine learning"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full min-h-[280px] object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-slate-100 via-white to-blue-50 flex flex-col items-center justify-center p-10 text-center">
                  <BookOpen className="w-10 h-10 text-[#0B57D0] mb-3" aria-hidden="true" />
                  <p className="font-display text-xl text-slate-900">
                    Data Science Studio
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    21 Modules &middot; All-Module Cheat Sheets
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
