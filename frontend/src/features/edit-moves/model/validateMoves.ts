export function validateMoves(names: readonly string[]): string | null {
  if (names.length < 3) return "Нужно минимум 3 хода.";
  if (names.length % 2 === 0) return "Количество ходов должно быть нечётным.";
  if (names.some((name) => name.trim() === ""))
    return "Название хода не может быть пустым.";

  const unique = new Set(names.map((name) => name.trim().toLowerCase()));
  if (unique.size !== names.length)
    return "Названия ходов не должны повторяться.";

  return null;
}
