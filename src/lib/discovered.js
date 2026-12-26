import { createStored } from './stored';

// Which docs this reader has opened. Kept in their own browser only.
const EMPTY = [];
const { read, write, useStored } = createStored(
  'tungstensaurus.discovered',
  EMPTY,
  Array.isArray,
);

export const normalise = (path) => path.replace(/\/$/, '');

export function discover(path) {
  const clean = normalise(path);
  if (!read().includes(clean)) write([...read(), clean]);
}

export const forgetAll = () => write(EMPTY);

export const useDiscovered = useStored;
