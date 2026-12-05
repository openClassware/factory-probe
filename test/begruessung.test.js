import { expect, it } from "vitest";
import { begruessung } from "../src/begruessung.js";

it("begrüßt mit Namen", () => {
  expect(begruessung("Welt")).toBe("Hallo, Welt!");
});
