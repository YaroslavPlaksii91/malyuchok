const rules = new Intl.PluralRules('uk')

export function countProducts(count: number): string {
  const forms: Partial<Record<Intl.LDMLPluralRule, string>> = { one: 'товар', few: 'товари' }
  return `${count} ${forms[rules.select(count)] ?? 'товарів'}`
}
