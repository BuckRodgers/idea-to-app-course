/** "2026-12-15" -> "Tue, 15 Dec 2026" in the visitor's own language settings. */
export function formatBookingDate(isoDate: string, locale?: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}
