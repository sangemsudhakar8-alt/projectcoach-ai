import type { LucideIcon } from 'lucide-react'
import {
  ChartColumn,
  FileUp,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react'
import { ROUTES } from '../config/routes'

export interface SideNavItem {
  label: string
  icon: LucideIcon
  /** Omit while the destination page does not exist yet */
  to?: string
}

export const SIDE_NAV: SideNavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, to: ROUTES.dashboard },
  { label: 'Upload Project', icon: FileUp, to: ROUTES.upload },
  { label: 'Learning Center', icon: GraduationCap },
  { label: 'Mock Interviews', icon: Users },
  { label: 'Performance', icon: ChartColumn },
  { label: 'Settings', icon: Settings },
]
