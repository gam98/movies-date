/**
 * List of days in September 2026 that are unavailable for the date night plan.
 * Format: 'YYYY-MM-DD'
 */
export const UNAVAILABLE_DATES: string[] = [];

export function isDateUnavailable(dateStr: string): boolean {
  return UNAVAILABLE_DATES.includes(dateStr);
}
