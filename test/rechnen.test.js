import { expect, it } from "vitest";
import { addiere, summe } from "../src/rechnen.js";

it("addiert zwei positive Zahlen", () => {
  expect(addiere(2, 3)).toBe(5);
});

it("addiert negative und positive Zahl zu 0", () => {
  expect(addiere(-1, 1)).toBe(0);
});

it("summiert eine Liste von Zahlen", () => {
  expect(summe([1, 2, 3])).toBe(6);
});

it("liefert für die leere Liste 0", () => {
  expect(summe([])).toBe(0);
});
