import { useRef, useState, type DragEvent } from 'react'
import { CloudUpload, FolderArchive, ShieldCheck, Zap } from 'lucide-react'

import { MAX_ZIP_BYTES, SAMPLE_NAME } from '../../data/upload'

export interface SelectedArchive {
  name: string
  size?: number
  sample?: boolean
  file?: File
}

interface DropzoneProps {
  archive: SelectedArchive | null
  error: string | null
  onSelect: (archive: SelectedArchive | null) => void
  onError: (message: string | null) => void
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`

export function Dropzone({ archive, error, onSelect, onError }: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const accept = (file: File | undefined) => {
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.zip')) {
      onError('Only .zip archives are supported.')
      return
    }
    if (file.size > MAX_ZIP_BYTES) {
      onError('That archive is larger than 25 MB. Exclude node_modules and try again.')
      return
    }
    onError(null)
    onSelect({ name: file.name, size: file.size, file })
  }

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    setDragging(false)
    accept(e.dataTransfer.files[0])
  }

  return (
    <section className="drop-card" aria-labelledby="drop-title">
      <header className="drop-card__header">
        <div>
          <span className="tag">01 · Archive Dropzone</span>
          <h3 id="drop-title" className="drop-card__title">Select project archive</h3>
          <p className="drop-card__text">
            Extracted securely in an isolated sandbox. Only files inside your ZIP are analyzed.
          </p>
        </div>
        <span className="drop-card__badge" aria-hidden="true">
          <FolderArchive size={22} strokeWidth={1.75} />
        </span>
      </header>

      <label
        className={`dropzone${dragging ? ' is-dragging' : ''}${archive ? ' has-file' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <input
          ref={inputRef}
          className="sr-only"
          type="file"
          accept=".zip,application/zip,application/x-zip-compressed"
          onChange={(e) => {
            accept(e.target.files?.[0])
            e.target.value = ''
          }}
        />
        <span className="dropzone__icon" aria-hidden="true">
          <CloudUpload size={28} strokeWidth={1.75} />
        </span>

        {archive ? (
          <span className="dropzone__copy" aria-live="polite">
            <span className="dropzone__title dropzone__title--file">{archive.name}</span>
            <span className="dropzone__sub">
              {archive.size ? `${formatSize(archive.size)} · ` : 'Sample project · '}
              click to replace
            </span>
          </span>
        ) : (
          <span className="dropzone__copy">
            <span className="dropzone__title">
              Drag and drop your <code>.zip</code> archive
            </span>
            <span className="dropzone__sub">or click anywhere inside this zone to browse your computer</span>
          </span>
        )}

        <span className="dropzone__actions">
          {archive ? (
            <button
              type="button"
              className="sample-btn"
              onClick={(e) => { e.preventDefault(); onSelect(null) }}
            >
              Remove archive
            </button>
          ) : (
            <button
              type="button"
              className="sample-btn"
              onClick={(e) => {
                e.preventDefault()
                onError(null)
                onSelect({ name: SAMPLE_NAME, sample: true })
              }}
            >
              <Zap size={16} strokeWidth={1.75} aria-hidden="true" />
              Use sample: {SAMPLE_NAME}
            </button>
          )}
        </span>
      </label>

      {error ? <p className="drop-card__error" role="alert">{error}</p> : null}

      <p className="note">
        <ShieldCheck size={18} strokeWidth={1.75} aria-hidden="true" />
        <span>
          Analysis and interview questions reference only the files found in your ZIP—never invented
          stacks. GitHub import will arrive in a future release.
        </span>
      </p>
    </section>
  )
}
