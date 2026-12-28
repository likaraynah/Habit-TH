type ProgressRingProps = {
  done: number
  total: number
}

export function ProgressRing({ done, total }: ProgressRingProps) {
  const radius = 42
  const circumference = 2 * Math.PI * radius
  const ratio = total === 0 ? 0 : done / total
  const offset = circumference * (1 - ratio)

  return (
    <div className="progress-ring" data-testid="today-progress">
      <svg viewBox="0 0 108 108" aria-hidden="true">
        <circle className="ring-track" cx="54" cy="54" r={radius} />
        <circle
          className="ring-value"
          cx="54"
          cy="54"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="progress-ring-label">
        <strong>
          {done}/{total}
        </strong>
        <span>วันนี้</span>
      </div>
    </div>
  )
}
