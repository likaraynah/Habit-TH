import type { Habit, RateWindow } from '../types'
import { addDays, startOfMonth, todayISO } from './dates'

export function isCompleted(
  completions: Record<string, string[]>,
  habitId: string,
  date: string,
): boolean {
  return completions[date]?.includes(habitId) ?? false
}

export function completedCount(
  completions: Record<string, string[]>,
  habits: Habit[],
  date: string,
): number {
  const done = new Set(completions[date] ?? [])
  return habits.filter((habit) => done.has(habit.id)).length
}

export function completionRatio(
  completions: Record<string, string[]>,
  habits: Habit[],
  date: string,
  habitId?: string | null,
): number {
  if (habitId) return isCompleted(completions, habitId, date) ? 1 : 0
  if (habits.length === 0) return 0
  return completedCount(completions, habits, date) / habits.length
}

export function currentStreak(
  completions: Record<string, string[]>,
  habitId: string,
  today = todayISO(),
): number {
  let cursor = isCompleted(completions, habitId, today) ? today : addDays(today, -1)
  let streak = 0
  while (isCompleted(completions, habitId, cursor)) {
    streak += 1
    cursor = addDays(cursor, -1)
  }
  return streak
}

export function bestStreak(
  completions: Record<string, string[]>,
  habitId: string,
): number {
  const dates = Object.keys(completions)
    .filter((date) => completions[date]?.includes(habitId))
    .sort()
  if (dates.length === 0) return 0

  let best = 1
  let run = 1
  for (let index = 1; index < dates.length; index += 1) {
    if (dates[index] === addDays(dates[index - 1], 1)) {
      run += 1
      best = Math.max(best, run)
    } else {
      run = 1
    }
  }
  return best
}

export function totalCompletions(
  completions: Record<string, string[]>,
  habitId: string,
): number {
  return Object.values(completions).filter((ids) => ids.includes(habitId)).length
}

function windowStart(habit: Habit, window: RateWindow, today: string): string {
  if (window === 'month') {
    const monthStart = startOfMonth(today)
    return habit.createdAt > monthStart ? habit.createdAt : monthStart
  }
  const thirty = addDays(today, -29)
  return habit.createdAt > thirty ? habit.createdAt : thirty
}

export function completionRate(
  completions: Record<string, string[]>,
  habit: Habit,
  window: RateWindow,
  today = todayISO(),
): number {
  const start = windowStart(habit, window, today)
  if (start > today) return 0
  let total = 0
  let done = 0
  for (let cursor = start; cursor <= today; cursor = addDays(cursor, 1)) {
    total += 1
    if (isCompleted(completions, habit.id, cursor)) done += 1
  }
  return total === 0 ? 0 : Math.round((done / total) * 100)
}

export function overallRate(
  completions: Record<string, string[]>,
  habits: Habit[],
  today = todayISO(),
): number {
  if (habits.length === 0) return 0
  let total = 0
  let done = 0
  const start = addDays(today, -29)
  for (const habit of habits) {
    const habitStart = habit.createdAt > start ? habit.createdAt : start
    for (let cursor = habitStart; cursor <= today; cursor = addDays(cursor, 1)) {
      total += 1
      if (isCompleted(completions, habit.id, cursor)) done += 1
    }
  }
  return total === 0 ? 0 : Math.round((done / total) * 100)
}

export function longestActiveStreak(
  completions: Record<string, string[]>,
  habits: Habit[],
  today = todayISO(),
): number {
  return habits.reduce(
    (max, habit) => Math.max(max, currentStreak(completions, habit.id, today)),
    0,
  )
}

export function formatPercent(value: number): string {
  return `${value}%`
}
