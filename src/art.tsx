const BURST = Array.from({ length: 24 }, (_, index) => {
  const angle = (index * Math.PI) / 12
  const radius = index % 2 ? 46 : 60
  return `${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`
}).join(' ')

export function Stage({ className = 'art' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 640" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <circle className="art-disc" cx="300" cy="280" r="236" />
      <circle className="art-ring" cx="300" cy="280" r="276" />
      <path className="art-podium" d="M96 520v58c0 28 91 50 204 50s204-22 204-50v-58z" />
      <ellipse className="art-podium-top" cx="300" cy="520" rx="204" ry="40" />
      <rect className="art-product" x="214" y="150" width="172" height="356" rx="54" />
      <rect className="art-cap" x="246" y="104" width="108" height="66" rx="18" />
      <rect className="art-label" x="214" y="276" width="172" height="118" />
      <path className="art-shine" d="M246 196c0-14 8-22 20-22M246 214v48" />
      <g className="art-burst" transform="translate(470 150) rotate(-12)">
        <polygon points={BURST} />
        <circle r="30" className="art-burst-core" />
      </g>
      <path className="art-spark" d="M104 170c4 22 10 28 32 32-22 4-28 10-32 32-4-22-10-28-32-32 22-4 28-10 32-32zM520 380c3 15 7 19 22 22-15 3-19 7-22 22-3-15-7-19-22-22 15-3 19-7 22-22z" />
    </svg>
  )
}

export function Texture({ kind }: { kind: 'before' | 'after' }) {
  return (
    <svg className="art art-texture" data-kind={kind} viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect className="art-ground" width="400" height="400" />
      {kind === 'before' ? (
        <g className="art-blots">
          <circle cx="90" cy="110" r="46" />
          <circle cx="250" cy="70" r="30" />
          <circle cx="320" cy="210" r="58" />
          <circle cx="140" cy="290" r="38" />
          <circle cx="230" cy="340" r="24" />
          <circle cx="60" cy="230" r="18" />
        </g>
      ) : (
        <g className="art-glow">
          <circle cx="290" cy="230" r="170" />
          <circle cx="290" cy="230" r="100" />
          <path d="M290 196c3 20 8 25 28 28-20 3-25 8-28 28-3-20-8-25-28-28 20-3 25-8 28-28zM212 300c2 11 5 14 16 16-11 2-14 5-16 16-2-11-5-14-16-16 11-2 14-5 16-16zM356 312c2 9 4 11 13 13-9 2-11 4-13 13-2-9-4-11-13-13 9-2 11-4 13-13z" />
        </g>
      )}
    </svg>
  )
}
