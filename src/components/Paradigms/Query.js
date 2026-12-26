import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import { ORDERS } from './orders';
import styles from './styles.module.css';

const WHICH = [
  { value: 'paid', label: 'Paid orders' },
  { value: 'unpaid', label: 'Unpaid orders' },
  { value: 'all', label: 'All orders' },
];
const RESULT = [
  { value: 'sum', label: 'One total' },
  { value: 'customer', label: 'A total for each customer' },
  { value: 'biggest', label: 'The biggest one' },
];

const WHERE = { paid: 'WHERE paid = TRUE', unpaid: 'WHERE paid = FALSE' };
const SHAPE = {
  sum: { select: 'SELECT SUM(total)', rest: [] },
  customer: { select: 'SELECT customer, SUM(total)', rest: ['GROUP BY customer', 'ORDER BY customer'] },
  biggest: { select: 'SELECT customer, total', rest: ['ORDER BY total DESC', 'LIMIT 1'] },
};

const sum = (list) => list.reduce((total, order) => total + order.total, 0);

function answer(which, result) {
  const orders = ORDERS.filter(({ paid }) => which === 'all' || paid === (which === 'paid'));
  if (result === 'sum') return [[sum(orders)]];
  if (result === 'biggest') {
    const { customer, total } = orders.toSorted((a, b) => b.total - a.total)[0];
    return [[customer, total]];
  }
  const customers = [...new Set(orders.map(({ customer }) => customer))].sort();
  return customers.map((name) => [name, sum(orders.filter(({ customer }) => customer === name))]);
}

/** Say what you want, and see the query and its answer. */
export default function Query() {
  const [which, setWhich] = useState('paid');
  const [result, setResult] = useState('sum');
  const { select, rest } = SHAPE[result];
  const lines = [select, 'FROM orders', WHERE[which], ...rest].filter(Boolean);

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Say what you want</p>
      <Choices label="Look at" options={WHICH} value={which} onChange={setWhich} />
      <Choices label="Give me" options={RESULT} value={result} onChange={setResult} />
      <pre className={styles.code}>
        {lines.map((line, i) => <span key={line}>{line}{i === lines.length - 1 && ';'}</span>)}
      </pre>
      <div aria-live="polite" className={styles.result}>
        <p className={styles.label}>The answer</p>
        {answer(which, result).map((row) => (
          <p key={row.join()} className={styles.row}>{row.join(': ')}</p>
        ))}
      </div>
      <p>The query changed, but you never said how to search, sort or add up.</p>
    </div>
  );
}
