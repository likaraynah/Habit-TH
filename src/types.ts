export type Theme = 'light' | 'dark'
export type View = 'today' | 'calendar' | 'stats'
export type CalendarMode = 'week' | 'month'
export type RateWindow = '30d' | 'month'

export type Habit = {
  id: string
  name: string
  note: string
  color: string
  createdAt: string
}

export type AppData = {
  version: 1
  habits: Habit[]
  completions: Record<string, string[]>
  theme: Theme
}

export type HabitDraft = {
  name: string
  note: string
  color: string
}
