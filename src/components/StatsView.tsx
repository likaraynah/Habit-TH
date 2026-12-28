import { useState } from 'react'
import {
  bestStreak,
  completedCount,
  completionRate,
  currentStreak,
  formatPercent,
  longestActiveStreak,
  overallRate,
  totalCompletions,
} from '../lib/stats'
import { todayISO } from '../lib/dates'
import type { Habit, RateWindow } from '../types'

type StatsViewProps = {
  habits: Habit[]
  completions: Record<string, string[]>
  onEdit: (habit: Habit) => void
}

export function StatsView({ habits, completions, onEdit }: StatsViewProps) {
  const today = todayISO()
  const [window, setWindow] = useState<RateWindow>('30d')
  const done = completedCount(completions, habits, today)
  const longest = longestActiveStreak(completions, habits, today)
  const rate = overallRate(completions, habits, today)

  return (
    <section className="view">
      <div className="summary-grid" data-testid="overall-stats">
        <article>
          <p className="eyebrow">ความคืบหน้าวันนี้</p>
          <strong>
            {done}/{habits.length}
          </strong>
          <span>นิสัยที่ทำแล้ว</span>
        </article>
        <article>
          <p className="eyebrow">สตรีคที่ยาวที่สุด</p>
          <strong>{longest}</strong>
          <span>วันที่กำลังต่อเนื่อง</span>
        </article>
        <article>
          <p className="eyebrow">อัตรา 30 วัน</p>
          <strong>{formatPercent(rate)}</strong>
          <span>ความสม่ำเสมอโดยรวม</span>
        </article>
      </div>

      <div className="stats-toolbar">
        <h2>สถิติของแต่ละนิสัย</h2>
        <div className="segmented">
          <button
            type="button"
            className={window === '30d' ? 'active' : ''}
            data-testid="rate-30d"
            onClick={() => setWindow('30d')}
          >
            30 วันล่าสุด
          </button>
          <button
            type="button"
            className={window === 'month' ? 'active' : ''}
            data-testid="rate-month"
            onClick={() => setWindow('month')}
          >
            เดือนนี้
          </button>
        </div>
      </div>

      {habits.length === 0 ? (
        <div className="empty-state">
          <h3>ยังไม่มีสถิติ</h3>
          <p>เมื่อมีนิสัยและเริ่มเช็กแล้ว สถิติจะขึ้นที่นี่</p>
        </div>
      ) : (
        <ul className="stats-list">
          {habits.map((habit) => (
            <li key={habit.id} className="stats-card" data-testid={`stats-${habit.id}`}>
              <div className="stats-card-head">
                <span className="habit-dot" style={{ background: habit.color }} />
                <div>
                  <strong>{habit.name}</strong>
                  {habit.note ? <small>{habit.note}</small> : null}
                </div>
                <button type="button" className="icon-btn" onClick={() => onEdit(habit)}>
                  แก้ไข
                </button>
              </div>
              <dl className="stats-metrics">
                <div>
                  <dt>ต่อเนื่องปัจจุบัน</dt>
                  <dd>{currentStreak(completions, habit.id, today)} วัน</dd>
                </div>
                <div>
                  <dt>สถิติสูงสุด</dt>
                  <dd>{bestStreak(completions, habit.id)} วัน</dd>
                </div>
                <div>
                  <dt>อัตราความสำเร็จ</dt>
                  <dd>{formatPercent(completionRate(completions, habit, window, today))}</dd>
                </div>
                <div>
                  <dt>ทำสำเร็จทั้งหมด</dt>
                  <dd>{totalCompletions(completions, habit.id)} ครั้ง</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
