import { inkOn } from '../lib/colors'
import { formatThaiDate, todayISO } from '../lib/dates'
import { dailyMessage } from '../lib/motivation'
import { completedCount, currentStreak, isCompleted, longestActiveStreak } from '../lib/stats'
import type { Habit } from '../types'
import { ProgressRing } from './ProgressRing'

type TodayViewProps = {
  habits: Habit[]
  completions: Record<string, string[]>
  pulseKey: string | null
  onToggle: (habitId: string, date: string) => void
  onEdit: (habit: Habit) => void
  onAdd: () => void
}

export function TodayView({
  habits,
  completions,
  pulseKey,
  onToggle,
  onEdit,
  onAdd,
}: TodayViewProps) {
  const today = todayISO()
  const done = completedCount(completions, habits, today)
  const longest = longestActiveStreak(completions, habits, today)
  const message = dailyMessage(done, habits.length, longest)

  return (
    <section className="view">
      <div className="hero-card">
        <div>
          <p className="eyebrow">ภาพรวมวันนี้</p>
          <h2>{formatThaiDate(today)}</h2>
          <p className="hero-message" data-testid="motivation">
            {message}
          </p>
          <div className="progress-bar" aria-hidden="true">
            <span style={{ width: `${habits.length === 0 ? 0 : (done / habits.length) * 100}%` }} />
          </div>
          <p className="muted">
            สำเร็จ {done} จาก {habits.length} นิสัย
          </p>
        </div>
        <ProgressRing done={done} total={habits.length} />
      </div>

      {habits.length === 0 ? (
        <div className="empty-state">
          <h3>ยังไม่มีนิสัย</h3>
          <p>เพิ่มนิสัยที่อยากทำทุกวัน แล้วกลับมาเช็กที่นี่</p>
          <button type="button" className="btn primary" onClick={onAdd}>
            เพิ่มนิสัยแรก
          </button>
        </div>
      ) : (
        <ul className="habit-list">
          {habits.map((habit) => {
            const checked = isCompleted(completions, habit.id, today)
            const streak = currentStreak(completions, habit.id, today)
            const pulsing = pulseKey === `${habit.id}:${today}`
            return (
              <li key={habit.id} className="habit-card">
                <button
                  type="button"
                  className={checked ? `check-btn done${pulsing ? ' pulse' : ''}` : 'check-btn'}
                  style={
                    checked
                      ? {
                          background: habit.color,
                          borderColor: habit.color,
                          color: inkOn(habit.color),
                        }
                      : { borderColor: habit.color }
                  }
                  aria-pressed={checked}
                  aria-label={checked ? `ยกเลิก ${habit.name}` : `เช็ก ${habit.name}`}
                  data-testid={`today-check-${habit.id}`}
                  onClick={() => onToggle(habit.id, today)}
                >
                  {checked ? '✓' : ''}
                </button>
                <div className="habit-copy">
                  <strong>{habit.name}</strong>
                  <small>
                    {habit.note ? `${habit.note} · ` : ''}
                    {streak > 0 ? `ต่อเนื่อง ${streak} วัน` : 'ยังไม่มีสตรีค'}
                  </small>
                </div>
                <span className="habit-swatch" style={{ background: habit.color }} />
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`แก้ไข ${habit.name}`}
                  data-testid={`edit-${habit.id}`}
                  onClick={() => onEdit(habit)}
                >
                  แก้ไข
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
