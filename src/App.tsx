import { useEffect, useMemo, useState } from 'react'
import { CalendarView } from './components/CalendarView'
import { ConfirmDialog } from './components/ConfirmDialog'
import { DaySheet } from './components/DaySheet'
import { HabitModal } from './components/HabitModal'
import { StatsView } from './components/StatsView'
import { TodayView } from './components/TodayView'
import { addDays, addMonths, todayISO } from './lib/dates'
import { allDoneMessage, dailyMessage, streakMessage } from './lib/motivation'
import { completedCount, currentStreak, isCompleted, longestActiveStreak } from './lib/stats'
import { loadData, saveData } from './lib/storage'
import type { AppData, CalendarMode, Habit, HabitDraft, View } from './types'

export default function App() {
  const [data, setData] = useState<AppData>(() => loadData())
  const [view, setView] = useState<View>('today')
  const [calendarMode, setCalendarMode] = useState<CalendarMode>('week')
  const [cursorDate, setCursorDate] = useState(() => todayISO())
  const [habitFilter, setHabitFilter] = useState<string | null>(null)
  const [editor, setEditor] = useState<{ habit?: Habit } | null>(null)
  const [pendingDelete, setPendingDelete] = useState<Habit | null>(null)
  const [inspectDate, setInspectDate] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [pulseKey, setPulseKey] = useState<string | null>(null)

  useEffect(() => {
    saveData(data)
    document.documentElement.dataset.theme = data.theme
  }, [data])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!pulseKey) return
    const timer = window.setTimeout(() => setPulseKey(null), 420)
    return () => window.clearTimeout(timer)
  }, [pulseKey])

  const today = todayISO()
  const doneToday = completedCount(data.completions, data.habits, today)
  const headerMessage = useMemo(
    () => dailyMessage(doneToday, data.habits.length, longestActiveStreak(data.completions, data.habits, today)),
    [data.completions, data.habits, doneToday, today],
  )

  function update(recipe: (current: AppData) => AppData) {
    setData((current) => recipe(current))
  }

  function toggleHabit(habitId: string, date: string) {
    if (date > todayISO()) return
    const habit = data.habits.find((item) => item.id === habitId)
    if (!habit) return

    const wasDone = isCompleted(data.completions, habitId, date)
    const nextIds = new Set(data.completions[date] ?? [])
    if (wasDone) nextIds.delete(habitId)
    else nextIds.add(habitId)

    const completions = { ...data.completions }
    if (nextIds.size === 0) delete completions[date]
    else completions[date] = [...nextIds]

    update((current) => ({ ...current, completions }))
    setPulseKey(`${habitId}:${date}`)

    if (!wasDone) {
      const streak = currentStreak(completions, habitId, todayISO())
      const allDone =
        date === todayISO() &&
        data.habits.length > 0 &&
        data.habits.every((item) => nextIds.has(item.id))
      if (allDone) setToast(allDoneMessage())
      else {
        const message = streakMessage(habit.name, streak)
        if (message && date === todayISO()) setToast(message)
      }
    }
  }

  function saveHabit(draft: HabitDraft) {
    if (editor?.habit) {
      const habitId = editor.habit.id
      update((current) => ({
        ...current,
        habits: current.habits.map((habit) =>
          habit.id === habitId ? { ...habit, ...draft } : habit,
        ),
      }))
    } else {
      const habit: Habit = {
        id: crypto.randomUUID(),
        createdAt: todayISO(),
        ...draft,
      }
      update((current) => ({ ...current, habits: [...current.habits, habit] }))
    }
    setEditor(null)
  }

  function deleteHabit(habit: Habit) {
    update((current) => {
      const completions: Record<string, string[]> = {}
      for (const [date, ids] of Object.entries(current.completions)) {
        const next = ids.filter((id) => id !== habit.id)
        if (next.length > 0) completions[date] = next
      }
      return {
        ...current,
        habits: current.habits.filter((item) => item.id !== habit.id),
        completions,
      }
    })
    if (habitFilter === habit.id) setHabitFilter(null)
    setPendingDelete(null)
    setEditor(null)
  }

  function shiftPeriod(direction: -1 | 1) {
    setCursorDate((current) =>
      calendarMode === 'week' ? addDays(current, direction * 7) : addMonths(current, direction),
    )
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">ติดตามนิสัย</p>
          <h1>เช็กวันนี้ แล้วไปต่อ</h1>
          <p className="header-note">{headerMessage}</p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn ghost"
            data-testid="theme-toggle"
            onClick={() =>
              update((current) => ({
                ...current,
                theme: current.theme === 'light' ? 'dark' : 'light',
              }))
            }
          >
            {data.theme === 'light' ? 'โหมดมืด' : 'โหมดสว่าง'}
          </button>
          <button
            type="button"
            className="btn primary"
            data-testid="add-habit"
            onClick={() => setEditor({})}
          >
            เพิ่มนิสัย
          </button>
        </div>
      </header>

      <nav className="view-nav" aria-label="มุมมองหลัก">
        <button
          type="button"
          className={view === 'today' ? 'active' : ''}
          data-testid="view-today"
          onClick={() => setView('today')}
        >
          วันนี้
        </button>
        <button
          type="button"
          className={view === 'calendar' ? 'active' : ''}
          data-testid="view-calendar"
          onClick={() => setView('calendar')}
        >
          ปฏิทิน
        </button>
        <button
          type="button"
          className={view === 'stats' ? 'active' : ''}
          data-testid="view-stats"
          onClick={() => setView('stats')}
        >
          สถิติ
        </button>
      </nav>

      <main>
        {view === 'today' ? (
          <TodayView
            habits={data.habits}
            completions={data.completions}
            pulseKey={pulseKey}
            onToggle={toggleHabit}
            onEdit={(habit) => setEditor({ habit })}
            onAdd={() => setEditor({})}
          />
        ) : null}
        {view === 'calendar' ? (
          <CalendarView
            habits={data.habits}
            completions={data.completions}
            mode={calendarMode}
            cursorDate={cursorDate}
            habitFilter={habitFilter}
            onModeChange={setCalendarMode}
            onCursorChange={setCursorDate}
            onFilterChange={setHabitFilter}
            onToggle={toggleHabit}
            onInspect={setInspectDate}
            onShift={shiftPeriod}
          />
        ) : null}
        {view === 'stats' ? (
          <StatsView
            habits={data.habits}
            completions={data.completions}
            onEdit={(habit) => setEditor({ habit })}
          />
        ) : null}
      </main>

      {editor ? (
        <HabitModal
          habit={editor.habit}
          closeOnEscape={!pendingDelete}
          onClose={() => setEditor(null)}
          onSave={saveHabit}
          onDelete={editor.habit ? () => setPendingDelete(editor.habit ?? null) : undefined}
        />
      ) : null}

      {pendingDelete ? (
        <ConfirmDialog
          title="ลบนิสัยนี้?"
          message={`“${pendingDelete.name}” และประวัติการเช็กของนิสัยนี้จะถูกลบ`}
          confirmLabel="ลบนิสัย"
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => deleteHabit(pendingDelete)}
        />
      ) : null}

      {inspectDate ? (
        <DaySheet
          date={inspectDate}
          habits={data.habits}
          completions={data.completions}
          onToggle={toggleHabit}
          onClose={() => setInspectDate(null)}
        />
      ) : null}

      {toast ? (
        <div className="toast" role="status" data-testid="toast">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
