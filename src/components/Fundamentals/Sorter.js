import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import shared from '../Paradigms/styles.module.css';
import { SORTS } from './sorts';
import styles from './styles.module.css';

const METHODS = [
  { value: 'insertion', label: 'Insertion sort' },
  { value: 'bubble', label: 'Bubble sort' },
  { value: 'merge', label: 'Merge sort' },
  { value: 'quick', label: 'Quicksort' },
];
const ORDERS = [
  { value: 'mixed', label: 'Mixed up' },
  { value: 'nearly', label: 'Nearly sorted' },
  { value: 'backwards', label: 'Backwards' },
];
const LISTS = {
  mixed: [6, 2, 9, 4, 10, 1, 7, 3, 8, 5],
  nearly: [1, 2, 4, 3, 5, 6, 7, 8, 10, 9],
  backwards: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
};
const HOW = {
  insertion: 'Pick up the next one and slide it left until it fits, like sorting playing cards in your hand.',
  bubble: 'Compare neighbours and swap them if they’re the wrong way round. Go back and do it again.',
  merge: 'Sort small groups, then merge them into bigger ones. It needs a second list to merge into.',
  quick: 'Pick one (here, the last), move everything smaller to its left, then do the same on both sides.',
};
const VERDICTS = {
  insertion: {
    mixed: 'Fine for ten. With a million, you’d have time for a long holiday.',
    nearly: 'Hardly any work, because nearly everything was in place already. Real libraries use this trick.',
    backwards: 'The worst case: every single one had to travel all the way to the front.',
  },
  bubble: {
    mixed: 'It got there, by being very persistent. It’s famous for being easy to explain, and for nothing else.',
    nearly: 'Not bad at all, for once. It noticed there was nothing left to swap.',
    backwards: 'Every pair compared, every pair swapped. Please don’t.',
  },
  merge: {
    mixed: 'Steady. Its speed barely depends on the order, which is a lovely quality in an algorithm.',
    nearly: 'It does about the same work as always. It’s dependable, and a little stubborn.',
    backwards: 'Backwards? It didn’t notice.',
  },
  quick: {
    mixed: 'A mixed-up list suits it. On average it’s one of the fastest there is.',
    nearly: 'Its bad day! The last one is nearly always the largest, so each split leaves almost everything on one side. Picking at random fixes that.',
    backwards: 'Also a bad day. The last one is always the smallest or largest, so nothing gets split in half.',
  },
};

/** Sorts ten bars one comparison at a time. */
export default function Sorter() {
  const [method, setMethod] = useState('insertion');
  const [order, setOrder] = useState('mixed');
  const [at, setAt] = useState(0);
  const frames = SORTS[method](LISTS[order]);
  const last = frames.length - 1;
  const { values, active, comparisons } = frames[at];
  const finished = at === last;

  const pick = (set) => (value) => {
    set(value);
    setAt(0);
  };

  return (
    <div className={shared.card}>
      <p className={shared.heading}>Sort ten bars</p>
      <Choices label="Method" options={METHODS} value={method} onChange={pick(setMethod)} />
      <Choices label="They start out" options={ORDERS} value={order} onChange={pick(setOrder)} />
      <div className={styles.bars} role="img" aria-label={`The bars now: ${values.join(', ')}`}>
        {values.map((value, i) => (
          <span
            key={value}
            style={{ height: `${value * 10}%` }}
            data-active={active.includes(i)}
            data-done={finished}
          />
        ))}
      </div>
      <input
        type="range"
        className={styles.range}
        min="0"
        max={last}
        value={at}
        aria-label="Step"
        onChange={(event) => setAt(Number(event.target.value))}
      />
      <div className={shared.actions}>
        <button type="button" className={shared.primary} onClick={() => setAt(finished ? 0 : at + 1)}>
          {finished ? 'Start again' : 'Next step'}
        </button>
        <button type="button" disabled={finished} onClick={() => setAt(last)}>Skip to the end</button>
      </div>
      <div aria-live="polite" className={shared.result}>
        <p className={shared.row}>Comparisons: {comparisons}</p>
        <p>{finished ? VERDICTS[method][order] : HOW[method]}</p>
      </div>
    </div>
  );
}
