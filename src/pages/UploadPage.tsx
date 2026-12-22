import { useState, type FormEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { AppShell } from '../components/app/AppShell'
import { Button } from '../components/ui/Button'
import { Dropzone, type SelectedArchive } from '../components/upload/Dropzone'
import { ProjectForm, type ProjectFormValues } from '../components/upload/ProjectForm'
import { ROUTES } from '../config/routes'
import { EXPERIENCE_CHOICES, LEVEL_CHOICES, SAMPLE_NAME } from '../data/upload'
import { submitProject } from '../services/projects'

const INITIAL: ProjectFormValues = {
  projectName: '',
  targetCompany: '',
  targetRole: '',
  startingLevel: LEVEL_CHOICES[1],
  experience: EXPERIENCE_CHOICES[0],
}

export default function UploadPage() {
  const navigate = useNavigate()
  const [archive, setArchive] = useState<SelectedArchive | null>(null)
  const [values, setValues] = useState<ProjectFormValues>(INITIAL)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const select = (next: SelectedArchive | null) => {
    setArchive(next)
    // Pre-fill the project name from the archive if the user hasn't typed one.
    if (next && !values.projectName) {
      setValues((v) => ({ ...v, projectName: next.name.replace(/\.zip$/i, '') }))
    }
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!archive) {
      setError('Select or drop a .zip archive first, or use the sample project.')
      return
    }
    setBusy(true)
    try {
      await submitProject({
        ...values,
        archive: archive.file ?? { name: archive.name || SAMPLE_NAME, sample: true },
      })
      navigate(ROUTES.dashboard)
    } catch {
      setError('Something went wrong while uploading. Please try again.')
      setBusy(false)
    }
  }

  return (
    <AppShell
      title="Upload Project ZIP"
      action={
        <Button
          href={ROUTES.dashboard}
          variant="secondary"
          size="md"
          icon={<ArrowLeft size={18} strokeWidth={1.75} />}
        >
          Back to Dashboard
        </Button>
      }
    >
      <div className="intro">
        <div>
          <p className="intro__eyebrow">STEP 01 — SOURCE INGESTION</p>
          <h2 className="intro__title">Drop your codebase, set your interview target</h2>
        </div>
        <p className="intro__meta">JS / TS archives · Max 25 MB · Exclude node_modules</p>
      </div>

      <div className="upload-grid">
        <Dropzone archive={archive} error={error} onSelect={select} onError={setError} />
        <div className="upload-grid__side">
          <ProjectForm
            values={values}
            busy={busy}
            onChange={(patch) => setValues((v) => ({ ...v, ...patch }))}
            onSubmit={onSubmit}
          />
        </div>
      </div>
    </AppShell>
  )
}
