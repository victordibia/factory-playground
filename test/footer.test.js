import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("the footer says Made with Ozi", () => {
  const footer = html.match(/<footer class="site-footer">([\s\S]*?)<\/footer>/);
  assert.ok(footer, "index.html has a site footer");
  assert.match(footer[1], /<p class="muted made-with">Made with Ozi<\/p>/);
});
