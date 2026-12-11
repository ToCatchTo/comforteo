// Typy proměnných prostředí a globálních skriptů
interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_API_TOKEN?: string
  readonly VITE_RECAPTCHA_SITE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  // Umami statistiky (načítá se asynchronně, nemusí být k dispozici)
  umami?: { track: (event: string, data?: Record<string, unknown>) => void }
  // Google reCAPTCHA v3 (načítá se jen na stránce Kontakt)
  grecaptcha?: {
    ready: (callback: () => void) => void
    execute: (siteKey: string, options: { action: string }) => Promise<string>
  }
}
