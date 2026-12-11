import { useCallback, useEffect } from 'react'

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY ?? ''
const SCRIPT_ID = 'recaptcha-v3'

// Načte reCAPTCHA v3 (jen na stránce s formulářem) a vrací funkci pro získání tokenu
export function useRecaptcha(action: string) {
  useEffect(() => {
    if (!SITE_KEY || document.getElementById(SCRIPT_ID)) return
    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`
    script.async = true
    document.head.appendChild(script)
  }, [])

  // Nový token pro každé odeslání; bez klíče (vývoj) prázdný token
  return useCallback(
    () =>
      new Promise<string>((resolve, reject) => {
        if (!SITE_KEY) {
          resolve('')
          return
        }
        const { grecaptcha } = window
        if (!grecaptcha) {
          reject(new Error('reCAPTCHA není načtená'))
          return
        }
        grecaptcha.ready(() => {
          grecaptcha.execute(SITE_KEY, { action }).then(resolve, reject)
        })
      }),
    [action],
  )
}

export default useRecaptcha
