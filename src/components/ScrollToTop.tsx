import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Při změně stránky na začátek, při kotvě na cílovou sekci
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // Sekce s daty z API se může vykreslit až po načtení, proto několik pokusů
      let attempts = 0
      const timer = window.setInterval(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        attempts += 1
        if (target) {
          target.scrollIntoView()
          window.clearInterval(timer)
        } else if (attempts > 30) {
          window.clearInterval(timer)
        }
      }, 100)
      return () => window.clearInterval(timer)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
