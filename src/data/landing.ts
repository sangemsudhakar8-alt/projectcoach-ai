import type { LucideIcon } from 'lucide-react'
import { CloudUpload, GraduationCap, MessagesSquare, ScanSearch } from 'lucide-react'

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string
  /** id of the section the link scrolls to */
  sectionId: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'How it works', sectionId: 'how-it-works' },
  { label: 'Learning levels', sectionId: 'learning-levels' },
  { label: 'Analysis report', sectionId: 'analysis-report' },
  { label: 'Who it is for', sectionId: 'who-it-is-for' },
]

/* ------------------------------------------------------------------ */
/* Hero – live data panel                                              */
/* ------------------------------------------------------------------ */

export type LevelKey = 'beginner' | 'intermediate' | 'advanced'

export interface LevelOption {
  key: LevelKey
  short: string
  label: string
}

export const LEVEL_OPTIONS: LevelOption[] = [
  { key: 'beginner', short: 'Beg', label: 'Beginner' },
  { key: 'intermediate', short: 'Int', label: 'Intermediate' },
  { key: 'advanced', short: 'Adv', label: 'Advanced' },
]

export type BarTone = 'rust' | 'olive' | 'green'

export interface TelemetryBar {
  label: string
  value: number
  tone: BarTone
}

export interface TelemetryData {
  title: string
  score: number
  bars: TelemetryBar[]
  file: string
  question: string
  mappedQuestions: number
  mappedFiles: number
}

/**
 * The "Intermediate" entry is taken verbatim from the Figma design.
 * "Beginner" and "Advanced" are illustrative values so the level switcher
 * in the design has something to switch between — replace with real
 * copy when available.
 */
export const TELEMETRY: Record<LevelKey, TelemetryData> = {
  beginner: {
    title: 'Beginner · Foundations & Purpose',
    score: 91,
    bars: [
      { label: 'Project Structure', value: 96, tone: 'rust' },
      { label: 'JSX & Components', value: 90, tone: 'olive' },
      { label: 'Scripts & Config', value: 82, tone: 'green' },
    ],
    file: 'src/App.tsx',
    question:
      '“What does this component render, and why does the parent keep the state instead of each child?”',
    mappedQuestions: 10,
    mappedFiles: 8,
  },
  intermediate: {
    title: 'Intermediate · API & Data Flow',
    score: 84,
    bars: [
      { label: 'Routing & Auth', value: 92, tone: 'rust' },
      { label: 'React State & Hooks', value: 84, tone: 'olive' },
      { label: 'MongoDB Indexing', value: 68, tone: 'green' },
    ],
    file: 'src/middleware/authJwt.ts',
    question:
      '“What happens if a Bearer token expires mid-session, and how would you rotate refresh tokens safely?”',
    mappedQuestions: 14,
    mappedFiles: 12,
  },
  advanced: {
    title: 'Advanced · Architecture & Trade-offs',
    score: 72,
    bars: [
      { label: 'Token Rotation Design', value: 78, tone: 'rust' },
      { label: 'Query & Index Strategy', value: 71, tone: 'olive' },
      { label: 'Scaling the API Layer', value: 64, tone: 'green' },
    ],
    file: 'src/models/Application.ts',
    question:
      '“Why add a compound index on userId and createdAt, and what does it cost you on every write?”',
    mappedQuestions: 9,
    mappedFiles: 7,
  },
}

/* ------------------------------------------------------------------ */
/* How it works                                                        */
/* ------------------------------------------------------------------ */

export interface Step {
  title: string
  description: string
  icon: LucideIcon
  tone: BarTone
}

export const STEPS: Step[] = [
  {
    title: '1. Upload ZIP safely',
    description:
      'Drop your project ZIP and set optional target company, role, and experience preferences.',
    icon: CloudUpload,
    tone: 'rust',
  },
  {
    title: '2. Inspect architecture',
    description:
      'Get an accurate tech stack, folder map, execution flow, and API/database breakdown.',
    icon: ScanSearch,
    tone: 'olive',
  },
  {
    title: '3. Learn at your level',
    description:
      'Switch between Beginner, Intermediate, and Advanced explanations tied to exact files.',
    icon: GraduationCap,
    tone: 'green',
  },
  {
    title: '4. Practise interviews',
    description:
      'Take project-specific quizzes and AI mock interviews with communication feedback.',
    icon: MessagesSquare,
    tone: 'rust',
  },
]

/* ------------------------------------------------------------------ */
/* Learning levels                                                     */
/* ------------------------------------------------------------------ */

export interface LevelCard {
  key: LevelKey
  badge: string
  title: string
  description: string
  featured?: boolean
}

export const LEVEL_CARDS: LevelCard[] = [
  {
    key: 'beginner',
    badge: 'Beginner',
    title: 'Foundations & purpose',
    description:
      'Plain-English explanations of what each file does, core syntax, and how basic building blocks fit together.',
  },
  {
    key: 'intermediate',
    badge: 'Intermediate',
    title: 'Logic, APIs & data flow',
    description:
      'Component interactions, state updates, middleware chains, and how requests travel from UI to database.',
    featured: true,
  },
  {
    key: 'advanced',
    badge: 'Advanced',
    title: 'Architecture & trade-offs',
    description:
      'Security boundaries, bottlenecks, scaling strategies, and why one technical approach beats another.',
  },
]

/* ------------------------------------------------------------------ */
/* Audience                                                            */
/* ------------------------------------------------------------------ */

export interface AudienceCard {
  title: string
  description: string
}

export const AUDIENCE: AudienceCard[] = [
  {
    title: 'B.Tech campus placements',
    description:
      'Turn semester and capstone projects into structured talking points for technical rounds.',
  },
  {
    title: 'Fresh graduates',
    description:
      'Practise answering follow-up questions on your portfolio apps with realistic mock interviews.',
  },
  {
    title: 'AI coding tool users',
    description:
      'Understand every file, hook, and endpoint inside code generated with AI assistants.',
  },
  {
    title: 'Project reviews & vivas',
    description:
      'Walk into lab evaluations with clear execution flows and component diagrams ready.',
  },
]
