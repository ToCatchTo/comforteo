import { useEffect, useRef } from 'react'

// Fotka je při příjezdu do okna mírně přiblížená a při posunu se plynule oddálí na původní velikost.
// Oddálení končí, když je střed rámu fotky uprostřed okna; pak už zůstává v klidu.
// from: počáteční zvětšení. Rám (rodič obrázku) musí mít overflow: hidden. Při omezení pohybu se nic neděje.
export function useScrollZoom<T extends HTMLElement>(from = 1.1) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const img = ref.current
    const frame = img?.parentElement
    if (!img || !frame || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let queued = 0
    const update = () => {
      queued = 0
      const rect = frame.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 = horní okraj rámu na spodku okna, 1 = střed rámu uprostřed okna
      const travel = vh / 2 + rect.height / 2
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / travel))
      img.style.transform = `scale(${(from - (from - 1) * progress).toFixed(4)})`
    }
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(update)
    }

    img.style.willChange = 'transform'
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (queued) cancelAnimationFrame(queued)
      img.style.transform = ''
      img.style.willChange = ''
    }
  }, [from])

  return ref
}
