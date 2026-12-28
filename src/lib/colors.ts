export const COLOR_SWATCHES = [
  { name: 'เขียวน้ำทะเล', value: '#0F766E' },
  { name: 'น้ำเงิน', value: '#2563EB' },
  { name: 'คราม', value: '#4F46E5' },
  { name: 'ม่วง', value: '#7C3AED' },
  { name: 'ชมพู', value: '#DB2777' },
  { name: 'แดง', value: '#DC2626' },
  { name: 'ส้ม', value: '#EA580C' },
  { name: 'ทอง', value: '#CA8A04' },
  { name: 'เขียว', value: '#16A34A' },
  { name: 'ฟ้า', value: '#0891B2' },
  { name: 'กุหลาบ', value: '#BE185D' },
  { name: 'หินชนวน', value: '#475569' },
] as const

export const DEFAULT_COLOR = COLOR_SWATCHES[0].value

export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace('#', '')
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    const expanded = raw
      .split('')
      .map((char) => char + char)
      .join('')
    return `#${expanded.toUpperCase()}`
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw.toUpperCase()}`
  return null
}

export function parseHex(hex: string): { r: number; g: number; b: number } {
  const normalized = normalizeHex(hex) ?? DEFAULT_COLOR
  return {
    r: Number.parseInt(normalized.slice(1, 3), 16),
    g: Number.parseInt(normalized.slice(3, 5), 16),
    b: Number.parseInt(normalized.slice(5, 7), 16),
  }
}

export function inkOn(hex: string): '#111111' | '#FFFFFF' {
  const { r, g, b } = parseHex(hex)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance > 0.62 ? '#111111' : '#FFFFFF'
}

export function withAlpha(hex: string, alpha: number): string {
  const { r, g, b } = parseHex(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
