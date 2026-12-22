import { ChevronDown, Sparkles } from 'lucide-react'
import type { FormEvent } from 'react'
import { EXPERIENCE_CHOICES, LEVEL_CHOICES } from '../../data/upload'

export interface ProjectFormValues {
  projectName: string
  targetCompany: string
  targetRole: string
  startingLevel: string
  experience: string
}

interface ProjectFormProps {
  values: ProjectFormValues
  busy: boolean
  onChange: (patch: Partial<ProjectFormValues>) => void
  onSubmit: (e: FormEvent) => void
}

export function ProjectForm({ values, busy, onChange, onSubmit }: ProjectFormProps) {
  return (
    <form className="cal-card" onSubmit={onSubmit} aria-labelledby="cal-title">
      <header className="cal-card__header">
        <p className="cal-card__eyebrow">02 · INTERVIEW CALIBRATION</p>
        <h3 id="cal-title" className="cal-card__title">Project details &amp; preferences</h3>
        <p className="cal-card__text">
          Optional preferences tailor your AI-generated practice questions and mock rounds.
        </p>
      </header>

      <label className="field">
        <span className="field__label">Project name</span>
        <input
          className="input"
          type="text"
          name="projectName"
          placeholder="e.g. CampusPlacementPortal"
          value={values.projectName}
          onChange={(e) => onChange({ projectName: e.target.value })}
        />
      </label>

      <div className="cal-card__pair">
        <label className="field">
          <span className="field__label">Target company (optional)</span>
          <input
            className="input"
            type="text"
            name="targetCompany"
            placeholder="e.g. Atlassian, TCS Digital"
            value={values.targetCompany}
            onChange={(e) => onChange({ targetCompany: e.target.value })}
          />
        </label>
        <label className="field">
          <span className="field__label">Target job role (optional)</span>
          <input
            className="input"
            type="text"
            name="targetRole"
            placeholder="e.g. SDE-1, Frontend Intern"
            value={values.targetRole}
            onChange={(e) => onChange({ targetRole: e.target.value })}
          />
        </label>
      </div>

      <div className="cal-card__pair">
        <label className="field">
          <span className="field__label">Starting learning level</span>
          <span className="select">
            <select
              className="input"
              name="startingLevel"
              value={values.startingLevel}
              onChange={(e) => onChange({ startingLevel: e.target.value })}
            >
              {LEVEL_CHOICES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </label>
        <label className="field">
          <span className="field__label">Experience level</span>
          <span className="select">
            <select
              className="input"
              name="experience"
              value={values.experience}
              onChange={(e) => onChange({ experience: e.target.value })}
            >
              {EXPERIENCE_CHOICES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </label>
      </div>

      <button type="submit" className="btn btn--accent btn--lg btn--block cal-card__submit" disabled={busy}>
        <Sparkles size={18} strokeWidth={1.75} aria-hidden="true" />
        <span>{busy ? 'Analyzing…' : 'Analyze Project'}</span>
      </button>
    </form>
  )
}
