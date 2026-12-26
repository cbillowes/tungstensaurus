import { useState } from 'react';
import styles from './styles.module.css';

const LISTENERS = [
  { id: 'receipt', name: 'Receipts', reaction: 'Receipts: emailed one to Ada.' },
  { id: 'stock', name: 'Stock', reaction: 'Stock: took one teapot off the shelf.' },
  { id: 'points', name: 'Loyalty points', reaction: 'Loyalty points: gave Ada 120.' },
];

/** One event, and listeners that can be plugged in and out. */
export default function Listeners() {
  const [listening, setListening] = useState(['receipt']);
  const [heard, setHeard] = useState(null);
  const [times, setTimes] = useState(0);

  const toggle = (id) =>
    setListening(listening.includes(id) ? listening.filter((other) => other !== id) : [...listening, id]);
  const emit = () => {
    setHeard(LISTENERS.filter(({ id }) => listening.includes(id)));
    setTimes(times + 1);
  };

  return (
    <div className={styles.card}>
      <p className={styles.heading}>Choose who’s listening, then make something happen</p>
      <div className={styles.checks} role="group" aria-label="Who’s listening">
        {LISTENERS.map(({ id, name }) => (
          <label key={id}>
            <input type="checkbox" checked={listening.includes(id)} onChange={() => toggle(id)} />
            {name}
          </label>
        ))}
      </div>
      <button type="button" className={styles.primary} onClick={emit}>Ada pays for her order</button>
      <div aria-live="polite" className={styles.result}>
        {!heard && <p>Nothing has happened yet, so nothing is running. That’s the whole idea.</p>}
        {heard && (
          <>
            <p><code>order-paid</code> was sent{times > 1 && ` (${times} times now)`}.</p>
            {heard.length > 0 ? (
              <ul>{heard.map(({ id, reaction }) => <li key={id}>{reaction}</li>)}</ul>
            ) : (
              <p>Nobody was listening. The checkout has no idea, and there’s no error to tell you.</p>
            )}
            <p>The checkout did exactly the same thing either way: it announced a payment.</p>
          </>
        )}
      </div>
    </div>
  );
}
