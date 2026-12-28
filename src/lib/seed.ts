import type { AppData, Habit, Theme } from '../types'
import { addDays, todayISO } from './dates'

function preferredTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function mark(
  completions: Record<string, string[]>,
  date: string,
  habitId: string,
): void {
  const current = completions[date] ?? []
  if (!current.includes(habitId)) completions[date] = [...current, habitId]
}

export function createSeedData(today = todayISO()): AppData {
  const water: Habit = {
    id: 'seed-water',
    name: 'ดื่มน้ำให้ครบ 8 แก้ว',
    note: 'สุขภาพ',
    color: '#0F766E',
    createdAt: addDays(today, -27),
  }
  const exercise: Habit = {
    id: 'seed-exercise',
    name: 'ออกกำลังกาย 30 นาที',
    note: 'สุขภาพ',
    color: '#EA580C',
    createdAt: addDays(today, -27),
  }
  const reading: Habit = {
    id: 'seed-reading',
    name: 'อ่านหนังสือ 20 นาที',
    note: 'การเรียนรู้',
    color: '#4F46E5',
    createdAt: addDays(today, -27),
  }
  const sleep: Habit = {
    id: 'seed-sleep',
    name: 'นอนก่อนห้าทุ่ม',
    note: 'พักผ่อน',
    color: '#7C3AED',
    createdAt: addDays(today, -27),
  }

  const habits = [water, exercise, reading, sleep]
  const completions: Record<string, string[]> = {}

  for (let offset = 27; offset >= 0; offset -= 1) {
    const date = addDays(today, -offset)
    const weekday = new Date(
      Number(date.slice(0, 4)),
      Number(date.slice(5, 7)) - 1,
      Number(date.slice(8, 10)),
    ).getDay()

    if (offset !== 18 && offset !== 11 && offset !== 4) mark(completions, date, water.id)
    if ([1, 2, 4, 6].includes(weekday) && offset !== 0) mark(completions, date, exercise.id)
    if (offset <= 12 || offset === 16 || offset === 17 || offset === 21 || offset === 22) {
      mark(completions, date, reading.id)
    }
    if (offset % 2 === 0 && offset !== 0 && offset !== 8) mark(completions, date, sleep.id)
  }

  mark(completions, today, water.id)
  mark(completions, today, reading.id)

  return {
    version: 1,
    habits,
    completions,
    theme: preferredTheme(),
  }
}

export function createEmptyData(theme: Theme = preferredTheme()): AppData {
  return {
    version: 1,
    habits: [],
    completions: {},
    theme,
  }
}
