import { useState } from 'react';
import Choices from '@site/src/components/Choices';
import { duration, uptime } from './sums';
import styles from './styles.module.css';

const PARTS = [1, 3, 5, 10].map((value) => ({ value, label: String(value) }));
const EACH = [0.99, 0.999, 0.9999].map((value) => ({ value, label: `${+(value * 100).toFixed(2)}%` }));
const COPIES = [1, 2, 3].map((value) => ({ value, label: String(value) }));

/** Works out how often a chain of parts is all up at the same time. */
export default function Uptime() {
  const [setup, setSetup] = useState({ parts: 5, each: 0.999, copies: 1 });
  const { total, minutesDown } = uptime(setup);
  const change = (key) => (value) => setSetup({ ...setup, [key]: value });
  // Rounding down, because 100% would be a lie.
  const percent = Math.floor(total * 1e6) / 1e4;

  return (
    <div className={styles.card}>
      <p className={styles.heading}>How reliable is a chain of reliable things?</p>
      <Choices label="Parts that all have to work" options={PARTS} value={setup.parts} onChange={change('parts')} />
      <Choices label="Each one works this often" options={EACH} value={setup.each} onChange={change('each')} />
      <Choices label="Copies of each part" options={COPIES} value={setup.copies} onChange={change('copies')} />
      <p aria-live="polite" className={styles.verdict}>
        <strong>{percent}% for the whole chain.</strong> That’s {duration(minutesDown)} of
        trouble every 30 days.
        {setup.copies === 1 && setup.parts > 1 && ' Every part you add makes it a little worse. Try adding copies.'}
        {setup.copies > 1 && ' Lovely, but only if the copies fail separately. Two servers on one power cable are one server.'}
      </p>
    </div>
  );
}
