import { useEffect, useRef } from 'react'
import type { Year, Selections } from '../types'

interface Props {
  years: Year[]
  current: Year
  selectedYears: Selections
  onJump: (year: Year) => void
}

export default function YearAxis({ years, current, selectedYears, onJump }: Props) {
  const yearRefs = useRef(new Map<Year, HTMLSpanElement>())

  useEffect(() => {
    const currentNode = yearRefs.current.get(current)
    if (typeof currentNode?.scrollIntoView !== 'function') return
    currentNode.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    })
  }, [current])

  return (
    <div className="year-axis" role="tablist" aria-label="年份">
      {years.map((y) => (
        <span
          key={y}
          ref={(node) => {
            if (node) {
              yearRefs.current.set(y, node)
            } else {
              yearRefs.current.delete(y)
            }
          }}
          role="tab"
          aria-selected={y === current}
          tabIndex={0}
          className={`year${y === current ? ' current' : ''}${selectedYears[y] !== undefined ? ' done' : ''}`}
          onClick={() => onJump(y)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onJump(y); } }}
        >
          {y === current && (
            <img
              className="year-corner year-corner-left"
              src="/assets/year-selected-corner.png"
              alt=""
              aria-hidden="true"
            />
          )}
          {y}
          {selectedYears[y] !== undefined && <span className="year-done" aria-label="已选择" />}
          {y === current && (
            <img
              className="year-corner year-corner-right"
              src="/assets/year-selected-corner.png"
              alt=""
              aria-hidden="true"
            />
          )}
        </span>
      ))}
    </div>
  )
}
