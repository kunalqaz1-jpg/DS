import { SessionStudyNotes } from '../types';
import { INTRO_PYTHON_NOTES } from './introPythonNotes';
import { DATA_SQL_STATS_NOTES } from './dataSqlStatsNotes';
import { ML_APPS_NOTES } from './mlAppsNotes';
import { GENAI_NOTES } from './genaiNotes';
import { DSA_NOTES } from './dsaNotes';

export const ALL_SESSION_STUDY_NOTES: Record<string, SessionStudyNotes> = {
  ...INTRO_PYTHON_NOTES,
  ...DATA_SQL_STATS_NOTES,
  ...ML_APPS_NOTES,
  ...GENAI_NOTES,
  ...DSA_NOTES,
};

export function getSessionStudyNotes(sessionId: string): SessionStudyNotes | undefined {
  return ALL_SESSION_STUDY_NOTES[sessionId];
}
