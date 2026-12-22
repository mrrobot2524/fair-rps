const NAMES = [
  "Огонь",
  "Вода",
  "Дракон",
  "Осирис",
  "Молния",
  "Тень",
  "Феникс",
  "Вулкан",
  "Лёд",
  "Ветер",
  "Гром",
  "Луна",
  "Солнце",
  "Комета",
  "Титан",
  "Кракен",
  "Призрак",
  "Самурай",
  "Ниндзя",
  "Робот",
  "Вампир",
  "Волк",
  "Орёл",
  "Змея",
  "Метеор",
  "Буря",
  "Кристалл",
  "Меч",
  "Щит",
  "Магнит",
  "Лава",
  "Туман",
  "Гидра",
  "Голем",
  "Сфинкс",
  "Минотавр",
  "Анубис",
  "Зевс",
  "Тор",
  "Локи",
  "Цербер",
  "Пегас",
  "Единорог",
  "Василиск",
  "Грифон",
  "Химера",
  "Борг",
  "Квазар",
];

const ROMAN = ["II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

const pick = <T>(items: readonly T[]): T =>
  items[Math.floor(Math.random() * items.length)];

export function randomName(taken: readonly string[]): string {
  const used = new Set(taken.map((name) => name.trim().toLowerCase()));
  const free = NAMES.filter((name) => !used.has(name.toLowerCase()));

  if (free.length > 0) return pick(free);

  for (const suffix of ROMAN) {
    const candidate = `${pick(NAMES)} ${suffix}`;
    if (!used.has(candidate.toLowerCase())) return candidate;
  }

  return `${pick(NAMES)} ${used.size + 1}`;
}
