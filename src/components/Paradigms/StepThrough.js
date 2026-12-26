import { useState } from 'react';
import { ORDERS } from './orders';
import styles from './styles.module.css';

const LINES = [
  'let sum = 0;',
  'for (const order of orders) {',
  '  if (order.paid) {',
  '    sum += order.total;',
  '  }',
  '}',
  'return sum;',
];

function run() {
  const steps = [{ line: 0, sum: 0, note: 'Start at zero.' }];
  let sum = 0;
  ORDERS.forEach((order) => {
    const seen = { order, sum };
    steps.push({ ...seen, line: 1, note: `Pick up the next order. It’s from ${order.customer}.` });
    steps.push({ ...seen, line: 2, note: order.paid ? 'Paid? Yes, so go inside.' : 'Paid? No, so skip it.' });
    if (order.paid) {
      sum += order.total;
      steps.push({ order, sum, line: 3, note: `Add ${order.total}. The sum has changed.` });
    }
  });
  steps.push({ line: 6, sum, note: `No orders left. The answer is ${sum}.` });
  return steps;
}

const STEPS = run();

/** Runs the example one line at a time. */
export default function StepThrough() {
  const [at, setAt] = useState(0);
  const { line, order, sum, note } = STEPS[at];
  const last = at === STEPS.length - 1;

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Be the computer</p>
      <pre className={styles.code}>
        {LINES.map((text, i) => (
          <span key={text} data-current={i === line}>{text}</span>
        ))}
      </pre>
      <dl className={styles.values}>
        <div><dt>order</dt><dd>{order ? `${order.customer}, ${order.total}` : 'nothing'}</dd></div>
        <div><dt>sum</dt><dd>{sum}</dd></div>
      </dl>
      <p aria-live="polite">{note}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={() => setAt(last ? 0 : at + 1)}>
          {last ? 'Start again' : 'Next step'}
        </button>
        <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)}>Back</button>
      </div>
    </div>
  );
}
