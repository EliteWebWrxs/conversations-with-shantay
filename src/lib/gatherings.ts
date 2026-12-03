/** Dates of the monthly gatherings (every third Saturday), worked out in Florida time. */

const TIME_ZONE = 'America/New_York';

/** Today's date in Florida as YYYY-MM-DD. */
function todayInFlorida(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(now);
}

/** The third Saturday of a month (month is 0-based), as a UTC date at midnight. */
function thirdSaturday(year: number, month: number): Date {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = Sunday
  const firstSaturday = 1 + ((6 - firstWeekday + 7) % 7);
  return new Date(Date.UTC(year, month, firstSaturday + 14));
}

/** The next `count` gathering dates as YYYY-MM-DD, starting today if today is a gathering. */
export function upcomingGatherings(count = 3, now = new Date()): string[] {
  const today = todayInFlorida(now);
  let [year, month] = today.split('-').map(Number);
  month -= 1;
  const dates: string[] = [];
  while (dates.length < count) {
    const date = thirdSaturday(year, month).toISOString().slice(0, 10);
    if (date >= today) dates.push(date);
    month += 1;
    if (month === 12) {
      month = 0;
      year += 1;
    }
  }
  return dates;
}

/** A YYYY-MM-DD date as e.g. "Saturday, December 19, 2026". */
export function formatGatheringDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}
