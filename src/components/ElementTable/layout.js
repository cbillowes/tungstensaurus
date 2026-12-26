/** Row and column of an element in the standard 18 column periodic table. */
export function place(z) {
  if (z === 1) return [1, 1];
  if (z === 2) return [1, 18];
  if (z <= 4) return [2, z - 2];
  if (z <= 10) return [2, z + 8];
  if (z <= 12) return [3, z - 10];
  if (z <= 18) return [3, z];
  if (z <= 36) return [4, z - 18];
  if (z <= 54) return [5, z - 36];
  if (z <= 56) return [6, z - 54];
  if (z <= 71) return [9, z - 54];
  if (z <= 86) return [6, z - 68];
  if (z <= 88) return [7, z - 86];
  if (z <= 103) return [10, z - 86];
  if (z <= 118) return [7, z - 100];
  // Past oganesson there is no official layout, so keep adding rows.
  return [11 + Math.floor((z - 119) / 18), ((z - 119) % 18) + 1];
}
