import { SESSIONS_PART_1 } from './part1';
import { SESSIONS_PART_2 } from './part2';
import { SESSIONS_PART_3 } from './part3';
import { MASTER_CHEAT_SHEET_TABLE, QUICK_DECISION_GUIDE } from './cheatSheet';
import { BatchId, SessionNote } from './types';

export * from './types';
export { MASTER_CHEAT_SHEET_TABLE, QUICK_DECISION_GUIDE };

export const ALL_SESSIONS: SessionNote[] = [
  ...SESSIONS_PART_1,
  ...SESSIONS_PART_2,
  ...SESSIONS_PART_3,
];

export function getSessionsForBatch(batch: BatchId): SessionNote[] {
  if (batch === 'part1') return SESSIONS_PART_1;
  if (batch === 'part2') return SESSIONS_PART_2;
  if (batch === 'part3') return SESSIONS_PART_3;
  if (batch === 'cheatsheet') return [];
  return ALL_SESSIONS;
}
