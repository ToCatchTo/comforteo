import { useEffect, useRef, type RefObject } from 'react'

// Ovládání klávesnicí pro vlastní překryvné okno (mobilní menu): focus se přesune dovnitř,
// Tab a Shift+Tab zůstávají uvnitř, Escape okno zavře a po zavření se focus vrátí zpět.
// Prvek okna má mít tabIndex={-1}, aby mohl focus převzít i bez ovládacích prvků.

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function useModalFocus(open: boolean, ref: RefObject<HTMLElement | null>, onClose?: () => void): void {
  // Aktuální onClose bez opakovaného spuštění efektu (to by přesunulo focus)
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    const before = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const dialog = ref.current
    const focusables = () => (dialog ? Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)) : [])
    if (dialog && !dialog.contains(document.activeElement)) (focusables()[0] ?? dialog).focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && closeRef.current) {
        e.preventDefault()
        closeRef.current()
        return
      }
      if (e.key !== 'Tab' || !dialog) return
      const items = focusables()
      if (items.length === 0) {
        e.preventDefault()
        dialog.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const inside = dialog.contains(document.activeElement)
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (before && document.contains(before)) before.focus()
    }
  }, [open, ref])
}
