import { createStored } from './stored';

// Which skills this reader is working on, boxes they ticked, examples they wrote and their routine, by id.
// Kept in their own browser only. Renaming an id forgets its answer.
const { read, write, useStored } = createStored(
  'tungstensaurus.selfCheck',
  {},
  (value) => value !== null && typeof value === 'object' && !Array.isArray(value),
);

export const answer = (id, value) => write({ ...read(), [id]: value });

export function clearAnswers(ids) {
  const next = { ...read() };
  ids.forEach((id) => delete next[id]);
  write(next);
}

export const useAnswers = useStored;
