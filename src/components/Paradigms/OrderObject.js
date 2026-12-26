import { useState } from 'react';
import styles from './styles.module.css';

const START = { paid: false, call: null, reply: null, note: 'Ada’s order is for 120. Go on, try to upset it.' };

const ACTIONS = [
  {
    call: 'ada.pay()',
    run: ({ paid }) =>
      paid
        ? { paid, reply: 'Error: Already paid', note: 'The order protected its own rule. You didn’t have to remember to check.' }
        : { paid: true, reply: 'undefined', note: 'It worked, and quietly. Now press it again.' },
  },
  {
    call: 'ada.amountReceived',
    run: ({ paid }) => ({
      paid,
      reply: paid ? '120' : '0',
      note: 'You can ask, and the order works out the answer. You never see how.',
    }),
  },
  {
    call: 'ada.#paid = false',
    run: ({ paid }) => ({
      paid,
      reply: 'SyntaxError',
      note: 'It’s private, so code outside the class isn’t even allowed to mention it. Refunds will need a method of their own.',
    }),
  },
];

/** An order object to talk to, which refuses to break its own rules. */
export default function OrderObject() {
  const [state, setState] = useState(START);
  return (
    <div className={styles.card}>
      <p className={styles.heading}>Talk to an order</p>
      <div className={styles.actions}>
        {ACTIONS.map(({ call, run }) => (
          <button key={call} type="button" onClick={() => setState({ call, ...run(state) })}>
            <code>{call}</code>
          </button>
        ))}
      </div>
      <div aria-live="polite" className={styles.result}>
        {state.call && (
          <pre className={styles.code}>
            <span>{`> ${state.call}`}</span>
            <span data-current>{state.reply}</span>
          </pre>
        )}
        <p>{state.note}</p>
      </div>
    </div>
  );
}
