import { expect, it } from "vitest";
import { multipliziere } from "../src/rechnen.js";

it("multipliziert zwei Zahlen", () => {
  expect(multipliziere(3, 4)).toBe(12);
});
