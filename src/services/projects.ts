/**
 * Frontend stub for the future Express API.
 * TODO: replace the body with
 *   fetch('/api/projects', { method: 'POST', body: formData })
 * Gemini calls stay on the backend — never ship API keys to the browser.
 */
export interface ProjectSubmission {
  archive: File | { name: string; sample: true }
  projectName: string
  targetCompany: string
  targetRole: string
  startingLevel: string
  experience: string
}

export interface SubmissionResult {
  projectId: string
}

export async function submitProject(input: ProjectSubmission): Promise<SubmissionResult> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  return { projectId: `local-${input.projectName.trim().toLowerCase().replace(/\s+/g, '-') || 'project'}` }
}
