import type { Year, Selections } from '../types'

interface Props {
  years: Year[]
  current: Year
  selectedYears: Selections
  onJump: (year: Year) => void
}

export default function YearAxis({ years, current, selectedYears, onJump }: Props) {
  return (
    <div className="year-axis" role="tablist" aria-label="年份">
      {years.map((y) => (
        <span
          key={y}
          role="tab"
          aria-selected={y === current}
          tabIndex={0}
          className={`year${y === current ? ' current' : ''}${selectedYears[y] !== undefined ? ' done' : ''}`}
          onClick={() => onJump(y)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onJump(y); } }}
        >
          {y}
        </span>
      ))}
    </div>
  )
}
