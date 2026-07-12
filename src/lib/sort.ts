export const SORT_MAP: Record<string, string> = {
  popular: '-isPopular',
  newest: '-createdAt',
  price_asc: 'price',
  price_desc: '-price',
}

export function resolveSort(sort?: string): string {
  return SORT_MAP[sort ?? 'newest'] ?? '-createdAt'
}
