import { test } from "node:test";
import assert from "node:assert/strict";
import { add, greet } from "./index.js";

test("add sums two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("greet builds a message", () => {
  assert.match(greet("DXC"), /Office Hours/);
});
