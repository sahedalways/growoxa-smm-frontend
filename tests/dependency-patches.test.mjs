import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

const require = createRequire(import.meta.url);
const braces = require("braces");
const postcss = require("postcss");
const postcssNested = require("postcss-nested");

test("brace expansion keeps ordinary nested patterns working", () => {
  assert.deepEqual(braces.expand("{a,{b,c}}"), ["a", "b", "c"]);
  assert.equal(braces.compile("{a,{b,c}}"), "(a|(b|c))");
});

test("deeply nested brace patterns fail with a bounded error", () => {
  const pattern = `${"{".repeat(65)}item${"}".repeat(65)}`;
  assert.throws(() => braces(pattern), /Nesting depth exceeds the maximum/);
  assert.throws(() => braces.expand(pattern), /Nesting depth exceeds the maximum/);
});

test("PostCSS nested selectors still compile with the patched parser", async () => {
  const result = await postcss([postcssNested()]).process(
    ".parent { .child { color: red; } }",
    { from: undefined },
  );
  assert.equal(result.css, ".parent .child { color: red; }");
});
