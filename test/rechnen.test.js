import { expect, it } from "vitest";
import { addiere } from "../src/rechnen.js";

it("addiert zwei positive Zahlen", () => {
  expect(addiere(2, 3)).toBe(5);
});

it("addiert negative und positive Zahl zu 0", () => {
  expect(addiere(-1, 1)).toBe(0);
});
