const MAX_BANDS = 2;

// TODO(joão): a grade entra em uso quando houver um terceiro projeto em CASE_STUDIES.
export function layoutProjects<T>(cards: readonly T[]): {
  bands: readonly T[];
  grid: readonly T[];
} {
  const bands = cards.length > MAX_BANDS ? 1 : cards.length;
  return { bands: cards.slice(0, bands), grid: cards.slice(bands) };
}
