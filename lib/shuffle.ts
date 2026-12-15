// Returns a randomly reordered copy (Fisher–Yates). With two or more items it
// never hands back the same order, so every click visibly changes something.
export const shuffle = <T>(items: T[]): T[] => {
  if (items.length < 2) {
    return items;
  }

  let result: T[];
  do {
    result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
  } while (result.every((item, i) => item === items[i]));

  return result;
};
