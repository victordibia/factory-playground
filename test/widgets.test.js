import { test } from "node:test";
import assert from "node:assert/strict";
import {
  pad2,
  formatTime,
  nextCount,
  dayNumber,
  quoteOfTheDay,
  QUOTES,
  resolveTheme,
  toggleTheme,
  rollDie,
  nextNewYear,
  isNewYearsDay,
  countdownParts,
  formatCountdown,
} from "../widgets.js";

test("pad2 pads single digits", () => {
  assert.equal(pad2(7), "07");
  assert.equal(pad2(12), "12");
});

test("formatTime uses a 24-hour HH:MM:SS clock", () => {
  assert.equal(formatTime(new Date(2026, 11, 19, 9, 5, 3)), "09:05:03");
  assert.equal(formatTime(new Date(2026, 11, 19, 23, 59, 59)), "23:59:59");
});

test("nextCount increments, decrements and resets", () => {
  assert.equal(nextCount(0, "increment"), 1);
  assert.equal(nextCount(3, "decrement"), 2);
  assert.equal(nextCount(5, "reset"), 0);
});

test("nextCount never goes below the minimum", () => {
  assert.equal(nextCount(0, "decrement"), 0);
  assert.equal(nextCount(-5, "decrement", { min: -5 }), -5);
});

test("nextCount moves by a custom step and still respects the minimum", () => {
  assert.equal(nextCount(0, "increment", { step: 5 }), 5);
  assert.equal(nextCount(10, "decrement", { step: 3 }), 7);
  assert.equal(nextCount(2, "decrement", { step: 5 }), 0);
  assert.equal(nextCount(-3, "decrement", { min: -5, step: 5 }), -5);
});

test("nextCount ignores unknown actions", () => {
  assert.equal(nextCount(4, "explode"), 4);
});

test("dayNumber counts whole local days", () => {
  const morning = new Date(2026, 11, 19, 0, 0, 1);
  const night = new Date(2026, 11, 19, 23, 59, 59);
  const tomorrow = new Date(2026, 11, 20, 0, 0, 0);
  assert.equal(dayNumber(morning), dayNumber(night));
  assert.equal(dayNumber(tomorrow), dayNumber(morning) + 1);
});

test("quoteOfTheDay is stable within a day and changes the next day", () => {
  const today = new Date(2026, 11, 19, 8);
  const later = new Date(2026, 11, 19, 20);
  const tomorrow = new Date(2026, 11, 20, 8);
  assert.deepEqual(quoteOfTheDay(today), quoteOfTheDay(later));
  assert.notDeepEqual(quoteOfTheDay(today), quoteOfTheDay(tomorrow));
  assert.ok(QUOTES.includes(quoteOfTheDay(today)));
});

test("quoteOfTheDay returns null for an empty list", () => {
  assert.equal(quoteOfTheDay(new Date(), []), null);
});

test("resolveTheme prefers a saved choice, then the system setting", () => {
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
  assert.equal(resolveTheme(null, true), "dark");
  assert.equal(resolveTheme("garbage", false), "light");
});

test("toggleTheme flips between light and dark", () => {
  assert.equal(toggleTheme("light"), "dark");
  assert.equal(toggleTheme("dark"), "light");
});

test("rollDie maps the random source onto 1 to 6", () => {
  assert.equal(rollDie(6, () => 0), 1);
  assert.equal(rollDie(6, () => 0.5), 4);
  assert.equal(rollDie(6, () => 0.9999999), 6);
  assert.equal(rollDie(6, () => 1), 6);
});

test("rollDie with Math.random stays a whole number from 1 to 6 and hits every face", () => {
  const seen = new Set();
  for (let i = 0; i < 1000; i++) {
    const roll = rollDie();
    assert.ok(Number.isInteger(roll) && roll >= 1 && roll <= 6, `bad roll ${roll}`);
    seen.add(roll);
  }
  assert.equal(seen.size, 6);
});

test("rollDie rejects invalid side counts", () => {
  assert.throws(() => rollDie(0), RangeError);
  assert.throws(() => rollDie(2.5), RangeError);
});

test("nextNewYear is local midnight on 1 January of the following year", () => {
  const target = nextNewYear(new Date(2026, 11, 20, 15, 30));
  assert.equal(target.getTime(), new Date(2027, 0, 1, 0, 0, 0).getTime());
  assert.equal(nextNewYear(new Date(2027, 0, 1, 0, 0, 0)).getFullYear(), 2028);
  assert.equal(nextNewYear(new Date(2026, 11, 31, 23, 59, 59)).getFullYear(), 2027);
});

test("isNewYearsDay is true only on 1 January", () => {
  assert.equal(isNewYearsDay(new Date(2027, 0, 1, 0, 0, 0)), true);
  assert.equal(isNewYearsDay(new Date(2027, 0, 1, 23, 59, 59)), true);
  assert.equal(isNewYearsDay(new Date(2026, 11, 31, 23, 59, 59)), false);
  assert.equal(isNewYearsDay(new Date(2027, 0, 2)), false);
});

test("countdownParts splits the remaining time into days, hours, minutes, seconds", () => {
  const now = new Date(2026, 11, 20, 19, 54, 54);
  const target = new Date(2026, 11, 31, 23, 59, 59);
  assert.deepEqual(countdownParts(now, target), { days: 11, hours: 4, minutes: 5, seconds: 5 });
  assert.deepEqual(
    countdownParts(new Date(2026, 11, 31, 23, 59, 59), new Date(2027, 0, 1)),
    { days: 0, hours: 0, minutes: 0, seconds: 1 },
  );
});

test("countdownParts rounds partial seconds down and never goes negative", () => {
  const target = new Date(2027, 0, 1);
  assert.deepEqual(countdownParts(new Date(target.getTime() - 1500), target), {
    days: 0, hours: 0, minutes: 0, seconds: 1,
  });
  assert.deepEqual(countdownParts(new Date(2027, 0, 1, 0, 0, 5), target), {
    days: 0, hours: 0, minutes: 0, seconds: 0,
  });
});

test("formatCountdown pads the clock and pluralises days", () => {
  assert.equal(formatCountdown({ days: 11, hours: 4, minutes: 5, seconds: 6 }), "11 days 04:05:06");
  assert.equal(formatCountdown({ days: 1, hours: 0, minutes: 0, seconds: 0 }), "1 day 00:00:00");
  assert.equal(formatCountdown({ days: 0, hours: 23, minutes: 59, seconds: 59 }), "0 days 23:59:59");
});
