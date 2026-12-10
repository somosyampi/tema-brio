'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'

const LABELS = { range: 'Arraste para comparar o antes e o depois' }

export function BeforeAfter({ start = 50, labels, children }: { start?: number; labels?: Partial<typeof LABELS>; children?: ReactNode }) {
  const t = { ...LABELS, ...labels }
  const [at, setAt] = useState(start)

  return (
    <div className="ba-stage" style={{ '--at': `${at}%` } as CSSProperties}>
      {children}
      <span className="ba-handle" aria-hidden="true" />
      <input className="ba-range" type="range" min={0} max={100} value={at} aria-label={t.range} onChange={(event) => setAt(Number(event.target.value))} />
    </div>
  )
}
