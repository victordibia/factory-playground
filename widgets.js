// Pure logic for The Board. No DOM access here, so every function can be
// tested with `node --test`. Rendering lives in app.js.

/** Pad a number to two digits: 7 -> "07". */
export function pad2(n) {
  return String(n).padStart(2, "0");
}

/** Format a Date as HH:MM:SS in local time (24-hour clock). */
export function formatTime(date) {
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

/** Format a Date as a readable day, e.g. "Saturday, 19 December 2026". */
export function formatDate(date, locale = "en-GB") {
  return date.toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Counter state transitions. Actions: "increment", "decrement", "reset".
 * The count moves by `step` (default 1) and never goes below `min` (default 0). Unknown actions leave it alone.
 */
export function nextCount(count, action, { min = 0, step = 1 } = {}) {
  switch (action) {
    case "increment":
      return count + step;
    case "decrement":
      return Math.max(min, count - step);
    case "reset":
      return min;
    default:
      return count;
  }
}

export const QUOTES = [
  { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "The best way to get a good idea is to get a lot of ideas.", author: "Linus Pauling" },
  { text: "Programs must be written for people to read.", author: "Harold Abelson" },
  { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
];

/** Whole days since 1970-01-01 for the local calendar day of `date`. */
export function dayNumber(date) {
  const utcMidnight = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(utcMidnight / 86_400_000);
}

/** Pick the quote for a given day. Same day, same quote; next day, next quote. */
export function quoteOfTheDay(date, quotes = QUOTES) {
  if (quotes.length === 0) return null;
  return quotes[dayNumber(date) % quotes.length];
}

/** Choose the theme to use: a saved choice wins, otherwise follow the system. */
export function resolveTheme(saved, systemPrefersDark) {
  if (saved === "light" || saved === "dark") return saved;
  return systemPrefersDark ? "dark" : "light";
}

/** The theme a toggle switches to. */
export function toggleTheme(theme) {
  return theme === "dark" ? "light" : "dark";
}

/**
 * Roll a die with `sides` faces (default 6) and return a whole number from 1
 * to `sides`. `random` returns a number in [0, 1), like Math.random, and can
 * be replaced in tests.
 */
export function rollDie(sides = 6, random = Math.random) {
  if (!Number.isInteger(sides) || sides < 1) {
    throw new RangeError("sides must be a positive whole number");
  }
  const r = Math.min(Math.max(random(), 0), 1 - Number.EPSILON);
  return Math.floor(r * sides) + 1;
}

/** Midnight (local time) on the first New Year's Day after `date`. */
export function nextNewYear(date) {
  return new Date(date.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
}

/** True when `date` falls on 1 January (local time). */
export function isNewYearsDay(date) {
  return date.getMonth() === 0 && date.getDate() === 1;
}

/**
 * Split the time from `now` until `target` into whole days, hours, minutes
 * and seconds (rounded down). A target in the past counts as zero.
 */
export function countdownParts(now, target) {
  const totalSeconds = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/** Format countdown parts, e.g. "11 days 04:05:06" or "1 day 00:00:00". */
export function formatCountdown({ days, hours, minutes, seconds }) {
  const unit = days === 1 ? "day" : "days";
  return `${days} ${unit} ${pad2(hours)}:${pad2(minutes)}:${pad2(seconds)}`;
}
