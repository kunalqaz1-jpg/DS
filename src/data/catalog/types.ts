export type PortalCompletionStatus = 'completed' | 'in_progress' | 'pending';

export type TrackGroup = 'foundations' | 'core-ml' | 'genai' | 'dsa';

export type SnippetLanguage = 'python' | 'sql' | 'bash' | 'json' | 'text';

export interface CatalogCodeSnippet {
  title: string;
  language: SnippetLanguage;
  description: string;
  code: string;
}

export interface StudyTopicNote {
  topic: string;
  explanation: string;
  syntax?: string;
}

export interface SessionStudyNotes {
  overview: string;
  topicNotes: StudyTopicNote[];
  keyTakeaways: string[];
  commonMistake: string;
}

export interface CatalogSession {
  /** Stable unique ID across the whole program catalog */
  id: string;
  /** URL-friendly slug */
  slug: string;
  /** Normalized 1-based sequence order within the module */
  order: number;
  /** Original session number printed in the TOPS portal, or null if unnumbered */
  originalSessionNumber: number | null;
  /** Exact session title heading normalized for readability */
  title: string;
  /** Short title for sidebar TOC lists */
  shortTitle: string;
  /** Portal status visible in screenshot */
  portalStatus: Exclude<PortalCompletionStatus, 'in_progress'>;
  /** True when the portal entry had no session number, duplicate number, or out-of-order position */
  anomalyNote?: string;
  /** Exact subtopics extracted from the screenshot */
  topics: string[];
  /** Practical code, SQL, or CLI snippet aligned to this session */
  snippet: CatalogCodeSnippet;
  /** Concise interview tip or common pitfall */
  interviewTip: string;
  /** Set when part of a screenshot was truncated, collapsed, or unreadable */
  todoVerify?: string[];
  /** Optional reference to the existing deep 22-session Supervised ML note number */
  deepSessionNumber?: number;
}

export interface CurriculumModule {
  id: string;
  slug: string;
  /** Display order in the full TOPS Technologies program */
  programOrder: number;
  name: string;
  shortName: string;
  group: TrackGroup;
  groupLabel: string;
  description: string;
  /** Portal progress ratio captured from the screenshots */
  portalCompletedCount: number;
  portalTotalCount: number;
  portalStatus: PortalCompletionStatus;
  /** Summary of duplicate, missing, unnumbered, or out-of-order entries in the portal */
  anomalies: string[];
  /** True for the existing flagship 22-session Supervised ML module */
  isFlagshipDeepModule?: boolean;
  /** Sessions for extended modules (Supervised ML pulls directly from src/data/curriculum) */
  sessions: CatalogSession[];
}

export const TRACK_GROUP_META: Record<
  TrackGroup,
  { label: string; description: string }
> = {
  foundations: {
    label: 'Foundations, Python, Data & Stats',
    description: 'Core DS concepts, Git/GitHub, Python APIs, NumPy/Pandas/EDA, SQL databases, and statistics.',
  },
  'core-ml': {
    label: 'Machine Learning, Deep Learning & Apps',
    description: 'Supervised & Unsupervised ML, Streamlit apps, Neural Networks, Computer Vision, NLP, RL, and deployment.',
  },
  genai: {
    label: 'Generative AI, RAG & Agentic Systems',
    description: 'Gen AI models, Transformers/LLMs, LangChain, Prompt Engineering, RAG, Fine-Tuning, and Agentic AI/MCP.',
  },
  dsa: {
    label: 'Data Structures & Algorithms',
    description: '30-session Python DSA track covering complexity, patterns, trees, graphs, greedy, and interview prep.',
  },
};
