export function formatPrice(price: number): string {
  return `${price.toLocaleString('uk-UA')}\u00A0₴`
}
