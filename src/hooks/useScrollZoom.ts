import { useEffect, useRef } from 'react'

// Fotka je při příjezdu do okna mírně přiblížená a při posunu se plynule oddálí na původní velikost.
// Oddalovat se začne, až je v okně vidět aspoň polovina fotky; skončí, když je střed rámu uprostřed okna, pak zůstává v klidu.
// Jen jedním směrem: při posunu zpět nahoru se fotka znovu nepřiblíží.
// from: počáteční zvětšení. Rám (rodič obrázku) musí mít overflow: hidden. Při omezení pohybu se nic neděje.
export function useScrollZoom<T extends HTMLElement>(from = 1.2) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const img = ref.current
    const frame = img?.parentElement
    if (!img || !frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let queued = 0
    let reached = 0
    const update = () => {
      queued = 0
      const rect = frame.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 = v okně je vidět polovina rámu (vyšší rám než okno: polovina okna), 1 = střed rámu uprostřed okna
      const start = vh - Math.min(rect.height, vh) / 2
      const end = vh / 2 - rect.height / 2
      reached = Math.max(reached, Math.min(1, Math.max(0, (start - rect.top) / (start - end))))
      const progress = reached
      img.style.transform = `scale(${(from - (from - 1) * progress).toFixed(4)})`
      // Oddáleno úplně: dál už není co sledovat
      if (progress === 1) stop()
    }
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(update)
    }

    function stop() {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (queued) cancelAnimationFrame(queued)
      queued = 0
    }

    img.style.willChange = 'transform'
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      stop()
      img.style.transform = ''
      img.style.willChange = ''
    }
  }, [from])

  return ref
}
