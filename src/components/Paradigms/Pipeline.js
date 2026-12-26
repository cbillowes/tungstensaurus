import { useState } from 'react';
import { ORDERS } from './orders';
import styles from './styles.module.css';

const STEPS = [
  { id: 'filter', code: '.filter(isPaid)', run: (list) => list.filter((order) => order.paid) },
  { id: 'map', code: '.map(getTotal)', run: (list) => list.map((order) => order.total) },
  { id: 'reduce', code: '.reduce(add, 0)', run: (list) => list.reduce((a, b) => a + b, 0) },
];

const show = (value) =>
  Array.isArray(value)
    ? `[${value.map((v) => (typeof v === 'object' ? `${v.customer} ${v.total}${v.paid ? '' : ' unpaid'}` : v)).join(', ')}]`
    : String(value);

function comment(on) {
  if (on.reduce && !on.map) {
    return 'You’ve added up whole orders instead of their totals, and JavaScript did its best. Each step has to hand over what the next one expects.';
  }
  if (on.filter && on.map && on.reduce) return 'Three small functions, one answer. Take one out and see what the others make of it.';
  if (!on.filter && on.map && on.reduce) return '460. That includes the order Ada hasn’t paid for. Somebody in finance is about to be very happy, briefly.';
  if (!on.filter && !on.map) return 'No steps, no change. That’s the original list, and no step can ever alter it.';
  return 'It stops part of the way, and that’s fine. You can test each piece on its own.';
}

/** The functional example with steps that can be taken out. */
export default function Pipeline() {
  const [on, setOn] = useState({ filter: true, map: true, reduce: true });
  let value = ORDERS;

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Take a step out of the pipeline</p>
      <ol className={styles.pipeline}>
        <li>
          <code>orders</code>
          <output>{show(ORDERS)}</output>
        </li>
        {STEPS.map(({ id, code, run }) => {
          if (on[id]) value = run(value);
          return (
            <li key={id} data-off={!on[id]}>
              <label>
                <input
                  type="checkbox"
                  checked={on[id]}
                  onChange={() => setOn({ ...on, [id]: !on[id] })}
                />
                <code>{code}</code>
              </label>
              <output>{on[id] ? show(value) : 'skipped'}</output>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className={styles.result}>{comment(on)}</p>
    </div>
  );
}
