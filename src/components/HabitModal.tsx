import { useEffect, useId, useState, type FormEvent } from 'react'
import { COLOR_SWATCHES, DEFAULT_COLOR, normalizeHex } from '../lib/colors'
import type { Habit, HabitDraft } from '../types'

type HabitModalProps = {
  habit?: Habit | null
  closeOnEscape?: boolean
  onClose: () => void
  onSave: (draft: HabitDraft) => void
  onDelete?: () => void
}

export function HabitModal({
  habit,
  closeOnEscape = true,
  onClose,
  onSave,
  onDelete,
}: HabitModalProps) {
  const titleId = useId()
  const [name, setName] = useState(habit?.name ?? '')
  const [note, setNote] = useState(habit?.note ?? '')
  const [color, setColor] = useState(habit?.color ?? DEFAULT_COLOR)
  const [hexInput, setHexInput] = useState(habit?.color ?? DEFAULT_COLOR)
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && closeOnEscape) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeOnEscape, onClose])

  function applyColor(next: string) {
    const normalized = normalizeHex(next)
    if (!normalized) return
    setColor(normalized)
    setHexInput(normalized)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('ใส่ชื่อนิสัยก่อนบันทึก')
      return
    }
    const normalized = normalizeHex(hexInput) ?? color
    onSave({ name: trimmed, note: note.trim(), color: normalized })
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sheet-handle" />
        <h2 id={titleId}>{habit ? 'แก้ไขนิสัย' : 'เพิ่มนิสัย'}</h2>
        <form className="habit-form" onSubmit={handleSubmit}>
          <label>
            ชื่อนิสัย
            <input
              data-testid="habit-name"
              value={name}
              maxLength={40}
              autoFocus
              placeholder="เช่น ดื่มน้ำ 8 แก้ว"
              onChange={(event) => {
                setName(event.target.value)
                if (error) setError('')
              }}
            />
          </label>
          <label>
            บันทึกสั้น ๆ หรือหมวด
            <input
              data-testid="habit-note"
              value={note}
              maxLength={60}
              placeholder="ไม่บังคับ เช่น สุขภาพ"
              onChange={(event) => setNote(event.target.value)}
            />
          </label>
          <fieldset>
            <legend>สีของนิสัย</legend>
            <div className="swatches">
              {COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch.value}
                  type="button"
                  className={color === swatch.value ? 'swatch selected' : 'swatch'}
                  style={{ background: swatch.value }}
                  aria-label={swatch.name}
                  aria-pressed={color === swatch.value}
                  data-testid={`swatch-${swatch.value}`}
                  onClick={() => applyColor(swatch.value)}
                />
              ))}
            </div>
            <div className="custom-color">
              <input
                type="color"
                value={color}
                aria-label="เลือกสีเอง"
                data-testid="habit-color"
                onChange={(event) => applyColor(event.target.value)}
              />
              <input
                data-testid="habit-color-hex"
                value={hexInput}
                maxLength={7}
                spellCheck={false}
                onChange={(event) => {
                  setHexInput(event.target.value)
                  const normalized = normalizeHex(event.target.value)
                  if (normalized) setColor(normalized)
                }}
              />
            </div>
          </fieldset>
          {error ? <p className="form-error">{error}</p> : null}
          <div className="sheet-actions">
            {habit && onDelete ? (
              <button type="button" className="btn danger" data-testid="delete-habit" onClick={onDelete}>
                ลบ
              </button>
            ) : (
              <span />
            )}
            <div className="sheet-actions-right">
              <button type="button" className="btn ghost" onClick={onClose}>
                ยกเลิก
              </button>
              <button type="submit" className="btn primary" data-testid="save-habit">
                บันทึก
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
