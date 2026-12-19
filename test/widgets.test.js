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
