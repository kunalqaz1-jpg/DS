import { FOUNDATIONS_MODULES } from './foundationsModules';
import { ML_AND_APPS_MODULES } from './mlAndAppsModules';
import { GENAI_AND_DSA_MODULES } from './genAiAndDsaModules';
import {
  CatalogSession,
  CurriculumModule,
  PortalCompletionStatus,
  TrackGroup,
  TRACK_GROUP_META,
} from './types';

import { getSessionStudyNotes } from './notes';

export * from './types';
export * from './cheatSheets';
export * from './notes';
export { TRACK_GROUP_META };

export const ALL_MODULES: CurriculumModule[] = [
  ...FOUNDATIONS_MODULES,
  ...ML_AND_APPS_MODULES,
  ...GENAI_AND_DSA_MODULES,
];

export const EXTENDED_MODULES: CurriculumModule[] = ALL_MODULES.filter(
  (m) => !m.isFlagshipDeepModule
);

export const PROGRAM_TOTAL_SESSIONS = ALL_MODULES.reduce(
  (sum, m) => sum + m.portalTotalCount,
  0
);

export const PROGRAM_PORTAL_COMPLETED_SESSIONS = ALL_MODULES.reduce(
  (sum, m) => sum + m.portalCompletedCount,
  0
);

export const PROGRAM_GROUP_ORDER: TrackGroup[] = [
  'foundations',
  'core-ml',
  'genai',
  'dsa',
];

export interface CatalogAnomalySummary {
  moduleId: string;
  moduleName: string;
  anomalies: string[];
}

export const ALL_ANOMALIES: CatalogAnomalySummary[] = ALL_MODULES.filter(
  (m) => m.anomalies.length > 0
).map((m) => ({
  moduleId: m.id,
  moduleName: m.name,
  anomalies: m.anomalies,
}));

export const ALL_TODO_VERIFY: {
  moduleName: string;
  sessionTitle: string;
  items: string[];
}[] = ALL_MODULES.flatMap((m) =>
  m.sessions
    .filter((s) => s.todoVerify && s.todoVerify.length > 0)
    .map((s) => ({
      moduleName: m.name,
      sessionTitle: s.title,
      items: s.todoVerify!,
    }))
);

export function getModuleById(id: string): CurriculumModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}

export function getModulesByStatus(
  status: PortalCompletionStatus | 'all'
): CurriculumModule[] {
  if (status === 'all') return ALL_MODULES;
  return ALL_MODULES.filter((m) => m.portalStatus === status);
}

export function searchCatalogSessions(
  query: string,
  moduleId: string | 'all'
): { module: CurriculumModule; session: CatalogSession }[] {
  const q = query.trim().toLowerCase();
  const pool =
    moduleId === 'all'
      ? EXTENDED_MODULES
      : EXTENDED_MODULES.filter((m) => m.id === moduleId);

  const results: { module: CurriculumModule; session: CatalogSession }[] = [];
  for (const mod of pool) {
    for (const session of mod.sessions) {
      const notes = q ? getSessionStudyNotes(session.id) : undefined;
      if (
        !q ||
        session.title.toLowerCase().includes(q) ||
        session.shortTitle.toLowerCase().includes(q) ||
        session.topics.some((t) => t.toLowerCase().includes(q)) ||
        session.snippet.code.toLowerCase().includes(q) ||
        mod.name.toLowerCase().includes(q) ||
        (notes &&
          (notes.overview.toLowerCase().includes(q) ||
            notes.topicNotes.some(
              (tn) =>
                tn.topic.toLowerCase().includes(q) ||
                tn.explanation.toLowerCase().includes(q) ||
                (tn.syntax && tn.syntax.toLowerCase().includes(q))
            ) ||
            notes.keyTakeaways.some((k) => k.toLowerCase().includes(q)) ||
            notes.commonMistake.toLowerCase().includes(q)))
      ) {
        results.push({ module: mod, session });
      }
    }
  }
  return results;
}
