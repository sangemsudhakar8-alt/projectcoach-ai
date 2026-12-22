import { Upload } from 'lucide-react'
import { AppShell } from '../components/app/AppShell'
import { KpiRow } from '../components/dashboard/KpiRow'
import { ProjectsSection } from '../components/dashboard/ProjectsSection'
import { ReadinessSection } from '../components/dashboard/ReadinessSection'
import { Button } from '../components/ui/Button'
import { ROUTES } from '../config/routes'
import { SUMMARY } from '../data/dashboard'

export default function DashboardPage() {
  return (
    <AppShell
      title="Dashboard"
      action={
        <Button href={ROUTES.upload} variant="primary" size="md" icon={<Upload size={18} strokeWidth={1.75} />}>
          Upload Project ZIP
        </Button>
      }
    >
      <KpiRow summary={SUMMARY} />
      <div className="dash-split">
        <ProjectsSection />
        <ReadinessSection />
      </div>
    </AppShell>
  )
}
