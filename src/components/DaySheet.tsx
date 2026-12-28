import { useEffect, useId } from 'react'
import { formatThaiDate, isFuture } from '../lib/dates'
import { inkOn } from '../lib/colors'
import { isCompleted } from '../lib/stats'
import type { Habit } from '../types'

type DaySheetProps = {
  date: string
  habits: Habit[]
  completions: Record<string, string[]>
  onToggle: (habitId: string, date: string) => void
  onClose: () => void
}

export function DaySheet({ date, habits, completions, onToggle, onClose }: DaySheetProps) {
  const titleId = useId()
  const future = isFuture(date)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sheet-handle" />
        <h2 id={titleId}>{formatThaiDate(date)}</h2>
        {future ? <p className="muted">ยังเช็กวันในอนาคตไม่ได้</p> : null}
        {habits.length === 0 ? (
          <p className="muted">ยังไม่มีนิสัยให้เช็ก</p>
        ) : (
          <ul className="day-habit-list">
            {habits.map((habit) => {
              const done = isCompleted(completions, habit.id, date)
              return (
                <li key={habit.id}>
                  <button
                    type="button"
                    className={done ? 'day-habit done' : 'day-habit'}
                    disabled={future}
                    data-testid={`day-toggle-${habit.id}`}
                    onClick={() => onToggle(habit.id, date)}
                  >
                    <span className="habit-dot" style={{ background: habit.color }} />
                    <span className="day-habit-copy">
                      <strong>{habit.name}</strong>
                      {habit.note ? <small>{habit.note}</small> : null}
                    </span>
                    <span
                      className="mini-check"
                      style={
                        done
                          ? { background: habit.color, color: inkOn(habit.color), borderColor: habit.color }
                          : undefined
                      }
                    >
                      {done ? '✓' : ''}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
        <div className="sheet-actions-right">
          <button type="button" className="btn primary" onClick={onClose}>
            ปิด
          </button>
        </div>
      </div>
    </div>
  )
}
