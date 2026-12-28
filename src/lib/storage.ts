import type { AppData, Habit, Theme } from '../types'
import { normalizeHex } from './colors'
import { createEmptyData, createSeedData } from './seed'

export const STORAGE_KEY = 'habit-tracker-th-v1'

function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark'
}

function isHabit(value: unknown): value is Habit {
  if (!value || typeof value !== 'object') return false
  const habit = value as Partial<Habit>
  return (
    typeof habit.id === 'string' &&
    typeof habit.name === 'string' &&
    typeof habit.note === 'string' &&
    typeof habit.color === 'string' &&
    typeof habit.createdAt === 'string'
  )
}

function sanitize(raw: unknown): AppData | null {
  if (!raw || typeof raw !== 'object') return null
  const data = raw as Partial<AppData>
  if (!Array.isArray(data.habits) || !data.completions || typeof data.completions !== 'object') {
    return null
  }

  const habits = data.habits.filter(isHabit).map((habit) => ({
    ...habit,
    name: habit.name.trim(),
    note: habit.note.trim(),
    color: normalizeHex(habit.color) ?? '#0F766E',
  }))

  const completions: Record<string, string[]> = {}
  for (const [date, ids] of Object.entries(data.completions)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Array.isArray(ids)) continue
    completions[date] = ids.filter((id): id is string => typeof id === 'string')
  }

  return {
    version: 1,
    habits,
    completions,
    theme: isTheme(data.theme) ? data.theme : 'light',
  }
}

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) {
      const seeded = createSeedData()
      saveData(seeded)
      return seeded
    }
    const parsed = sanitize(JSON.parse(raw) as unknown)
    if (!parsed) {
      const empty = createEmptyData()
      saveData(empty)
      return empty
    }
    return parsed
  } catch {
    const empty = createEmptyData()
    saveData(empty)
    return empty
  }
}

export function saveData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
