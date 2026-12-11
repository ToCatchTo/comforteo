// Pevná mezera za jednopísmennými předložkami a spojkami (česká typografie)
export const nbsp = (text: string) => text.replace(/(^|\s)([kKsSvVzZoOuUiIaA])\s+/g, '$1$2 ')
