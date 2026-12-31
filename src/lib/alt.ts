export function altFromFilename(filename: string): string {
  const base = filename
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const letters = (base.match(/\p{L}/gu) ?? []).length
  if (letters < 3 || /^(img|dsc|photo|image|screenshot)\b/i.test(base)) return ''
  return base.charAt(0).toUpperCase() + base.slice(1)
}

export function productImageAlt(title: string, index: number): string {
  return index === 0 ? title : `${title} — фото ${index + 1}`
}
