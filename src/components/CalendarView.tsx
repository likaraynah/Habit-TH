import { inkOn, withAlpha } from '../lib/colors'
import {
  WEEKDAY_SHORT,
  dayNumber,
  formatMonthTitle,
  formatWeekRange,
  isFuture,
  monthGrid,
  todayISO,
  weekdayShort,
  weekDates,
} from '../lib/dates'
import { completionRatio, isCompleted } from '../lib/stats'
import type { CalendarMode, Habit } from '../types'

type CalendarViewProps = {
  habits: Habit[]
  completions: Record<string, string[]>
  mode: CalendarMode
  cursorDate: string
  habitFilter: string | null
  onModeChange: (mode: CalendarMode) => void
  onCursorChange: (date: string) => void
  onFilterChange: (habitId: string | null) => void
  onToggle: (habitId: string, date: string) => void
  onInspect: (date: string) => void
  onShift: (direction: -1 | 1) => void
}

export function CalendarView({
  habits,
  completions,
  mode,
  cursorDate,
  habitFilter,
  onModeChange,
  onCursorChange,
  onFilterChange,
  onToggle,
  onInspect,
  onShift,
}: CalendarViewProps) {
  const today = todayISO()
  const selectedHabit = habits.find((habit) => habit.id === habitFilter) ?? null
  const accent = selectedHabit?.color ?? '#0F766E'

  return (
    <section className="view">
      <div className="calendar-toolbar">
        <div className="segmented" role="tablist" aria-label="มุมมองปฏิทิน">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'week'}
            className={mode === 'week' ? 'active' : ''}
            data-testid="mode-week"
            onClick={() => onModeChange('week')}
          >
            รายสัปดาห์
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'month'}
            className={mode === 'month' ? 'active' : ''}
            data-testid="mode-month"
            onClick={() => onModeChange('month')}
          >
            รายเดือน
          </button>
        </div>
        <div className="period-nav">
          <button type="button" className="btn ghost" data-testid="nav-prev" onClick={() => onShift(-1)}>
            ก่อนหน้า
          </button>
          <button
            type="button"
            className="btn ghost"
            data-testid="nav-today"
            onClick={() => onCursorChange(today)}
          >
            วันนี้
          </button>
          <button type="button" className="btn ghost" data-testid="nav-next" onClick={() => onShift(1)}>
            ถัดไป
          </button>
        </div>
      </div>

      <div className="period-title">
        <h2>{mode === 'week' ? formatWeekRange(cursorDate) : formatMonthTitle(cursorDate)}</h2>
        <p className="muted">
          {mode === 'week'
            ? 'แตะช่องเพื่อเช็กหรือยกเลิกนิสัยของวันนั้น'
            : 'สีเข้มขึ้นเมื่อทำสำเร็จมากขึ้น แตะวันเพื่อดูรายละเอียด'}
        </p>
      </div>

      {mode === 'week' ? (
        <WeekMatrix
          habits={habits}
          completions={completions}
          cursorDate={cursorDate}
          today={today}
          onToggle={onToggle}
        />
      ) : (
        <>
          <div className="filter-row" data-testid="habit-filter">
            <button
              type="button"
              className={habitFilter === null ? 'chip active' : 'chip'}
              onClick={() => onFilterChange(null)}
            >
              ทุกนิสัย
            </button>
            {habits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                className={habitFilter === habit.id ? 'chip active' : 'chip'}
                style={
                  habitFilter === habit.id
                    ? { background: habit.color, borderColor: habit.color, color: inkOn(habit.color) }
                    : { borderColor: habit.color }
                }
                data-testid={`filter-${habit.id}`}
                onClick={() => onFilterChange(habit.id)}
              >
                {habit.name}
              </button>
            ))}
          </div>
          <MonthCalendar
            habits={habits}
            completions={completions}
            cursorDate={cursorDate}
            today={today}
            habitFilter={habitFilter}
            accent={accent}
            onInspect={onInspect}
          />
        </>
      )}
    </section>
  )
}

