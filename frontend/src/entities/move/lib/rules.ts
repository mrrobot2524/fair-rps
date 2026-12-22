export type Outcome = "Win" | "Lose" | "Draw";

export function judge(
  count: number,
  player: number,
  opponent: number,
): Outcome {
  const d = (player - opponent + count) % count;
  if (d === 0) return "Draw";
  return d <= Math.floor(count / 2) ? "Win" : "Lose";
}

export function beats(names: readonly string[], index: number): string[] {
  return names.filter((_, j) => judge(names.length, index, j) === "Win");
}

export function losesTo(names: readonly string[], index: number): string[] {
  return names.filter((_, j) => judge(names.length, index, j) === "Lose");
}
