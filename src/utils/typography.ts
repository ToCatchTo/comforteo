// Jednopísmenné předložky a spojky (a, i, k, o, s, u, v, z) nesmí zůstat na konci řádku
export function keepShortWords(value: string): string {
  return value.replace(/(^|[\s(])([aikosuvzAIKOSUVZ]) /g, '$1$2 ')
}

export default keepShortWords
