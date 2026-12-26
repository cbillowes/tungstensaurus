import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import { ORDERS } from './orders';
import styles from './styles.module.css';

const SETTLED = ORDERS.filter(({ paid }) => paid).map(({ customer, total }) => ({
  customer: customer.toLowerCase(),
  total,
}));
const ANY = 'any';
const CUSTOMERS = [
  ...SETTLED.map(({ customer }) => ({ value: customer, label: customer })),
  { value: ANY, label: 'Who?' },
];
const TOTALS = [
  ...SETTLED.map(({ total }) => ({ value: total, label: String(total) })),
  { value: ANY, label: 'How much?' },
];

function ask(customer, total) {
  const found = SETTLED.filter(
    (fact) => (customer === ANY || fact.customer === customer) && (total === ANY || fact.total === total),
  );
  if (found.length === 0) return ['false.'];
  const blanks = found.map((fact) =>
    [customer === ANY && `Who = ${fact.customer}`, total === ANY && `Total = ${fact.total}`]
      .filter(Boolean)
      .join(', '),
  );
  if (blanks[0] === '') return ['true.'];
  return blanks.map((blank, i) => `${blank}${i === blanks.length - 1 ? '.' : ' ;'}`);
}

function comment(customer, total) {
  const blanks = [customer, total].filter((value) => value === ANY).length;
  if (blanks === 2) return 'Leave everything blank and you get every answer there is.';
  if (blanks === 1) return 'You left a blank, and it found what fits. Now move the blank to the other side.';
  return 'No blanks, so it simply tells you whether that’s true.';
}

/** Fill in a question, leave blanks, and see which facts fit. */
export default function AskProlog() {
  const [customer, setCustomer] = useState('ada');
  const [total, setTotal] = useState(ANY);
  const query = `?- settled(${customer === ANY ? 'Who' : customer}, ${total === ANY ? 'Total' : total}).`;

  return (
    <div className={styles.card}>
      <p className={styles.heading}>One rule, lots of questions</p>
      <Choices label="Customer" options={CUSTOMERS} value={customer} onChange={setCustomer} />
      <Choices label="Total" options={TOTALS} value={total} onChange={setTotal} />
      <div aria-live="polite">
        <pre className={styles.code}>
          <span>{query}</span>
          {ask(customer, total).map((line) => <span key={line} data-current>{line}</span>)}
        </pre>
        <p>{comment(customer, total)}</p>
      </div>
    </div>
  );
}
