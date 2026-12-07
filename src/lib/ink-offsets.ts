const inkOffsetByFirstLetter: Readonly<Record<string, number>> = {
  A: 0.01,
  C: -0.02,
  D: -0.03,
  H: -0.03,
  I: -0.03,
  K: -0.03,
  M: -0.02,
  P: -0.03,
  S: -0.01,
  T: -0.01,
  W: 0.01,
};

export function inkOffsetOf(text: string): number {
  return inkOffsetByFirstLetter[text.charAt(0)] ?? 0;
}
