// A golden birthday is the birthday when you turn the same age as the day of the month you were
// born on: born on the 24th, golden at 24. Works on plain calendar dates, no time zones.
export type GoldenResult = { age: number; year: number; date: Date; weekday: string; days: number; status: "past" | "today" | "ahead" };

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/** iso = "YYYY-MM-DD"; today is passed in so the result can be tested. */
export const goldenBirthday = (iso: string, today: Date): GoldenResult | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (y < 1900 || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  const year = y + d;
  // Born 29 February: turning 29 always lands in a common year, so mark it on 28 February.
  const day = mo === 2 && d === 29 && !isLeap(year) ? 28 : d;
  const date = new Date(Date.UTC(year, mo - 1, day));
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.round((date.getTime() - now) / 86_400_000);
  return { age: d, year, date, weekday: WEEKDAYS[date.getUTCDay()], days: Math.abs(days), status: days === 0 ? "today" : days > 0 ? "ahead" : "past" };
};

/** Of all 366 possible birthdays, how many fall on a day of the month in this range. */
export const birthdaysBetween = (from: number, to: number) => {
  const lengths = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return lengths.reduce((n, len) => n + Math.max(0, Math.min(to, len) - from + 1), 0);
};
