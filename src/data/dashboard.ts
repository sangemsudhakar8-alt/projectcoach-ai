/**
 * Dashboard content from the Figma design. Shapes mirror what the future
 * Express/MongoDB API will return, so swapping in fetched data is a one-liner.
 */
export type FileStatus = 'needs-review' | 'mastered' | 'intermediate'
export type Tone = 'rust' | 'olive' | 'green'

export interface DashboardSummary {
  readiness: { score: number; max: number; benchmark: string; delta: string; trend: number[] }
  quiz: { average: number; label: string }
  projectsAnalyzed: number
  topics: { mastered: number; total: number }
}

export interface IndexedFile {
  path: string
  status: FileStatus
}

export interface FeaturedProject {
  name: string
  stack: string
  status: string
  summary: string
  hotspots: number
  files: IndexedFile[]
}

export interface CompactProject {
  name: string
  meta: string
  stack: string
}

export interface ReadinessMetric {
  label: string
  value: number
  tone: Tone
}

export const SUMMARY: DashboardSummary = {
  readiness: {
    score: 78,
    max: 100,
    benchmark: 'SDE-1 practice benchmark',
    delta: '+9 pts this week',
    trend: [26, 22, 24, 18, 12, 14, 4],
  },
  quiz: { average: 84, label: 'Across 6 project-specific quizzes' },
  projectsAnalyzed: 3,
  topics: { mastered: 14, total: 20 },
}

export const FEATURED_PROJECT: FeaturedProject = {
  name: 'CampusPlacementPortal',
  stack: 'React · TypeScript · Express · MongoDB',
  status: 'Analyzed',
  summary:
    '42 files indexed · Target: Atlassian SDE-1 · Intermediate track active (76% complete).',
  hotspots: 3,
  files: [
    { path: 'src/middleware/authJwt.ts', status: 'needs-review' },
    { path: 'src/routes/drives.ts', status: 'mastered' },
    { path: 'src/hooks/usePlacementFilter.ts', status: 'intermediate' },
  ],
}

export const FILE_STATUS_LABEL: Record<FileStatus, string> = {
  'needs-review': 'Needs review',
  mastered: 'Mastered',
  intermediate: 'Intermediate',
}

export const COMPACT_PROJECT: CompactProject = {
  name: 'FinTrackAPI',
  meta: '19 files · Quiz 88%',
  stack: 'Node.js · Express · Mongoose',
}

export const READINESS_BREAKDOWN: ReadinessMetric[] = [
  { label: 'Project Understanding', value: 88, tone: 'rust' },
  { label: 'Technical Knowledge', value: 79, tone: 'olive' },
  { label: 'Communication Clarity', value: 74, tone: 'green' },
]

export const NEXT_TOPICS: string[] = [
  'JWT refresh-token rotation in Express',
  'MongoDB compound index trade-offs',
  'Explaining React useEffect cleanup',
]
