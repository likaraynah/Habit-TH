export const STREAK_MILESTONES = [3, 7, 14, 21, 30, 50, 100] as const

export function dailyMessage(done: number, total: number, longestStreak: number): string {
  if (total === 0) return 'เพิ่มนิสัยแรก แล้วเริ่มเช็กวันนี้ได้เลย'
  if (done === total) {
    if (longestStreak >= 7) return `ครบทุกนิสัยแล้ว และมีสตรีค ${longestStreak} วัน รักษาจังหวะนี้ไว้`
    return 'เยี่ยมมาก วันนี้ทำครบทุกนิสัยแล้ว'
  }
  if (done === 0) return 'เริ่มจากนิสัยเล็ก ๆ หนึ่งอย่างก่อนก็ได้'
  if (total - done === 1) return 'เหลืออีกนิสัยเดียว ก็ครบของวันนี้แล้ว'
  return `ทำไปแล้ว ${done} จาก ${total} นิสัย ไปต่ออีกนิด`
}

export function streakMessage(habitName: string, streak: number): string | null {
  if (streak === 1) return `เริ่มนับต่อเนื่องของ “${habitName}” แล้ว`
  if ((STREAK_MILESTONES as readonly number[]).includes(streak)) {
    return `“${habitName}” ต่อเนื่อง ${streak} วันแล้ว เก่งมาก`
  }
  if (streak > 1) return `“${habitName}” ต่อเนื่อง ${streak} วัน`
  return null
}

export function allDoneMessage(): string {
  return 'วันนี้ครบทุกนิสัยแล้ว พักได้อย่างสบายใจ'
}
