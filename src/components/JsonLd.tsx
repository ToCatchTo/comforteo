import { useEffect } from 'react'

// Strukturovaná data schema.org v <head>, při odchodu ze stránky se odstraní
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  // Escapování "<" zabrání předčasnému ukončení script tagu
  const json = JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = json
    document.head.appendChild(script)
    return () => script.remove()
  }, [json])

  return null
}
