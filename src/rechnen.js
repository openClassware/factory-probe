/** Liefert die Summe von `a` und `b`. */
export function addiere(a, b) {
  return a + b;
}

/** Liefert die Summe der Liste `zahlen`; für die leere Liste 0. */
export function summe(zahlen) {
  return zahlen.reduce(addiere, 0);
}
