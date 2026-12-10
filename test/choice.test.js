import assert from "node:assert/strict";
import test from "node:test";
import { chooseRandomChoice, parseChoices } from "../choice.js";

test("parseChoices trims entries and ignores blank lines", () => {
  assert.deepEqual(parseChoices("  Pizza \n\n Tacos\r\n "), ["Pizza", "Tacos"]);
});

test("chooseRandomChoice can select the first option", () => {
  assert.equal(chooseRandomChoice(["Pizza", "Tacos"], () => 0), "Pizza");
});

test("chooseRandomChoice can select the last option", () => {
  assert.equal(chooseRandomChoice(["Pizza", "Tacos", "Ensalada"], () => 0.99), "Ensalada");
});

test("chooseRandomChoice rejects fewer than two options", () => {
  assert.throws(() => chooseRandomChoice([]), RangeError);
  assert.throws(() => chooseRandomChoice(["Pizza"]), RangeError);
});
