import { describe, expect, it } from 'vitest';
import { multipliziere } from '../src/rechnen.js';

describe('multipliziere', () => {
  it('liefert das Produkt zweier Zahlen', () => {
    expect(multipliziere(3, 4)).toBe(12);
  });

  it('liefert 0 bei Faktor 0', () => {
    expect(multipliziere(0, 5)).toBe(0);
  });
});
