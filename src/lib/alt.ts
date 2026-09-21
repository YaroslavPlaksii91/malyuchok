export function altFromFilename(filename: string): string {
  const base = filename.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
  return base ? base.charAt(0).toUpperCase() + base.slice(1) : ''
}

export function productImageAlt(title: string, index: number): string {
  return index === 0 ? title : `${title} — фото ${index + 1}`
}