function WeekMatrix({
  habits,
  completions,
  cursorDate,
  today,
  onToggle,
}: {
  habits: Habit[]
  completions: Record<string, string[]>
  cursorDate: string
  today: string
  onToggle: (habitId: string, date: string) => void
}) {
  const days = weekDates(cursorDate)

  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <h3>ยังไม่มีนิสัยในสัปดาห์นี้</h3>
        <p>เพิ่มนิสัยก่อน แล้วตารางรายสัปดาห์จะแสดงที่นี่</p>
      </div>
    )
  }

  return (
    <>
      <div className="week-wrap week-desktop">
        <div className="week-grid" data-testid="week-matrix">
          <div className="week-corner">นิสัย</div>
          {days.map((date) => (
            <div key={date} className={date === today ? 'week-head today' : 'week-head'}>
              <span>{weekdayShort(date)}</span>
              <strong>{dayNumber(date)}</strong>
            </div>
          ))}
          {habits.map((habit) => (
            <WeekRow
              key={habit.id}
              habit={habit}
              days={days}
              today={today}
              completions={completions}
              onToggle={onToggle}
            />
          ))}
        </div>
      </div>
      <div className="week-mobile" data-testid="week-matrix-mobile">
        {habits.map((habit) => (
          <article key={habit.id} className="week-mobile-card">
            <header>
              <span className="habit-dot" style={{ background: habit.color }} />
              <strong>{habit.name}</strong>
            </header>
            <div className="week-mobile-days">
              {days.map((date) => {
                const done = isCompleted(completions, habit.id, date)
                const future = isFuture(date, today)
                return (
                  <button
                    key={`${habit.id}-${date}-mobile`}
                    type="button"
                    className={done ? 'week-mobile-cell done' : 'week-mobile-cell'}
                    disabled={future}
                    aria-pressed={done}
                    aria-label={`${habit.name} ${weekdayShort(date)} ${dayNumber(date)}`}
                    data-testid={`week-cell-mobile-${habit.id}-${date}`}
                    style={
                      done
                        ? { background: habit.color, borderColor: habit.color, color: inkOn(habit.color) }
                        : { borderColor: habit.color }
                    }
                    onClick={() => onToggle(habit.id, date)}
                  >
                    <span>{weekdayShort(date)}</span>
                    <strong>{done ? '✓' : dayNumber(date)}</strong>
                  </button>
                )
              })}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

function WeekRow({
  habit,
  days,
  today,
  completions,
  onToggle,
}: {
  habit: Habit
  days: string[]
  today: string
  completions: Record<string, string[]>
  onToggle: (habitId: string, date: string) => void
}) {
  return (
    <>
      <div className="week-habit">
        <span className="habit-dot" style={{ background: habit.color }} />
        <span>{habit.name}</span>
      </div>
      {days.map((date) => {
        const done = isCompleted(completions, habit.id, date)
        const future = isFuture(date, today)
        return (
          <button
            key={`${habit.id}-${date}`}
            type="button"
            className={done ? 'week-cell done' : 'week-cell'}
            disabled={future}
            aria-pressed={done}
            aria-label={`${habit.name} ${weekdayShort(date)} ${dayNumber(date)}`}
            data-testid={`week-cell-${habit.id}-${date}`}
            style={
              done
                ? { background: habit.color, borderColor: habit.color, color: inkOn(habit.color) }
                : { borderColor: withAlpha(habit.color, 0.45) }
            }
            onClick={() => onToggle(habit.id, date)}
          >
            {done ? '✓' : ''}
          </button>
        )
      })}
    </>
  )
}

function MonthCalendar({
  habits,
  completions,
  cursorDate,
  today,
  habitFilter,
  accent,
  onInspect,
}: {
  habits: Habit[]
  completions: Record<string, string[]>
  cursorDate: string
  today: string
  habitFilter: string | null
  accent: string
  onInspect: (date: string) => void
}) {
  const cells = monthGrid(cursorDate)

  return (
    <div className="month-wrap" data-testid="month-calendar">
      <div className="month-weekdays">
        {WEEKDAY_SHORT.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <div className="month-grid">
        {cells.map((date, index) => {
          if (!date) return <div key={`empty-${index}`} className="month-cell empty" />
          const ratio = completionRatio(completions, habits, date, habitFilter)
          const future = isFuture(date, today)
          const intensity = future ? 0 : ratio
          return (
            <button
              key={date}
              type="button"
              className={[
                'month-cell',
                date === today ? 'today' : '',
                future ? 'future' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              data-testid={`month-day-${date}`}
              disabled={future}
              onClick={() => onInspect(date)}
              style={{
                background: intensity > 0 ? withAlpha(accent, 0.16 + intensity * 0.72) : undefined,
                color: intensity > 0.55 ? inkOn(accent) : undefined,
              }}
            >
              <strong>{dayNumber(date)}</strong>
              <small>{future ? '' : `${Math.round(ratio * 100)}%`}</small>
            </button>
          )
        })}
      </div>
    </div>
  )
}
