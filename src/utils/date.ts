export interface CalendarDay {
  dateString: string; // '2026-09-XX'
  dayNumber: number; // 1 to 30
  isCurrentMonth: boolean;
  dayOfWeek: number; // 0 (Mon) to 6 (Sun)
}

export const DAYS_OF_WEEK = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

/**
 * Generates the calendar grid for September 2026 with Monday as first day.
 */
export function getSeptember2026Calendar(): {
  paddingDays: number;
  days: CalendarDay[];
} {
  const year = 2026;
  const month = 8; // September is 8 in 0-indexed Date
  const totalDays = 30; // September has 30 days

  // First day of Sept 2026: Sept 1, 2026 is Tuesday
  const firstDayDate = new Date(year, month, 1);
  // In JS getDay(): Sunday=0, Monday=1, Tuesday=2...
  // Convert so Monday = 0, Tuesday = 1, ..., Sunday = 6
  const jsDay = firstDayDate.getDay();
  const paddingDays = (jsDay + 6) % 7; // Monday=0, Tuesday=1

  const days: CalendarDay[] = [];

  for (let i = 1; i <= totalDays; i++) {
    const dayStr = i < 10 ? `0${i}` : `${i}`;
    const dateString = `2026-09-${dayStr}`;
    const d = new Date(year, month, i);
    const dayOfWeek = (d.getDay() + 6) % 7;

    days.push({
      dateString,
      dayNumber: i,
      isCurrentMonth: true,
      dayOfWeek,
    });
  }

  return {
    paddingDays,
    days,
  };
}

/**
 * Formats a YYYY-MM-DD date into localized Spanish: "Sábado 19 de septiembre de 2026"
 */
export function formatFullDate(dateString: string): string {
  if (!dateString) return '';
  
  const [y, m, d] = dateString.split('-').map(Number);
  if (!y || !m || !d) return dateString;

  // Use midday to avoid timezone shift
  const date = new Date(y, m - 1, d, 12, 0, 0);

  const formatter = new Intl.DateTimeFormat('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const formatted = formatter.format(date);
  // Capitalize first letter
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/**
 * Formats runtime in minutes to "Xh Ym" or fallback string.
 */
export function formatRuntime(runtimeMinutes: number | null | undefined): string {
  if (!runtimeMinutes || runtimeMinutes <= 0) {
    return 'Duración por confirmar';
  }

  const hours = Math.floor(runtimeMinutes / 60);
  const minutes = runtimeMinutes % 60;

  if (hours === 0) {
    return `${minutes}m`;
  }
  if (minutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${minutes}m`;
}

/**
 * Determines whether a movie is already released or upcoming based on release date.
 */
export function getReleaseStatus(releaseDateStr: string | null | undefined): {
  label: 'Próximamente' | 'Estrenada';
  isUpcoming: boolean;
  formattedDate: string;
} {
  if (!releaseDateStr) {
    return {
      label: 'Próximamente',
      isUpcoming: true,
      formattedDate: 'Fecha por confirmar',
    };
  }

  const [y, m, d] = releaseDateStr.split('-').map(Number);
  if (!y || !m || !d) {
    return {
      label: 'Próximamente',
      isUpcoming: true,
      formattedDate: releaseDateStr,
    };
  }

  const releaseDate = new Date(y, m - 1, d);
  const now = new Date();

  const isUpcoming = releaseDate.getTime() > now.getTime();

  // Short format e.g. "15 may 2026"
  const formattedDate = new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(releaseDate);

  return {
    label: isUpcoming ? 'Próximamente' : 'Estrenada',
    isUpcoming,
    formattedDate,
  };
}
