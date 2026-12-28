export const WEEKDAY_SHORT = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'] as const
export const WEEKDAY_LONG = [
  'จันทร์',
  'อังคาร',
  'พุธ',
  'พฤหัสบดี',
  'ศุกร์',
  'เสาร์',
  'อาทิตย์',
] as const
export const MONTHS = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
] as const

export function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseISODate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function todayISO(): string {
  return toISODate(new Date())
}

export function addDays(iso: string, amount: number): string {
  const date = parseISODate(iso)
  date.setDate(date.getDate() + amount)
  return toISODate(date)
}

export function addMonths(iso: string, amount: number): string {
  const date = parseISODate(iso)
  const day = date.getDate()
  date.setDate(1)
  date.setMonth(date.getMonth() + amount)
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  date.setDate(Math.min(day, lastDay))
  return toISODate(date)
}

export function startOfWeek(iso: string): string {
  const date = parseISODate(iso)
  const weekday = date.getDay()
  const offset = weekday === 0 ? 6 : weekday - 1
  date.setDate(date.getDate() - offset)
  return toISODate(date)
}

export function weekDates(iso: string): string[] {
  const start = startOfWeek(iso)
  return Array.from({ length: 7 }, (_, index) => addDays(start, index))
}

export function startOfMonth(iso: string): string {
  const date = parseISODate(iso)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-01`
}

export function daysInMonth(iso: string): number {
  const date = parseISODate(iso)
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

export function monthDates(iso: string): string[] {
  const start = startOfMonth(iso)
  const count = daysInMonth(iso)
  return Array.from({ length: count }, (_, index) => addDays(start, index))
}

export function monthGrid(iso: string): Array<string | null> {
  const start = startOfMonth(iso)
  const leading = weekDates(start).indexOf(start)
  const dates = monthDates(iso)
  const cells: Array<string | null> = [
    ...Array.from({ length: leading }, () => null),
    ...dates,
  ]
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

export function compareISO(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0
}

export function isFuture(iso: string, today = todayISO()): boolean {
  return iso > today
}

export function formatThaiDate(iso: string): string {
  const date = parseISODate(iso)
  const weekday = WEEKDAY_LONG[date.getDay() === 0 ? 6 : date.getDay() - 1]
  return `${weekday}ที่ ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear() + 543}`
}

export function formatThaiDayMonth(iso: string): string {
  const date = parseISODate(iso)
  return `${date.getDate()} ${MONTHS[date.getMonth()]}`
}

export function formatWeekRange(iso: string): string {
  const days = weekDates(iso)
  const start = parseISODate(days[0])
  const end = parseISODate(days[6])
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()}–${end.getDate()} ${MONTHS[start.getMonth()]} ${start.getFullYear() + 543}`
  }
  return `${start.getDate()} ${MONTHS[start.getMonth()]} – ${end.getDate()} ${MONTHS[end.getMonth()]} ${end.getFullYear() + 543}`
}

export function formatMonthTitle(iso: string): string {
  const date = parseISODate(iso)
  return `${MONTHS[date.getMonth()]} ${date.getFullYear() + 543}`
}

export function weekdayShort(iso: string): string {
  const date = parseISODate(iso)
  return WEEKDAY_SHORT[date.getDay() === 0 ? 6 : date.getDay() - 1]
}

export function dayNumber(iso: string): number {
  return parseISODate(iso).getDate()
}
